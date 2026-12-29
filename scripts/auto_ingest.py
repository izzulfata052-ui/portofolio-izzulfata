#!/usr/bin/env python3
"""
Automated drop-in portfolio asset ingestor.
Scans my-assets/ -> optimizes images to WebP, copies short videos (<=25 MB),
reads EXIF metadata and optional notes.txt, extracts dominant HEX palettes,
supports direct slot-binding into the 9 authentic boards (zero duplicates),
and writes:
  src/data/ingestedProjects.generated.ts
"""

from __future__ import annotations

import json
import re
import shutil
import subprocess
from pathlib import Path
from typing import Any

from PIL import ExifTags, Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
DROP_DIR = ROOT / "my-assets"
OUT_MEDIA = ROOT / "public" / "media" / "ingested"
OUT_TS = ROOT / "src" / "data" / "ingestedProjects.generated.ts"

IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp"}
VIDEO_EXTS = {".mp4", ".webm", ".mov"}
NOTE_NAMES = {"notes.txt", "project.txt", "readme.txt", "notes.md", "project.md"}
MAX_VIDEO_BYTES = 25 * 1024 * 1024

CATEGORY_MAP = {
    "01-broadcast-video": "01",
    "02-motion-3d": "02",
    "03-photography": "03",
    "04-web-dev": "04",
}

KNOWN_BOARDS: dict[str, tuple[str, str]] = {
    "proj-01a": ("01", "showreel-broadcast"),
    "proj-01b": ("01", "crimson-campaign"),
    "proj-01c": ("01", "cream-orange"),
    "proj-02a": ("02", "midnight-cgi"),
    "proj-02b": ("02", "ice-3d-video"),
    "proj-02c": ("02", "spark-pipeline"),
    "proj-03a": ("03", "photo-editorial"),
    "proj-03b": ("03", "key-visual"),
    "proj-04a": ("04", "web-3d-showcase"),
}

BOARD_ALIASES: dict[str, str] = {
    board_id.replace("proj-", ""): board_id for board_id in KNOWN_BOARDS
}

EXIF_TAG_NAMES = {v: k for k, v in ExifTags.TAGS.items()}


def resolve_board_id(folder_name: str) -> str | None:
    key = folder_name.strip().lower()
    if key in KNOWN_BOARDS:
        return key
    if key in BOARD_ALIASES:
        return BOARD_ALIASES[key]
    return None


