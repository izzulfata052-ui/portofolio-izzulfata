# DESIGN.md: Izzul Fata Editorial Monograph, Darkroom Gallery & KP Kit (v20)

See [PRODUCT.md](PRODUCT.md) for verified profile truth, routes, showreel specs, dual PDF pack, and honest-content rules.

## Direction & Selected References
Locks the `v19` Behance Pro synthesis (Nofringga . x Tegar Septiady x Muh. Yasin) with `21st.dev` Halden display discipline and Sillage x Piercy&Co editorial rules, now extended cleanly onto `/kit`:
- **Nofringga . (`Portfolio 2025 - Graphic Designer`):** Alternating crisp paper spreads against `#111110` Obsidian Table of Content, localized top folio margin rule, italic serif section numerals, and single-backslash (`vMix \ Stream \ Camera`) metadata syntax.
- **Tegar Septiady (`Portfolio`):** True `#0F0F0E` Gallery Darkroom surface for concert and event photography (`03A` & `03B`) with folio counters (`01 / 08` .. `08 / 08`) and zero boxed clutter.
- **Muh. Yasin (`Creative Portfolio 2026_Muh Yasin`):** Production-pipeline storytelling and tactile 3D mechanical keycaps inside the preserved `v14` Profile card.
- **Halden (`21st.dev`) x Sillage x Piercy&Co:** Split `#0E0E0D` `46px` masthead, bold condensed grotesque headings, hairline rules, and borderless hover-dim project index.

## Alternating Surface Rhythm (`/`)
1. **Hero + Asymmetric Selected Work (`#F5F2EB` Paper):** Localized folio bar, monumental `IZZUL FATA` + italic serif role line + `2026` odometer & SMPTE readout, compact mobile showreel label (`Showreel 0:32` `< 480px`), `16:9` plate with `01 02 03 04` frame ruler, and **12-column zero-orphan grid** (`01A` 7 + `01B` 5; `01C`/`02A`/`03A` 4 each; `03B` 5 + `04A` 7; `04B` 12 horizontal split).
2. **Table of Content / Project Index (`#111110` Obsidian):** Hover-dim ledger (`1.52fr / 0.78fr`), `#E97868` Spec triggers, and sticky `16:10` preview monitor.
3. **Profile Card (`#F3EFE6`, Preserved `v14`):** Rounded `16px` archival paper card with Production Crew Pass lanyard, availability pill, tactile broadcast switcher keycaps, and crimson-dotted timeline.
4. **Chapters `01` & `02` (`#F5F2EB` Paper + Recessed `#111110` Bays):** Broadcast `PGM`/`QUAD MV`, compact interactive 5-stage **Broadcast Signal Flow** SVG schematic (`01A`, hidden in print), Ningkost playable 9:16 Reels, Short Films, and playable 16:9 ILM Reels.
5. **Chapter `03` Bukanofficial Photography (`#0F0F0E` Gallery Darkroom):** Concert/editorial frames (`03A`) and event posters (`03B`) with `btn-paper-ink` Dossier controls.
6. **Chapter `04` Dhanis Web & 3D Stage Rig (`#F5F2EB` Paper):** Full-stack web showcase (`04A`) and live Three.js r188 3D Broadcast & Concert Stage Rig (`04B`).
7. **Clients Ledger + `Thank You.` Finale (`#111110` Obsidian + GLSL 35mm Grain) + Quiet Footer (incl. `KP Kit` link).**

## Dedicated KP & Production Kit Route (`/kit`)
Lazy-loaded `KpKitPage.tsx` alternating the exact same monograph surfaces:
1. **Paper Dossier Header (`#F5F2EB`):** Folio bar, back-to-monograph button, bold condensed `h1`, italic serif subtitle, and 4-column hairline Quick Facts ledger.
2. **Obsidian Screening Room & Downloads (`#111110`):** `1.28fr / 0.72fr` split pairing unmuted-capable Master Showreel 2026 player with 1-click PDF downloads (`izzul-fata-cv-2026-kp.pdf` + `izzul-fata-portfolio-deck-2026-email.pdf`).
3. **Paper Signal Flow & Role Readiness Matrix (`#F5F2EB`):** Full interactive 5-stage SVG schematic (`BroadcastSignalFlow.tsx`) + hairline-ruled 4-track table (`National TV KP`, `PH & Film`, `Bukanofficial`, `Web & 3D`).
4. **Obsidian Direct Inquiry Brief (`#111110`):** 4-tab inquiry selector building sanitized pre-filled `wa.me` & `mailto:` drafts, copy-email trigger, and scannable WhatsApp QR.

## Typography, Tokens & Print
- **Type:** `Bricolage Grotesque`, `DM Serif Display`, `Plus Jakarta Sans`, and `IBM Plex Mono` strictly for folio numbers, EXIF, protocols, and SMPTE timecodes.
- **Accent:** Single cinema vermilion (`#B83222` / `#962719` on paper, `#E97868` on obsidian); functional bus lines inside Signal Flow SVG (`#C83E2B` PGM, `#B0863D` Audio Cue, `#5893B3` IP/NDI/SRT). Zero `//` cyber-slash chrome, zero bounce easing.
- **Print & Compression:** `@media print` hides `.bbr-signal-wrap` and normalizes Chapter `03` back to `#F5F2EB` paper for exact **11-page A4 PDF** (`scripts/build_pdf_pack.py` compresses email edition via PyMuPDF `150 DPI` JPEG q82 to `< 8 MB`).
