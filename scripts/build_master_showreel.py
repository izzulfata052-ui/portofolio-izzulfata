"""Assemble public/media/reels/master-showreel-2026.mp4 from verified local assets.

Outputs a silent, fast-start 1280x720 25fps H.264 MP4 (< 4.5 MB) suitable for
Hero showreel playback and smooth scrubbing.
"""

from __future__ import annotations

import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_FILE = ROOT / "public" / "media" / "reels" / "master-showreel-2026.mp4"

SEGMENTS: list[dict] = [
    {"kind": "image", "src": "public/media/ingested/proj-01a/01-01-hero-onair-control.webp", "dur": 3.5, "mode": "zoom_in"},
    {"kind": "image", "src": "public/media/ingested/proj-01a/04-04-frame3-evio-vmix.webp", "dur": 3.5, "mode": "pan_right"},
    {"kind": "image", "src": "public/media/ingested/proj-01c/01-01-hero-red-studio.webp", "dur": 3.5, "mode": "zoom_in"},
    {"kind": "image", "src": "public/media/ingested/proj-01c/02-02-keypack-clapper.webp", "dur": 3.5, "mode": "pan_left"},
    {"kind": "video", "src": "public/media/reels/motion-ilm-balik-botol.mp4", "start": 2.0, "dur": 4.0},
    {"kind": "video", "src": "public/media/reels/motion-algoritma-scroll.mp4", "start": 3.0, "dur": 4.0},
    {"kind": "image", "src": "public/media/ingested/proj-03a/01-01-stage-mahakal.webp", "dur": 3.5, "mode": "zoom_in"},
    {"kind": "image", "src": "public/media/ingested/proj-04a/01-01-dhanis-desktop.webp", "dur": 3.5, "mode": "zoom_out"},
]

W, H, FPS = 1280, 720, 25


def run(cmd: list[str]) -> None:
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        sys.stderr.write(f"Command failed: {' '.join(cmd)}\n{proc.stderr}\n")
        raise SystemExit(proc.returncode)


def build_image_segment(ffmpeg: str, src: Path, dst: Path, dur: float, mode: str) -> None:
    frames = max(1, int(round(dur * FPS)))
    # Pre-scale generously so zoompan never introduces upscaling shimmer
    if mode == "zoom_in":
        zp = f"zoompan=z='min(1.0+0.07*on/{frames},1.07)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s={W}x{H}:fps={FPS}"
    elif mode == "zoom_out":
        zp = f"zoompan=z='max(1.07-0.07*on/{frames},1.0)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s={W}x{H}:fps={FPS}"
    elif mode == "pan_right":
        zp = f"zoompan=z='1.06':x='(iw-iw/zoom)*on/{frames}':y='ih/2-(ih/zoom/2)':d={frames}:s={W}x{H}:fps={FPS}"
    else:
        zp = f"zoompan=z='1.06':x='(iw-iw/zoom)*(1-on/{frames})':y='ih/2-(ih/zoom/2)':d={frames}:s={W}x{H}:fps={FPS}"

    vf = (
        f"scale=1600:900:force_original_aspect_ratio=increase,"
        f"crop=1600:900,"
        f"{zp},"
        f"fade=t=in:st=0:d=0.22,fade=t=out:st={dur - 0.22:.2f}:d=0.22,"
        f"format=yuv420p"
    )
    run([
        ffmpeg, "-y",
        "-loop", "1", "-i", str(src),
        "-t", f"{dur:.2f}",
        "-vf", vf,
        "-an",
        "-c:v", "libx264", "-preset", "medium", "-crf", "23",
        "-r", str(FPS),
        "-pix_fmt", "yuv420p",
        str(dst),
    ])


def build_video_segment(ffmpeg: str, src: Path, dst: Path, start: float, dur: float) -> None:
    vf = (
        f"scale={W}:{H}:force_original_aspect_ratio=decrease,"
        f"pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:color=#0B0A0A,"
        f"fps={FPS},"
        f"fade=t=in:st=0:d=0.22,fade=t=out:st={dur - 0.22:.2f}:d=0.22,"
        f"format=yuv420p"
    )
    run([
        ffmpeg, "-y",
        "-ss", f"{start:.2f}",
        "-i", str(src),
        "-t", f"{dur:.2f}",
        "-vf", vf,
        "-an",
        "-c:v", "libx264", "-preset", "medium", "-crf", "23",
        "-r", str(FPS),
        "-pix_fmt", "yuv420p",
        str(dst),
    ])


def main() -> None:
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        raise SystemExit("ffmpeg not found on PATH")
    ffprobe = shutil.which("ffprobe")

    OUT_FILE.parent.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory(prefix="showreel_v16_") as tmp:
        tmp_dir = Path(tmp)
        seg_paths: list[Path] = []
        for idx, seg in enumerate(SEGMENTS, start=1):
            src = ROOT / seg["src"]
            if not src.exists():
                raise SystemExit(f"Missing segment source: {src}")
            dst = tmp_dir / f"seg_{idx:02d}.mp4"
            if seg["kind"] == "image":
                build_image_segment(ffmpeg, src, dst, seg["dur"], seg["mode"])
            else:
                build_video_segment(ffmpeg, src, dst, seg["start"], seg["dur"])
            seg_paths.append(dst)
            print(f"Built segment {idx}/{len(SEGMENTS)}: {src.name} ({seg['dur']}s)")

        concat_list = tmp_dir / "list.txt"
        concat_list.write_text(
            "\n".join(f"file '{p.as_posix()}'" for p in seg_paths) + "\n",
            encoding="utf-8",
        )
        run([
            ffmpeg, "-y",
            "-f", "concat", "-safe", "0", "-i", str(concat_list),
            "-c:v", "libx264", "-preset", "medium", "-crf", "24",
            "-r", str(FPS),
            "-pix_fmt", "yuv420p",
            "-an",
            "-movflags", "+faststart",
            str(OUT_FILE),
        ])

    size_mb = OUT_FILE.stat().st_size / (1024 * 1024)
    print(f"Master showreel written: {OUT_FILE} ({size_mb:.2f} MB)")
    if ffprobe:
        probe = subprocess.run(
            [
                ffprobe, "-v", "error",
                "-select_streams", "v:0",
                "-show_entries", "stream=width,height,r_frame_rate,duration",
                "-of", "default=noprint_wrappers=1",
                str(OUT_FILE),
            ],
            capture_output=True, text=True, check=True,
        )
        print(probe.stdout.strip())


if __name__ == "__main__":
    main()