def slugify(text: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return s or "project"


def humanize(text: str) -> str:
    cleaned = re.sub(r"[-_]+", " ", text).strip()
    return cleaned.title() if cleaned else "Untitled Project"


def parse_notes(folder: Path) -> dict[str, Any]:
    meta: dict[str, Any] = {}
    for entry in sorted(folder.iterdir()):
        if not entry.is_file():
            continue
        low = entry.name.lower()
        if low in NOTE_NAMES or (low.endswith(".md") and not low.startswith("readme-drop")):
            try:
                content = entry.read_text(encoding="utf-8", errors="ignore")
            except OSError:
                continue
            for line in content.splitlines():
                m = re.match(r"^\s*([A-Za-z0-9 _-]+)\s*:\s*(.+?)\s*$", line)
                if not m:
                    continue
                k = m.group(1).strip().lower()
                v = m.group(2).strip()
                if k in {"title", "judul"}:
                    meta["title"] = v
                elif k in {"subtitle", "subjudul"}:
                    meta["subtitle"] = v
                elif k in {"client", "klien"}:
                    meta["client"] = v
                elif k in {"role", "peran"}:
                    meta["role"] = v
                elif k in {"summary", "ringkasan", "description", "deskripsi"}:
                    meta["summary"] = v
                elif k in {"video", "youtube", "vimeo", "embed"}:
                    meta["video"] = v
                elif k in {"demo", "live", "url", "website"}:
                    meta["demo"] = v
                elif k in {"github", "repo", "repository"}:
                    meta["github"] = v
                elif k in {"stack", "tech", "tools", "software"}:
                    meta["stack"] = [x.strip() for x in re.split(r"[,;/|]", v) if x.strip()]
                elif k in {"chapters", "timestamp"}:
                    items = []
                    for part in re.split(r"[,;|]", v):
                        cm = re.match(r"^\s*(\d{1,2}:\d{2})\s+(.+?)\s*$", part)
                        if cm:
                            items.append({"time": cm.group(1), "label": cm.group(2)})
                    if items:
                        meta["chapters"] = items
            break
    return meta


def extract_exif(im: Image.Image) -> list[str]:
    tags: list[str] = []
    try:
        raw = im.getexif()
        if not raw:
            return tags
        try:
            sub = raw.get_ifd(0x8769) or {}
        except Exception:
            sub = {}

        def get_tag(name: str) -> Any:
            tid = EXIF_TAG_NAMES.get(name)
            if not tid:
                return None
            return sub.get(tid, raw.get(tid))

        fl_val = get_tag("FocalLength")
        fn_val = get_tag("FNumber")
        exp_val = get_tag("ExposureTime")
        iso_val = get_tag("ISOSpeedRatings") or get_tag("PhotographicSensitivity")

        if fl_val is not None:
            fl = float(fl_val) if not isinstance(fl_val, tuple) else (fl_val[0] / fl_val[1] if fl_val[1] else 0)
            if fl > 0:
                tags.append(f"{round(fl)}mm")
        if fn_val is not None:
            fn = float(fn_val) if not isinstance(fn_val, tuple) else (fn_val[0] / fn_val[1] if fn_val[1] else 0)
            if fn > 0:
                tags.append(f"f/{fn:.1f}".rstrip("0").rstrip("."))
        if exp_val is not None:
            exp = float(exp_val) if not isinstance(exp_val, tuple) else (exp_val[0] / exp_val[1] if exp_val[1] else 0)
            if 0 < exp < 1:
                tags.append(f"1/{round(1/exp)}s")
            elif exp >= 1:
                tags.append(f"{exp:.1f}s")
        if iso_val is not None:
            if isinstance(iso_val, (list, tuple)) and iso_val:
                iso_val = iso_val[0]
            tags.append(f"ISO {iso_val}")
    except Exception:
        return []
    return tags[:4]


def extract_palette(im: Image.Image, count: int = 5) -> list[str]:
    try:
        small = im.convert("RGB").resize((64, 64), Image.Resampling.BILINEAR)
        quant = small.quantize(colors=12, method=Image.Quantize.MEDIANCUT)
        pal = quant.getpalette() or []
        hist = quant.getcolors() or []
        hist.sort(reverse=True)
        picked: list[tuple[int, int, int]] = []
        for _, idx in hist:
            r, g, b = pal[idx * 3 : idx * 3 + 3]
            lum = 0.299 * r + 0.587 * g + 0.114 * b
            sat = max(r, g, b) - min(r, g, b)
            if lum > 240 and sat < 18:
                continue
            if all(((r - pr) ** 2 + (g - pg) ** 2 + (b - pb) ** 2) ** 0.5 >= 46 for pr, pg, pb in picked):
                picked.append((r, g, b))
            if len(picked) >= count:
                break
        if len(picked) >= 2:
            return [f"#{r:02X}{g:02X}{b:02X}" for r, g, b in picked]
    except Exception:
        pass
    return ["#212A2F", "#544DDA", "#D2E2FB", "#C8352D"]


def recommend_layout(
    section_hint: str | None,
    hay: str,
    has_video: bool,
    aspect_ratio: float,
) -> tuple[str, str, str]:
    low = hay.lower()
    if has_video:
        if aspect_ratio < 0.8:
            return (section_hint or "01", "crimson-campaign", "Auto-matched vertical 9:16 video to Crimson Reel layout")
        return (section_hint or "01", "showreel-broadcast", "Auto-matched landscape video to Dark Broadcast Showreel layout")

    rules = [
        ("01", "showreel-broadcast", ["vmix", "broadcast", "stream", "playback", "multicam", "pgm", "showreel"], "Matched broadcast keywords"),
        ("01", "crimson-campaign", ["video edit", "editing", "highlight", "commercial", "aftermovie", "teaser", "reel"], "Matched video editing keywords"),
        ("02", "ice-3d-video", ["3d", "blender", "c4d", "cgi", "watch", "threejs", "webgl"], "Matched 3D visualization keywords"),
        ("02", "midnight-cgi", ["motion", "after effects", "kinetic", "title", "bumper", "vfx", "animasi"], "Matched motion graphics keywords"),
        ("03", "photo-editorial", ["photo", "foto", "fotografi", "stage", "event", "portrait", "wedding", "street", "sony", "canon"], "Matched photography keywords"),
        ("03", "key-visual", ["poster", "key visual", "campaign", "banner", "carousel", "cover"], "Matched key visual keywords"),
        ("04", "web-3d-showcase", ["web", "website", "react", "vite", "typescript", "github", "ui", "ux", "landing", "app", "dashboard"], "Matched web dev keywords"),
    ]
    for sec, layout, words, reason in rules:
        if any(w in low for w in words):
            return (section_hint or sec, layout, reason)

    defaults = {
        "01": ("01", "showreel-broadcast", "Section 01 default broadcast showreel"),
        "02": ("02", "midnight-cgi", "Section 02 default dark motion stage"),
        "03": ("03", "photo-editorial", "Section 03 default editorial photo sheet"),
        "04": ("04", "web-3d-showcase", "Section 04 default interactive web deck"),
    }
    if section_hint in defaults:
        return defaults[section_hint]
    return ("03", "photo-editorial", "Default editorial photo contact sheet")


def try_extract_poster(video_path: Path, poster_path: Path) -> bool:
    if shutil.which("ffmpeg") is None:
        return False
    try:
        res = subprocess.run(
            ["ffmpeg", "-y", "-ss", "00:00:01", "-i", str(video_path), "-frames:v", "1", "-q:v", "3", str(poster_path)],
            capture_output=True,
            timeout=20,
        )
        return res.returncode == 0 and poster_path.exists()
    except Exception:
        return False


def optimize_image(
    src: Path,
    dst: Path,
    max_w: int = 1400,
    max_h: int = 1800,
    square_size: int | None = None,
) -> tuple[float, list[str], list[str]]:
    im = Image.open(src)
    exif_tags = extract_exif(im)
    rgb = ImageOps.exif_transpose(im).convert("RGB")
    palette = extract_palette(rgb)
    ar = rgb.width / rgb.height if rgb.height > 0 else 4 / 3
    if square_size:
        side = min(rgb.width, rgb.height)
        x0 = (rgb.width - side) // 2
        y0 = (rgb.height - side) // 2
        rgb = rgb.crop((x0, y0, x0 + side, y0 + side)).resize((square_size, square_size), Image.Resampling.LANCZOS)
    else:
        scale_w = max_w / rgb.width if rgb.width > max_w else 1.0
        scale_h = max_h / rgb.height if rgb.height > max_h else 1.0
        scale = min(scale_w, scale_h)
        if scale < 1.0:
            nw = max(1, int(round(rgb.width * scale)))
            nh = max(1, int(round(rgb.height * scale)))
            rgb = rgb.resize((nw, nh), Image.Resampling.LANCZOS)
    dst.parent.mkdir(parents=True, exist_ok=True)
    rgb.save(dst, "WEBP", quality=88, method=5)
    return ar, palette, exif_tags


def map_slots(layout: str, image_items: list[tuple[str, str, float]]) -> dict[str, str]:
    """Map ordered (url, original_stem, aspect_ratio) tuples into exact board slot keys."""
    slots: dict[str, str] = {}
    if not image_items:
        return slots

    urls = [item[0] for item in image_items]

    if layout == "showreel-broadcast":
        keys = ["hero", "frame1", "frame2", "frame3"]
        for key, url in zip(keys, urls):
            slots[key] = url
        return slots

    if layout == "crimson-campaign":
        slots["hero"] = urls[0]
        remaining = image_items[1:]
        reel_idx: int | None = None
        for i, (_, stem, ar) in enumerate(remaining):
            low = stem.lower()
            if "reel" in low or "vertical" in low or "short" in low or ar < 0.78:
                reel_idx = i
                break
        if reel_idx is None and remaining:
            reel_idx = 0
        if reel_idx is not None:
            slots["reelVertical"] = remaining[reel_idx][0]
            stills = [item[0] for i, item in enumerate(remaining) if i != reel_idx]
        else:
            stills = []
        for i, url in enumerate(stills[:3], start=1):
            slots[f"still{i}"] = url
        return slots

    if layout == "cream-orange":
        keys = ["hero", "keyPack", "strip1", "strip2", "strip3"]
        for key, url in zip(keys, urls):
            slots[key] = url
        return slots

    if layout == "midnight-cgi":
        keys = ["hero", "sceneMain", "still1", "still2", "still3", "badgeStrip"]
        for key, url in zip(keys, urls):
            slots[key] = url
        return slots

    if layout == "ice-3d-video":
        non_hero: list[str] = []
        for url, stem, _ in image_items:
            if "hero" in stem.lower() and "hero" not in slots:
                slots["hero"] = url
            else:
                non_hero.append(url)
        rest_keys = [
            "render1", "render2", "render3",
            "wireS5", "wireS4", "wireS3",
            "clay1", "clay2", "clay3",
            "var1", "var2", "var3",
        ]
        for key, url in zip(rest_keys, non_hero):
            slots[key] = url
        return slots

    if layout == "spark-pipeline":
        non_hero = []
        for url, stem, _ in image_items:
            if "hero" in stem.lower() and "hero" not in slots:
                slots["hero"] = url
            else:
                non_hero.append(url)
        rest_keys = ["p1a", "p1b", "p1c", "p2a", "p2b", "p2c"]
        for key, url in zip(rest_keys, non_hero):
            slots[key] = url
        return slots

    if layout == "photo-editorial":
        slots["hero"] = urls[0]
        for i, url in enumerate(urls[:4], start=1):
            slots[f"photo{i}"] = url
        return slots

    if layout == "key-visual":
        keys = ["hero", "mockup", "sketchA", "sketchB", "sketchC", "bannerTop", "bannerBottom"]
        for key, url in zip(keys, urls):
            slots[key] = url
        return slots

    if layout == "web-3d-showcase":
        desktop_idx: int | None = None
        mobile_idx: int | None = None

        for i, (_, stem, ar) in enumerate(image_items):
            low = stem.lower()
            if mobile_idx is None and ("mobile" in low or "phone" in low or ar < 0.75):
                mobile_idx = i
            elif desktop_idx is None and ("desktop" in low or "web" in low or ar >= 1.0):
                desktop_idx = i

        used: set[int] = set()
        if desktop_idx is not None:
            slots["desktopMock"] = urls[desktop_idx]
            slots["hero"] = urls[desktop_idx]
            used.add(desktop_idx)
        if mobile_idx is not None:
            slots["mobileMock"] = urls[mobile_idx]
            used.add(mobile_idx)

        remaining = [url for i, url in enumerate(urls) if i not in used]
        if "desktopMock" not in slots and remaining:
            desk = remaining.pop(0)
            slots["desktopMock"] = desk
            slots["hero"] = desk
        if "mobileMock" not in slots and remaining:
            slots["mobileMock"] = remaining.pop(0)
        for i, url in enumerate(remaining[:3], start=1):
            slots[f"shot{i}"] = url
        return slots

    slots["hero"] = urls[0]
    for i, url in enumerate(urls[1:4], start=1):
        slots[f"still{i}"] = url
    return slots


def collect_groups() -> list[tuple[str | None, str | None, str, Path, list[Path]]]:
    """Return list of (board_id, section_hint, group_name, notes_dir, media_files)."""
    groups: list[tuple[str | None, str | None, str, Path, list[Path]]] = []
    if not DROP_DIR.exists():
        return groups

    for cat_name, sec_code in CATEGORY_MAP.items():
        cat_dir = DROP_DIR / cat_name
        if not cat_dir.exists():
            continue
        loose_files: list[Path] = []
        for entry in sorted(cat_dir.iterdir()):
            if entry.name.startswith(".") or entry.name.lower().startswith("readme"):
                continue
            if entry.is_dir():
                board_id = resolve_board_id(entry.name)
                media = [
                    p for p in sorted(entry.rglob("*"))
                    if p.is_file() and not p.name.startswith(".") and p.suffix.lower() in (IMAGE_EXTS | VIDEO_EXTS)
                ]
                if media:
                    groups.append((board_id, sec_code, board_id or entry.name, entry, media))
            elif entry.is_file() and entry.suffix.lower() in (IMAGE_EXTS | VIDEO_EXTS):
                loose_files.append(entry)
        if loose_files:
            groups.append((None, sec_code, f"{cat_name}-drop", cat_dir, loose_files))

    known_root = set(CATEGORY_MAP.keys()) | {"profile"} | set(KNOWN_BOARDS.keys()) | set(BOARD_ALIASES.keys())
    root_loose: list[Path] = []
    for entry in sorted(DROP_DIR.iterdir()):
        if entry.name.startswith(".") or entry.name.lower().startswith("readme"):
            continue
        if entry.is_dir():
            board_id = resolve_board_id(entry.name)
            if board_id:
                media = [
                    p for p in sorted(entry.rglob("*"))
                    if p.is_file() and not p.name.startswith(".") and p.suffix.lower() in (IMAGE_EXTS | VIDEO_EXTS)
                ]
                if media:
                    groups.append((board_id, KNOWN_BOARDS[board_id][0], board_id, entry, media))
                continue
            if entry.name in known_root:
                continue
            media = [
                p for p in sorted(entry.rglob("*"))
                if p.is_file() and not p.name.startswith(".") and p.suffix.lower() in (IMAGE_EXTS | VIDEO_EXTS)
            ]
            if media:
                groups.append((None, None, entry.name, entry, media))
        elif entry.is_file() and entry.suffix.lower() in (IMAGE_EXTS | VIDEO_EXTS):
            root_loose.append(entry)
    if root_loose:
        groups.append((None, None, "Dropped Works", DROP_DIR, root_loose))
    return groups


def process_media(
    slug: str,
    media_files: list[Path],
) -> tuple[list[tuple[str, str, float]], list[str], list[str], str | None, float]:
    image_items: list[tuple[str, str, float]] = []
    palette: list[str] = []
    exif_meta: list[str] = []
    video_file_url: str | None = None
    first_ar = 16 / 9

    proj_dir = OUT_MEDIA / slug
    proj_dir.mkdir(parents=True, exist_ok=True)

    for fi, mf in enumerate(media_files):
        ext = mf.suffix.lower()
        if ext in IMAGE_EXTS:
            out_name = f"{fi + 1:02d}-{slugify(mf.stem)}.webp"
            ar, pal, ex = optimize_image(mf, proj_dir / out_name, max_w=1400, max_h=1800)
            url = f"/media/ingested/{slug}/{out_name}"
            image_items.append((url, mf.stem, ar))
            if len(image_items) == 1 or not palette:
                palette = pal
                first_ar = ar
            if len(ex) > len(exif_meta):
                exif_meta = ex
        elif ext in VIDEO_EXTS:
            if mf.stat().st_size <= MAX_VIDEO_BYTES:
                out_v = f"{fi + 1:02d}-{slugify(mf.stem)}{ext}"
                shutil.copy2(mf, proj_dir / out_v)
                if video_file_url is None:
                    video_file_url = f"/media/ingested/{slug}/{out_v}"
                poster = proj_dir / f"{fi + 1:02d}-{slugify(mf.stem)}-poster.jpg"
                if try_extract_poster(mf, poster):
                    try:
                        with Image.open(poster) as pim:
                            par = pim.width / pim.height if pim.height > 0 else 16 / 9
                    except Exception:
                        par = 16 / 9
                    image_items.append((f"/media/ingested/{slug}/{poster.name}", mf.stem, par))

    return image_items, palette, exif_meta, video_file_url, first_ar


def main() -> None:
    if OUT_MEDIA.exists():
        shutil.rmtree(OUT_MEDIA)
    OUT_MEDIA.mkdir(parents=True, exist_ok=True)

    avatar_url: str | None = None
    profile_dir = DROP_DIR / "profile"
    if profile_dir.exists():
        for entry in sorted(profile_dir.iterdir()):
            if entry.is_file() and entry.suffix.lower() in IMAGE_EXTS:
                dst = OUT_MEDIA / "profile-avatar.webp"
                optimize_image(entry, dst, square_size=640)
                avatar_url = "/media/ingested/profile-avatar.webp"
                break

    board_patches: dict[str, dict[str, Any]] = {}
    projects: list[dict[str, Any]] = []
    groups = collect_groups()

    extra_idx = 0
    for board_id, sec_hint, gname, notes_dir, media_files in groups:
        notes = parse_notes(notes_dir)

        if board_id and board_id in KNOWN_BOARDS:
            _, layout = KNOWN_BOARDS[board_id]
            slug = board_id
            image_items, _, exif_meta, video_file_url, _ = process_media(slug, media_files)
            slot_images = map_slots(layout, image_items)
            patch: dict[str, Any] = {}
            if slot_images:
                patch["slotImages"] = slot_images
            if layout in {"ice-3d-video", "spark-pipeline"}:
                if "hero" in slot_images:
                    patch["coverImageUrl"] = slot_images["hero"]
            else:
                cover = (
                    slot_images.get("hero")
                    or slot_images.get("desktopMock")
                    or slot_images.get("photo1")
                )
                if cover:
                    patch["coverImageUrl"] = cover
            if exif_meta:
                patch["exifMeta"] = exif_meta
            if video_file_url:
                patch["videoFileUrl"] = video_file_url

            # Optional explicit metadata overrides from notes.txt only
            if notes.get("title"):
                patch["title"] = notes["title"]
            if notes.get("subtitle"):
                patch["subtitle"] = notes["subtitle"]
            if notes.get("client"):
                patch["clientLabel"] = notes["client"]
            if notes.get("role"):
                patch["role"] = notes["role"]
            if notes.get("summary"):
                patch["summary"] = notes["summary"]
            if notes.get("video"):
                patch["videoEmbedUrl"] = notes["video"]
            if notes.get("demo"):
                patch["deliverableUrl"] = notes["demo"]
            if notes.get("github"):
                patch["repoUrl"] = notes["github"]
            if notes.get("stack"):
                patch["techStack"] = notes["stack"]
            if notes.get("chapters"):
                patch["chapters"] = notes["chapters"]

            if patch:
                board_patches[board_id] = patch
            continue

        extra_idx += 1
        slug = slugify(gname)
        title = notes.get("title") or humanize(gname)
        image_items, palette, exif_meta, video_file_url, first_ar = process_media(slug, media_files)
        hay = f"{gname} {title} {notes.get('role', '')} {notes.get('summary', '')} {' '.join(p.name for p in media_files)}"
        sec_code, layout, reason = recommend_layout(
            sec_hint,
            hay,
            bool(video_file_url or notes.get("video")),
            first_ar,
        )
        slot_images = map_slots(layout, image_items)
        cover_url = (
            slot_images.get("hero")
            or slot_images.get("desktopMock")
            or slot_images.get("photo1")
            or (image_items[0][0] if image_items else None)
        )

        proj: dict[str, Any] = {
            "id": f"ing-{slug}",
            "code": f"{sec_code}D{extra_idx}",
            "section": sec_code,
            "layout": layout,
            "title": title,
            "subtitle": notes.get("subtitle") or "AUTO-INGESTED WORK 2026",
            "clientLabel": notes.get("client") or "Personal / Client Project",
            "role": notes.get("role") or {
                "01": "Broadcast & Video Editor",
                "02": "Motion Graphics & 3D Artist",
                "03": "Photographer",
                "04": "Web Developer",
            }.get(sec_code, "Multimedia Creator"),
            "summary": notes.get("summary") or f"Imported automatically from my-assets/{gname}. Update text anytime via Edit or + Studio.",
            "contributionHeading": "Production Highlights",
            "contributionText": "Auto-classified layout and color palette extracted directly from your dropped assets.",
            "paletteHexes": palette or ["#212A2F", "#544DDA", "#D2E2FB", "#C8352D"],
            "coverImageUrl": cover_url,
            "slotImages": slot_images,
            "galleryImages": [],
            "autoMatchedReason": reason,
            "isTemplateSlot": False,
            "createdAt": "2026-12-28",
        }
        if notes.get("video"):
            proj["videoEmbedUrl"] = notes["video"]
        if video_file_url:
            proj["videoFileUrl"] = video_file_url
        if notes.get("demo"):
            proj["deliverableUrl"] = notes["demo"]
        if notes.get("github"):
            proj["repoUrl"] = notes["github"]
        if notes.get("stack"):
            proj["techStack"] = notes["stack"]
        if notes.get("chapters"):
            proj["chapters"] = notes["chapters"]
        if exif_meta:
            proj["exifMeta"] = exif_meta

        proj = {k: v for k, v in proj.items() if v is not None}
        projects.append(proj)

    ts_lines = [
        "/* Auto-generated by scripts/auto_ingest.py. Run `npm run ingest` after dropping files into my-assets/. */",
        "import type { PortfolioProject } from './types';",
        "",
        f"export const ingestedAvatarUrl: string | undefined = {json.dumps(avatar_url) if avatar_url else 'undefined'};",
        "",
        f"export const ingestedBoardPatches: Record<string, Partial<PortfolioProject>> = {json.dumps(board_patches, indent=2, ensure_ascii=False)};",
        "",
        f"export const ingestedProjects: PortfolioProject[] = {json.dumps(projects, indent=2, ensure_ascii=False)};",
        "",
    ]
    OUT_TS.parent.mkdir(parents=True, exist_ok=True)
    OUT_TS.write_text("\n".join(ts_lines), encoding="utf-8")

    if avatar_url is None and not board_patches and not projects and OUT_MEDIA.exists():
        shutil.rmtree(OUT_MEDIA)

    print(
        f"auto_ingest complete: avatar={bool(avatar_url)}, "
        f"board_patches={len(board_patches)}, extra_projects={len(projects)}"
    )
    for bid, p in board_patches.items():
        slot_keys = list((p.get("slotImages") or {}).keys())
        extras = [k for k in p.keys() if k not in {"slotImages", "coverImageUrl"}]
        print(f"  - [PATCH {bid}] slots={slot_keys}" + (f" extras={extras}" if extras else ""))
    for p in projects:
        print(f"  - [NEW {p['section']}] {p['title']} -> {p['layout']} ({p['autoMatchedReason']})")


if __name__ == "__main__":
    main()
