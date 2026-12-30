"""Build v23 Master Showreel 2026 (1280x720 @ 30fps, 45.00s, 24 bars @ 128 BPM).

Combines:
- Deterministic HTML/GSAP VFX scenes (scripts/showreel_stage.html + render_showreel_frames.mjs)
  with directional SVG motion blur, RGB chromatic split flashes, warm halation burns,
  beat-locked zoom pulses, and Sauvage/SLOY HUD slates.
- Real live-action & production FFmpeg video composites:
  * EVIO Multimedia live vMix 3-panel BTS booth (IMG_2523/2524/2535.MOV)
  * Hybrid 2x2 QUAD MV combining live video (IMG_3270/2524.MOV) + studio stills
  * Dokumenter Garis Tangan Pengrajin (1080p24 cinema letterbox)
  * 02A motion reels (ILM Balik Botolnya + Algoritma Scroll)
  * 3-panel 9:16 vertical triptych (Ningkost Fomo + Kenapa Wrap Lagi DOP + Ningkost Klitih)
  * M4HAKAL LOTM live concert stage footage (MAH03873/3860.MP4, HDV 16:9 SAR=1)
  * 04B live Three.js r188 3D Broadcast Stage Rig capture
- Cleared CC-BY-4.0 music ("Laserpack" by Kevin MacLeod, kept strictly in %TEMP% cache)
- Bundled CC0 1.0 real recorded SFX (zero synthesized oscillators/beeps)
- EBU R128 loudness mastering measured directly on the final exported AAC MP4
"""

from __future__ import annotations

import json
import re
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy.signal import butter, find_peaks, sosfiltfilt

ROOT = Path(__file__).resolve().parent.parent
OUT_MP4 = ROOT / "public" / "media" / "reels" / "master-showreel-2026.mp4"
CREDITS_TXT = ROOT / "public" / "media" / "reels" / "SHOWREEL_CREDITS.txt"

DL = Path(
    r"C:\Users\Acer\.gemini\antigravity\brain\5fc6dc54-8798-43af-b6e3-19fb3ea70551\browser_sandbox\downloads"
)
CACHE_DIR = Path(tempfile.gettempdir()) / "showreel_v23_cache"
MUSIC_FILE = CACHE_DIR / "Laserpack.mp3"
STAGE_RIG_CLIP = CACHE_DIR / "stage_rig_clip.mp4"

AUDIT_DIR = Path(
    r"C:\Users\Acer\.gemini\antigravity\brain\5fc6dc54-8798-43af-b6e3-19fb3ea70551\scratch\v23_showreel"
)
BEATGRID_PNG = AUDIT_DIR / "beatgrid_v23.png"
CONTACT_PNG = AUDIT_DIR / "showreel_v23_contact_sheet.png"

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
    "pop": ("pop/fs-447910-plop.ogg", "https://freesound.org/people/Breviceps/sounds/447910/"),
}

SR = 48000
FPS = 30
W, H = 1280, 720
NOMINAL_BPM = 128.0

# Exact 24.00 bars = 45.000s @ 128.0 BPM
SEG_SPECS = [
    ("html", "seg_01_cold_open_slate", 2.00),
    ("evio_split", "seg_02_evio_bts_video_split", 2.00),
    ("html", "seg_03_operator_whips", 2.00),
    ("quad_hybrid", "seg_04_live_quad_mv", 2.00),
    ("doc_video", "seg_05_doc_video_craft", 2.00),
    ("html", "seg_06_cinema_set_bts", 1.50),
    ("html", "seg_07_motion_intertitle", 0.50),
    ("video_ilm", "seg_08_video_ilm", 1.25),
    ("video_algo", "seg_09_video_algo", 1.25),
    ("triptych", "seg_10_vertical_triptych", 2.00),
    ("concert_live", "seg_11_concert_live_video", 1.50),
    ("html", "seg_12_bukanofficial_strobe", 1.50),
    ("html", "seg_13a_dhanis_web", 1.00),
    ("video_rig", "seg_13b_stage_rig_3d", 1.50),
    ("html", "seg_14_proof_and_endslate", 2.00),
]

BAR_CUTS: list[tuple[float, str]] = []
_acc = 0.0
for _kind, _sid, _bars in SEG_SPECS:
    BAR_CUTS.append((_acc, _sid))
    _acc += _bars
assert abs(_acc - 24.0) < 1e-9, f"Expected 24.0 bars, got {_acc}"


def run(cmd: list[str], check: bool = True) -> subprocess.CompletedProcess[str]:
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if check and proc.returncode != 0:
        sys.stderr.write(f"CMD FAILED: {' '.join(cmd)}\n{proc.stderr[-1600:]}\n")
        raise SystemExit(proc.returncode)
    return proc


