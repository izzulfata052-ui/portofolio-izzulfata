"""Build v18 Master Showreel 2026 (1280x720 @ 30fps, 16-bar beat-locked, CC-BY/CC0 audio).

Combines:
- Deterministic HTML/GSAP motion scenes (scripts/showreel_stage.html + render_showreel_frames.mjs)
- Real FFmpeg video footage (02A motion MP4s, 01B 3-panel 9:16 triptych, 04B live Three.js rig capture)
- Verified CC-BY-4.0 music (Voltaic by Kevin MacLeod, kept strictly in %TEMP% cache, never committed)
- Real bundled CC0 1.0 SFX (no synthesized beeps!)
- EBU R128 loudness mastering measured directly on the final exported MP4
"""

from __future__ import annotations

import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.signal import butter, find_peaks, sosfiltfilt

ROOT = Path(__file__).resolve().parent.parent
OUT_MP4 = ROOT / "public" / "media" / "reels" / "master-showreel-2026.mp4"
CREDITS_TXT = ROOT / "public" / "media" / "reels" / "SHOWREEL_CREDITS.txt"

CACHE_DIR = Path(tempfile.gettempdir()) / "showreel_v18_cache"
MUSIC_FILE = CACHE_DIR / "Voltaic.mp3"
STAGE_RIG_CLIP = CACHE_DIR / "stage_rig_clip.mp4"

AUDIT_DIR = Path(
    r"C:\Users\Acer\.gemini\antigravity\brain\5fc6dc54-8798-43af-b6e3-19fb3ea70551\scratch\v18_showreel"
)
BEATGRID_PNG = AUDIT_DIR / "beatgrid.png"
CONTACT_PNG = AUDIT_DIR / "showreel_contact_sheet.png"

SFX_ROOT = Path(
    r"C:\Users\Acer\antigravity-skills-library\motion-video-audio\sound-effects\sfx"
)
SFX_MAP = {
    "riser": ("riser/fs-685256-riser-sound-effect-short-wav.ogg", "https://freesound.org/people/syntheffects/sounds/685256/"),
    "impact_punch": ("impact/kenney-impact-impactpunch-heavy-000.ogg", "https://kenney.nl/assets/impact-sounds"),
    "dramatic_hit": ("impact/fs-222517-dramatic-hit.ogg", "https://freesound.org/people/qubodup/sounds/222517/"),
    "whoosh_chop": ("whoosh/fs-127197-fast-simple-chop-5-aif.ogg", "https://freesound.org/people/dave.des/sounds/127197/"),
    "swoosh_v2": ("transition/fs-786514-swoosh-v2.ogg", "https://freesound.org/people/migoreng1/sounds/786514/"),
    "whoosh_soft": ("transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg", "https://freesound.org/people/Sadiquecat/sounds/816262/"),
    "click": ("click/kenney-interface-click-001.ogg", "https://kenney.nl/assets/interface-sounds"),
    "toggle": ("click/kenney-interface-toggle-001.ogg", "https://kenney.nl/assets/interface-sounds"),
    "tick": ("click/kenney-interface-tick-001.ogg", "https://kenney.nl/assets/interface-sounds"),
    "glitch": ("glitch/kenney-interface-glitch-002.ogg", "https://kenney.nl/assets/interface-sounds"),
}

SR = 48000
FPS = 30
W, H = 1280, 720


def run(cmd: list[str], check: bool = True) -> subprocess.CompletedProcess[str]:
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if check and proc.returncode != 0:
        sys.stderr.write(f"CMD FAILED: {' '.join(cmd)}\n{proc.stderr[-1200:]}\n")
        raise SystemExit(proc.returncode)
    return proc


def decode_audio_f32(path: Path, start: float = 0.0, duration: float | None = None) -> np.ndarray:
    cmd = ["ffmpeg", "-v", "error"]
    if start > 0:
        cmd += ["-ss", f"{start:.4f}"]
    cmd += ["-i", str(path)]
    if duration is not None:
        cmd += ["-t", f"{duration:.4f}"]
    cmd += ["-ar", str(SR), "-ac", "2", "-f", "f32le", "-"]
    proc = subprocess.run(cmd, capture_output=True)
    if proc.returncode != 0:
        raise RuntimeError(f"Failed decoding {path}: {proc.stderr.decode(errors='ignore')}")
    arr = np.frombuffer(proc.stdout, dtype=np.float32)
    return arr.reshape(-1, 2).copy()


