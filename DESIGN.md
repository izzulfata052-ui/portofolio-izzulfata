# DESIGN.md: Izzul Fata Hybrid 4-Pillar Portfolio (v9.1 / Impeccable v4.13.21)

Dial: `ENERGY 3 / RHYTHM 3 / MOTION 3`

See [PRODUCT.md](PRODUCT.md) for product truth, audience, delivery modes, and honest-content rules.

## Visual System
- **Identity:** Authentic personal portfolio for **Izzul Fata** (Yogyakarta), covering live broadcast (`camera person`, `vMix playback`, `stream operator`), video editing, motion graphics, 3D labs, photography, and web development.
- **Canvas:** Centered `1280px` dotted artboard (`#F7F8FA` with `#D4D8DF` dots every `32px`) framed inside `#F9F9F9` with `#E7E7E7` outer hairlines on desktop (`>= 1300px`).
- **Framing:** White matte bezel (`6px` mobile, `12px` desktop), `22px` mobile / `36px` desktop radius, layered soft drop shadows.
- **Typography:** Self-hosted `Plus Jakarta Sans` (display `800` & body), `DM Serif Display` (high-contrast editorial serif on `01-A` / `03-A`, italic title on `02-A`), and `IBM Plex Mono` (codes, EXIF specs, timecodes, metadata). Unused `bricolage-grotesque` font imports removed to trim bundle payloads.
- **Color Contrast (WCAG AA >= 4.5:1):** Light editorial canvas (`#F7F8FA` / `#212A2F`), dark broadcast control room (`#0E1118` / `#FFFFFF`), obsidian web/3D deck (`#111622` / `#FFFFFF`), and alternating LCD accents (`cyan`, `coral`, `yellow`, `violet`).

## Modular File Structure
- `src/styles/tokens.css`, `base.css`, `components.css`, `boards.css`, `print.css` (all hand-written CSS/TSX files under `1,000` lines).
- `src/components/CaseStudyBoard.tsx` routes to `src/components/boards/HybridPillarBoards.tsx` (`01-A`, `03-A`, `04-A` + `PhotoGalleryLightbox`) and `src/components/boards/StudioShowcaseBoards.tsx` (`02-A`..`02-E`, `03-B`, `03-C`).
- `src/components/PortfolioErrorBoundary.tsx` handles runtime errors with reload and saved-edit reset recovery controls.
- `public/favicon.svg`, `public/apple-touch-icon.png`, `public/icon-512.png`, `public/og-preview.png`, `public/site.webmanifest`, and `public/404.html`.

## Motion Thesis & Reduced Motion
- **Navigation Continuity:** Scroll-activated floating `FloatingChapterNav` with live CSS `--scroll-progress` hairline (zero React re-renders per scroll frame) and smooth Lenis anchor navigation.
- **Focal Hero Sequence:** Aperture `clipPath` reveal on the sky stage plus one-shot circle-to-capsule expansion on the identity pill (stays 100% legible afterward).
- **Pillar-Specific Choreography:** Directional masked slide-ins on dividers `01`..`04`, scrubbed 3D `rotationY` + `y` LCD float, Broadcast scale-settle + chapter stagger, Photo shutter `clipPath` reveal, Web/3D layered depth tilt, Profile timeline stagger, and Closing one-shot typewriter + staggered blur-to-sharp contact pills + subtle magnetic glide.
- **Intentional Reduced Motion & Pause Control:** `prefers-reduced-motion: reduce` stops keyframes, looping motion, and spatial hover transforms while preserving subtle `140ms` opacity, color, and background-color feedback on controls and dialogs. Rail `Pause`/`Play` toggle (`.motion-paused`) pauses ambient animations immediately.
