# DESIGN.md: Izzul Fata Cinema Darkroom Premiere x Editorial Paper Monograph (v21)

See [PRODUCT.md](PRODUCT.md) for verified profile truth, routes, showreel specs, dual PDF pack, and honest-content rules.

## Direction & Live References (21st.dev x Behance)
Complete UI/UX overhaul synthesizing verified `21st.dev` templates/components with Behance Pro (`portofolio`) leaders:
- **21st.dev `Emma Parker - Photographer Portfolio Template` (`id 1410`):** Full-bleed `#0B0A09` cinema darkroom premiere hero, graded directional vignette scrim, monumental warm ivory `IZZUL FATA` wordmark, bottom-left Exposure & Camera Telemetry Meter (`-2..+2` + live EXIF), and bottom-right italic tagline + CTAs.
- **21st.dev `Interactive Video Portfolio Scroller` (`id 24368`) x Behance `Nofringga .` (`2K`):** 50/50 split **Discipline Spotlight** (`#F5F2EB` Paper left with vertical rotated folio margin + 4 large italic `DM Serif Display` tabs | `#0E0E0D` Obsidian right viewport).
- **Behance `Tegar Septiady` (`6.6K`) x 21st.dev `Condition Grid` (`id 25300`):** Full-bleed `#0B0A09` darkroom 12-column zero-orphan **Selected Work Exhibition** (`01A` 7 + `01B` 5; `01C`/`02A`/`03A` 4 each; `03B` 5 + `04A` 7; `04B` 12 horizontal split).
- **21st.dev `Project Showcase` (`id 9607`):** Warm `#F5F2EB` paper **Project Index** with oversized display rows, hover-dim focus, and a GSAP `quickTo` floating cursor-following preview card paired with the sticky accessible monitor.
- **Behance `Muh. Yasin` (`4.8K`):** Preserved `v14` archival paper Profile card (`#F3EFE6`, `16px` radius, lanyard Crew Pass, 3D mechanical keycaps, crimson timeline) and rounded pure-white 1-page 3-Track ATS CV modal.

## Alternating Surface Rhythm (`/`)
1. **Masthead:** `52px` translucent `#0B0A09` blur header (`backdrop-filter: blur(12px)`) with thin vermilion scroll progress line.
2. **Cinema Premiere Hero (`#0B0A09`):** Full-bleed plate/showreel `0:32`, odometer `2026`, SMPTE, EV meter, `01-04` switcher, and CTAs.
3. **50/50 Split Discipline Spotlight (`#F5F2EB` | `#0E0E0D`):** Hidden in `@media print`.
4. **Selected Work Exhibition (`#0B0A09`):** 12-col asymmetric grid; hidden in `@media print`.
5. **Project Index (`#F5F2EB`):** Floating cursor preview + sticky monitor; hidden in `@media print`.
6. **Profile Card (`#F3EFE6`, Preserved `v14`):** Crew Pass lanyard & broadcast keycaps.
7. **Chapters (`#works`):** `01` Broadcast & Film (`#0B0A09` Darkroom) -> `02` Motion & ILM (`#F5F2EB` Paper) -> `03` Bukanofficial Photo (`#0B0A09` Darkroom) -> `04` Creative Web & 3D Stage Rig (`#F5F2EB` Paper).
8. **Clients Ledger & Obsidian GLSL `Thank You.` Finale.**

## Synced `/kit` KP & Production Kit Rhythm
1. Cinema Darkroom Dossier Header (`#0B0A09`) -> 2. Warm Paper Quick Facts & 1-Click PDF Pack (`#F5F2EB`) -> 3. Obsidian Screening Room & Full Signal Flow (`#0B0A09`) -> 4. Warm Paper Role Readiness Matrix (`#F5F2EB`) -> 5. Obsidian Direct Inquiry Brief & Footer (`#0B0A09`).

## Typography, Tokens & Print
- **Palette:** `#0B0A09` Cinema Darkroom ground, `#131210` darkroom bay, `#F5F2EB` Warm Archival Paper, `#F4F0E8` warm ivory ink, `#A8A39A` muted dark-mode ink, `#C83E2B` / `#E97868` vermilion cue, `#C89B54` brass telemetry accent.
- **Type:** `Bricolage Grotesque`, `DM Serif Display` (italic roles/spotlight/finale), `Plus Jakarta Sans`, `IBM Plex Mono` strictly for EV ticks, EXIF, folio numbers, protocols, and SMPTE.
- **Print Safety:** `@media print` hides `.ds-section`, `.bwi-float-preview`, and `.bbr-signal-wrap` and resets the Hero plus Darkroom Chapters `01` & `03` back to `#F5F2EB` paper for an exact **11-page A4 deck** (`< 8 MB` email edition).