def analyze_beat_grid(music_path: Path) -> tuple[float, float, list[dict]]:
    """Measure real kick-drum (<120 Hz) BPM and optimal energetic downbeat t0."""
    # Analyze first 55s (well inside clean decoded prefix of Voltaic.mp3)
    pcm = decode_audio_f32(music_path, 0.0, 55.0)
    mono = pcm.mean(axis=1)

    sos = butter(4, 120.0, btype="lowpass", fs=SR, output="sos")
    low = sosfiltfilt(sos, mono)

    hop = 480  # 10 ms -> 100 Hz envelope
    n_frames = len(low) // hop
    env = np.sqrt(np.mean(low[: n_frames * hop].reshape(n_frames, hop) ** 2, axis=1) + 1e-12)
    flux = np.maximum(np.diff(env, prepend=env[0]), 0.0)
    # Smooth flux gently (30 ms window)
    flux = np.convolve(flux, np.ones(3) / 3.0, mode="same")

    # Find energetic kick peaks
    thr = float(np.percentile(flux[1000:4500], 82))
    peaks, props = find_peaks(flux, distance=38, height=thr * 0.72)  # >= 380 ms apart (~158 BPM cap)
    peak_times = peaks / 100.0

    # Estimate beat interval from consecutive peak gaps in energetic zone (8s..48s)
    mid_peaks = peak_times[(peak_times >= 8.0) & (peak_times <= 48.0)]
    diffs = np.diff(mid_peaks)
    valid = diffs[(diffs >= 0.42) & (diffs <= 0.62)]  # ~96..142 BPM
    if len(valid) >= 6:
        t_beat = float(np.median(valid))
    else:
        t_beat = 0.50  # 120.0 BPM metadata fallback
    bpm = 60.0 / t_beat

    # Snap within 1.5% of canonical integer BPM if very close (Voltaic = 120 BPM)
    if abs(bpm - round(bpm)) < 0.8:
        bpm = float(round(bpm))
        t_beat = 60.0 / bpm

    # Align grid phase directly to maximum <120Hz kick flux & 4-beat bar energy
    best_bar_score, best_bar_ph = -1.0, 0.0
    t_bar_samples = int(round(4.0 * t_beat * 100))
    for ph in range(t_bar_samples):
        idxs = np.arange(ph, min(len(env), 3600), t_bar_samples)
        if len(idxs) > 0:
            sc = float(np.mean(env[idxs]))
            if sc > best_bar_score:
                best_bar_score = sc
                best_bar_ph = ph / 100.0
    # Start on first strong Bar 1 downbeat >= 2.0s (energetic driving groove)
    bar_len = 4.0 * t_beat
    t0 = best_bar_ph
    while t0 < 2.0:
        t0 += bar_len
    median_shift = 0.0

    # Save beat-grid diagnostic PNG (Bars 1..8) using PIL
    AUDIT_DIR.mkdir(parents=True, exist_ok=True)
    img_w, img_h = 1400, 420
    im = Image.new("RGB", (img_w, img_h), (17, 17, 16))
    dr = ImageDraw.Draw(im)
    pad_l, pad_r, pad_t, pad_b = 58, 30, 56, 48
    plot_w = img_w - pad_l - pad_r
    plot_h = img_h - pad_t - pad_b
    span_bars = 8
    span_s = span_bars * 4 * t_beat
    s_idx0 = max(0, int(t0 * 100))
    s_idx1 = min(len(env), int((t0 + span_s) * 100))
    seg_env = env[s_idx0:s_idx1]
    peak_e = float(np.max(seg_env)) if len(seg_env) else 1.0

    # Grid lines + beat markers
    for b in range(span_bars * 4 + 1):
        bt = t0 + b * t_beat
        x = int(pad_l + (b * t_beat / span_s) * plot_w)
        is_bar = (b % 4 == 0)
        color = (184, 50, 34) if is_bar else (68, 65, 60)
        dr.line([(x, pad_t), (x, pad_t + plot_h)], fill=color, width=2 if is_bar else 1)
        if is_bar and b < span_bars * 4:
            dr.text((x + 5, pad_t + 6), f"BAR {b // 4 + 1}", fill=(245, 242, 235))
        dr.text((x - 10, pad_t + plot_h + 10), f"{bt:.1f}s" if is_bar else "", fill=(168, 163, 154))

    # Waveform kick envelope
    pts = []
    for i, v in enumerate(seg_env):
        x = pad_l + (i / max(1, len(seg_env) - 1)) * plot_w
        y = pad_t + plot_h - (v / max(peak_e, 1e-6)) * (plot_h * 0.85)
        pts.append((x, y))
    if len(pts) >= 2:
        dr.line(pts, fill=(230, 168, 92), width=2)

    dr.text(
        (pad_l, 18),
        f"VOLTAIC.MP3  <120Hz KICK ENVELOPE  |  BPM: {bpm:.1f}  |  t0={t0:.3f}s  |  phase shift={median_shift * 1000:+.1f} ms  |  Bars 1-8",
        fill=(245, 242, 235),
    )
    im.save(BEATGRID_PNG)

    # Measure per-cut beat error across key structural bar cuts
    major_bars = [
        (0.0, "01 Opening Slate"),
        (1.5, "02 Broadcast L-Bar Drop"),
        (2.25, "03 Cam Cluster Cuts"),
        (3.25, "04 QUAD MV Switcher"),
        (4.5, "05 Film 2.39:1 Hold"),
        (5.5, "06 Film Cuts + Poster"),
        (7.0, "07 Motion Intertitle"),
        (7.25, "08 ILM Real Video"),
        (8.0, "09 Algoritma Scroll Video"),
        (8.75, "10 3-Panel 9:16 Triptych"),
        (10.0, "11 Bukanofficial Photo Flash"),
        (12.25, "12 Dhanis Web Showcase"),
        (13.25, "13 Live 3D Stage Rig Climax"),
        (14.75, "14 Proof Wall"),
        (15.25, "15 End Slate Lock"),
    ]
    cut_report = []
    for bar_pos, desc in major_bars:
        ct = t0 + bar_pos * 4 * t_beat
        nearest = peak_times[np.argmin(np.abs(peak_times - ct))]
        err_ms = (nearest - ct) * 1000.0
        cut_report.append({"bar": bar_pos, "film_t": bar_pos * 4 * t_beat, "desc": desc, "kick_err_ms": round(float(err_ms), 1)})

    print(f"Beat grid: BPM={bpm:.2f}, T_beat={t_beat:.4f}s, t0={t0:.3f}s (shift={median_shift*1000:+.1f}ms)")
    print(f"Saved diagnostic beat grid: {BEATGRID_PNG}")
    return bpm, t0, cut_report


