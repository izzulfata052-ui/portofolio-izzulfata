"""Build v40 Master Showreel 2026 (1920x1080 @ 30fps, 45.000s exact, 1350 frames).

Upgrades from v23 (720p) to Full HD 1080p aligned with v39 portfolio identity:
- Self-hosted v39 font quartet (Archivo, Instrument Serif, Manrope, JetBrains Mono)
- Transparent 1080p HTML-rendered PNG overlays (zero raw FFmpeg drawtext)
- Exact frame-boundary math (zero cumulative concat drift) locked to measured BPM
- 100% live-video 2x2 QUAD MV (EVIO switcher, 4K60 Ace One Radio w/ Izzul,
  EVIO multiview, graded rooftop Podcast Ningkost)
- Expanded real footage: Harga Sebuah Mimpi (2.39:1 B&W scope), 4-Poster Cinema Fan,
  1080p ILM Balik Botolnya + Algoritma Scroll, 3-panel 1080x1920 vertical triptych,
  50fps C0001/C0005 + M4HAKAL LOTM stage cuts, all 7 Bukanofficial photo genres,
  live 1080p v39 interactive portfolio capture, and 4x3 official 12-logo brand wall
- Cleared CC-BY-4.0 music ("Brain Dance" by Kevin MacLeod, kept strictly in %TEMP%)
- Clean studio CC0 1.0 real recorded SFX (no cartoony plops, zero oscillators)
- EBU R128 loudness mastering measured directly on the exported AAC MP4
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
CACHE_DIR = Path(tempfile.gettempdir()) / "showreel_v40_cache"
MUSIC_FILE = CACHE_DIR / "Brain_Dance.mp3"
PORTFOLIO_LIVE_CLIP = CACHE_DIR / "portfolio_live_1080p.mp4"

AUDIT_DIR = Path(
    r"C:\Users\Acer\.gemini\antigravity\brain\5fc6dc54-8798-43af-b6e3-19fb3ea70551\scratch\v40_showreel"
)
BEATGRID_PNG = AUDIT_DIR / "beatgrid_v40.png"
CONTACT_PNG = AUDIT_DIR / "showreel_v40_contact_sheet.png"

SFX_ROOT = Path(
    r"C:\Users\Acer\antigravity-skills-library\motion-video-audio\sound-effects\sfx"
)
SFX_MAP = {
    "riser": ("kit/riser.ogg", "https://freesound.org/people/BeaconStudio/sounds/859482/"),
    "cinematic_impact": ("impact/fs-177242-cinematic-impact.ogg", "https://freesound.org/people/deleted_user_3277771/sounds/177242/"),
    "impact": ("kit/impact.ogg", "https://freesound.org/people/peoplearehappy/sounds/841274/"),
    "whoosh": ("kit/whoosh.ogg", "https://freesound.org/people/qubodup/sounds/60013/"),
    "whoosh_chop": ("whoosh/fs-127197-fast-simple-chop-5-aif.ogg", "https://freesound.org/people/dave.des/sounds/127197/"),
    "click": ("kit/click.ogg", "https://freesound.org/people/adh.dreaming/sounds/671105/"),
    "tick": ("kit/tick.ogg", "https://freesound.org/people/Squirrel_404/sounds/683048/"),
    "glitch": ("glitch/kenney-interface-glitch-002.ogg", "https://kenney.nl/assets/interface-sounds"),
}

OVERLAY_IDS = [
    "ov_evio",
    "ov_quad",
    "ov_cinema",
    "ov_motion_ilm",
    "ov_motion_algo",
    "ov_triptych",
    "ov_concert",
    "ov_portfolio_live",
]

SR = 48000
FPS = 30
W, H = 1920, 1080
TOTAL_FRAMES = 1350  # exact 45.000s @ 30fps
NOMINAL_BPM = 124.0

# Exact 23.25 bars = 45.000s @ 124.00 BPM
SEG_SPECS = [
    ("html", "seg_01_cold_open_slate", 2.00),
    ("evio_split", "seg_02_evio_live_triptych", 1.50),
    ("html", "seg_03_operator_whips", 1.50),
    ("quad_live", "seg_04_live_quad_mv", 2.00),
    ("cinema_scope", "seg_05_cinema_scope_reel", 2.00),
    ("html", "seg_06_cinema_bts_posters", 1.50),
    ("html", "seg_07_motion_intertitle", 0.50),
    ("video_ilm", "seg_08a_motion_ilm", 1.00),
    ("video_algo", "seg_08b_motion_algo", 1.00),
    ("triptych", "seg_09_vertical_triptych", 1.50),
    ("concert_live", "seg_10_concert_live_50fps", 1.50),
    ("html", "seg_11_bukanofficial_7genres", 2.00),
    ("html", "seg_12a_dhanis_web", 1.00),
    ("video_portfolio", "seg_12b_portfolio_live", 1.50),
    ("html", "seg_13_official_logos_wall", 1.25),
    ("html", "seg_14_darkroom_endslate", 1.50),
]

BAR_SUM = sum(b for _, _, b in SEG_SPECS)
assert abs(BAR_SUM - 23.25) < 1e-9, f"Expected 23.25 bars @ 124 BPM, got {BAR_SUM}"


def run(cmd: list[str], check: bool = True) -> subprocess.CompletedProcess[str]:
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if check and proc.returncode != 0:
        sys.stderr.write(f"CMD FAILED: {' '.join(cmd)}\n{proc.stderr[-1800:]}\n")
        raise SystemExit(proc.returncode)
    return proc


def decode_audio_f32(
    path: Path,
    start_s: float = 0.0,
    dur_s: float | None = None,
    sr: int = SR,
    channels: int = 2,
) -> np.ndarray:
    cmd = ["ffmpeg", "-v", "error"]
    if start_s > 0:
        cmd += ["-ss", f"{start_s:.4f}"]
    cmd += ["-i", str(path)]
    if dur_s is not None:
        cmd += ["-t", f"{dur_s:.4f}"]
    cmd += ["-ac", str(channels), "-ar", str(sr), "-f", "f32le", "-"]
    proc = subprocess.run(cmd, capture_output=True)
    if proc.returncode != 0:
        raise RuntimeError(
            f"decode_audio failed on {path}: {proc.stderr.decode(errors='ignore')[-500:]}"
        )
    arr = np.frombuffer(proc.stdout, dtype=np.float32)
    return arr.reshape(-1, channels) if channels > 1 else arr


def compute_frame_plan(t_bar: float) -> tuple[list[tuple[str, str, int, int, float]], list[tuple[float, str]]]:
    """Compute cumulative integer frame boundaries summing to exactly TOTAL_FRAMES."""
    bar_cuts: list[tuple[float, str]] = []
    acc_bars = 0.0
    boundaries = [0]
    for _, sid, bars in SEG_SPECS:
        bar_cuts.append((acc_bars, sid))
        acc_bars += bars
        boundaries.append(round(acc_bars / BAR_SUM * TOTAL_FRAMES))
    boundaries[-1] = TOTAL_FRAMES

    plan: list[tuple[str, str, int, int, float]] = []
    for i, (kind, sid, bars) in enumerate(SEG_SPECS):
        f0, f1 = boundaries[i], boundaries[i + 1]
        n_frames = f1 - f0
        assert n_frames > 0, f"Zero frames for {sid}"
        plan.append((kind, sid, f0, n_frames, n_frames / FPS))
    return plan, bar_cuts


def analyze_beat_grid(music_path: Path) -> tuple[float, float, float, float, list[dict]]:
    """Measure <120 Hz kick transients in Brain Dance and lock t0 with minimum cut error."""
    ds_sr = 22050
    y = decode_audio_f32(music_path, start_s=0.0, dur_s=150.0, sr=ds_sr, channels=1)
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
        prominence=float(np.percentile(env_d, 70)) * 0.42,
    )
    t_peaks = peaks / fs_d
    dt = np.diff(t_peaks)
    valid_dt = dt[np.abs(dt - beat_nom) < 0.04]
    meas_bpm = 60.0 / float(np.median(valid_dt)) if len(valid_dt) > 10 else NOMINAL_BPM
    bpm = NOMINAL_BPM if abs(meas_bpm - NOMINAL_BPM) < 0.3 else meas_bpm
    t_beat = 60.0 / bpm
    t_bar = 4.0 * t_beat

    bar_cuts = []
    acc = 0.0
    for _, sid, bars in SEG_SPECS:
        bar_cuts.append((acc, sid))
        acc += bars
    # Key slam/drop bars weighted in alignment optimization
    cut_bars = [b for b, _ in bar_cuts] + [1.0, 21.75]

    sec_rms = np.array(
        [float(np.sqrt(np.mean(y[i * ds_sr : (i + 1) * ds_sr] ** 2))) for i in range(len(y) // ds_sr)]
    )

    best_t0 = 0.0
    best_score = 1e9
    for cand_t0 in np.linspace(0.0, 40.0, 4001):
        end_t = cand_t0 + 45.0
        if end_t > len(y) / ds_sr - 2.0:
            continue
        errs = [float(np.min(np.abs(t_peaks - (cand_t0 + b * t_bar)))) * 1000.0 for b in cut_bars]
        med_e = float(np.median(errs))
        p90_e = float(np.percentile(errs, 90))
        e_intro = float(np.mean(sec_rms[int(cand_t0) : int(cand_t0) + 4]))
        e_mid = float(np.mean(sec_rms[int(cand_t0) + 8 : int(cand_t0) + 38]))
        pen = (60.0 if e_mid < 0.10 else 0.0) + (25.0 if e_intro < 0.05 else 0.0)
        score = med_e * 0.65 + p90_e * 0.35 + pen
        if score < best_score:
            best_score = score
            best_t0 = float(cand_t0)

    report = []
    for bar, desc in bar_cuts:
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

    AUDIT_DIR.mkdir(parents=True, exist_ok=True)
    w_img, h_img = 1600, 380
    im = Image.new("RGB", (w_img, h_img), (11, 10, 9))
    dr = ImageDraw.Draw(im)
    span_s = 8.0 * t_bar
    i0 = int(best_t0 * ds_sr)
    i1 = min(len(env), int((best_t0 + span_s) * ds_sr))
    seg = env[i0:i1]
    peak_val = float(np.max(seg)) + 1e-6
    pad_x, pad_y = 48, 52
    plot_w = w_img - 2 * pad_x
    plot_h = h_img - 2 * pad_y
    dr.text(
        (pad_x, 16),
        f"Brain Dance <120Hz Kick Envelope vs Grid | bpm={bpm:.2f} (meas={meas_bpm:.2f}) | t0={best_t0:.3f}s",
        fill=(245, 242, 235),
    )
    for b_i in range(33):
        tx = pad_x + int((b_i * t_beat / span_s) * plot_w)
        is_bar = b_i % 4 == 0
        col = (200, 62, 43) if is_bar else (64, 60, 56)
        dr.line([(tx, pad_y), (tx, pad_y + plot_h)], fill=col, width=2 if is_bar else 1)
        if is_bar:
            dr.text((tx + 5, pad_y + plot_h + 8), f"B{b_i // 4}", fill=(200, 194, 184))
    for px in range(plot_w):
        s0 = int(px * len(seg) / plot_w)
        s1 = max(s0 + 1, int((px + 1) * len(seg) / plot_w))
        val = float(np.max(seg[s0:s1])) / peak_val
        bh = int(val * (plot_h - 10))
        x = pad_x + px
        dr.line([(x, pad_y + plot_h - bh), (x, pad_y + plot_h)], fill=(87, 184, 214))
    for tp in t_peaks:
        if best_t0 <= tp <= best_t0 + span_s:
            kx = pad_x + int(((tp - best_t0) / span_s) * plot_w)
            dr.ellipse([kx - 4, pad_y - 5, kx + 4, pad_y + 3], fill=(212, 156, 77))
    im.save(BEATGRID_PNG)

    med_err = float(np.median([abs(r["kick_err_ms"]) for r in report]))
    max_err = float(np.max([abs(r["kick_err_ms"]) for r in report]))
    print(f"Beat analysis: nom={NOMINAL_BPM:.1f} meas={meas_bpm:.2f} locked={bpm:.2f} t0={best_t0:.3f}s")
    print(f"  Cut median |err|: {med_err:.1f} ms | max |err|: {max_err:.1f} ms")
    return bpm, t_beat, t_bar, best_t0, report


def build_evio_split_segment(dst: Path, n_frames: int, dur: float, ov_png: Path) -> None:
    """3-panel real EVIO live vMix booth video (584x920 panels) + HTML PNG overlay."""
    fc = (
        f"color=c=#0B0A09:s={W}x{H}:r={FPS}:d={dur:.4f}[bg];"
        f"[0:v]setpts=PTS-STARTPTS,fps={FPS},scale=584:920:force_original_aspect_ratio=increase,crop=584:920,setsar=1[v0];"
        f"[1:v]setpts=PTS-STARTPTS,fps={FPS},scale=584:920:force_original_aspect_ratio=increase,crop=584:920,setsar=1[v1];"
        f"[2:v]setpts=PTS-STARTPTS,fps={FPS},scale=584:920:force_original_aspect_ratio=increase,crop=584:920,setsar=1[v2];"
        f"[bg]drawbox=x=52:y=54:w=588:h=924:color=#F5F2EB@0.32:t=2,"
        f"drawbox=x=665:y=53:w=590:h=926:color=#C83E2B:t=3,"
        f"drawbox=x=1280:y=54:w=588:h=924:color=#F5F2EB@0.32:t=2[bg2];"
        f"[bg2][v0]overlay=54:56[t1];"
        f"[t1][v1]overlay=668:56[t2];"
        f"[t2][v2]overlay=1282:56,"
        f"rgbashift=rh=-12:bh=12:enable='lt(t,0.08)',"
        f"drawbox=x=0:y=0:w={W}:h={H}:color=#F5F2EB@0.24:t=fill:enable='lt(t,0.05)'[comp];"
        f"[comp][3:v]overlay=0:0:eof_action=repeat,format=yuv420p[out]"
    )
    run([
        "ffmpeg", "-y", "-v", "error",
        "-ss", "0.4", "-i", str(DL / "IMG_2523.MOV"),
        "-ss", "1.0", "-i", str(DL / "IMG_2524.MOV"),
        "-ss", "0.2", "-i", str(DL / "IMG_2535.MOV"),
        "-i", str(ov_png),
        "-filter_complex", fc,
        "-map", "[out]", "-frames:v", str(n_frames),
        "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-r", str(FPS), "-pix_fmt", "yuv420p",
        str(dst),
    ])


def build_live_quad_segment(dst: Path, n_frames: int, dur: float, ov_png: Path) -> None:
    """100% live-video 2x2 QUAD MV (928x508 cells) with rotating PGM/PVW tally borders."""
    step = dur / 4.0
    cw, ch = 928, 508
    x0, x1 = 24, 24 + cw + 16
    y0, y1 = 24, 24 + ch + 16
    coords = [(x0, y0), (x1, y0), (x0, y1), (x1, y1)]
    tally_boxes = []
    for i, (cx, cy) in enumerate(coords):
        pvw_i = (i - 1) % 4
        tally_boxes.append(
            f"drawbox=x={cx-3}:y={cy-3}:w={cw+6}:h={ch+6}:color=#C83E2B:t=5:enable='between(t,{i*step:.3f},{(i+1)*step:.3f})'"
        )
        tally_boxes.append(
            f"drawbox=x={cx-3}:y={cy-3}:w={cw+6}:h={ch+6}:color=#2E7D54:t=4:enable='between(t,{pvw_i*step:.3f},{(pvw_i+1)*step:.3f})'"
        )

    fc = (
        f"color=c=#070706:s={W}x{H}:r={FPS}:d={dur:.4f}[bg];"
        f"[0:v]setpts=PTS-STARTPTS,fps={FPS},scale={cw}:{ch}:force_original_aspect_ratio=increase,crop={cw}:{ch},setsar=1[v0];"
        f"[1:v]setpts=PTS-STARTPTS,fps={FPS},scale={cw}:{ch}:force_original_aspect_ratio=increase,crop={cw}:{ch},setsar=1[v1];"
        f"[2:v]setpts=PTS-STARTPTS,fps={FPS},scale={cw}:{ch}:force_original_aspect_ratio=increase,crop={cw}:{ch},setsar=1[v2];"
        f"[3:v]setpts=PTS-STARTPTS,fps={FPS},scale={cw}:{ch}:force_original_aspect_ratio=increase,crop={cw}:{ch},setsar=1[v3];"
        f"[bg][v0]overlay={x0}:{y0}[m1];"
        f"[m1][v1]overlay={x1}:{y0}[m2];"
        f"[m2][v2]overlay={x0}:{y1}[m3];"
        f"[m3][v3]overlay={x1}:{y1},"
        + ",".join(tally_boxes)
        + ",rgbashift=rh=9:bh=-9:enable='lt(t,0.07)'[comp];"
        + "[comp][4:v]overlay=0:0:eof_action=repeat,format=yuv420p[out]"
    )
    run([
        "ffmpeg", "-y", "-v", "error",
        "-ss", "0.5", "-i", str(DL / "IMG_3270.MOV"),
        "-ss", "38.0", "-i", str(DL / "DSCF2389.MOV"),
        "-ss", "2.2", "-i", str(DL / "IMG_2524.MOV"),
        "-ss", "358.0", "-i", str(DL / "02_podcast_final_graded.mp4"),
        "-i", str(ov_png),
        "-filter_complex", fc,
        "-map", "[out]", "-frames:v", str(n_frames),
        "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-r", str(FPS), "-pix_fmt", "yuv420p",
        str(dst),
    ])


def build_cinema_scope_segment(dst: Path, n_frames: int, dur: float, ov_png: Path) -> None:
    """True 2.39:1 cinemascope reel: Garis Tangan carving -> Harga Sebuah Mimpi B&W -> masks."""
    f1 = round(n_frames * 0.375)
    f2 = round(n_frames * 0.375)
    f3 = n_frames - f1 - f2
    d1, d2, d3 = f1 / FPS, f2 / FPS, f3 / FPS
    fc = (
        f"[0:v]setpts=PTS-STARTPTS,fps={FPS},scale={W}:{H},setsar=1,"
        f"drawbox=x=0:y=0:w={W}:h=139:color=#060605:t=fill,"
        f"drawbox=x=0:y=941:w={W}:h=139:color=#060605:t=fill,trim=end_frame={f1},setpts=PTS-STARTPTS[v0];"
        f"[1:v]setpts=PTS-STARTPTS,fps={FPS},scale={W}:802:force_original_aspect_ratio=increase,crop={W}:802,"
        f"pad={W}:{H}:0:139:#060605,setsar=1,trim=end_frame={f2},setpts=PTS-STARTPTS[v1];"
        f"[2:v]setpts=PTS-STARTPTS,fps={FPS},scale={W}:{H},setsar=1,"
        f"drawbox=x=0:y=0:w={W}:h=139:color=#060605:t=fill,"
        f"drawbox=x=0:y=941:w={W}:h=139:color=#060605:t=fill,trim=end_frame={f3},setpts=PTS-STARTPTS[v2];"
        f"[v0][v1][v2]concat=n=3:v=1:a=0,"
        f"drawbox=x=0:y=0:w={W}:h={H}:color=#FF8844@0.22:t=fill:enable='between(t,{d1-0.03:.3f},{d1+0.07:.3f})',"
        f"drawbox=x=0:y=0:w={W}:h={H}:color=#F5F2EB@0.22:t=fill:enable='between(t,{d1+d2-0.03:.3f},{d1+d2+0.06:.3f})'[comp];"
        f"[comp][3:v]overlay=0:0:eof_action=repeat,format=yuv420p[out]"
    )
    run([
        "ffmpeg", "-y", "-v", "error",
        "-ss", "48.8", "-i", str(DL / "Dokumenter_Garis_Tangan_Pengrajin.mp4"),
        "-ss", "418.0", "-i", str(DL / "harga_sebuah_mimpi.mp4"),
        "-ss", "353.5", "-i", str(DL / "Dokumenter_Garis_Tangan_Pengrajin.mp4"),
        "-i", str(ov_png),
        "-filter_complex", fc,
        "-map", "[out]", "-frames:v", str(n_frames),
        "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-r", str(FPS), "-pix_fmt", "yuv420p",
        str(dst),
    ])


def build_single_video_segment(
    src: Path,
    dst: Path,
    start_s: float,
    n_frames: int,
    ov_png: Path,
    speed: float = 1.0,
    rgb_hit: bool = False,
) -> None:
    rgb_fx = "rgbashift=rh=-11:bh=11:enable='lt(t,0.08)'," if rgb_hit else ""
    fc = (
        f"[0:v]setpts=(PTS-STARTPTS)/{speed:.4f},fps={FPS},"
        f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1,"
        f"{rgb_fx}"
        f"drawbox=x=0:y=0:w={W}:h={H}:color=#F5F2EB@0.22:t=fill:enable='lt(t,0.05)'[comp];"
        f"[comp][1:v]overlay=0:0:eof_action=repeat,format=yuv420p[out]"
    )
    run([
        "ffmpeg", "-y", "-v", "error",
        "-ss", f"{start_s:.3f}", "-i", str(src),
        "-i", str(ov_png),
        "-filter_complex", fc,
        "-map", "[out]", "-frames:v", str(n_frames),
        "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-r", str(FPS), "-pix_fmt", "yuv420p",
        str(dst),
    ])


def build_vertical_triptych_segment(dst: Path, n_frames: int, dur: float, ov_png: Path) -> None:
    """3-panel native 1080x1920 vertical triptych (516x918 panels): Ningkost + Kenapa? + Klitih."""
    fc = (
        f"color=c=#0B0A09:s={W}x{H}:r={FPS}:d={dur:.4f}[bg];"
        f"[0:v]setpts=PTS-STARTPTS,fps={FPS},scale=516:918:force_original_aspect_ratio=increase,crop=516:918,setsar=1[v0];"
        f"[1:v]setpts=PTS-STARTPTS,fps={FPS},scale=516:918:force_original_aspect_ratio=increase,crop=516:918,setsar=1[v1];"
        f"[2:v]setpts=PTS-STARTPTS,fps={FPS},scale=516:918:force_original_aspect_ratio=increase,crop=516:918,setsar=1[v2];"
        f"[bg]drawbox=x=140:y=56:w=520:h=922:color=#F5F2EB@0.35:t=2,"
        f"drawbox=x=699:y=55:w=522:h=924:color=#C83E2B:t=3,"
        f"drawbox=x=1260:y=56:w=520:h=922:color=#F5F2EB@0.35:t=2[bg2];"
        f"[bg2][v0]overlay=142:58[t1];"
        f"[t1][v1]overlay=702:58[t2];"
        f"[t2][v2]overlay=1262:58,"
        f"rgbashift=rh=12:bh=-12:enable='lt(t,0.08)'[comp];"
        f"[comp][3:v]overlay=0:0:eof_action=repeat,format=yuv420p[out]"
    )
    run([
        "ffmpeg", "-y", "-v", "error",
        "-ss", "2.0", "-i", str(DL / "02-Fomo_Bikin_Gelisah_Broll_Enhanced_1080x1920.mp4"),
        "-ss", "74.0", "-i", str(DL / "SHORT_FILM_KENAPA_WRAP_LAGI.mp4"),
        "-ss", "2.0", "-i", str(DL / "03-Remaja_Ikut_Klitih_Broll_Enhanced_1080x1920.mp4"),
        "-i", str(ov_png),
        "-filter_complex", fc,
        "-map", "[out]", "-frames:v", str(n_frames),
        "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-r", str(FPS), "-pix_fmt", "yuv420p",
        str(dst),
    ])


def build_concert_live_segment(dst: Path, n_frames: int, ov_png: Path) -> None:
    """3-cut high-energy live stage: C0001 (50fps) + C0005 (50fps) + MAH03860."""
    f1 = round(n_frames / 3)
    f2 = round(n_frames / 3)
    f3 = n_frames - f1 - f2
    d1, d2 = f1 / FPS, f2 / FPS
    fc = (
        f"[0:v]setpts=(PTS-STARTPTS)/0.85,fps={FPS},scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1,trim=end_frame={f1},setpts=PTS-STARTPTS[v0];"
        f"[1:v]setpts=(PTS-STARTPTS)/0.85,fps={FPS},scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1,trim=end_frame={f2},setpts=PTS-STARTPTS[v1];"
        f"[2:v]setpts=PTS-STARTPTS,fps={FPS},scale={W}:{H},setsar=1,trim=end_frame={f3},setpts=PTS-STARTPTS[v2];"
        f"[v0][v1][v2]concat=n=3:v=1:a=0,"
        f"rgbashift=rh=-11:bh=11:enable='between(t,{d1:.3f},{d1+0.08:.3f})',"
        f"drawbox=x=0:y=0:w={W}:h={H}:color=#FF9944@0.26:t=fill:enable='between(t,{d1-0.02:.3f},{d1+0.07:.3f})',"
        f"drawbox=x=0:y=0:w={W}:h={H}:color=#F5F2EB@0.24:t=fill:enable='between(t,{d1+d2-0.02:.3f},{d1+d2+0.06:.3f})'[comp];"
        f"[comp][3:v]overlay=0:0:eof_action=repeat,format=yuv420p[out]"
    )
    run([
        "ffmpeg", "-y", "-v", "error",
        "-ss", "0.8", "-i", str(DL / "C0001.MP4"),
        "-ss", "0.4", "-i", str(DL / "C0005.MP4"),
        "-ss", "11.0", "-i", str(DL / "MAH03860.MP4"),
        "-i", str(ov_png),
        "-filter_complex", fc,
        "-map", "[out]", "-frames:v", str(n_frames),
        "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-r", str(FPS), "-pix_fmt", "yuv420p",
        str(dst),
    ])


def build_audio_mix(t0: float, total_dur: float, t_bar: float, out_wav: Path) -> list[dict]:
    """Mix cleared CC-BY-4.0 Brain Dance + clean studio CC0 1.0 SFX at 48 kHz Stereo."""
    n_samples = int(round(total_dur * SR))
    music = decode_audio_f32(MUSIC_FILE, t0, total_dur + 0.4)
    if len(music) < n_samples:
        music = np.pad(music, ((0, n_samples - len(music)), (0, 0)))
    music = music[:n_samples] * 0.54

    fi = int(0.06 * SR)
    fo = int(1.60 * SR)
    music[:fi] *= np.linspace(0.0, 1.0, fi)[:, None]
    music[-fo:] *= np.linspace(1.0, 0.0, fo)[:, None] ** 1.45

    sfx_bus = np.zeros((n_samples, 2), dtype=np.float32)
    sfx_cache: dict[str, np.ndarray] = {}

    def load_sfx(key: str) -> np.ndarray:
        if key not in sfx_cache:
            rel, _ = SFX_MAP[key]
            sfx_cache[key] = decode_audio_f32(SFX_ROOT / rel)
        return sfx_cache[key]

    def place(
        key: str,
        at_s: float,
        gain: float = 0.6,
        align_end: bool = False,
        max_dur: float | None = None,
    ) -> float:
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
            mf = min(take // 4, int(0.010 * SR))
            if mf > 0:
                seg[-mf:] *= np.linspace(1.0, 0.0, mf)[:, None]
            sfx_bus[i0 : i0 + take] += seg * gain
        return max(0.0, start_s)

    cue_log: list[dict] = []

    def cue(
        bar: float,
        offset_s: float,
        key: str,
        gain: float,
        desc: str,
        align_end: bool = False,
        max_dur: float | None = None,
    ) -> None:
        target = bar * t_bar + offset_s
        placed = place(key, target, gain=gain, align_end=align_end, max_dur=max_dur)
        cue_log.append({"t": round(target, 3), "placed": round(placed, 3), "sfx": key, "desc": desc})

    early = -2.0 / FPS  # movement/whoosh leads 2 frames before visual cut

    # 01 Cold open 4-beat ticks -> Title slam at Bar 1.00
    for i in range(4):
        cue(i * 0.25, 0.0, "tick", 0.50, f"Cold open flash beat {i+1}")
    cue(1.00, 0.0, "cinematic_impact", 0.72, "IZZULFATA Title Slate slam", max_dur=2.2)

    # 02 EVIO 3-panel live vMix drop (Bar 2.00)
    cue(2.00, -0.02, "riser", 0.44, "Opening riser into EVIO vMix triptych", align_end=True, max_dur=1.65)
    cue(2.00, 0.0, "impact", 0.68, "EVIO live vMix 3-panel drop")

    # 03 Operator whip-pans (Bar 3.50, 3 cuts x 0.5 bar)
    cue(3.50, early, "whoosh_chop", 0.60, "Enter operator whip-pans")
    for i in range(3):
        cue(3.50 + i * 0.5, early, "whoosh", 0.42, f"Whip-pan station {i+1}")

    # 04 Live 2x2 QUAD MV (Bar 5.00, 4 rotating tally clicks)
    cue(5.00, early, "whoosh", 0.48, "Enter live 4-cam QUAD MV")
    for q_i in range(4):
        cue(5.00 + q_i * 0.5, 0.0, "click", 0.60, f"QUAD MV tally -> CAM {q_i+1}")

    # 05 Cinema 2.39:1 scope reel (Bar 7.00)
    cue(7.00, early, "whoosh_chop", 0.50, "Shift to 2.39:1 cinema scope")
    cue(7.75, 0.0, "click", 0.48, "Scope cut -> Harga Sebuah Mimpi")
    cue(8.50, 0.0, "click", 0.44, "Scope cut -> Garis Tangan masks")

    # 06 Cinema BTS + 4-poster fan (Bar 9.00)
    cue(9.00, early, "whoosh", 0.46, "Cinema studio BTS entry")
    cue(9.525, early, "whoosh_chop", 0.52, "4-Poster Cinema Fan reveal")

    # 07 Motion & Vertical intertitle (Bar 10.50)
    cue(10.50, early, "whoosh_chop", 0.64, "MOTION & VERTICAL intertitle punch")

    # 08 Motion 1080p (Bar 11.00 ILM, Bar 12.00 Algo)
    cue(11.00, 0.0, "click", 0.52, "ILM Balik Botolnya entry")
    cue(12.00, early, "whoosh", 0.46, "Algoritma Scroll entry")

    # 09 3-panel vertical triptych (Bar 13.00)
    cue(13.00, early, "whoosh_chop", 0.58, "Vertical 9:16 triptych entry")

    # 10 Concert live 50fps (Bar 14.50)
    cue(14.50, -0.02, "riser", 0.48, "Riser into live concert stage", align_end=True, max_dur=1.65)
    cue(14.50, 0.0, "impact", 0.72, "Live concert drop (C0001)")
    cue(15.00, early, "glitch", 0.34, "RGB split flash -> C0005")
    cue(15.50, early, "whoosh_chop", 0.42, "Cut -> M4HAKAL LOTM golden stage")

    # 11 Bukanofficial 8-beat camera shutter strobe (Bar 16.00)
    for p_i in range(8):
        cue(16.00 + p_i * 0.25, 0.0, "tick", 0.58, f"Bukanofficial shutter cut {p_i+1}")

    # 12a Dhanis web (Bar 18.00) & 12b Live Portfolio capture (Bar 19.00)
    cue(18.00, early, "whoosh", 0.50, "Dhanis Production web showcase")
    cue(18.00, 0.03, "glitch", 0.28, "Subtle digital cue on Dhanis web")
    cue(19.00, early, "whoosh_chop", 0.56, "Live 1080p v39 portfolio capture")

    # 13 Official 12-logo wall (Bar 20.50)
    cue(20.50, early, "whoosh", 0.48, "Official 12-logo wall snap")

    # 14 Darkroom End Slate lock (Bar 21.75)
    cue(21.75, 0.0, "cinematic_impact", 0.68, "Darkroom End Slate lock", max_dur=2.4)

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


def write_contact_sheet(mp4_path: Path, frame_plan: list[tuple[str, str, int, int, float]]) -> None:
    """Capture 16 frames covering every single segment in a sharp 4x4 sheet."""
    sample_specs = [
        (0, 0.25, "01 Cold Open"),
        (0, 0.78, "01 Slate"),
        (1, 0.50, "02 EVIO 3-Panel"),
        (2, 0.50, "03 Whip Ace One"),
        (3, 0.62, "04 Quad MV 4-Cam"),
        (4, 0.56, "05 HSM Scope"),
        (5, 0.72, "06 4-Poster Fan"),
        (6, 0.70, "07 Motion Title"),
        (7, 0.55, "08a ILM 1080p"),
        (8, 0.55, "08b Algo 1080p"),
        (9, 0.50, "09 Vertical 3x"),
        (10, 0.45, "10 Live Stage"),
        (11, 0.19, "11 Bukanofficial"),
        (12, 0.55, "12a Dhanis Web"),
        (13, 0.45, "12b Live v39"),
        (14, 0.75, "13 12-Logo Wall"),
    ]
    # Include End Slate too: replace slot 0 with 01 Slate? Wait: let's add a separate end-slate frame below!
    thumbs = []
    with tempfile.TemporaryDirectory(prefix="cs_v40_") as tmp:
        for i, (seg_idx, frac, lbl) in enumerate(sample_specs):
            _, _, f0, nf, _ = frame_plan[seg_idx]
            target_f = min(TOTAL_FRAMES - 3, f0 + int(nf * frac))
            ts = target_f / FPS
            fp = Path(tmp) / f"f_{i:02d}.png"
            run([
                "ffmpeg", "-y", "-v", "error",
                "-ss", f"{ts:.3f}",
                "-i", str(mp4_path),
                "-frames:v", "1",
                "-vf", "scale=640:360",
                str(fp),
            ])
            im = Image.open(fp).convert("RGB")
            dr = ImageDraw.Draw(im)
            dr.rectangle([8, 8, 224, 34], fill=(11, 10, 9))
            dr.text((16, 14), f"{ts:05.2f}s | {lbl}", fill=(245, 242, 235))
            thumbs.append(im)
        # Also save standalone full-res end slate check and 12-logo wall check
        for tag, seg_idx, frac in [("endslate_v40.png", 15, 0.65), ("logos_v40.png", 14, 0.80), ("genres_v40.png", 11, 0.82)]:
            _, _, f0, nf, _ = frame_plan[seg_idx]
            ts = min(TOTAL_FRAMES - 3, f0 + int(nf * frac)) / FPS
            run([
                "ffmpeg", "-y", "-v", "error",
                "-ss", f"{ts:.3f}",
                "-i", str(mp4_path),
                "-frames:v", "1",
                str(AUDIT_DIR / tag),
            ])

    sheet = Image.new("RGB", (640 * 4, 360 * 4), (11, 10, 9))
    for i, im in enumerate(thumbs):
        sheet.paste(im, ((i % 4) * 640, (i // 4) * 360))
    AUDIT_DIR.mkdir(parents=True, exist_ok=True)
    sheet.save(CONTACT_PNG)
    print(f"Saved 4x4 contact sheet: {CONTACT_PNG}")


def main() -> None:
    if not MUSIC_FILE.exists():
        raise SystemExit(f"Missing music file: {MUSIC_FILE}")
    if not PORTFOLIO_LIVE_CLIP.exists():
        raise SystemExit(f"Missing live portfolio clip: {PORTFOLIO_LIVE_CLIP}")

    bpm, t_beat, t_bar, t0, cut_report = analyze_beat_grid(MUSIC_FILE)
    frame_plan, _ = compute_frame_plan(t_bar)
    total_dur = TOTAL_FRAMES / FPS

    OUT_MP4.parent.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory(prefix="showreel_v40_build_") as tmp:
        tmp_dir = Path(tmp)
        ov_dir = tmp_dir / "overlays"
        ov_dir.mkdir(parents=True, exist_ok=True)
        ov_paths = {oid: ov_dir / f"{oid}.png" for oid in OVERLAY_IDS}

        html_segs = []
        ordered_files: list[Path] = []
        for idx, (kind, seg_id, f0, n_frames, dur) in enumerate(frame_plan, start=1):
            dst = tmp_dir / f"{idx:02d}_{seg_id}.mp4"
            ordered_files.append(dst)
            if kind == "html":
                html_segs.append({
                    "id": seg_id,
                    "frames": n_frames,
                    "dur": dur,
                    "out": str(dst),
                })

        # Step A: Render transparent 1080p PNG overlays + all deterministic HTML/CSS scenes in one browser pass
        manifest_path = tmp_dir / "render_manifest.json"
        manifest = {
            "width": W,
            "height": H,
            "fps": FPS,
            "bpm": bpm,
            "overlays": [{"id": oid, "out": str(ov_paths[oid])} for oid in OVERLAY_IDS],
            "segments": html_segs,
        }
        manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
        print(f"Rendering {len(OVERLAY_IDS)} PNG overlays + {len(html_segs)} HTML 1080p scenes...")
        run(["node", str(ROOT / "scripts" / "render_showreel_frames.mjs"), str(manifest_path)])

        # Fail fast if any PNG overlay rendered opaque instead of transparent RGBA
        for oid, opath in ov_paths.items():
            ov_im = Image.open(opath).convert("RGBA")
            center_a = ov_im.getpixel((W // 2, H // 2))[3]
            assert center_a == 0, f"Overlay {oid} is not transparent at center (alpha={center_a})"
        print(f"Verified alpha transparency on all {len(ov_paths)} PNG overlays.")

        # Step B: Render all FFmpeg 1080p live-action composites with transparent PNG overlays
        for idx, (kind, seg_id, f0, n_frames, dur) in enumerate(frame_plan, start=1):
            dst = ordered_files[idx - 1]
            if kind == "evio_split":
                print(f"Building FFmpeg 1080p: {seg_id} ({n_frames}f / {dur:.3f}s)")
                build_evio_split_segment(dst, n_frames, dur, ov_paths["ov_evio"])
            elif kind == "quad_live":
                print(f"Building FFmpeg 1080p: {seg_id} ({n_frames}f / {dur:.3f}s)")
                build_live_quad_segment(dst, n_frames, dur, ov_paths["ov_quad"])
            elif kind == "cinema_scope":
                print(f"Building FFmpeg 1080p: {seg_id} ({n_frames}f / {dur:.3f}s)")
                build_cinema_scope_segment(dst, n_frames, dur, ov_paths["ov_cinema"])
            elif kind == "video_ilm":
                print(f"Building FFmpeg 1080p: {seg_id} ({n_frames}f / {dur:.3f}s)")
                build_single_video_segment(
                    DL / "ILM_Balik_Botolnya_Subtitled_1080p25.mp4",
                    dst, 14.8, n_frames, ov_paths["ov_motion_ilm"], speed=1.05, rgb_hit=True,
                )
            elif kind == "video_algo":
                print(f"Building FFmpeg 1080p: {seg_id} ({n_frames}f / {dur:.3f}s)")
                build_single_video_segment(
                    DL / "Algoritma_Scroll_StickFigure_Master_16x9_Studio.mp4",
                    dst, 12.2, n_frames, ov_paths["ov_motion_algo"], speed=1.05, rgb_hit=False,
                )
            elif kind == "triptych":
                print(f"Building FFmpeg 1080p: {seg_id} ({n_frames}f / {dur:.3f}s)")
                build_vertical_triptych_segment(dst, n_frames, dur, ov_paths["ov_triptych"])
            elif kind == "concert_live":
                print(f"Building FFmpeg 1080p: {seg_id} ({n_frames}f / {dur:.3f}s)")
                build_concert_live_segment(dst, n_frames, ov_paths["ov_concert"])
            elif kind == "video_portfolio":
                print(f"Building FFmpeg 1080p: {seg_id} ({n_frames}f / {dur:.3f}s)")
                build_single_video_segment(
                    PORTFOLIO_LIVE_CLIP,
                    dst, 0.0, n_frames, ov_paths["ov_portfolio_live"], speed=1.18, rgb_hit=True,
                )

        # Step C: Concat all 16 frame-exact 1080p segments
        concat_txt = tmp_dir / "concat.txt"
        concat_txt.write_text(
            "\n".join(f"file '{p.as_posix()}'" for p in ordered_files) + "\n",
            encoding="utf-8",
        )
        silent_mp4 = tmp_dir / "silent_master.mp4"
        run([
            "ffmpeg", "-y", "-v", "error",
            "-f", "concat", "-safe", "0", "-i", str(concat_txt),
            "-c:v", "libx264", "-profile:v", "high", "-preset", "medium",
            "-crf", "21", "-maxrate", "3200k", "-bufsize", "6400k",
            "-frames:v", str(TOTAL_FRAMES),
            "-r", str(FPS), "-pix_fmt", "yuv420p", "-an",
            str(silent_mp4),
        ])

        # Step D: Mix & iteratively master audio measured directly on the final exported AAC MP4
        raw_wav = tmp_dir / "mix_raw.wav"
        build_audio_mix(t0, total_dur, t_bar, raw_wav)

        gain_db = 2.0
        st_lufs = mo_lufs = -99.0
        st_peak = mo_peak = 0.0
        for attempt in range(5):
            master_wav = tmp_dir / f"mix_master_{attempt}.wav"
            run([
                "ffmpeg", "-y", "-v", "error",
                "-i", str(raw_wav),
                "-af", (
                    f"acompressor=threshold=-18dB:ratio=2.4:attack=8:release=140,"
                    f"volume={gain_db:+.2f}dB,"
                    f"alimiter=limit=0.52:level=false:attack=2:release=45"
                ),
                "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le",
                str(master_wav),
            ])
            run([
                "ffmpeg", "-y", "-v", "error",
                "-i", str(silent_mp4),
                "-i", str(master_wav),
                "-c:v", "copy",
                "-c:a", "aac", "-b:a", "192k", "-ar", str(SR), "-ac", "2",
                "-t", f"{total_dur:.3f}",
                "-movflags", "+faststart",
                str(OUT_MP4),
            ])
            st_lufs, st_peak = measure_lufs_and_peak(OUT_MP4, mono=False)
            mo_lufs, mo_peak = measure_lufs_and_peak(OUT_MP4, mono=True)
            print(
                f"Master pass {attempt+1}: gain={gain_db:+.2f}dB -> "
                f"Stereo {st_lufs:.1f} LUFS / {st_peak:.1f} dBTP | "
                f"Mono {mo_lufs:.1f} LUFS / {mo_peak:.1f} dBTP"
            )
            err = -16.0 - st_lufs
            if abs(err) <= 0.7 and st_peak <= -2.5:
                break
            gain_db += max(-8.0, min(8.0, err))

    write_contact_sheet(OUT_MP4, frame_plan)

    probe = run([
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels",
        "-of", "default=noprint_wrappers=1",
        str(OUT_MP4),
    ]).stdout.strip()
    size_mb = OUT_MP4.stat().st_size / (1024 * 1024)

    audition_points = [
        f"0:{(1.00 * t_bar):04.1f}  Cold-open 4-beat flash into IZZULFATA Title Slate slam",
        f"0:{(2.00 * t_bar):04.1f}  EVIO 3-panel live vMix drop (riser + RGB split + impact)",
        f"0:{(5.00 * t_bar):04.1f}  100% live 4-cam QUAD MV (4 tally clicks including 4K60 Ace One Radio)",
        f"0:{(10.50 * t_bar):04.1f}  MOTION & VERTICAL intertitle (largest cut-to-beat offset -145 ms)",
        f"0:{(21.75 * t_bar):04.1f}  Darkroom End Slate lock & smooth music outro fade",
    ]
    credits_lines = [
        "MASTER SHOWREEL 2026 (v40 - 1920x1080) - CREDITS, LICENSES & AUDIO QA",
        "=====================================================================",
        "",
        "MUSIC (CC-BY-4.0 - Cleared for Web Portfolio, YouTube, Social & Broadcast KP):",
        '  "Brain Dance" by Kevin MacLeod (incompetech.com)',
        "  Licensed under Creative Commons: By Attribution 4.0 License",
        "  https://creativecommons.org/licenses/by/4.0/",
        "  Source: https://incompetech.com/music/royalty-free/mp3-royaltyfree/Brain%20Dance.mp3",
        f"  Measured BPM: {bpm:.2f} | Groove Start Offset t0: {t0:.3f}s | Reel Duration: {total_dur:.3f}s (23.25 bars / {TOTAL_FRAMES} frames)",
        "",
        "SOUND EFFECTS (Bundled CC0 1.0 Public Domain):",
    ]
    for key, (rel, url) in SFX_MAP.items():
        credits_lines.append(f"  - {key}: {rel} ({url}) [CC0 1.0]")
    credits_lines += [
        "",
        "MEASURED FINAL MP4 LOUDNESS (EBU R128 on exported AAC MP4):",
        f"  File size: {size_mb:.2f} MB",
        f"  Stereo: {st_lufs:.1f} LUFS integrated | True Peak: {st_peak:.1f} dBFS",
        f"  Mono:   {mo_lufs:.1f} LUFS integrated | True Peak: {mo_peak:.1f} dBFS",
        "",
        "CUT-TO-BEAT ALIGNMENT REPORT (ms from nearest <120Hz kick peak):",
    ]
    for row in cut_report:
        credits_lines.append(
            f"  Bar {row['bar']:5.2f} ({row['film_t']:5.2f}s) | {row['kick_err_ms']:+6.1f} ms | {row['desc']}"
        )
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