def decode_audio_f32(path: Path, start_s: float = 0.0, dur_s: float | None = None, sr: int = SR, channels: int = 2) -> np.ndarray:
    cmd = ["ffmpeg", "-v", "error"]
    if start_s > 0:
        cmd += ["-ss", f"{start_s:.4f}"]
    cmd += ["-i", str(path)]
    if dur_s is not None:
        cmd += ["-t", f"{dur_s:.4f}"]
    cmd += ["-ac", str(channels), "-ar", str(sr), "-f", "f32le", "-"]
    proc = subprocess.run(cmd, capture_output=True)
    if proc.returncode != 0:
        raise RuntimeError(f"decode_audio failed on {path}: {proc.stderr.decode(errors='ignore')[-500:]}")
    arr = np.frombuffer(proc.stdout, dtype=np.float32)
    return arr.reshape(-1, channels) if channels > 1 else arr


def analyze_beat_grid(music_path: Path) -> tuple[float, float, list[dict]]:
    """Measure <120 Hz kick transients across Laserpack and lock 24-bar grid with minimum cut error."""
    ds_sr = 22050
    y = decode_audio_f32(music_path, start_s=0.0, dur_s=130.0, sr=ds_sr, channels=1)
    sos = butter(4, 120.0 / (ds_sr / 2.0), btype="lowpass", output="sos")
    low = sosfiltfilt(sos, y)
    env = np.abs(low)
    win = int(0.018 * ds_sr)
    env_s = np.convolve(env, np.ones(win) / win, mode="same")
    hop = 110  # ~200 Hz
    fs_d = ds_sr / hop
    env_d = env_s[::hop]

    beat_nom = 60.0 / NOMINAL_BPM
    peaks, _ = find_peaks(
        env_d,
        distance=int(fs_d * beat_nom * 0.72),
        prominence=float(np.percentile(env_d, 72)) * 0.42,
    )
    t_peaks = peaks / fs_d
    dt = np.diff(t_peaks)
    valid_dt = dt[np.abs(dt - beat_nom) < 0.035]
    meas_bpm = 60.0 / float(np.median(valid_dt)) if len(valid_dt) > 10 else NOMINAL_BPM
    bpm = NOMINAL_BPM if abs(meas_bpm - NOMINAL_BPM) < 0.25 else meas_bpm
    t_beat = 60.0 / bpm
    t_bar = 4.0 * t_beat

    # Check cut bars against kick peaks while ensuring strong groove RMS across reel
    sec_rms = np.array([float(np.sqrt(np.mean(y[i * ds_sr : (i + 1) * ds_sr] ** 2))) for i in range(len(y) // ds_sr)])

    # Check quarter-bar and bar boundaries
    cut_bars = [b for b, _ in BAR_CUTS] + [1.0, 22.75]  # also slam slate & outro lock
    best_t0 = 20.68
    best_score = 1e9
    for cand_t0 in np.linspace(14.0, 56.0, 4201):
        end_t = cand_t0 + 24.0 * t_bar
        if end_t > len(y) / ds_sr - 2.0:
            continue
        errs = [float(np.min(np.abs(t_peaks - (cand_t0 + b * t_bar)))) * 1000.0 for b in cut_bars]
        med_e = float(np.median(errs))
        p90_e = float(np.percentile(errs, 90))
        e_intro = float(np.mean(sec_rms[int(cand_t0) : int(cand_t0) + 4]))
        e_mid = float(np.mean(sec_rms[int(cand_t0) + 8 : int(cand_t0) + 38]))
        pen = (60.0 if e_mid < 0.14 else 0.0) + (25.0 if e_intro < 0.08 else 0.0)
        score = med_e * 0.6 + p90_e * 0.4 + pen
        if score < best_score:
            best_score = score
            best_t0 = float(cand_t0)

    report = []
    for bar, desc in BAR_CUTS:
        music_t = best_t0 + bar * t_bar
        nearest_idx = int(np.argmin(np.abs(t_peaks - music_t)))
        err_ms = (music_t - float(t_peaks[nearest_idx])) * 1000.0
        report.append({
            "bar": bar,
            "film_t": bar * t_bar,
            "music_t": music_t,
            "kick_err_ms": err_ms,
            "desc": desc,
        })

    # Plot <120Hz kick waveform vs beat grid for first 8 bars
    AUDIT_DIR.mkdir(parents=True, exist_ok=True)
    w_img, h_img = 1280, 320
    im = Image.new("RGB", (w_img, h_img), (15, 14, 13))
    dr = ImageDraw.Draw(im)
    span_s = 8.0 * t_bar
    i0 = int(best_t0 * ds_sr)
    i1 = min(len(env), int((best_t0 + span_s) * ds_sr))
    seg = env[i0:i1]
    peak_val = float(np.max(seg)) + 1e-6
    pad_x, pad_y = 40, 44
    plot_w = w_img - 2 * pad_x
    plot_h = h_img - 2 * pad_y
    dr.text((pad_x, 12), f"Laserpack <120Hz Kick Envelope vs Grid | bpm={bpm:.2f} (meas={meas_bpm:.2f}) | t0={best_t0:.3f}s", fill=(245, 242, 235))
    # Beat & bar gridlines
    for b_i in range(33):
        tx = pad_x + int((b_i * t_beat / span_s) * plot_w)
        is_bar = (b_i % 4 == 0)
        col = (200, 62, 43) if is_bar else (64, 60, 56)
        dr.line([(tx, pad_y), (tx, pad_y + plot_h)], fill=col, width=2 if is_bar else 1)
        if is_bar:
            dr.text((tx + 4, pad_y + plot_h + 6), f"B{b_i//4}", fill=(200, 194, 184))
    # Waveform bars
    for px in range(plot_w):
        s0 = int(px * len(seg) / plot_w)
        s1 = max(s0 + 1, int((px + 1) * len(seg) / plot_w))
        val = float(np.max(seg[s0:s1])) / peak_val
        bh = int(val * (plot_h - 10))
        x = pad_x + px
        dr.line([(x, pad_y + plot_h - bh), (x, pad_y + plot_h)], fill=(87, 184, 214))
    # Detected kick markers
    for tp in t_peaks:
        if best_t0 <= tp <= best_t0 + span_s:
            kx = pad_x + int(((tp - best_t0) / span_s) * plot_w)
            dr.ellipse([kx - 3, pad_y - 4, kx + 3, pad_y + 2], fill=(212, 156, 77))
    im.save(BEATGRID_PNG)
    print(f"Beat analysis: nom={NOMINAL_BPM:.1f} meas={meas_bpm:.2f} locked={bpm:.2f} t0={best_t0:.3f}s")
    print(f"  Cut median |err|: {np.median([abs(r['kick_err_ms']) for r in report]):.1f} ms | max |err|: {np.max([abs(r['kick_err_ms']) for r in report]):.1f} ms")
    return bpm, t_beat, t_bar, best_t0, report


def badge_drawtext(label: str, y_expr: str = "h-54") -> str:
    esc = label.replace(":", "\\:").replace("'", "\\'")
    return (
        f"drawbox=x=28:y={y_expr}-10:w=432:h=34:color=#0B0A09@0.88:t=fill,"
        f"drawbox=x=28:y={y_expr}-10:w=4:h=34:color=#C83E2B:t=fill,"
        f"drawtext=text='{esc}':x=42:y={y_expr}:fontsize=14:fontcolor=#F5F2EB"
    )


def build_evio_split_segment(dst: Path, dur: float) -> None:
    """Real 3-panel EVIO live broadcast booth video with RGB split entry hit & crimson L-bar."""
    fc = (
        f"color=c=#0B0A09:s={W}x{H}:r={FPS}:d={dur:.4f}[bg];"
        f"[0:v]trim=start=0.4:duration={dur:.4f},setpts=PTS-STARTPTS,fps={FPS},scale=388:620:force_original_aspect_ratio=increase,crop=388:620[v0];"
        f"[1:v]trim=start=1.0:duration={dur:.4f},setpts=PTS-STARTPTS,fps={FPS},scale=388:620:force_original_aspect_ratio=increase,crop=388:620[v1];"
        f"[2:v]trim=start=0.2:duration={dur:.4f},setpts=PTS-STARTPTS,fps={FPS},scale=388:620:force_original_aspect_ratio=increase,crop=388:620[v2];"
        f"[bg]drawbox=x=0:y=0:w=12:h={H}:color=#C83E2B:t=fill,"
        f"drawbox=x=39:y=49:w=390:h=622:color=#F5F2EB@0.3:t=1,"
        f"drawbox=x=445:y=48:w=392:h=624:color=#C83E2B:t=2,"
        f"drawbox=x=851:y=49:w=390:h=622:color=#F5F2EB@0.3:t=1[bg2];"
        f"[bg2][v0]overlay=40:50[t1];"
        f"[t1][v1]overlay=446:50[t2];"
        f"[t2][v2]overlay=852:50,"
        f"rgbashift=rh=-10:bh=10:enable='between(t,0,0.09)',"
        f"drawbox=x=0:y=0:w={W}:h={H}:color=#F5F2EB@0.28:t=fill:enable='lt(t,0.05)',"
        f"{badge_drawtext('01A | EVIO BATCH #4 | VMIX LIVE OPS', 'h-48')},"
        f"format=yuv420p[out]"
    )
    run([
        "ffmpeg", "-y", "-v", "error",
        "-i", str(DL / "IMG_2523.MOV"),
        "-i", str(DL / "IMG_2524.MOV"),
        "-i", str(DL / "IMG_2535.MOV"),
        "-filter_complex", fc,
        "-map", "[out]", "-t", f"{dur:.4f}",
        "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-r", str(FPS), "-pix_fmt", "yuv420p",
        str(dst),
    ])


def build_hybrid_quad_segment(dst: Path, dur: float) -> None:
    """2x2 QUAD MV combining 2 live MOV videos + 2 broadcast studio stills with rotating PGM/PVW tally."""
    step = dur / 4.0
    # Cell rects (616x336 each, gap 12, margin 18)
    cw, ch = 616, 336
    x0, x1 = 18, 18 + cw + 12
    y0, y1 = 18, 18 + ch + 12
    coords = [(x0, y0), (x1, y0), (x0, y1), (x1, y1)]
    tally_boxes = []
    for i, (cx, cy) in enumerate(coords):
        pvw_i = (i - 1) % 4
        # Active PGM red border during step i
        tally_boxes.append(f"drawbox=x={cx-2}:y={cy-2}:w={cw+4}:h={ch+4}:color=#C83E2B:t=4:enable='between(t,{i*step:.3f},{(i+1)*step:.3f})'")
        # Active PVW green border
        tally_boxes.append(f"drawbox=x={cx-2}:y={cy-2}:w={cw+4}:h={ch+4}:color=#2E7D54:t=3:enable='between(t,{pvw_i*step:.3f},{(pvw_i+1)*step:.3f})'")

    fc = (
        f"color=c=#070706:s={W}x{H}:r={FPS}:d={dur:.4f}[bg];"
        f"[0:v]scale={cw}:{ch}:force_original_aspect_ratio=increase,crop={cw}:{ch},fps={FPS}[v0];"
        f"[1:v]trim=start=0.5:duration={dur:.4f},setpts=PTS-STARTPTS,fps={FPS},scale={cw}:{ch}:force_original_aspect_ratio=increase,crop={cw}:{ch}[v1];"
        f"[2:v]trim=start=2.2:duration={dur:.4f},setpts=PTS-STARTPTS,fps={FPS},scale={cw}:{ch}:force_original_aspect_ratio=increase,crop={cw}:{ch}[v2];"
        f"[3:v]scale={cw}:{ch}:force_original_aspect_ratio=increase,crop={cw}:{ch},fps={FPS}[v3];"
        f"[bg][v0]overlay={x0}:{y0}[m1];"
        f"[m1][v1]overlay={x1}:{y0}[m2];"
        f"[m2][v2]overlay={x0}:{y1}[m3];"
        f"[m3][v3]overlay={x1}:{y1},"
        + ",".join(tally_boxes) + ","
        + f"drawbox=x={x0+10}:y={y0+ch-34}:w=190:h=24:color=#0B0A09@0.86:t=fill,drawtext=text='CAM 1  ON AIR CTRL':x={x0+18}:y={y0+ch-27}:fontsize=12:fontcolor=#F5F2EB,"
        + f"drawbox=x={x1+10}:y={y0+ch-34}:w=190:h=24:color=#0B0A09@0.86:t=fill,drawtext=text='CAM 2  EVIO BOOTH':x={x1+18}:y={y0+ch-27}:fontsize=12:fontcolor=#F5F2EB,"
        + f"drawbox=x={x0+10}:y={y1+ch-34}:w=190:h=24:color=#0B0A09@0.86:t=fill,drawtext=text='CAM 3  VMIX SWITCH':x={x0+18}:y={y1+ch-27}:fontsize=12:fontcolor=#F5F2EB,"
        + f"drawbox=x={x1+10}:y={y1+ch-34}:w=190:h=24:color=#0B0A09@0.86:t=fill,drawtext=text='CAM 4  FLOW MEDIA':x={x1+18}:y={y1+ch-27}:fontsize=12:fontcolor=#F5F2EB,"
        + "rgbashift=rh=7:bh=-7:enable='lt(t,0.07)',"
        + "format=yuv420p[out]"
    )
    run([
        "ffmpeg", "-y", "-v", "error",
        "-loop", "1", "-t", f"{dur:.4f}", "-i", str(ROOT / "public" / "media" / "ingested" / "proj-01a" / "01-01-hero-onair-control.webp"),
        "-i", str(DL / "IMG_3270.MOV"),
        "-i", str(DL / "IMG_2524.MOV"),
        "-loop", "1", "-t", f"{dur:.4f}", "-i", str(ROOT / "public" / "media" / "bts" / "bts-02-flow-pedestal.webp"),
        "-filter_complex", fc,
        "-map", "[out]", "-t", f"{dur:.4f}",
        "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-r", str(FPS), "-pix_fmt", "yuv420p",
        str(dst),
    ])


def build_doc_letterbox_segment(dst: Path, dur: float) -> None:
    """Real 1080p24 documentary clips in 2.39:1 anamorphic letterbox."""
    d1 = dur * 0.50
    d2 = dur * 0.25
    d3 = dur - d1 - d2
    src = DL / "Dokumenter_Garis_Tangan_Pengrajin.mp4"
    fc = (
        f"[0:v]trim=start=48.8:duration={d1:.4f},setpts=PTS-STARTPTS,fps={FPS},scale=1280:720,setsar=1[v0];"
        f"[0:v]trim=start=127.8:duration={d2:.4f},setpts=PTS-STARTPTS,fps={FPS},scale=1280:720,setsar=1[v1];"
        f"[0:v]trim=start=353.5:duration={d3:.4f},setpts=PTS-STARTPTS,fps={FPS},scale=1280:720,setsar=1[v2];"
        f"[v0][v1][v2]concat=n=3:v=1:a=0,"
        f"drawbox=x=0:y=0:w={W}:h=90:color=#060605:t=fill,"
        f"drawbox=x=0:y=630:w={W}:h=90:color=#060605:t=fill,"
        f"drawbox=x=0:y=0:w={W}:h={H}:color=#FF8844@0.22:t=fill:enable='between(t,{d1-0.03:.3f},{d1+0.07:.3f})',"
        f"drawbox=x=0:y=0:w={W}:h={H}:color=#F5F2EB@0.24:t=fill:enable='between(t,{d1+d2-0.03:.3f},{d1+d2+0.06:.3f})',"
        f"{badge_drawtext('01C | GARIS TANGAN PENGRAJIN | CAM & EDIT', 'h-48')},"
        f"format=yuv420p[out]"
    )
    run([
        "ffmpeg", "-y", "-v", "error",
        "-i", str(src),
        "-filter_complex", fc,
        "-map", "[out]", "-t", f"{dur:.4f}",
        "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-r", str(FPS), "-pix_fmt", "yuv420p",
        str(dst),
    ])


def build_single_video_segment(src: Path, dst: Path, start_s: float, dur: float, label: str, speed: float = 1.0, rgb_hit: bool = False) -> None:
    rgb_fx = "rgbashift=rh=-9:bh=9:enable='lt(t,0.08)'," if rgb_hit else ""
    vf = (
        f"trim=start={start_s:.3f}:duration={dur * speed:.3f},setpts=(PTS-STARTPTS)/{speed:.4f},fps={FPS},"
        f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1,"
        f"{rgb_fx}"
        f"drawbox=x=0:y=0:w={W}:h={H}:color=#F5F2EB@0.26:t=fill:enable='lt(t,0.05)',"
        f"{badge_drawtext(label, 'h-48')},"
        f"format=yuv420p"
    )
    run([
        "ffmpeg", "-y", "-v", "error",
        "-i", str(src),
        "-vf", vf,
        "-t", f"{dur:.4f}",
        "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-r", str(FPS), "-pix_fmt", "yuv420p",
        str(dst),
    ])


def build_vertical_triptych_segment(dst: Path, dur: float) -> None:
    """3-panel 9:16 real videos: Ningkost Fomo | Kenapa Wrap Lagi (DOP center) | Ningkost Klitih."""
    r1 = ROOT / "public" / "media" / "reels" / "ningkost-01-fomo.mp4"
    r2 = DL / "SHORT_FILM_KENAPA_WRAP_LAGI.mp4"
    r3 = ROOT / "public" / "media" / "reels" / "ningkost-02-klitih.mp4"
    fc = (
        f"color=c=#0B0A09:s={W}x{H}:r={FPS}:d={dur:.4f}[bg];"
        f"[0:v]trim=start=2.0:duration={dur:.4f},setpts=PTS-STARTPTS,fps={FPS},scale=344:612:force_original_aspect_ratio=increase,crop=344:612[v0];"
        f"[1:v]trim=start=74.0:duration={dur:.4f},setpts=PTS-STARTPTS,fps={FPS},scale=344:612:force_original_aspect_ratio=increase,crop=344:612[v1];"
        f"[2:v]trim=start=2.0:duration={dur:.4f},setpts=PTS-STARTPTS,fps={FPS},scale=344:612:force_original_aspect_ratio=increase,crop=344:612[v2];"
        f"[bg]drawbox=x=99:y=53:w=346:h=614:color=#F5F2EB@0.35:t=1,"
        f"drawbox=x=466:y=52:w=348:h=616:color=#C83E2B:t=2,"
        f"drawbox=x=835:y=53:w=346:h=614:color=#F5F2EB@0.35:t=1[bg2];"
        f"[bg2][v0]overlay=100:54[t1];"
        f"[t1][v1]overlay=468:54[t2];"
        f"[t2][v2]overlay=836:54,"
        f"rgbashift=rh=11:bh=-11:enable='lt(t,0.09)',"
        f"{badge_drawtext('01B / 01C | NINGKOST & KENAPA WRAP LAGI', 'h-28')},"
        f"format=yuv420p[out]"
    )
    run([
        "ffmpeg", "-y", "-v", "error",
        "-i", str(r1), "-i", str(r2), "-i", str(r3),
        "-filter_complex", fc,
        "-map", "[out]", "-t", f"{dur:.4f}",
        "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-r", str(FPS), "-pix_fmt", "yuv420p",
        str(dst),
    ])


def build_concert_live_segment(dst: Path, dur: float) -> None:
    """Real M4HAKAL LOTM live stage footage (HDV 1440x1080 -> exact 16:9 SAR=1) with flash + RGB split."""
    d1 = dur * 0.50
    d2 = dur - d1
    fc = (
        f"[0:v]trim=start=1.2:duration={d1:.4f},setpts=PTS-STARTPTS,fps={FPS},scale={W}:{H},setsar=1[v0];"
        f"[1:v]trim=start=11.0:duration={d2:.4f},setpts=PTS-STARTPTS,fps={FPS},scale={W}:{H},setsar=1[v1];"
        f"[v0][v1]concat=n=2:v=1:a=0,"
        f"rgbashift=rh=-10:bh=10:enable='between(t,{d1:.3f},{d1+0.09:.3f})',"
        f"drawbox=x=0:y=0:w={W}:h={H}:color=#FF9944@0.28:t=fill:enable='between(t,{d1-0.03:.3f},{d1+0.07:.3f})',"
        f"drawbox=x=0:y=0:w={W}:h={H}:color=#F5F2EB@0.24:t=fill:enable='lt(t,0.05)',"
        f"{badge_drawtext('03A | M4HAKAL LOTM | LIVE STAGE CAPTURE', 'h-48')},"
        f"format=yuv420p[out]"
    )
    run([
        "ffmpeg", "-y", "-v", "error",
        "-i", str(DL / "MAH03873.MP4"),
        "-i", str(DL / "MAH03860.MP4"),
        "-filter_complex", fc,
        "-map", "[out]", "-t", f"{dur:.4f}",
        "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-r", str(FPS), "-pix_fmt", "yuv420p",
        str(dst),
    ])


def build_audio_mix(t0: float, total_dur: float, t_beat: float, t_bar: float, out_wav: Path) -> list[dict]:
    """Mix cleared CC-BY-4.0 Laserpack + bundled CC0 1.0 real SFX at 48 kHz Stereo float32."""
    n_samples = int(round(total_dur * SR))
    music = decode_audio_f32(MUSIC_FILE, t0, total_dur + 0.3)
    if len(music) < n_samples:
        music = np.pad(music, ((0, n_samples - len(music)), (0, 0)))
    music = music[:n_samples] * 0.56

    fi = int(0.08 * SR)
    fo = int(1.45 * SR)
    music[:fi] *= np.linspace(0.0, 1.0, fi)[:, None]
    music[-fo:] *= np.linspace(1.0, 0.0, fo)[:, None] ** 1.45

    sfx_bus = np.zeros((n_samples, 2), dtype=np.float32)
    sfx_cache: dict[str, np.ndarray] = {}

    def load_sfx(key: str) -> np.ndarray:
        if key not in sfx_cache:
            rel, _ = SFX_MAP[key]
            sfx_cache[key] = decode_audio_f32(SFX_ROOT / rel)
        return sfx_cache[key]

    def place(key: str, at_s: float, gain: float = 0.65, align_end: bool = False, max_dur: float | None = None) -> float:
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
            mf = min(take // 4, int(0.008 * SR))
            if mf > 0:
                seg[-mf:] *= np.linspace(1.0, 0.0, mf)[:, None]
            sfx_bus[i0 : i0 + take] += seg * gain
        return max(0.0, start_s)

    cue_log = []

    def cue(bar: float, offset_s: float, key: str, gain: float, desc: str, align_end: bool = False, max_dur: float | None = None):
        target = bar * t_bar + offset_s
        placed = place(key, target, gain=gain, align_end=align_end, max_dur=max_dur)
        cue_log.append({"t": round(target, 3), "placed": round(placed, 3), "sfx": key, "desc": desc})

    early = -2.0 / FPS
    # Cold-open 4-beat rapid shutter hits -> slam into title slate
    for i in range(4):
        cue(i * 0.25, 0.0, "tick", 0.56, f"Cold open beat {i+1}")
    cue(1.0, 0.0, "impact_punch", 0.88, "HUD Title Slate slam")
    cue(2.0, -0.03, "riser", 0.55, "Opening riser into EVIO vMix drop", align_end=True, max_dur=1.85)
    cue(2.0, 0.0, "impact_punch", 0.90, "EVIO live vMix 3-panel drop")
    cue(4.0, early, "whoosh_chop", 0.68, "Enter operator whip-pan cluster")
    for i in range(4):
        cue(4.0 + i * 0.5, 0.0, "swoosh_v2", 0.52, f"Whip-pan op {i+1}")
    # 2x2 QUAD MV tally switcher clicks
    cue(6.0, early, "whoosh_soft", 0.55, "Enter hybrid 2x2 QUAD MV")
    for q_i in range(4):
        cue(6.0 + q_i * 0.5, 0.0, "click", 0.64, f"QUAD MV tally -> CAM {q_i+1}")
    cue(8.0, early, "whoosh_soft", 0.54, "Shift to 2.39:1 Documentary reel")
    cue(9.0, 0.0, "toggle", 0.50, "Doc cut 2 (batik painting)")
    cue(9.5, 0.0, "toggle", 0.50, "Doc cut 3 (Javanese masks)")
    cue(10.0, early, "whoosh_chop", 0.56, "Enter cinema set BTS")
    cue(10.5, 0.0, "click", 0.55, "Cinema rig cut")
    cue(11.0, 0.0, "click", 0.55, "Monitor & poster diptych")
    cue(11.5, early, "swoosh_v2", 0.72, "Swiss Paper intertitle punch")
    cue(12.0, 0.0, "pop", 0.60, "ILM Balik Botolnya entry")
    cue(13.25, 0.0, "pop", 0.60, "Algoritma Scroll entry")
    cue(14.5, early, "whoosh_chop", 0.66, "3-panel 9:16 vertical triptych entry")
    cue(16.5, -0.03, "riser", 0.56, "Riser into M4HAKAL live stage video", align_end=True, max_dur=1.8)
    cue(16.5, 0.0, "impact_punch", 0.85, "M4HAKAL LOTM live stage drop")
    cue(17.25, early, "glitch", 0.42, "RGB split flash -> golden stage band")
    # 6 sharp 1-beat Bukanofficial camera shutter strobe hits
    for p_i in range(6):
        cue(18.0 + p_i * 0.25, 0.0, "tick", 0.62, f"Bukanofficial shutter strobe {p_i+1}")
    cue(19.5, early, "whoosh_soft", 0.62, "Dhanis Production UI entry")
    cue(19.5, 0.04, "glitch", 0.34, "Subtle tech cue on Dhanis UI")
    cue(20.5, -0.04, "riser", 0.64, "Riser into 3D Stage Rig climax", align_end=True, max_dur=1.85)
    cue(20.5, 0.0, "dramatic_hit", 0.78, "Climax: Live 3D Stage Rig reveal", max_dur=2.4)
    cue(22.0, early, "whoosh_chop", 0.52, "Collaborator proof wall snap")
    cue(22.75, 0.0, "impact_punch", 0.56, "Darkroom End Slate lock")

    mix = music + sfx_bus
    raw_pcm = np.clip(mix, -1.0, 1.0)
    pcm16 = (raw_pcm * 32767.0).astype("<i2")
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


def write_contact_sheet(mp4_path: Path, total_dur: float, t_bar: float) -> None:
    times = [
        0.55 * t_bar,   # 01 Cold open flash (Pedestal)
        1.55 * t_bar,   # 02 Sauvage/SLOY HUD Slate
        2.95 * t_bar,   # 03 EVIO 3-panel live vMix BTS video
        4.25 * t_bar,   # 04 Whip-pan Flow Media / Ace One
        5.25 * t_bar,   # 05 Whip-pan Native Radio ON AIR
        6.75 * t_bar,   # 06 Hybrid 2x2 QUAD MV (real video + photo)
        8.60 * t_bar,   # 07 Documentary wood carving 2.39:1
        10.72 * t_bar,  # 08 Izzul cinema rig + boom
        11.75 * t_bar,  # 09 Swiss Paper MOTION & VERTICAL
        12.55 * t_bar,  # 10 ILM video
        13.85 * t_bar,  # 11 Algoritma video
        15.40 * t_bar,  # 12 3-panel 9:16 Triptych w/ Wrap Lagi
        17.55 * t_bar,  # 13 M4HAKAL LOTM live concert video
        18.12 * t_bar,  # 14 Bukanofficial strobe (Bassist)
        19.95 * t_bar,  # 15 Dhanis Production UI
        23.45 * t_bar,  # 16 Darkroom End Slate
    ]
    thumbs = []
    with tempfile.TemporaryDirectory(prefix="cs_v23_") as tmp:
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
            dr.rectangle([6, 6, 86, 26], fill=(11, 10, 9))
            dr.text((12, 10), f"{ts:05.2f}s", fill=(245, 242, 235))
            thumbs.append(im)
    sheet = Image.new("RGB", (480 * 4, 270 * 4), (11, 10, 9))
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

    bpm, t_beat, t_bar, t0, cut_report = analyze_beat_grid(MUSIC_FILE)
    total_dur = 24.0 * t_bar  # exact 45.000s @ 128 BPM

    OUT_MP4.parent.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory(prefix="showreel_v23_build_") as tmp:
        tmp_dir = Path(tmp)
        html_segs = []
        ordered_files: list[Path] = []
        for idx, (kind, seg_id, bars) in enumerate(SEG_SPECS, start=1):
            dur = bars * t_bar
            dst = tmp_dir / f"{idx:02d}_{seg_id}.mp4"
            ordered_files.append(dst)
            if kind == "html":
                html_segs.append({"id": seg_id, "dur": dur, "out": str(dst)})
            elif kind == "evio_split":
                print(f"Building FFmpeg video: {seg_id} ({dur:.3f}s)")
                build_evio_split_segment(dst, dur)
            elif kind == "quad_hybrid":
                print(f"Building FFmpeg video: {seg_id} ({dur:.3f}s)")
                build_hybrid_quad_segment(dst, dur)
            elif kind == "doc_video":
                print(f"Building FFmpeg video: {seg_id} ({dur:.3f}s)")
                build_doc_letterbox_segment(dst, dur)
            elif kind == "video_ilm":
                print(f"Building FFmpeg video: {seg_id} ({dur:.3f}s)")
                build_single_video_segment(
                    ROOT / "public" / "media" / "reels" / "motion-ilm-balik-botol.mp4",
                    dst, 2.2, dur, "02A | ILM BALIK BOTOLNYA", speed=1.08, rgb_hit=True,
                )
            elif kind == "video_algo":
                print(f"Building FFmpeg video: {seg_id} ({dur:.3f}s)")
                build_single_video_segment(
                    ROOT / "public" / "media" / "reels" / "motion-algoritma-scroll.mp4",
                    dst, 2.8, dur, "02A | ALGORITMA SCROLL", speed=1.06, rgb_hit=False,
                )
            elif kind == "triptych":
                print(f"Building FFmpeg video: {seg_id} ({dur:.3f}s)")
                build_vertical_triptych_segment(dst, dur)
            elif kind == "concert_live":
                print(f"Building FFmpeg video: {seg_id} ({dur:.3f}s)")
                build_concert_live_segment(dst, dur)
            elif kind == "video_rig":
                print(f"Building FFmpeg video: {seg_id} ({dur:.3f}s)")
                build_single_video_segment(
                    STAGE_RIG_CLIP, dst, 0.0, dur, "04B | THREE.JS R188 | 3D STAGE RIG", speed=1.0, rgb_hit=True,
                )

        manifest_path = tmp_dir / "render_manifest.json"
        manifest_path.write_text(json.dumps({"fps": FPS, "segments": html_segs}, indent=2), encoding="utf-8")
        print(f"Rendering {len(html_segs)} deterministic HTML/GSAP VFX scenes...")
        run(["node", str(ROOT / "scripts" / "render_showreel_frames.mjs"), str(manifest_path)])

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
            "-maxrate", "2100k", "-bufsize", "4200k",
            "-r", str(FPS), "-pix_fmt", "yuv420p", "-an",
            str(silent_mp4),
        ])

        raw_wav = tmp_dir / "mix_raw.wav"
        build_audio_mix(t0, total_dur, t_beat, t_bar, raw_wav)

        gain_db = 0.0
        st_lufs = mo_lufs = -99.0
        st_peak = mo_peak = 0.0
        for attempt in range(4):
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

    write_contact_sheet(OUT_MP4, total_dur, t_bar)

    probe = run([
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels",
        "-of", "default=noprint_wrappers=1",
        str(OUT_MP4),
    ]).stdout.strip()
    size_mb = OUT_MP4.stat().st_size / (1024 * 1024)

    audition_points = [
        f"0:{(1.0 * t_bar):04.1f}  Cold-open 4-beat flash into Sauvage/SLOY HUD Slate slam",
        f"0:{(2.0 * t_bar):04.1f}  EVIO 3-panel live vMix BTS video drop (RGB split + impact)",
        f"0:{(6.0 * t_bar):04.1f}  Hybrid 2x2 QUAD MV (2 real MOV videos + 4 tally clicks)",
        f"0:{(16.5 * t_bar):04.1f}  M4HAKAL LOTM live concert video drop (riser + halation flash)",
        f"0:{(20.5 * t_bar):04.1f}  Climax: Live Three.js r188 3D Stage Rig reveal (dramatic hit)",
    ]
    credits_lines = [
        "MASTER SHOWREEL 2026 (v23) - CREDITS, LICENSES & AUDIO QA",
        "=========================================================",
        "",
        "MUSIC (CC-BY-4.0 - Cleared for Web Portfolio, YouTube, Social & Broadcast KP):",
        '  "Laserpack" by Kevin MacLeod (incompetech.com)',
        "  Licensed under Creative Commons: By Attribution 4.0 License",
        "  https://creativecommons.org/licenses/by/4.0/",
        "  Source: https://incompetech.com/music/royalty-free/mp3-royaltyfree/Laserpack.mp3",
        f"  Measured BPM: {bpm:.2f} | Groove Start Offset t0: {t0:.3f}s | Reel Duration: {total_dur:.2f}s (24 bars)",
        "",
        "SOUND EFFECTS (Bundled CC0 1.0 Public Domain):",
    ]
    for key, (rel, url) in SFX_MAP.items():
        credits_lines.append(f"  - {key}: {rel} ({url}) [CC0 1.0]")
    credits_lines += [
        "",
        "EXTERNAL YOUTUBE & BEHANCE EDITING / VFX REFERENCES:",
        "  1. Elliott Sauvage - 2026 DIRECTOR'S SHOWREEL (1:01) | https://www.youtube.com/watch?v=PiPiv2ik9bU",
        "  2. Dylan Moron - 2026 Filmmaking Showreel (1:04) | https://www.youtube.com/watch?v=ocaIA4Pvup4",
        "  3. Buff Motion - Showeel 2025 (0:50) | https://www.youtube.com/watch?v=gQldOO6KiU8",
        "  4. Luis Ferreira - Creative Tech Showreel 2025 (1:40) | https://www.youtube.com/watch?v=st1D5cRfu7A",
        "  5. Alpha Seven Asia - Showreel 2026 (1:03) | https://www.youtube.com/watch?v=XupeqEHn_jM",
        "  6. SLOY DESIGN - SLOY SHOWREEL 2026 (Behance) | https://www.behance.net/gallery/252174653/SLOY-SHOWREEL-2026",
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