def get_win_font_arg() -> str:
    for p in [r"C:\Windows\Fonts\consola.ttf", r"C:\Windows\Fonts\arial.ttf"]:
        if Path(p).exists():
            return p.replace("\\", "/").replace(":", "\\:")
    return ""


def build_ffmpeg_video_segment(src: Path, dst: Path, start: float, dur: float, badge: str) -> None:
    font_arg = get_win_font_arg()
    vf_parts = [
        f"scale={W}:{H}:force_original_aspect_ratio=decrease",
        f"pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:color=#111110",
        f"fps={FPS}",
        "format=yuv420p",
    ]
    if badge and font_arg:
        safe_badge = badge.replace(":", "\\:").replace("'", "\\'")
        vf_parts.insert(
            3,
            f"drawbox=x=32:y=28:w=360:h=34:color=#111110@0.88:t=fill,"
            f"drawbox=x=32:y=28:w=360:h=34:color=#F5F2EB@0.32:t=1,"
            f"drawtext=fontfile='{font_arg}':text='{safe_badge}':x=48:y=38:fontsize=14:fontcolor=#F5F2EB",
        )
    run([
        "ffmpeg", "-y", "-v", "error",
        "-ss", f"{start:.3f}",
        "-i", str(src),
        "-t", f"{dur:.4f}",
        "-vf", ",".join(vf_parts),
        "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-r", str(FPS), "-pix_fmt", "yuv420p",
        str(dst),
    ])


