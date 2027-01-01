import {
  ingestedAvatarUrl,
  ingestedBoardPatches,
  ingestedProjects
} from './ingestedProjects.generated';
import type { PortfolioState } from './types';

/**
 * v16 Authentic 4-Pillar Hybrid Portfolio State for Izzulfata (STMM "MMTC" Yogyakarta).
 * Tactile Broadcast & Darkroom Atelier edition. All credits are verified.
 * Zero Unit Studio M4hakal, zero testimonials, zero Studio Mode.
 */
const baseProjects: PortfolioState['projects'] = [
  {
    id: 'proj-01a',
    code: '01A',
    section: '01',
    layout: 'showreel-broadcast',
    title: 'Live Broadcast & Studio Ops',
    subtitle: 'EVIO MULTIMEDIA, FLOW MEDIA, ACE ONE & NATIVE RADIO',
    clientLabel: 'Evio Multimedia Batch #4 & STMM MMTC Stations (2026)',
    role: 'vMix Operator, Stream Operator, Camera Person & Playback',
    summary:
      'Live multi-cam switching, streaming control, and studio playback across Evio Multimedia Batch #4 (vMix & Stream Operator), Flow Media (Camera Person), Ace One Radio (Playback Operator), Native Radio (vMix Operator), and STMM On Air TV/Radio documentation.',
    contributionHeading: 'Signal Flow & Live Control',
    contributionText:
      'Interactive multi-cam switcher and production chapter index across live broadcast setups at Evio Multimedia Batch #4, Flow Media, Ace One Radio, and Native Radio.',
    paletteHexes: ['#11100F', '#C83E2B', '#1F6E47', '#6CA8C8', '#C69C53'],
    techStack: ['vMix Live', 'NDI / SDI', 'Playback', 'Multi-Cam', '1080p60', 'RTMP Stream'],
    chapters: [
      { time: '01', label: 'Evio Batch #4 Live' },
      { time: '02', label: 'Flow Media Cam' },
      { time: '03', label: 'Ace One Playback' },
      { time: '04', label: 'Native Radio vMix' }
    ],
    dossier: {
      signalFlow:
        'Multi-cam HDMI/SDI and NDI feeds enter capture cards into vMix -> graphic overlays and lower-thirds -> VT playback & audio cueing bus -> real-time SRT/RTMP stream monitoring and local recording.',
      gearStack: [
        'vMix Live Switcher',
        'OBS Studio',
        'NDI / SDI / Capture Card',
        'Broadcast Camcorder & Mirrorless',
        'Playback Deck (VT & Bumper)',
        'Audio Cueing'
      ],
      fieldNotes:
        'Maintained clean camera transitions, graphic cue timing, and reliable audio sync across live radio/studio handoffs while keeping stream health monitored end-to-end.',
      deliverables: [
        '1080p60 live program output (Evio Batch #4 & Native Radio)',
        'Multi-angle event camera feed (Flow Media)',
        'Queued VT, bumper, and stinger playback (Ace One Radio)',
        'Broadcast control room & on-air documentation (STMM On Air)'
      ]
    },
    deliverableUrl: 'https://instagram.com/izzulft',
    slotImages: {},
    galleryImages: [],
    isTemplateSlot: false,
    createdAt: '2026-01-01'
  },
  {
    id: 'proj-01b',
    code: '01B',
    section: '01',
    layout: 'crimson-campaign',
    title: 'NINGKOST PODCAST & REELS',
    subtitle: 'Podcast Editing, Color Grading & 9:16 Vertical Shorts',
    clientLabel: 'Ningkost Podcast Production',
    role: 'Video Editor, Colorist & Shorts Editor',
    summary:
      'Full episode post-production and color grading for Podcast Ningkost Eps 1 "Gacoan", cut into three 1080x1920 vertical Shorts clips with matched skin tones and tight social pacing.',
    contributionHeading: 'Edit, Color & Vertical Pacing',
    contributionText:
      'Handled offline/online editing, color grading, B-roll pacing, and vertical 9:16 framing for all three social clips ("Fomo Bikin Gelisah", "Remaja Ikut Klitih", "Fomo Bukan Salah Zul").',
    paletteHexes: ['#C83E2B', '#C69C53', '#8E251A', '#F2ECE1'],
    dossier: {
      signalFlow:
        'Multi-track camera & audio sync -> offline story trim -> primary color match & grading -> 9:16 vertical reframe, captions & pacing -> H.264 social master export.',
      gearStack: [
        'Adobe Premiere Pro',
        'DaVinci Resolve',
        'CapCut',
        'Mirrorless Camera Rig',
        '1080x1920 Vertical Master'
      ],
      fieldNotes:
        'Condensed long conversational podcast beats into punchy vertical Shorts (0:55 to 1:40) with readable timing and matched skin tones across camera angles.',
      deliverables: [
        'Full episode edit & color grade: Podcast Ningkost Eps 1 "Gacoan"',
        '3 vertical Shorts clips (Fomo Gelisah, Remaja Klitih, Fomo Bukan Salah Zul)'
      ]
    },
    deliverableUrl: 'https://instagram.com/izzulft',
    slotImages: {},
    galleryImages: [],
    isTemplateSlot: false,
    createdAt: '2026-01-02'
  },
  {
    id: 'proj-01c',
    code: '01C',
    section: '01',
    layout: 'cream-orange',
    title: 'Short Films & Documentary',
    subtitle: 'GARIS TANGAN, SHORT MOVIE: KENAPA?, SEBAB AKIBAT, HARGA SEBUAH MIMPI & HOWS IT GOING TO END',
    clientLabel: 'STMM MMTC & Independent Film Productions',
    role: 'DOP, Assistant Camera, Camera Person & Online Editor',
    summary:
      'Five full uncut narrative and documentary films: "Dokumenter Garis Tangan Pengrajin" (08:39, Camera & Online Editor), vertical short "Short Movie: Kenapa?" (03:31, DOP), "Sebab Akibat" (DOP), silent short "Harga Sebuah Mimpi", and "How\'s It Going to End" (AC).',
    contributionHeading: 'Cinematography & Full Uncut Screening',
    contributionText:
      'Select any of the five films below to watch the complete uncut cut straight from Google Drive with zero trimming.',
    paletteHexes: ['#F2ECE1', '#C83E2B', '#181715', '#C69C53'],
    dossier: {
      signalFlow:
        'Blocking & lighting setup -> mirrorless/rig capture on tripod or gimbal -> ingest & proxy prep -> offline assembly -> online conform & finishing.',
      gearStack: [
        'Mirrorless Camera Rig',
        'Tripod & Gimbal Stabilizer',
        'Wireless Monitor Setup',
        'Adobe Premiere Pro',
        'DaVinci Resolve'
      ],
      fieldNotes:
        'Balanced motivated lighting on tight narrative studio sets while staying agile for unscripted documentary subjects inside craft workshops.',
      deliverables: [
        '"Dokumenter Garis Tangan Pengrajin" - 08:39 full cut (Camera & Online Editor)',
        '"Short Movie: Kenapa?" - 03:31 vertical 9:16 full cut (DOP)',
        '"Sebab Akibat" short film - full cut (Director of Photography)',
        '"Harga Sebuah Mimpi" silent short film - full cut',
        '"How\'s It Going to End" finale - full cut (Assistant Camera)'
      ]
    },
    deliverableUrl: 'https://instagram.com/izzulft',
    slotImages: {},
    galleryImages: [],
    isTemplateSlot: false,
    createdAt: '2026-01-03'
  },
  {
    id: 'proj-02a',
    code: '02A',
    section: '02',
    layout: 'midnight-cgi',
    title: 'Motion Graphics & ILM',
    subtitle: 'ILM BALIK BOTOLNYA & ALGORITMA SCROLL',
    clientLabel: 'STMM MMTC Motion Studio',
    role: 'Motion Designer & Animator',
    summary:
      'Animated public-service and explainer pieces including "ILM Balik Botolnya" (1080p25 subtitled) and "Algoritma Scroll" (16:9 kinetic explainer studio), built with timed typography, vector animation, and audio sync.',
    contributionHeading: 'Motion Pipeline',
    contributionText:
      'Designed visual assets, keyframe easing, timing sheets, and final rendered masters in After Effects, Premiere Pro, and EffectCraft.',
    paletteHexes: ['#11100F', '#6CA8C8', '#C83E2B', '#C69C53'],
    dossier: {
      signalFlow:
        'Script & beat board -> vector asset & type layout -> After Effects keyframe timing & graph easing -> subtitle/audio sync -> 1080p25 broadcast master.',
      gearStack: [
        'Adobe After Effects',
        'Adobe Premiere Pro',
        'EffectCraft',
        'Broadcast Packaging (Bumper / Lower-Third / ILM)',
        '1080p25 Master'
      ],
      fieldNotes:
        'Structured data callouts and kinetic captions so public-service messages remain legible within short broadcast durations.',
      deliverables: [
        '"ILM Balik Botolnya" (1080p25 subtitled PSA master)',
        '"Algoritma Scroll" (16:9 kinetic explainer reel)'
      ]
    },
    deliverableUrl: 'https://instagram.com/izzulft',
    slotImages: {},
    galleryImages: [],
    isTemplateSlot: false,
    createdAt: '2026-01-04'
  },
  {
    id: 'proj-03a',
    code: '03A',
    section: '03',
    layout: 'photo-editorial',
    photographySlug: 'band',
    title: 'Band Photography',
    subtitle: 'M4HAKAL & THE LUCY PERFORMANCE ARCHIVE',
    clientLabel: 'M4HAKAL & The Lucy (Bukanofficial)',
    role: 'Photographer & Retoucher',
    summary:
      'Pure band performance and musician portraiture with zero mixing of other genres: M4HAKAL full-band halo & monitor frames (AXPO), LOTM guitar duo & crowd curtain call, plus The Lucy Chroma red Stratocaster and fisheye drum perspective.',
    contributionHeading: 'Musician Framing & Performance Energy',
    contributionText:
      'Click any frame to open the fullscreen 35mm contact sheet viewer, or jump straight into all 13 curated Band frames.',
    paletteHexes: ['#0B0A09', '#C83E2B', '#E6DDD0', '#575148'],
    exifMeta: ['35mm', 'f/1.8', '1/250s', 'ISO 1600'],
    dossier: {
      signalFlow:
        'Pit and side-wing position check -> burst capture on Sony ILCE-6300 -> contact sheet culling -> Lightroom tonal grading -> Photoshop cleanup & export.',
      gearStack: ['Sony ILCE-6300 (a6300)', 'Adobe Lightroom', 'Adobe Photoshop', 'Fisheye & Fast Prime'],
      fieldNotes:
        'Prioritized clean instrument silhouettes, eye contact, and natural skin tones under deep red washes and tungsten spotlights.',
      deliverables: [
        'M4HAKAL AXPO, LOTM & Chroma band selects',
        'The Lucy Chroma & backstage drum fisheye series',
        'Full 13-frame pure Band archive at /photography/band'
      ]
    },
    slotImages: {},
    galleryImages: [],
    isTemplateSlot: false,
    createdAt: '2026-01-07'
  },
  {
    id: 'proj-03b',
    code: '03B',
    section: '03',
    layout: 'photo-series',
    photographySlug: 'stage',
    title: 'Stage & Concert Lighting',
    subtitle: 'SHOWKLIK 2025 & M4HAKAL AXPO 2026 LIGHTING ARCHITECTURE',
    clientLabel: 'Showklik 2025 & M4HAKAL AXPO (Bukanofficial)',
    role: 'Stage Photographer & Colorist',
    summary:
      'Dedicated wide stage architecture and truss-beam series capturing four distinct lighting moods across Showklik 2025 (Band A teal, Band B amber, Band C wide arena, Band D crimson) paired with M4HAKAL AXPO vertical and horizontal stage frames.',
    contributionHeading: 'Lighting Architecture & Contrast Control',
    contributionText:
      'Balanced smoke haze, truss spotlights, and LED backdrops without crushing shadows. Click any frame to inspect full-screen, or open all 8 Stage frames.',
    paletteHexes: ['#0B0A09', '#2E6A7C', '#D18229', '#B83928'],
    exifMeta: ['35mm', 'f/2.2', '1/320s', 'ISO 1600'],
    dossier: {
      signalFlow:
        'FOH wide metering across lighting cues -> high-contrast RAW/JPG capture on Sony ILCE-6300 -> highlight recovery & color separation in Lightroom.',
      gearStack: ['Sony ILCE-6300 (a6300)', 'Wide-Angle Framing', 'Adobe Lightroom', 'Adobe Photoshop'],
      fieldNotes:
        'Framed full stage geometry so beams, truss rigs, and performer silhouettes read clearly before individual close-ups.',
      deliverables: [
        'Showklik 2025 lighting sets (Band A teal, B amber, C wide, D crimson)',
        'M4HAKAL AXPO wide red vertical & stage truss studies',
        'Full 8-frame pure Stage archive at /photography/stage'
      ]
    },
    slotImages: {},
    galleryImages: [
      { id: '03b-1', url: '/media/photography/stage/st-05-showklik-bandc-wide.webp', caption: 'Showklik 2025: Band C Full Wide Stage' },
      { id: '03b-2', url: '/media/photography/stage/st-07-axpo-wide-red-vert.webp', caption: 'M4HAKAL AXPO: Vertical Red Stage Beams' },
      { id: '03b-3', url: '/media/photography/stage/st-08-axpo-wide-stage.webp', caption: 'M4HAKAL AXPO: Wide Arena Stage Rig' },
      { id: '03b-4', url: '/media/photography/stage/st-03-showklik-banda-teal.webp', caption: 'Showklik 2025: Band A Teal Backlight' },
      { id: '03b-5', url: '/media/photography/stage/st-04-showklik-bandb-amber.webp', caption: 'Showklik 2025: Band B Amber Wash' },
      { id: '03b-6', url: '/media/photography/stage/st-06-showklik-bandd-crimson.webp', caption: 'Showklik 2025: Band D Crimson Silhouettes' }
    ],
    isTemplateSlot: false,
    createdAt: '2026-01-08'
  },
  {
    id: 'proj-03c',
    code: '03C',
    section: '03',
    layout: 'photo-series',
    photographySlug: 'gigs',
    title: 'Gigs & Club Sets',
    subtitle: 'THE GARDENS, THE LUCY 25AM, GIGS SYMPHONIMA & APKRIND',
    clientLabel: 'Independent Gigs Archive (Bukanofficial)',
    role: 'Photographer & Retoucher',
    summary:
      'Pure intimate venue and club gig photography: The Gardens neon trio, The Lucy at 25AM monochrome vocal & direct-flash floor solo, Gigs Symphonima overhead drum kit & cymbal angle, and APKRIND film-toned Night in 2000.',
    contributionHeading: 'Small-Room Flash & Crowd Proximity',
    contributionText:
      'Adapted quickly between neon club washes, direct strobe flash, and monochrome grain in tight rooms. Open all 9 Gigs frames via the gallery link.',
    paletteHexes: ['#0B0A09', '#2E5B78', '#B83928', '#EFECE6'],
    exifMeta: ['35mm', 'f/2.0', '1/250s', 'ISO 1600'],
    dossier: {
      signalFlow:
        'Venue soundcheck metering -> floor-level & drum-riser capture on Sony ILCE-6300 -> strobe & ambient mix -> Lightroom film-tone grading.',
      gearStack: ['Sony ILCE-6300 (a6300)', 'Direct-Flash Strobe', 'Adobe Lightroom', 'Adobe Photoshop'],
      fieldNotes:
        'Worked close to performers and amplifiers inside low-ceiling venues while keeping crowd energy and stage texture intact.',
      deliverables: [
        'The Gardens neon trio & APKRIND film-toned gig sets',
        'The Lucy at 25AM flash floor & monochrome vocal selects',
        'Gigs Symphonima overhead drum angles (9 total at /photography/gigs)'
      ]
    },
    slotImages: {},
    galleryImages: [
      { id: '03c-1', url: '/media/photography/gigs/gg-08-gardens-neon-trio.webp', caption: 'The Gardens: Neon Club Trio' },
      { id: '03c-2', url: '/media/photography/gigs/gg-10-25am-vocal-bw.webp', caption: 'The Lucy at 25AM: Monochrome Vocalist' },
      { id: '03c-3', url: '/media/ingested/proj-03c/02-thelucy-25am-flash.webp', caption: 'The Lucy at 25AM: Direct-Flash Floor Solo' },
      { id: '03c-4', url: '/media/photography/gigs/gg-07-symphonima-overhead-kit.webp', caption: 'Gigs Symphonima: Overhead Drum Kit' },
      { id: '03c-5', url: '/media/archive/arc-s02-apkrind-film.webp', caption: 'APKRIND: Night in 2000 Film Tone' },
      { id: '03c-6', url: '/media/ingested/proj-03c/04-symphonima-cymbal.webp', caption: 'Gigs Symphonima: Overhead Cymbal Angle' }
    ],
    isTemplateSlot: false,
    createdAt: '2026-01-08'
  },
  {
    id: 'proj-03d',
    code: '03D',
    section: '03',
    layout: 'photo-series',
    photographySlug: 'sports',
    title: 'Sports Photography',
    subtitle: 'FUTSAL 2026: UNY, STMM & TOURNAMENT COVERAGE',
    clientLabel: 'Futsal 2026 Match Coverage (Bukanofficial)',
    role: 'Sports Photographer',
    summary:
      'Pure indoor court action with zero mixed genres: 1v1 box finish vs UNY, full-stride sprint duel, mid-air challenge, goalkeeper net framing, #99 strike follow-through, and #16 dribble drive frozen at 1/1000s.',
    contributionHeading: 'High-Shutter Burst & Court Anticipation',
    contributionText:
      'Positioned low along the goal line and corner arcs to freeze ball impact and duels cleanly under indoor arena lighting.',
    paletteHexes: ['#141413', '#B83928', '#2E5B78', '#EFECE6'],
    exifMeta: ['50mm', 'f/2.8', '1/1000s', 'ISO 800'],
    dossier: {
      signalFlow:
        'Goal-line positioning -> 1/1000s continuous burst on Sony ILCE-6300 -> action peak culling -> Lightroom flicker white-balance & contrast grade.',
      gearStack: ['Sony ILCE-6300 (a6300)', 'High-Shutter Burst Mode', 'Adobe Lightroom'],
      fieldNotes:
        'Anticipated keeper dives and touchline tackles early to freeze crisp limb separation and clean net geometry.',
      deliverables: [
        'Futsal 2026 vs UNY & STMM action series',
        '6 highlighted court frames on Home; 7 total at /photography/sports'
      ]
    },
    slotImages: {},
    galleryImages: [
      { id: '03d-1', url: '/media/ingested/proj-03d/01-hero-futsal-finish.webp', caption: 'Futsal 2026: 1v1 Box Finish vs UNY' },
      { id: '03d-2', url: '/media/photography/sports/sp-05-futsal-sprint-duel.webp', caption: 'Futsal 2026: Touchline Sprint Duel' },
      { id: '03d-3', url: '/media/ingested/proj-03d/02-futsal-aerial.webp', caption: 'Futsal 2026: Mid-Air Challenge' },
      { id: '03d-4', url: '/media/photography/sports/sp-03-futsal-keeper-net.webp', caption: 'Futsal 2026: Goalkeeper Net Frame' },
      { id: '03d-5', url: '/media/photography/sports/sp-04-futsal-strike-99.webp', caption: 'Futsal 2026: #99 Strike Follow-Through' },
      { id: '03d-6', url: '/media/photography/sports/sp-07-futsal-dribble-16.webp', caption: 'Futsal 2026: #16 Dribble Drive' }
    ],
    isTemplateSlot: false,
    createdAt: '2026-01-09'
  },
  {
    id: 'proj-03e',
    code: '03E',
    section: '03',
    layout: 'photo-series',
    photographySlug: 'culture',
    title: 'Cultural Documentary',
    subtitle: 'KIRAB BUDAYA 2026: PROCESSION, RITUAL & COMMUNITY',
    clientLabel: 'Kirab Budaya 2026 (Bukanofficial)',
    role: 'Documentary Photographer',
    summary:
      'Pure Javanese cultural documentary: street procession march, incense smoke vertical portrait, close-up rebana rhythm, sunlit prayer chamber, traditional ensemble portrait, and community umbrella gathering.',
    contributionHeading: 'Natural Light & Ritual Pacing',
    contributionText:
      'Documented procession rhythm respectfully from street level to quiet interior prayer rooms using only ambient daylight.',
    paletteHexes: ['#1A1714', '#D7C4A2', '#8B4A2B', '#EFECE6'],
    exifMeta: ['35mm', 'f/2.8', '1/500s', 'ISO 400'],
    dossier: {
      signalFlow:
        'Route walk ahead of procession -> natural-light editorial capture on Sony ILCE-6300 -> sequence pacing -> cohesive warm Lightroom grade.',
      gearStack: ['Sony ILCE-6300 (a6300)', 'Ambient Daylight Metering', 'Adobe Lightroom'],
      fieldNotes:
        'Retained authentic skin tones and textile weaves across harsh midday sun, drifting incense, and sheer window-lit interiors.',
      deliverables: [
        'Kirab Budaya 2026 procession, ritual & ensemble plates',
        '6 highlighted documentary frames on Home; 8 total at /photography/culture'
      ]
    },
    slotImages: {},
    galleryImages: [
      { id: '03e-1', url: '/media/photography/culture/cu-04-kirab-street-march.webp', caption: 'Kirab Budaya 2026: Street Procession March' },
      { id: '03e-2', url: '/media/photography/culture/cu-03-kirab-incense.webp', caption: 'Kirab Budaya 2026: Incense Smoke Portrait' },
      { id: '03e-3', url: '/media/photography/culture/cu-05-kirab-rebana-close.webp', caption: 'Kirab Budaya 2026: Rebana Close-Up' },
      { id: '03e-4', url: '/media/ingested/proj-03d/04-kirab-prayer.webp', caption: 'Kirab Budaya 2026: Prayer Chamber' },
      { id: '03e-5', url: '/media/photography/culture/cu-07-kirab-ensemble-group.webp', caption: 'Kirab Budaya 2026: Traditional Ensemble' },
      { id: '03e-6', url: '/media/photography/culture/cu-08-kirab-community-umbrellas.webp', caption: 'Kirab Budaya 2026: Community Umbrellas' }
    ],
    isTemplateSlot: false,
    createdAt: '2026-01-09'
  },
  {
    id: 'proj-03f',
    code: '03F',
    section: '03',
    layout: 'photo-series',
    photographySlug: 'portraits',
    title: 'Portraits & Profile',
    subtitle: 'NUMINOUS CREW & PETAK UMPET EDITORIAL SESSIONS',
    clientLabel: 'Numinous Crew & Petak Umpet (Bukanofficial)',
    role: 'Portrait Photographer & Retoucher',
    summary:
      'Pure portrait and profile direction framed at native vertical proportions: Petak Umpet group visual session paired with Numinous Crew street portraits in color and monochrome around campus steps, concrete walls, and red hydrants.',
    contributionHeading: 'Vertical Framing & Editorial Styling',
    contributionText:
      'Directed clean posture, color accents, and architectural lines with zero head cropping across full-length profile plates.',
    paletteHexes: ['#141413', '#B83928', '#C9B9A2', '#EFECE6'],
    exifMeta: ['50mm', 'f/2.0', '1/400s', 'ISO 200'],
    dossier: {
      signalFlow:
        'Location scouting & wardrobe color check -> posed/candid framing on Sony ILCE-6300 -> color & B&W look matching in Lightroom/Photoshop.',
      gearStack: ['Sony ILCE-6300 (a6300)', '50mm Portrait Framing', 'Adobe Lightroom', 'Adobe Photoshop'],
      fieldNotes:
        'Balanced crisp sunlight shadow lines against urban concrete and brick textures to keep subjects separated and effortless.',
      deliverables: [
        'Petak Umpet visual portrait set',
        'Numinous Crew color & monochrome profile plates',
        'Full 7-frame pure Portraits archive at /photography/portraits'
      ]
    },
    slotImages: {},
    galleryImages: [
      { id: '03f-1', url: '/media/ingested/proj-03b/02-02-mockup-petakumpet.webp', caption: 'Petak Umpet: Group Visual Portrait' },
      { id: '03f-2', url: '/media/photography/portraits/pt-06-numinous-hydrant-color.webp', caption: 'Numinous Crew: Red Hydrant Color Portrait' },
      { id: '03f-3', url: '/media/archive/arc-k09-numinous-cone.webp', caption: 'Numinous Crew: Campus Steps & Cone' },
      { id: '03f-4', url: '/media/photography/portraits/pt-07-numinous-concrete-color.webp', caption: 'Numinous Crew: Concrete Wall Portrait' },
      { id: '03f-5', url: '/media/ingested/proj-03a/05-05-portrait-numinous.webp', caption: 'Numinous Crew: Editorial Street Profile' },
      { id: '03f-6', url: '/media/ingested/proj-03d/05-numinous-hydrant-bw.webp', caption: 'Numinous Crew: Hydrant Monochrome' }
    ],
    isTemplateSlot: false,
    createdAt: '2026-01-09'
  },
  {
    id: 'proj-03g',
    code: '03G',
    section: '03',
    layout: 'photo-series',
    photographySlug: 'documentation',
    title: 'Event & Broadcast Documentation',
    subtitle: 'UPNEXT, SHOWKLIK FOH, INAUGURASI 2026 & BBC NEWS VISIT',
    clientLabel: 'STMM MMTC Campus & Broadcast Documentation',
    role: 'Documentation Photographer (Bukanofficial)',
    summary:
      'Pure event and broadcast control-room documentation photographed by Izzulfata (documentation credit, separate from desk operator roles): UPNext stage and switcher room, Showklik FOH station, Inaugurasi 2026 ceremonies, and BBC News studio visit.',
    contributionHeading: 'Honest Documentary Crediting',
    contributionText:
      'FOH, switcher, and intercom frames here document crews at work through Izzul\'s camera lens. Open all 13 documentation frames in the full gallery.',
    paletteHexes: ['#0B0A09', '#6CA8C8', '#C69C53', '#EFECE6'],
    exifMeta: ['35mm', 'f/2.5', '1/160s', 'ISO 1600'],
    dossier: {
      signalFlow:
        'Control-room and stage-wing documentation -> silent shutter capture -> accurate crew-vs-photographer crediting -> Lightroom delivery sets.',
      gearStack: ['Sony ILCE-6300 (a6300)', 'Adobe Lightroom', 'Low-Light Event Coverage'],
      fieldNotes:
        'Maintained transparent crediting separating Izzul\'s photography documentation from live switcher/FOH desk operator assignments.',
      deliverables: [
        'UPNext stage & vMix control-room documentation',
        'Showklik 2025 FOH desk documentation',
        'Inaugurasi 2026 ceremonies & BBC News studio visit (13 total at /photography/documentation)'
      ]
    },
    slotImages: {},
    galleryImages: [
      { id: '03g-1', url: '/media/ingested/proj-03b/01-01-hero-upnext.webp', caption: 'UPNext: Live Broadcast Control Room (Doc)' },
      { id: '03g-2', url: '/media/ingested/proj-03b/05-05-c-inaugurasi-flag.webp', caption: 'Inaugurasi 2026: Switcher & Hollyland Crew (Doc)' },
      { id: '03g-3', url: '/media/archive/arc-b05-showklik-foh.webp', caption: 'Showklik 2025: Live FOH Desk (Doc)' },
      { id: '03g-4', url: '/media/archive/arc-b06-upnext-control.webp', caption: 'UPNext On-Air: vMix & Stream Deck (Doc)' },
      { id: '03g-5', url: '/media/photography/documentation/dc-15-bbc-guest-phone.webp', caption: 'BBC News Visit: Studio Walkthrough (Doc)' },
      { id: '03g-6', url: '/media/archive/arc-c07-inaugurasi-bem-flag.webp', caption: 'Inaugurasi 2026: BEM STMM MMTC Flag Ceremony' }
    ],
    isTemplateSlot: false,
    createdAt: '2026-01-09'
  },
  {
    id: 'proj-04a',
    code: '04A',
    section: '04',
    layout: 'web-3d-showcase',
    title: 'Dhanis Pro & Interactive Web',
    subtitle: 'SOLO FULL-STACK RENTAL PORTAL, DHANIS AI & OPS BACKEND',
    clientLabel: 'Dhanis Production (Live Production App)',
    role: 'Solo Full-Stack / Lead Builder',
    summary:
      'End-to-end build for a Yogyakarta sound, lighting, and staging vendor serving 1,000+ DIY & Central Java events: frontend UI/UX with a real-time equipment rental catalog, Dhanis AI automated package advisor, PostgreSQL database, and internal operations portal.',
    contributionHeading: 'Production Stack, Dhanis AI & Ops Portal',
    contributionText:
      'Inspect the live desktop laptop and mobile device mockups beside the summary, or open the Dhanis Production web app and GitHub repository directly below.',
    paletteHexes: ['#11100F', '#C83E2B', '#6CA8C8', '#EFECE6'],
    techStack: ['JavaScript', 'PostgreSQL', 'Dhanis AI', 'React 19', 'TypeScript', 'GSAP', 'Vercel'],
    dossier: {
      signalFlow:
        'Responsive rental catalog UI -> Dhanis AI automated event package advisor -> PostgreSQL inventory & booking backend -> internal operations tracking portal deployed on Vercel.',
      gearStack: [
        'JavaScript & TypeScript',
        'React 19 & GSAP',
        'PostgreSQL',
        'Dhanis AI Integration',
        'Vercel Hosting'
      ],
      fieldNotes:
        'Designed and shipped solo from UX architecture through database schema and AI recommendation prompts so non-technical event teams can quote packages quickly.',
      deliverables: [
        'Live event equipment catalog (1,000+ DIY & Central Java events)',
        'Dhanis AI automated package recommendation flow',
        'PostgreSQL database & internal operations portal',
        'Portfolio 2026 web platform (React 19 + TypeScript + GSAP + WebGL shader)'
      ]
    },
    deliverableUrl: 'https://dhanisproduction.vercel.app',
    repoUrl: 'https://github.com/izzulfata052-ui/dhanisproduction',
    slotImages: {},
    galleryImages: [],
    isTemplateSlot: false,
    createdAt: '2026-01-09'
  }
];

