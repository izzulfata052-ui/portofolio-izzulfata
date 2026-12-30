# PRODUCT.md

## Product Truth
- **Owner & Brand:** Izzul Fata (`Izzulfata Ahsan As Sidqy` on CV; `Bukanofficial` photography sub-brand), Matekstosi student at STMM "MMTC" Yogyakarta (2024 - Present; SMA Negeri 1 Wedung, Grad. 2024), based in Yogyakarta, Indonesia.
- **Positioning:** Hybrid Creative Technologist (`Broadcast, Film, Photo & Web`). Primary hiring target: KP / Internship at National TV, Production House, or Broadcast House.
- **Public Contact (4 Core Channels):** `izzulfata052@gmail.com`, WhatsApp `088233790806` (`https://wa.me/6288233790806`), Instagram `@izzulft`, GitHub `izzulfata052-ui`.
- **Language & Defaults:** Default `EN` with instant `ID` toggle (`?lang=id`), zero editing controls in public UI, and clean printable output via `?view=clean` and `Ctrl+P`.

## Core Architecture (2 Routes, 4 Chapters, 8 Authentic Boards)
- **Primary Route (`/`):** Full **Cinema Darkroom Premiere x Editorial Paper Monograph**:
  - Full-bleed darkroom Hero (`#0B0A09`) with exposure meter, live EXIF/spec readout, `01-04` switcher, and playable Master Showreel `0:32`.
  - 50/50 Split-Screen **Discipline Spotlight** (`#disciplines`) for fast scanning across all 4 production tracks.
  - Darkroom **Selected Work Exhibition** (`#selected-work`, 12-col zero-orphan grid) and Warm Paper **Project Index** (`#index`, floating cursor preview + sticky monitor).
  - Preserved `v14` Profile card (`#F3EFE6`, lanyard, 3D keycaps) + 4 alternating monograph chapters (`01` Darkroom, `02` Paper, `03` Darkroom, `04` Paper).
- **Dedicated Recruiter Route (`/kit` / `?page=kit`):** Lazy-loaded **KP & Production Kit** syncing the Darkroom/Paper cadence with 1-click downloadable PDF pack (1-page ATS KP CV + compressed 11-page email deck `2.05 MB`), Screening Room, full interactive 5-stage Broadcast Signal Flow schematic, 4-track Role Readiness Matrix, and pre-filled WhatsApp/Email booking briefs.

## Master Showreel & Dual PDF Pack
- **Master Showreel 2026 (`v18`):** `public/media/reels/master-showreel-2026.mp4` (`32.0s`, `1280x720`, `30fps`, H.264 + AAC 48 kHz Stereo, `120.00 BPM` at `t0 = 2.070s`, `-16.4 LUFS / -2.2 dBTP`, verified CC-BY-4.0 / CC0 provenance in `SHOWREEL_CREDITS.txt`).
- **Dual PDF Pipeline (`scripts/build_pdf_pack.py`):** Normalizes all darkroom spreads back to `#F5F2EB` paper on `@media print` for exact **11-page archival deck** (`portfolio-deck-2026-v21.pdf` in scratch audit), compressed **11-page email deck** (`public/downloads/izzul-fata-portfolio-deck-2026-email.pdf`, `< 8 MB`), and exact **1-page pure-white ATS KP CV** (`public/downloads/izzul-fata-cv-2026-kp.pdf`, `< 100 KB`).
- **Deployment Readiness:** `vercel.json` includes SPA rewrite for `/kit` and cache headers for `/downloads/(.*)`; strictly local until connected to GitHub/Vercel.
- **Honest Content Policy:** No fabricated metrics, client logos, testimonials, removed drafts, or hidden CMS editors.