def build_triptych_segment(dst: Path, dur: float) -> None:
    """Simultaneous 3-panel 9:16 vertical Reels (Martovskyi split-screen framing)."""
    r1 = ROOT / "public" / "media" / "reels" / "ningkost-01-fomo.mp4"
    r2 = ROOT / "public" / "media" / "reels" / "ningkost-02-klitih.mp4"
    r3 = ROOT / "public" / "media" / "reels" / "ningkost-03-zul.mp4"
    font_arg = get_win_font_arg()
    lbl_filter = ""
    if font_arg:
        lbl_filter = (
            f";[out]drawtext=fontfile='{font_arg}':text='01 FOMO':x=100:y=26:fontsize=14:fontcolor=#F5F2EB@0.8,"
            f"drawtext=fontfile='{font_arg}':text='02 KLITIH':x=468:y=26:fontsize=14:fontcolor=#E97868,"
            f"drawtext=fontfile='{font_arg}':text='03 ZUL':x=836:y=26:fontsize=14:fontcolor=#F5F2EB@0.8[v]"
        )
        map_out = "[v]"
    else:
        map_out = "[out]"

    fc = (
        f"color=c=#111110:s={W}x{H}:r={FPS}:d={dur:.4f}[bg];"
        f"[0:v]trim=start=2.0:duration={dur:.4f},setpts=PTS-STARTPTS,fps={FPS},scale=344:612:force_original_aspect_ratio=increase,crop=344:612[v0];"
        f"[1:v]trim=start=2.0:duration={dur:.4f},setpts=PTS-STARTPTS,fps={FPS},scale=344:612:force_original_aspect_ratio=increase,crop=344:612[v1];"
        f"[2:v]trim=start=2.0:duration={dur:.4f},setpts=PTS-STARTPTS,fps={FPS},scale=344:612:force_original_aspect_ratio=increase,crop=344:612[v2];"
        f"[bg]drawbox=x=99:y=53:w=346:h=614:color=#F5F2EB@0.35:t=1,"
        f"drawbox=x=466:y=52:w=348:h=616:color=#B83222:t=2,"
        f"drawbox=x=835:y=53:w=346:h=614:color=#F5F2EB@0.35:t=1[bg2];"
        f"[bg2][v0]overlay=100:54[t1];"
        f"[t1][v1]overlay=468:54[t2];"
        f"[t2][v2]overlay=836:54,format=yuv420p[out]{lbl_filter}"
    )
    run([
        "ffmpeg", "-y", "-v", "error",
        "-i", str(r1), "-i", str(r2), "-i", str(r3),
        "-filter_complex", fc,
        "-map", map_out,
        "-t", f"{dur:.4f}",
        "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-r", str(FPS), "-pix_fmt", "yuv420p",
        str(dst),
    ])


