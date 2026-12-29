# DESIGN.md: Izzul Fata Studio Monograph (v15)

See [PRODUCT.md](PRODUCT.md) for verified profile truth, audience, delivery modes, and honest-content rules.

## Direction & Live References
Redesigned from live browser inspection of 10 minimalist creative-director, cinematographer, photographer, and studio portfolios (`richstapleton.com`, `krisztianeder.com`, `henryhobson.com`, `martinfoucaut.com`, `coreastudios.com`, `iwonderu.se`, `studiohagenhall.com`, `kaitamaki.com`, `felixpeault.com`, `davidspaeth.com`).

## Visual System
- **Surfaces:** Flat full-bleed neutral matte carbon (`#0F0F0E`) alternating with full-bleed warm archival gallery paper (`#F2EFE9`) on Profile (`#behind-the-visuals`) and Section `03` Photography (`03A`, `03B`). No blue-navy cast, no background dot grid, no outer framed board container, and no drop shadows.
- **Typography & Ink:** `Bricolage Grotesque` (tight display headings), `DM Serif Display` (editorial titles, section numerals, profile heading, closing finale), `Plus Jakarta Sans` (readable body copy), and restrained `IBM Plex Mono` strictly for numeric indices, EXIF metadata, and SMPTE timecodes. On dark: `#EFECE6` primary / `#A59F95` secondary. On paper: `#141413` primary / `#56524A` secondary.
- **Accent:** Single cinema vermilion `#C83E2B` reserved strictly for active broadcast states (`PGM`), active playback indicators, and key focus cues. Zero amber uppercase `//` strings or pulsing status dots.
- **Geometry:** Sharp `0px` corners across photography plates, video monitors, index previews, buttons, and hairline-ruled ledger tables.

## Architecture & Chrome
- **Navigation:** One unified `54px` sticky edge-to-edge top masthead (`.studio-header`) with plain-text links, underline active states, a `1px` scroll hairline, and compact right-aligned utility controls (`Filter`, `EN/ID`, `CV`, `PDF`, `Pause/Play`). On viewports under `1040px`, controls move into a flat `0px` edge-to-edge bottom bar.
- **Hero & Index:** Full-width 16:9 widescreen hero plate with a 4-frame contact switcher above the fold at `1360x900`, followed immediately by a hairline-ruled `Production Index (08)` with a sticky right preview frame (hidden in `@media print` to retain the exact 11-page PDF deck).
- **Profile & Section Headers:** Restored v14 warm archival paper framed Profile card (`#F3EFE6`, `16px` radius) with interactive Production Crew Pass lanyard, availability pill, tactile broadcast switcher keycaps, crimson-dotted timeline, and rounded 1-page white ATS CV modal. Section headers use monumental serif numerals (`01` to `04`) on top hairlines instead of fake hardware monitor graphics.
- **Optical Backdrop:** `ThreeHeroAccent.tsx` renders only a whisper-quiet monochrome 35mm darkroom GLSL `ShaderMaterial` grain plane (`peak alpha <= 0.14`, zero floating primitives). Interactive 3D remains dedicated to `04B` (`ThreeWatchHero` and `ThreeWatchTrio`).
- **Print & CV:** `portfolio-deck-2026-v15.pdf` keeps an exact 11-page A4 print layout; `cv-izzul-fata-2026-v15.pdf` prints as a pure-white 1-page ATS resume.