const patchedBaseProjects: PortfolioState['projects'] = baseProjects.map((project) => {
  const patch = ingestedBoardPatches[project.id];
  if (!patch) return project;
  return {
    ...project,
    ...patch,
    slotImages: {
      ...project.slotImages,
      ...(patch.slotImages ?? {})
    }
  };
});

export const defaultPortfolioState: PortfolioState = {
  version: 7,
  profile: {
    displayName: 'Izzulfata',
    roleLine: 'Hybrid Creative Technologist \u00b7 Broadcast, Film, Photo & Web',
    location: 'Yogyakarta, Indonesia',
    year: '2026',
    birthLine: 'Yogyakarta \u2022 2026',
    showTemplateBadges: false,
    avatarUrl: ingestedAvatarUrl,
    bio: [
      'Matekstosi student at STMM "MMTC" Yogyakarta working across live broadcast production (vMix operator, stream operator, playback, camera person), short films, video editing, motion graphics, and Bukanofficial Photograph.',
      'I also architect and ship production web apps as a solo full-stack builder using JavaScript, PostgreSQL, React, TypeScript, GSAP, and Three.js, including Dhanis Production (1,000+ DIY & Central Java events).'
    ],
    contacts: [
      {
        id: 'email',
        label: 'Email',
        value: 'izzulfata052@gmail.com',
        href: 'mailto:izzulfata052@gmail.com',
        external: false
      },
      {
        id: 'location',
        label: 'Location',
        value: 'Yogyakarta, Indonesia',
        href: '#behind-the-visuals',
        external: false
      },
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        value: '088233790806',
        href: 'https://wa.me/6288233790806?text=Halo%20Izzul%2C%20saya%20melihat%20portofolio%202026%20kamu%20dan%20ingin%20berdiskusi%20soal%20KP%20atau%20proyek.',
        external: true
      },
      {
        id: 'instagram',
        label: 'Instagram',
        value: '@izzulft',
        href: 'https://instagram.com/izzulft',
        external: true
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'izzulfata052-ui',
        href: 'https://github.com/izzulfata052-ui',
        external: true
      }
    ],
    toolkit: [
      { id: 'pr', code: 'Pr', name: 'Premiere Pro & Resolve', bg: '#181715', fg: '#EFECE6', note: 'Offline/online edit & color grading' },
      { id: 'ae', code: 'Ae', name: 'After Effects', bg: '#181715', fg: '#EFECE6', note: 'Motion graphics & broadcast ILM' },
      { id: 'vm', code: 'vM', name: 'vMix Live', bg: '#181715', fg: '#EFECE6', note: 'Live broadcast, playback & stream' },
      { id: 'ps', code: 'Lr', name: 'Lightroom & Photoshop', bg: '#181715', fg: '#EFECE6', note: 'Sony a6300 retouch & grading' },
      { id: 'd3', code: '3D', name: '3D & WebGL', bg: '#181715', fg: '#EFECE6', note: 'Three.js r188 & WebGL shaders' },
      { id: 'dev', code: 'Dev', name: 'Full-Stack Web', bg: '#181715', fg: '#EFECE6', note: 'React, TS, PostgreSQL & GSAP' }
    ],
    capabilities: [
      'vMix Live & Streaming',
      'Camera, DOP & Playback',
      'Offline/Online Edit & Color',
      'Motion Graphics & ILM',
      'Stage Photo (Bukanofficial)',
      'Visual Direction',
      'Full-Stack Web Dev',
      'Interactive 3D & GSAP'
    ],
    education: [
      {
        id: 'edu-1',
        period: '2024\nPresent',
        organization: 'STMM "MMTC" Yogyakarta',
        title: 'Manajemen Teknik Studio Produksi (Matekstosi)',
        isTemplateSlot: false
      },
      {
        id: 'edu-2',
        period: 'Grad.\n2024',
        organization: 'SMA Negeri 1 Wedung',
        title: 'Senior High School',
        isTemplateSlot: false
      }
    ],
    career: [
      {
        id: 'car-1',
        period: '2026',
        organization: 'Evio Multimedia (Batch #4)',
        title: 'vMix Operator & Stream Operator',
        isTemplateSlot: false
      },
      {
        id: 'car-2',
        period: '2026',
        organization: 'Flow Media, Ace One & Native Radio',
        title: 'Camera Person, Playback & vMix Operator',
        isTemplateSlot: false
      },
      {
        id: 'car-3',
        period: '2025\n2026',
        organization: 'Bukanofficial (Sub-Brand)',
        title: 'Stage, Concert & Editorial Photographer',
        isTemplateSlot: false
      },
      {
        id: 'car-4',
        period: '2025\n2026',
        organization: 'Dhanis Production, Film & Motion',
        title: 'Solo Full-Stack Builder, DOP, Editor & Motion Designer',
        isTemplateSlot: false
      }
    ],
    collaborators: [
      {
        id: 'col-1',
        name: 'Evio Multimedia',
        category: 'Live Broadcast',
        logoUrl: '/media/logos/brands/evio-multimedia-dark.webp',
        logoWidth: 560,
        logoHeight: 225,
        isTemplateSlot: false
      },
      {
        id: 'col-2',
        name: 'Dhanis Production',
        category: 'Event Web & Ops',
        logoUrl: '/media/logos/brands/dhanis-production-dark.webp',
        logoWidth: 560,
        logoHeight: 198,
        isTemplateSlot: false
      },
      {
        id: 'col-3',
        name: 'Flow Media',
        category: 'Live Station',
        logoUrl: '/media/logos/brands/flow-media-dark.webp',
        logoWidth: 560,
        logoHeight: 196,
        isTemplateSlot: false
      },
      {
        id: 'col-4',
        name: 'Ace One Radio',
        category: 'Broadcast Radio',
        logoUrl: '/media/logos/brands/ace-one-radio.webp',
        logoWidth: 560,
        logoHeight: 310,
        isTemplateSlot: false
      },
      {
        id: 'col-5',
        name: 'Native Radio',
        category: 'Broadcast Radio',
        logoUrl: '/media/logos/brands/native-radio.webp',
        logoWidth: 560,
        logoHeight: 234,
        logoSurface: 'dark',
        isTemplateSlot: false
      },
      {
        id: 'col-6',
        name: 'Bukanofficial',
        category: 'Photography Sub-Brand',
        logoUrl: '/media/logos/brands/bukanofficial-dark.webp',
        logoWidth: 521,
        logoHeight: 320,
        isTemplateSlot: false
      },
      {
        id: 'col-7',
        name: 'M4HAKAL',
        category: 'Concert Archive',
        logoUrl: '/media/logos/brands/mahakal-dark.webp',
        logoWidth: 560,
        logoHeight: 191,
        isTemplateSlot: false
      },
      {
        id: 'col-8',
        name: 'Ningkost Podcast',
        category: 'Podcast & Shorts',
        logoUrl: '/media/logos/brands/ningkost-podcast.webp',
        logoWidth: 301,
        logoHeight: 320,
        isTemplateSlot: false
      },
      {
        id: 'col-9',
        name: 'Showklik',
        category: 'Live Music Event',
        logoUrl: '/media/logos/brands/showklik-dark.webp',
        logoWidth: 560,
        logoHeight: 130,
        isTemplateSlot: false
      },
      {
        id: 'col-10',
        name: 'The Lucy',
        category: 'Concert Photo',
        logoUrl: '/media/logos/brands/the-lucy.webp',
        logoWidth: 560,
        logoHeight: 258,
        isTemplateSlot: false
      },
      {
        id: 'col-11',
        name: 'Numinous Production',
        category: 'Film & Editorial Crew',
        logoUrl: '/media/logos/brands/numinous-production.webp',
        logoWidth: 560,
        logoHeight: 171,
        isTemplateSlot: false
      },
      {
        id: 'col-12',
        name: 'The Gardens',
        category: 'Live Music Stage',
        logoUrl: '/media/logos/brands/the-gardens-dark.webp',
        logoWidth: 342,
        logoHeight: 320,
        isTemplateSlot: false
      }
    ]
  },
  sections: [
    {
      code: '01',
      headingLine1: 'Broadcast &',
      headingLine2: 'Video Production',
      pillItems: ['vMix & Stream', 'Camera & DOP', 'Film & Editing'],
      pillPosition: 'under-left',
      accent: 'cyan',
      lcdSide: 'right'
    },
    {
      code: '02',
      headingLine1: 'Motion Graphics',
      headingLine2: '& Broadcast ILM',
      pillItems: ['After Effects', 'Kinetic Titles', '1080p25 Master'],
      pillPosition: 'inline-right',
      subRoleNote: 'Public Service Motion & Kinetic Explainer Pipelines',
      accent: 'coral',
      lcdSide: 'left'
    },
    {
      code: '03',
      headingLine1: 'Photography &',
      headingLine2: 'Visual Direction',
      pillItems: ['Bukanofficial', 'Sony ILCE-6300'],
      pillPosition: 'inline-left',
      accent: 'yellow',
      lcdSide: 'right'
    },
    {
      code: '04',
      headingLine1: 'Creative Web &',
      headingLine2: 'Full-Stack Apps',
      pillItems: ['Dhanis Pro AI', 'PostgreSQL', 'React & GSAP'],
      pillPosition: 'inline-right',
      subRoleNote: 'Solo Full-Stack Production Web & AI Rental Workflows',
      accent: 'violet',
      lcdSide: 'left'
    }
  ],
  projects: [...ingestedProjects, ...patchedBaseProjects]
};