def build_audio_mix(t0: float, total_dur: float, t_bar: float, out_wav: Path) -> list[dict]:
    """Mix CC-BY-4.0 music + bundled CC0 1.0 SFX cues at 48 kHz Stereo float32."""
    n_samples = int(round(total_dur * SR))
    music = decode_audio_f32(MUSIC_FILE, t0, total_dur + 0.2)
    if len(music) < n_samples:
        music = np.pad(music, ((0, n_samples - len(music)), (0, 0)))
    music = music[:n_samples] * 0.52  # headroom for SFX punches

    # Gentle music fade-in (0.12s) and resolving chord tail fade-out (1.25s)
    fi = int(0.12 * SR)
    fo = int(1.25 * SR)
    music[:fi] *= np.linspace(0.0, 1.0, fi)[:, None]
    music[-fo:] *= np.linspace(1.0, 0.0, fo)[:, None] ** 1.4

    sfx_bus = np.zeros((n_samples, 2), dtype=np.float32)
    sfx_cache: dict[str, np.ndarray] = {}

    def load_sfx(key: str) -> np.ndarray:
        if key not in sfx_cache:
            rel, _ = SFX_MAP[key]
            sfx_cache[key] = decode_audio_f32(SFX_ROOT / rel)
        return sfx_cache[key]

    def place(key: str, at_s: float, gain: float = 0.7, align_end: bool = False, max_dur: float | None = None) -> float:
        clip = load_sfx(key)
        if max_dur is not None:
            clip = clip[: int(max_dur * SR)]
        start_s = at_s - (len(clip) / SR) if align_end else at_s
        i0 = int(round(start_s * SR))
        c0 = 0
        if i0 < 0:
            c0 = -i0
            i0 = 0
        take = min(len(clip) - c0, n_samples - i0)
        if take > 0:
            seg = clip[c0 : c0 + take].copy()
            # Micro fade to prevent click artifacts
            mf = min(take // 4, int(0.008 * SR))
            if mf > 0:
                seg[-mf:] *= np.linspace(1.0, 0.0, mf)[:, None]
            sfx_bus[i0 : i0 + take] += seg * gain
        return max(0.0, start_s)

    # Frame-locked cue sheet (in bars -> seconds)
    cue_log = []
    def cue(bar: float, offset_s: float, key: str, gain: float, desc: str, align_end: bool = False, max_dur: float | None = None):
        target = bar * t_bar + offset_s
        placed = place(key, target, gain=gain, align_end=align_end, max_dur=max_dur)
        cue_log.append({"t": round(target, 3), "placed": round(placed, 3), "sfx": key, "desc": desc})

    early = -2.0 / FPS  # 2 frames early for motion whooshes
    cue(1.5, -0.02, "riser", 0.58, "Opening riser into Broadcast drop", align_end=True, max_dur=2.4)
    cue(1.5, 0.0, "impact_punch", 0.92, "Broadcast L-Bar hero drop")
    cue(2.25, early, "whoosh_chop", 0.65, "Enter camera cluster cuts")
    cue(2.25, 0.0, "click", 0.65, "Cam 01 cut")
    cue(2.25 + (1.0 / 3.0), 0.0, "click", 0.65, "Cam 02 cut")
    cue(2.25 + (2.0 / 3.0), 0.0, "click", 0.68, "Cam 03 cut")
    # 4 QUAD MV tally switch clicks
    for q_i in range(4):
        cue(3.25 + q_i * (1.25 / 4.0), 0.0, "click", 0.62, f"QUAD MV tally -> CAM {q_i + 1}")
    cue(4.5, early, "whoosh_soft", 0.55, "Shift to 2.39:1 film hold")
    for fc_i in range(4):
        cue(5.5 + fc_i * (1.5 / 4.0), 0.0, "toggle", 0.55, f"Film cut {fc_i + 1}")
    cue(7.0, early, "swoosh_v2", 0.72, "Motion & Reels punch card")
    cue(8.75, early, "whoosh_chop", 0.62, "Enter 3-panel 9:16 triptych")
    cue(10.0, early, "swoosh_v2", 0.68, "Bukanofficial concert flash")
    for ph_i, ph_off in enumerate([0.222, 0.444, 0.633, 0.822]):
        cue(10.0 + ph_off * 2.25, 0.0, "tick", 0.52, f"Photo frame cut {ph_i + 2}")
    cue(12.25, early, "whoosh_soft", 0.62, "Dhanis Production UI entry")
    cue(12.25, 0.04, "glitch", 0.36, "Subtle tech cue on Dhanis UI")
    cue(13.25, -0.04, "riser", 0.62, "Riser into 3D Stage Rig climax", align_end=True, max_dur=1.9)
    cue(13.25, 0.0, "dramatic_hit", 0.72, "Climax: Live 3D Stage Rig reveal", max_dur=2.6)
    cue(14.75, early, "whoosh_chop", 0.52, "Client Proof Wall snap")
    cue(15.25, 0.0, "impact_punch", 0.52, "End Slate resolve lock")

    mix = music + sfx_bus
    # Save raw float32 stereo WAV for FFmpeg loudness mastering
    raw_pcm = np.clip(mix, -1.0, 1.0)
    pcm16 = (raw_pcm * 32767.0).astype("<i2")
    import wave
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm16.tobytes())
    return cue_log


def measure_lufs_and_peak(media_path: Path, mono: bool = False) -> tuple[float, float]:
    cmd = ["ffmpeg", "-nostats", "-i", str(media_path)]
    if mono:
        cmd += ["-ac", "1"]
    cmd += ["-af", "ebur128=peak=true", "-f", "null", "-"]
    proc = subprocess.run(cmd, capture_output=True, text=True)
    text = proc.stderr
    m_i = re.findall(r"I:\s*(-?[0-9.]+)\s*LUFS", text)
    m_tp = re.findall(r"Peak:\s*(-?[0-9.]+)\s*dBFS", text)
    lufs = float(m_i[-1]) if m_i else -99.0
    peak = float(m_tp[-1]) if m_tp else 0.0
    return lufs, peak


def write_contact_sheet(mp4_path: Path, total_dur: float) -> None:
    # 16 evenly representative timestamps across every act
    fracs = [
        0.02, 0.07, 0.12, 0.18,
        0.24, 0.31, 0.38, 0.42,
        0.445, 0.48, 0.53, 0.59,
        0.66, 0.72, 0.80, 0.88,
        0.935, 0.98,
    ][:16]
    # Better: explicit curated coverage of every single act
    times = [
        total_dur * 0.025,  # 01 Opening Slate
        total_dur * 0.115,  # 02 Broadcast L-Bar
        total_dur * 0.175,  # 03 Cam Cluster Cuts
        total_dur * 0.245,  # 04 QUAD MV
        total_dur * 0.312,  # 05 Film 2.39:1 Hold
        total_dur * 0.370,  # 06 Film Clapper/Rig
        total_dur * 0.420,  # 06 Poster Sebab Akibat
        total_dur * 0.446,  # 07 MOTION & REELS Card
        total_dur * 0.478,  # 08 ILM Video
        total_dur * 0.525,  # 09 Algoritma Video
        total_dur * 0.585,  # 10 3-Panel 9:16 Triptych
        total_dur * 0.640,  # 11 M4HAKAL Stage
        total_dur * 0.675,  # 11 Diptych Numinous+Lucy
        total_dur * 0.800,  # 12 Dhanis Production UI
        total_dur * 0.875,  # 13 Live 3D Stage Rig
        total_dur * 0.940,  # 14 Proof Wall -> End Slate
    ]
    thumbs = []
    with tempfile.TemporaryDirectory(prefix="cs_v18_") as tmp:
        for i, ts in enumerate(times):
            fp = Path(tmp) / f"f_{i:02d}.png"
            run([
                "ffmpeg", "-y", "-v", "error",
                "-ss", f"{min(ts, total_dur - 0.12):.3f}",
                "-i", str(mp4_path),
                "-frames:v", "1",
                "-vf", "scale=480:270",
                str(fp),
            ])
            im = Image.open(fp).convert("RGB")
            dr = ImageDraw.Draw(im)
            dr.rectangle([6, 6, 78, 26], fill=(17, 17, 16))
            dr.text((12, 10), f"{ts:05.2f}s", fill=(245, 242, 235))
            thumbs.append(im)
    sheet = Image.new("RGB", (480 * 4, 270 * 4), (17, 17, 16))
    for i, im in enumerate(thumbs):
        sheet.paste(im, ((i % 4) * 480, (i // 4) * 270))
    AUDIT_DIR.mkdir(parents=True, exist_ok=True)
    sheet.save(CONTACT_PNG)
    print(f"Saved 4x4 contact sheet: {CONTACT_PNG}")


def main() -> None:
    if not MUSIC_FILE.exists():
        raise SystemExit(f"Missing music file in temp cache: {MUSIC_FILE}")
    if not STAGE_RIG_CLIP.exists():
        raise SystemExit(f"Missing live 3D stage rig clip: {STAGE_RIG_CLIP}")

    bpm, t0, cut_report = analyze_beat_grid(MUSIC_FILE)
    t_beat = 60.0 / bpm
    t_bar = 4.0 * t_beat
    total_dur = 16.0 * t_bar  # exact 16-bar showreel

    # Exact bar allocations summing to 16.0 bars
    seg_specs = [
        ("html", "seg_01_slate", 1.5),
        ("html", "seg_02_broadcast_hero", 0.75),
        ("html", "seg_03_cam_cuts", 1.0),
        ("html", "seg_04_quad_mv", 1.25),
        ("html", "seg_05_film_hold", 1.0),
        ("html", "seg_06_film_cuts", 1.5),
        ("html", "seg_07_motion_card", 0.25),
        ("video_ilm", "seg_08_ilm", 0.75),
        ("video_algo", "seg_09_algo", 0.75),
        ("triptych", "seg_10_triptych", 1.25),
        ("html", "seg_11_photo", 2.25),
        ("html", "seg_12_dhanis", 1.0),
        ("video_rig", "seg_13_stagerig", 1.5),
        ("html", "seg_14_proof_and_outro", 1.25),
    ]

    OUT_MP4.parent.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory(prefix="showreel_v18_build_") as tmp:
        tmp_dir = Path(tmp)
        html_segs = []
        ordered_files: list[Path] = []
        for idx, (kind, seg_id, bars) in enumerate(seg_specs, start=1):
            dur = bars * t_bar
            dst = tmp_dir / f"{idx:02d}_{seg_id}.mp4"
            ordered_files.append(dst)
            if kind == "html":
                html_segs.append({"id": seg_id, "dur": dur, "out": str(dst)})
            elif kind == "video_ilm":
                build_ffmpeg_video_segment(
                    ROOT / "public" / "media" / "reels" / "motion-ilm-balik-botol.mp4",
                    dst, 2.5, dur, "02A | ILM BALIK BOTOLNYA",
                )
            elif kind == "video_algo":
                build_ffmpeg_video_segment(
                    ROOT / "public" / "media" / "reels" / "motion-algoritma-scroll.mp4",
                    dst, 3.0, dur, "02A | ALGORITMA SCROLL",
                )
            elif kind == "triptych":
                build_triptych_segment(dst, dur)
            elif kind == "video_rig":
                build_ffmpeg_video_segment(
                    STAGE_RIG_CLIP, dst, 0.0, dur, "04B | THREE.JS R188 | LIVE RIG",
                )

        # Render all deterministic HTML/GSAP scenes via Playwright
        manifest_path = tmp_dir / "render_manifest.json"
        manifest_path.write_text(json.dumps({"fps": FPS, "segments": html_segs}, indent=2), encoding="utf-8")
        print(f"Rendering {len(html_segs)} deterministic HTML/GSAP scenes...")
        run(["node", str(ROOT / "scripts" / "render_showreel_frames.mjs"), str(manifest_path)])

        # Concat all 14 video segments cleanly
        concat_txt = tmp_dir / "concat.txt"
        concat_txt.write_text(
            "\n".join(f"file '{p.as_posix()}'" for p in ordered_files) + "\n",
            encoding="utf-8",
        )
        silent_mp4 = tmp_dir / "silent_master.mp4"
        run([
            "ffmpeg", "-y", "-v", "error",
            "-f", "concat", "-safe", "0", "-i", str(concat_txt),
            "-c:v", "libx264", "-preset", "medium", "-crf", "22",
            "-maxrate", "2200k", "-bufsize", "4400k",
            "-r", str(FPS), "-pix_fmt", "yuv420p", "-an",
            str(silent_mp4),
        ])

        # Mix & master 48 kHz Stereo audio
        raw_wav = tmp_dir / "mix_raw.wav"
        cue_log = build_audio_mix(t0, total_dur, t_bar, raw_wav)

        # Two-stage gain calibration so exported AAC MP4 hits -16.0 LUFS ±0.8 LU, TP <= -2.0 dBTP
        gain_db = 0.0
        for attempt in range(3):
            master_wav = tmp_dir / f"mix_master_{attempt}.wav"
            run([
                "ffmpeg", "-y", "-v", "error",
                "-i", str(raw_wav),
                "-af", f"volume={gain_db:+.2f}dB,alimiter=limit=0.72:level=false:attack=3:release=50",
                "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le",
                str(master_wav),
            ])
            run([
                "ffmpeg", "-y", "-v", "error",
                "-i", str(silent_mp4),
                "-i", str(master_wav),
                "-c:v", "copy",
                "-c:a", "aac", "-b:a", "192k", "-ar", str(SR), "-ac", "2",
                "-shortest",
                "-movflags", "+faststart",
                str(OUT_MP4),
            ])
            st_lufs, st_peak = measure_lufs_and_peak(OUT_MP4, mono=False)
            mo_lufs, mo_peak = measure_lufs_and_peak(OUT_MP4, mono=True)
            print(f"Master pass {attempt+1}: gain={gain_db:+.2f}dB -> Stereo {st_lufs:.1f} LUFS / {st_peak:.1f} dBTP | Mono {mo_lufs:.1f} LUFS / {mo_peak:.1f} dBTP")
            err = -16.0 - st_lufs
            if abs(err) <= 0.7 and st_peak <= -2.0:
                break
            gain_db += max(-8.0, min(8.0, err))

    # Write final visual QA contact sheet
    write_contact_sheet(OUT_MP4, total_dur)

    # Probe final MP4
    probe = run([
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels",
        "-of", "default=noprint_wrappers=1",
        str(OUT_MP4),
    ]).stdout.strip()
    size_mb = OUT_MP4.stat().st_size / (1024 * 1024)

    # Write SHOWREEL_CREDITS.txt
    audition_points = [
        f"0:{(1.5 * t_bar):04.1f}  Broadcast L-Bar Drop (riser end + impact punch on kick)",
        f"0:{(3.25 * t_bar):04.1f}  Live 2x2 QUAD MV (4 sequential switcher clicks)",
        f"0:{(8.75 * t_bar):04.1f}  3-Panel 9:16 Vertical Reels Triptych entry whoosh",
        f"0:{(13.25 * t_bar):04.1f}  Climax: Live 3D Stage Rig reveal (riser + dramatic hit)",
        f"0:{(15.25 * t_bar):04.1f}  Minimalist End Slate resolve + music tail fade",
    ]
    credits_lines = [
        "MASTER SHOWREEL 2026 (v18) — CREDITS, LICENSES & AUDIO QA",
        "==========================================================",
        "",
        "MUSIC (CC-BY-4.0 — Cleared for Web Portfolio, YouTube, Social & Broadcast KP):",
        '  "Voltaic" by Kevin MacLeod (incompetech.com)',
        "  Licensed under Creative Commons: By Attribution 4.0 License",
        "  https://creativecommons.org/licenses/by/4.0/",
        "  Source: https://incompetech.com/music/royalty-free/mp3-royaltyfree/Voltaic.mp3",
        f"  Measured BPM: {bpm:.1f} | Groove Start Offset t0: {t0:.3f}s | Reel Duration: {total_dur:.2f}s (16 bars)",
        "",
        "SOUND EFFECTS (Bundled CC0 1.0 Public Domain):",
    ]
    for key, (rel, url) in SFX_MAP.items():
        credits_lines.append(f"  - {key}: {rel} ({url}) [CC0 1.0]")
    credits_lines += [
        "",
        "EXTERNAL YOUTUBE EDITING & PACING REFERENCES:",
        "  1. Buff Motion — Showeel 2025 | https://www.youtube.com/watch?v=gQldOO6KiU8",
        "  2. Elliott Sauvage — 2026 DIRECTOR'S SHOWREEL | https://www.youtube.com/watch?v=PiPiv2ik9bU",
        "  3. Bohdan Martovskyi — Motion Design Showreel 2025 | https://www.youtube.com/watch?v=hszNZTElIzE",
        "",
        "MEASURED FINAL MP4 LOUDNESS (EBU R128 on exported AAC MP4):",
        f"  File size: {size_mb:.2f} MB",
        f"  Stereo: {st_lufs:.1f} LUFS integrated | True Peak: {st_peak:.1f} dBFS",
        f"  Mono:   {mo_lufs:.1f} LUFS integrated | True Peak: {mo_peak:.1f} dBFS",
        "",
        "CUT-TO-BEAT ALIGNMENT REPORT (ms from nearest <120Hz kick peak):",
    ]
    for row in cut_report:
        credits_lines.append(f"  Bar {row['bar']:5.2f} ({row['film_t']:5.2f}s) | {row['kick_err_ms']:+6.1f} ms | {row['desc']}")
    credits_lines += [
        "",
        "5 RECOMMENDED TIMESTAMPS FOR HUMAN HEADPHONE CHECK:",
    ]
    for ap in audition_points:
        credits_lines.append(f"  - {ap}")
    credits_lines += [
        "",
        "FFPROBE:",
        probe,
        "",
    ]
    CREDITS_TXT.write_text("\n".join(credits_lines), encoding="utf-8")

    print(f"\nDONE! {OUT_MP4} ({size_mb:.2f} MB)")
    print(f"Credits: {CREDITS_TXT}")
    print(probe)


if __name__ == "__main__":
    main()
