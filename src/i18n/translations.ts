import type { CvTrackId, PortfolioProject, PortfolioSectionMeta, PortfolioState } from '../data/types';

export type Locale = 'en' | 'id';

const LANG_STORAGE_KEY = 'izzul_fata_lang';

export interface HeroFrameCopy {
  id: 'broadcast' | 'cinema' | 'stage' | 'web';
  code: string;
  tag: string;
  title: string;
  caption: string;
  exif: string;
  evStep: number;
  src: string;
  href: string;
  alt: string;
}

export interface SpotlightItemCopy {
  code: string;
  sectionCode: '01' | '02' | '03' | '04';
  title: string;
  formatTag: string;
  credits: string;
  summary: string;
  src: string;
  alt: string;
  href: string;
}

export interface DisciplineSpotlightCopy {
  railLabel: string;
  heading: string;
  tablistAria: string;
  exploreCta: string;
  filterCta: string;
  items: SpotlightItemCopy[];
}

export interface CvTrackCopy {
  label: string;
  roleLine: string;
  summaryText: string;
  experience: Array<{ org: string; period: string; title: string }>;
  projects: Array<{ title: string; role: string; note: string }>;
  tools: string[];
  capabilities: string[];
}

export interface SignalStageCopy {
  code: string;
  shortLabel: string;
  svgLine1: string;
  svgLine2: string;
  bus: 'pgm' | 'audio' | 'ip';
  title: string;
  stations: string;
  protocol: string;
  responsibility: string;
}

export interface SignalFlowCopy {
  heading: string;
  svgAria: string;
  tablistAria: string;
  legendPgm: string;
  legendAudio: string;
  legendIp: string;
  stationsLabel: string;
  protocolLabel: string;
  dutyLabel: string;
  stages: SignalStageCopy[];
}

export interface ProductionReelCopy {
  id: string;
  code: string;
  duration: string;
  label: string;
  role: string;
  note: string;
  videoSrc: string;
  poster: string;
  alt: string;
  vertical?: boolean;
}

export interface ProductionPhotoCopy {
  id: string;
  tag: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
}

export interface InProductionCopy {
  kicker: string;
  heading: string;
  sub: string;
  reelTablistAria: string;
  photoHeading: string;
  photoHint: string;
  openFrameAria: string;
  reels: ProductionReelCopy[];
  photos: ProductionPhotoCopy[];
}

export interface UiCopy {
  skipToContent: string;
  hero: {
    folioLeft: string;
    tagline: string;
    statement: string;
    seeWork: string;
    cvCta: string;
    playReel: string;
    playReelShort: string;
    pauseReel: string;
    soundAria: string;
    switcherAria: string;
    frames: HeroFrameCopy[];
  };
  nav: {
    workLabel: string;
    indexLabel: string;
    profile: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    drawerAria: string;
    backToTop: string;
    ariaLabel: string;
  };
  rail: {
    cv: string;
    cvAria: string;
    langButton: string;
    langAria: string;
  };
  profile: {
    behindVisuals: string;
    letsConnect: string;
    education: string;
    toolkit: string;
    career: string;
    capabilities: string;
    toolkitHint: string;
    copied: string;
    copyEmail: string;
    copiedAnnouncement: string;
    availability: string;
    openCv: string;
  };
  cv: {
    dialogLabel: string;
    printBtn: string;
    close: string;
    fullNameSub: string;
    summaryHeading: string;
    experienceHeading: string;
    projectsHeading: string;
    educationHeading: string;
    toolsHeading: string;
    capabilitiesHeading: string;
    qrCaption: string;
    trackSwitcherAria: string;
    tracks: Record<CvTrackId, CvTrackCopy>;
  };
  closing: {
    clientsHeading: string;
    collaborate: string;
    thankYou: string;
    slateTag: string;
    availabilityNote: string;
    scanQr: string;
    top: string;
    profile: string;
    works: string;
    pdfDeck: string;
    pauseMotion: string;
    resumeMotion: string;
    soundOff: string;
    soundOn: string;
  };
  boards: {
    client: string;
    role: string;
    dossierBtn: string;
    liveDemo: string;
    githubRepo: string;
    viewChannel: string;
    preview: string;
    wireframe: string;
    grid: string;
    viewportModeAria: string;
    prevFrame: string;
    nextFrame: string;
    close: string;
    arrowEscHint: string;
    noMatchTitle: string;
    noMatchBody: (count: number) => string;
    showAllBoards: string;
    finalArtwork: string;
    pgmView: string;
    quadView: string;
    liveBtsBtn: string;
    watchReel: string;
    watchDocReel: string;
    watchConcertReel: string;
    closePlayer: string;
    selectReelAria: string;
    multiviewAria: string;
    contactSheetLabel: string;
  };
  stageRig: {
    camAria: string;
    lightAria: string;
    cams: [string, string, string, string];
    lights: {
      tungsten: string;
      crimson: string;
      cool: string;
    };
    resetView: string;
    orbitHint: string;
    camLabel: string;
    lightLabel: string;
    specRigLabel: string;
    specRigVal: string;
    specLightLabel: string;
    specLightVal: string;
    specRenderLabel: string;
    specRenderVal: string;
  };
  dossier: {
    heading: string;
    roleLabel: string;
    signalLabel: string;
    gearLabel: string;
    fieldLabel: string;
    deliverablesLabel: string;
    jumpBoard: string;
    close: string;
  };
  gallery: {
    heading: string;
    sub: string;
    openDossier: string;
    viewBoard: string;
    filterAria: string;
  };
  index: {
    heading: string;
    sub: string;
    monitorLabel: string;
    jumpLabel: string;
    specBtn: string;
    colProject: string;
    colClient: string;
    colFormat: string;
    colAction: string;
    seeProject: string;
    filterAll: string;
    filterBroadcast: string;
    filterMotion: string;
    filterPhoto: string;
    filterWeb: string;
    formatBadges: Record<string, string>;
  };
  signalFlow: SignalFlowCopy;
  spotlight: DisciplineSpotlightCopy;
  inProduction: InProductionCopy;
}

export const UI_COPY: Record<Locale, UiCopy> = {
  en: {
    skipToContent: 'Skip to main content',
    hero: {
      folioLeft: 'Yogyakarta, ID \u00b7 STMM MMTC',
      tagline: 'Every Frame, Engineered.',
      statement:
        'Live vMix switching, multi-cam film, Bukanofficial stage photography, and full-stack web tools built in Yogyakarta.',
      seeWork: 'See the Work',
      cvCta: 'CV (3 Tracks)',
      playReel: 'Play Showreel (0:45)',
      playReelShort: 'Showreel 0:45',
      pauseReel: 'Stop Reel',
      soundAria: 'Toggle mechanical switcher click audio',
      switcherAria: 'Hero program bus switcher',
      frames: [
        {
          id: 'broadcast',
          code: '01',
          tag: 'LIVE PGM',
          title: 'Live Control Room & vMix Ops',
          caption: 'STMM ON AIR / Evio Batch #4 / 1080p60 PGM',
          exif: '1080p60 \u00b7 vMix PGM \u00b7 NDI / SDI',
          evStep: 0,
          src: '/media/ingested/proj-01a/01-01-hero-onair-control.webp',
          href: '#proj-01a',
          alt: 'Live broadcast control room and multi-view switching monitors during STMM ON AIR production'
        },
        {
          id: 'cinema',
          code: '02',
          tag: 'CINEMA',
          title: 'Crimson Studio Narrative Set',
          caption: "How's It Going to End / 35mm / f/2.5 / ISO 3200",
          exif: '35mm \u00b7 f/2.5 \u00b7 ISO 3200 \u00b7 Studio',
          evStep: -1,
          src: '/media/ingested/proj-01c/01-01-hero-red-studio.webp',
          href: '#proj-01c',
          alt: 'Crimson-lit cinema studio narrative film set during production'
        },
        {
          id: 'stage',
          code: '03',
          tag: 'STAGE',
          title: 'Bukanofficial: M4HAKAL Live',
          caption: 'Concert Archive / Sony ILCE-6300 / 35mm f/2.2',
          exif: '35mm \u00b7 f/2.2 \u00b7 1/320s \u00b7 ISO 1600',
          evStep: 1,
          src: '/media/ingested/proj-03a/01-01-stage-mahakal.webp',
          href: '#proj-03a',
          alt: 'M4HAKAL live concert stage lighting captured by Bukanofficial'
        },
        {
          id: 'web',
          code: '04',
          tag: 'WEB+3D',
          title: 'Dhanis Pro & 3D Stage Rig',
          caption: '1,000+ Events / PostgreSQL / Dhanis AI / Three.js',
          exif: 'React 19 \u00b7 PostgreSQL \u00b7 Three.js r188',
          evStep: 2,
          src: '/media/ingested/proj-04a/01-01-dhanis-desktop.webp',
          href: '#proj-04a',
          alt: 'Dhanis Production web application desktop preview showing catalog and Dhanis AI'
        }
      ]
    },
    nav: {
      workLabel: 'Work',
      indexLabel: 'Index',
      profile: 'Profile',
      contact: 'Contact',
      menuOpen: 'Menu',
      menuClose: 'Close',
      drawerAria: 'Mobile navigation menu',
      backToTop: 'Back to top',
      ariaLabel: 'Portfolio sections'
    },
    rail: {
      cv: 'CV',
      cvAria: 'CV, open 3-track 1-page printable resume',
      langButton: 'EN',
      langAria: 'EN, switch language to Bahasa Indonesia'
    },
    profile: {
      behindVisuals: 'Behind the Visuals',
      letsConnect: "Let's Connect",
      education: 'Creative Education',
      toolkit: 'Production Toolkit',
      career: 'Career Overview',
      capabilities: 'Capabilities',
      toolkitHint: 'Hover or press a keycap to inspect',
      copied: 'Copied',
      copyEmail: 'Copy email address',
      copiedAnnouncement: 'Email address copied to clipboard.',
      availability: 'Open for Broadcast Internship (KP) & Freelance 2026',
      openCv: 'CV (3 Tracks)'
    },
    cv: {
      dialogLabel: '1-Page Printable ATS CV of Izzulfata Ahsan As Sidqy',
      printBtn: 'Print / Save 1-Page CV (PDF)',
      close: 'Close',
      fullNameSub: 'Known as Izzul Fata  |  Yogyakarta, Indonesia',
      summaryHeading: 'Profile Summary',
      experienceHeading: 'Experience',
      projectsHeading: 'Selected Projects',
      educationHeading: 'Education',
      toolsHeading: 'Tools & Tech Stack',
      capabilitiesHeading: 'Capabilities',
      qrCaption: 'Scan for WhatsApp',
      trackSwitcherAria: 'Select CV focus track',
      tracks: {
        kp: {
          label: 'Broadcast & TV KP',
          roleLine: 'Broadcast Operator, Camera Person & Video Editor (KP Candidate)',
          summaryText:
            'Matekstosi (Broadcast Studio Engineering Management) student at STMM "MMTC" Yogyakarta (2024 - Present) focused on live broadcast switching (vMix, NDI/SDI, RTMP streaming), playback cueing, multi-cam operation, offline/online editing, and broadcast motion packaging.',
          experience: [
            { org: 'Evio Multimedia (Batch #4)', period: '2026', title: 'vMix Operator & Stream Operator (live multi-cam)' },
            { org: 'Flow Media', period: '2026', title: 'Camera Person (multi-cam live event coverage)' },
            { org: 'Ace One Radio & Native Radio', period: '2026', title: 'Playback Operator (VT/audio cueing) & vMix Operator' },
            { org: 'STMM On Air TV / Radio', period: '2026', title: 'Production Documentation & Broadcast Studio Support' }
          ],
          projects: [
            { title: 'SEBAB AKIBAT (Short Film)', role: 'DOP', note: 'Narrative lighting and framing, STMM MMTC Yogyakarta' },
            { title: "HOW'S IT GOING TO END (Short Film)", role: 'Assistant Camera', note: 'Cinema rig build and on-set camera support' },
            { title: 'Dokumenter Garis Tangan Pengrajin', role: 'Camera & Online Editor', note: 'Field capture and documentary online assembly' },
            { title: 'Podcast Ningkost Eps 1 "Gacoan" & 3 Shorts', role: 'Editor & Colorist', note: 'Full episode grade and 1080x1920 vertical reels' },
            { title: 'ILM Balik Botolnya & Algoritma Scroll', role: 'Motion Designer', note: '1080p25 subtitled PSA & 16:9 broadcast explainer' }
          ],
          tools: ['vMix Live', 'NDI / SDI / Capture', 'OBS Studio', 'Playback Cueing', 'Camera & Gimbal', 'Premiere Pro', 'DaVinci Resolve', 'After Effects', 'CapCut', 'Sony ILCE-6300'],
          capabilities: ['vMix Live Switching', 'Stream Ops (RTMP/SRT)', 'VT & Audio Playback', 'Multi-Cam Operation', 'DOP & Framing', 'Offline/Online Edit', 'Color Grading', 'Broadcast Packaging']
        },
        hybrid: {
          label: 'Hybrid General',
          roleLine: 'Hybrid Creative Technologist \u00b7 Broadcast, Film, Photo & Web',
          summaryText:
            'Matekstosi student at STMM "MMTC" Yogyakarta bridging live broadcast production (vMix, streaming, playback, camera), short film & documentary cinematography, motion graphics, Bukanofficial stage photography (Sony ILCE-6300), and solo full-stack web engineering.',
          experience: [
            { org: 'Evio Multimedia (Batch #4)', period: '2026', title: 'vMix Operator & Stream Operator' },
            { org: 'Flow Media, Ace One & Native Radio', period: '2026', title: 'Camera Person, Playback & vMix Operator' },
            { org: 'Bukanofficial (Sub-Brand)', period: '2025 - 2026', title: 'Stage, Concert & Editorial Photographer' },
            { org: 'Dhanis Production (Live Web)', period: '2025 - 2026', title: 'Solo Full-Stack / Lead Builder (1,000+ events)' }
          ],
          projects: [
            { title: 'Short Films & Documentary', role: 'DOP / AC / Editor', note: 'Sebab Akibat, How\'s It Going to End, Garis Tangan Pengrajin' },
            { title: 'Ningkost Podcast & Kenapa Wrap Lagi', role: 'Editor / DOP', note: 'Full episode grade, 3 vertical Shorts, vertical short film' },
            { title: 'ILM Balik Botolnya & Algoritma Scroll', role: 'Motion Designer', note: 'After Effects & Premiere Pro broadcast packaging' },
            { title: 'Bukanofficial Concert Archive', role: 'Photographer', note: 'M4HAKAL, The Lucy, The Gardens, Showklik 2025, Numinous Crew' },
            { title: 'Dhanis Production & 3D Stage Rig', role: 'Lead Builder', note: 'dhanisproduction.vercel.app (PostgreSQL, Dhanis AI) & Three.js r188' }
          ],
          tools: ['vMix Live', 'Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Sony ILCE-6300', 'Lightroom', 'Photoshop', 'JavaScript / TS', 'PostgreSQL', 'Three.js r188'],
          capabilities: ['Live Broadcast & vMix', 'Camera & DOP', 'Video Edit & Color', 'Motion Graphics', 'Stage Photography', 'Visual Direction', 'Full-Stack Web', 'Interactive 3D']
        },
        web: {
          label: 'Creative Web Dev',
          roleLine: 'Solo Full-Stack & Creative Web Developer (React, TS, PostgreSQL, Three.js)',
          summaryText:
            'Solo full-stack builder combining frontend UI/UX craftsmanship, PostgreSQL backend systems, AI workflow integration, and real-time Three.js WebGL scenes rooted in broadcast and event production.',
          experience: [
            { org: 'Dhanis Production', period: '2025 - 2026', title: 'Solo Full-Stack / Lead Builder (dhanisproduction.vercel.app)' },
            { org: 'Portfolio 2026 & 3D Stage Rig', period: '2026', title: 'React 19 + TypeScript + GSAP + Three.js r188 Engineer' },
            { org: 'Broadcast Studio Ops (STMM MMTC)', period: '2026', title: 'Live vMix, Streaming & Playback Domain Background' }
          ],
          projects: [
            { title: 'Dhanis Production Web Platform', role: 'Solo Lead Builder', note: 'Real-time rental catalog for 1,000+ DIY & Central Java events' },
            { title: 'Dhanis AI Package Advisor', role: 'Full-Stack & AI', note: 'Automated event equipment recommendation workflow' },
            { title: 'Internal Operations Portal', role: 'Backend / DB', note: 'PostgreSQL schema & operational tracking dashboard' },
            { title: 'Interactive 3D Broadcast Stage Rig', role: 'WebGL / Three.js', note: 'Real-time CAM 1-4 switcher, tally LEDs & lighting cues' },
            { title: 'Portfolio 2026 Monograph', role: 'Frontend / Motion', note: 'Bilingual EN/ID, 3-track print CV & 11-page PDF engine' }
          ],
          tools: ['React 19', 'TypeScript', 'JavaScript', 'PostgreSQL', 'Dhanis AI', 'Three.js r188', 'GSAP & Lenis', 'Vite', 'Vercel', 'HTML/CSS A11y'],
          capabilities: ['Frontend UI/UX', 'Real-Time Catalogs', 'AI Integration', 'PostgreSQL Backend', 'Three.js WebGL', 'Motion Choreography', 'Responsive Layouts', 'Performance & A11y']
        }
      }
    },
    closing: {
      clientsHeading: 'Clients & Project Experience',
      collaborate: 'Ready for the next production.',
      thankYou: 'Thank You.',
      slateTag: 'Yogyakarta, Indonesia \u00b7 2026',
      availabilityNote:
        'Open for National TV / PH Broadcast Internships (KP), Live Crew, Bukanofficial Bookings & Web Builds',
      scanQr: 'Scan for WhatsApp',
      top: 'Top',
      profile: 'Profile',
      works: 'Works',
      pdfDeck: 'Export PDF Deck',
      pauseMotion: 'Pause Motion',
      resumeMotion: 'Resume Motion',
      soundOff: 'Sound Off',
      soundOn: 'Sound On'
    },
    boards: {
      client: 'Client:',
      role: 'Role:',
      dossierBtn: 'Technical Dossier',
      liveDemo: 'Live Demo',
      githubRepo: 'GitHub Repo',
      viewChannel: 'View Channel / Reel',
      preview: 'Preview',
      wireframe: 'Wireframe',
      grid: 'Grid',
      viewportModeAria: 'Interactive viewport layer mode',
      prevFrame: 'Prev Frame',
      nextFrame: 'Next Frame',
      close: 'Close',
      arrowEscHint: 'Arrow keys / Esc',
      noMatchTitle: 'No matching boards',
      noMatchBody: (count) =>
        `Try a different search keyword or reset the filter to view all ${count} boards.`,
      showAllBoards: 'Show All Boards',
      finalArtwork: 'Final Artwork',
      pgmView: 'PGM',
      quadView: 'QUAD MV',
      liveBtsBtn: 'LIVE BTS',
      watchReel: 'Watch Reel',
      watchDocReel: 'Watch Documentary Highlight',
      watchConcertReel: 'Live Stage Cut',
      closePlayer: 'Show Poster',
      selectReelAria: 'Select video reel',
      multiviewAria: 'Broadcast multiviewer mode',
      contactSheetLabel: 'Bukanofficial \u00b7 35mm Contact Sheet \u00b7 Sony ILCE-6300'
    },
    stageRig: {
      camAria: 'Select active program camera',
      lightAria: 'Select stage lighting cue',
      cams: ['CAM 1 WIDE', 'CAM 2 FOH', 'CAM 3 STAGE L', 'CAM 4 CRANE'],
      lights: {
        tungsten: 'Tungsten',
        crimson: 'Crimson Live',
        cool: 'Broadcast Cool'
      },
      resetView: 'Reset View',
      orbitHint: 'Drag to orbit active camera',
      camLabel: 'Program Camera Bus',
      lightLabel: 'Lighting Cue',
      specRigLabel: 'Camera Rig',
      specRigVal: '4 broadcast positions (Wide, FOH, Stage Left, Crane) with active vermilion tally',
      specLightLabel: 'Lighting Cues',
      specLightVal: '5 moving-head beams with real-time Tungsten, Crimson Live & Broadcast Cool presets',
      specRenderLabel: 'Renderer',
      specRenderVal: 'Three.js r188 WebGL, ACES Filmic tone mapping & animated CanvasTexture LED wall'
    },
    dossier: {
      heading: 'Technical Dossier',
      roleLabel: 'Role & Credits',
      signalLabel: 'Signal Flow / Pipeline',
      gearLabel: 'Gear & Software',
      fieldLabel: 'Field Execution',
      deliverablesLabel: 'Verified Deliverables',
      jumpBoard: 'Jump to Board',
      close: 'Close'
    },
    gallery: {
      heading: 'Selected Work',
      sub: 'Eight verified productions spanning live broadcast switching, narrative film, motion packaging, Bukanofficial concert photography, and full-stack web builds.',
      openDossier: 'Technical Dossier',
      viewBoard: 'View Board',
      filterAria: 'Filter selected work by discipline'
    },
    index: {
      heading: 'Project Index',
      sub: 'Complete archive of verified credits, formats, and production specs. Select any row to jump to its spread or open the technical call sheet.',
      monitorLabel: 'Preview Frame',
      jumpLabel: 'View',
      specBtn: 'Spec',
      colProject: 'Project',
      colClient: 'Client',
      colFormat: 'Format',
      colAction: 'Dossier',
      seeProject: 'See Project',
      filterAll: 'All (8)',
      filterBroadcast: '01 Broadcast & Film',
      filterMotion: '02 Motion',
      filterPhoto: '03 Photography',
      filterWeb: '04 Web & 3D',
      formatBadges: {
        'proj-01a': 'QUAD MV',
        'proj-01b': '9:16 REELS',
        'proj-01c': 'CINEMA / DOC',
        'proj-02a': '16:9 ILM',
        'proj-03a': 'SONY a6300',
        'proj-03b': 'EVENT ARCHIVE',
        'proj-04a': 'FULL-STACK',
        'proj-04b': '3D STAGE RIG'
      }
    },
    signalFlow: {
      heading: 'Verified Broadcast Signal Flow',
      svgAria: 'Interactive 5-stage live broadcast signal flow schematic from camera ingest through vMix switching, graphics playback, audio cueing, and SRT/RTMP streaming.',
      tablistAria: 'Broadcast signal flow stages',
      legendPgm: 'PGM / SDI / HDMI Video',
      legendAudio: 'Audio Cue Bus',
      legendIp: 'IP / NDI / SRT Stream',
      stationsLabel: 'Verified Stations',
      protocolLabel: 'Gear & Protocol',
      dutyLabel: 'Operational Duty',
      stages: [
        {
          code: '01',
          shortLabel: 'Cam & NDI In',
          svgLine1: 'Multi-Cam &',
          svgLine2: 'NDI / SDI In',
          bus: 'ip',
          title: 'Camera Ingest & Capture Cards',
          stations: 'Flow Media \u00b7 STMM On Air',
          protocol: 'HDMI / SDI / NDI \u00b7 Capture Card \u00b7 Broadcast Cam & Mirrorless',
          responsibility: 'Frame live event angles cleanly and route wired HDMI/SDI or networked NDI camera feeds into the control room.'
        },
        {
          code: '02',
          shortLabel: 'vMix Switcher',
          svgLine1: 'vMix Live',
          svgLine2: 'Switcher Bus',
          bus: 'pgm',
          title: 'Live Multi-Cam Program Switching',
          stations: 'Evio Multimedia Batch #4 \u00b7 Native Radio',
          protocol: 'vMix Live \u00b7 PGM / PVW Bus \u00b7 Quad Multiview',
          responsibility: 'Execute clean camera cuts, preview verification, and multi-view monitoring across live studio and event runs.'
        },
        {
          code: '03',
          shortLabel: 'GFX & VT',
          svgLine1: 'Graphics &',
          svgLine2: 'VT Playback',
          bus: 'pgm',
          title: 'Overlay Packaging & Playback Deck',
          stations: 'Ace One Radio \u00b7 Evio Multimedia Batch #4',
          protocol: 'Lower-Thirds \u00b7 Stingers \u00b7 VT & Bumper Cueing',
          responsibility: 'Queue and roll VT inserts, sponsor bumpers, stingers, and graphic lower-thirds on exact cue timing.'
        },
        {
          code: '04',
          shortLabel: 'Audio Cue',
          svgLine1: 'Audio Cue &',
          svgLine2: 'Sync Monitor',
          bus: 'audio',
          title: 'Audio Cueing & Studio Handoffs',
          stations: 'Ace One Radio \u00b7 Native Radio \u00b7 STMM On Air',
          protocol: 'Audio Cue Bus \u00b7 Program Monitoring \u00b7 Sync Check',
          responsibility: 'Verify live lip-sync, track levels, and radio/studio cue transitions during host and VT handoffs.'
        },
        {
          code: '05',
          shortLabel: 'SRT / RTMP',
          svgLine1: 'Stream Out &',
          svgLine2: '1080p60 Rec',
          bus: 'ip',
          title: 'Live Encoding & Local Master',
          stations: 'Evio Multimedia Batch #4 \u00b7 Native Radio',
          protocol: 'SRT / RTMP \u00b7 OBS Studio \u00b7 1080p60 Program Master',
          responsibility: 'Monitor stream health end-to-end while capturing clean local 1080p60 program masters for archive and recap edits.'
        }
      ]
    },
    spotlight: {
      railLabel: 'EST. 2026 \u00b7 YOGYAKARTA, ID \u00b7 STMM MMTC',
      heading: 'Four Disciplines, One Pipeline',
      tablistAria: 'Select creative discipline to preview',
      exploreCta: 'Explore Chapter',
      filterCta: 'Filter Work',
      items: [
        {
          code: '01',
          sectionCode: '01',
          title: 'Broadcast & Film',
          formatTag: '01A-01C \\ LIVE PGM & CINEMA',
          credits: 'Evio Multimedia Batch #4 \u00b7 Flow Media \u00b7 Ace One \u00b7 Native Radio',
          summary: 'Multi-cam vMix switching, streaming control, playback cueing, narrative short films, and documentary online editing.',
          src: '/media/ingested/proj-01a/01-01-hero-onair-control.webp',
          alt: 'Live broadcast control room multi-view monitoring during STMM ON AIR production',
          href: '#section-01'
        },
        {
          code: '02',
          sectionCode: '02',
          title: 'Motion & ILM',
          formatTag: '02A \\ 1080P25 & 16:9 EXPLAINER',
          credits: 'STMM MMTC Motion Studio \u00b7 After Effects & Premiere Pro',
          summary: 'Kinetic typography, public-service motion packaging, subtitle timing, and broadcast-ready video explainers.',
          src: '/media/ingested/proj-02a/01-01-hero-algoritma.webp',
          alt: 'Algoritma Scroll kinetic explainer motion graphics preview frame',
          href: '#section-02'
        },
        {
          code: '03',
          sectionCode: '03',
          title: 'Bukanofficial Photo',
          formatTag: '03A-03B \\ SONY ILCE-6300 ARCHIVE',
          credits: 'M4HAKAL \u00b7 The Lucy \u00b7 The Gardens \u00b7 Showklik \u00b7 Numinous Crew',
          summary: 'Stage lighting concerts, backstage coverage, editorial portraits, and event posters graded in Lightroom and Photoshop.',
          src: '/media/ingested/proj-03a/01-01-stage-mahakal.webp',
          alt: 'M4HAKAL concert stage lighting photography captured by Bukanofficial',
          href: '#section-03'
        },
        {
          code: '04',
          sectionCode: '04',
          title: 'Web & 3D Stage Rig',
          formatTag: '04A-04B \\ FULL-STACK & THREE.JS',
          credits: 'Dhanis Production (1,000+ Events) \u00b7 PostgreSQL \u00b7 Three.js r188',
          summary: 'Production web apps with Dhanis AI plus an interactive real-time multi-camera broadcast stage rig in WebGL.',
          src: '/media/ingested/proj-04b/01-01-stage-rig-preview.webp',
          alt: 'Interactive Three.js r188 3D broadcast and concert stage rig lighting preview',
          href: '#section-04'
        }
      ]
    },
    inProduction: {
      kicker: 'On Set & Control Room',
      heading: 'In Production',
      sub: 'Direct behind-the-scenes proof from live broadcast desks, camera pedestals, cinema sets, and concert stages in Yogyakarta. Both playable video cuts and verified on-set frames.',
      reelTablistAria: 'Select production highlight reel',
      photoHeading: 'Behind the Scenes Frames',
      photoHint: 'Select any frame for fullscreen lightbox',
      openFrameAria: 'open fullscreen photo viewer',
      reels: [
        {
          id: 'evio-bts',
          code: '01',
          duration: '0:16',
          label: 'Evio Multimedia: Live vMix Ops',
          role: 'vMix & Stream Operator (BTS)',
          note: 'Three-panel live booth recording showing multi-view switching, graphics cueing, and dark workstation monitoring.',
          videoSrc: '/media/reels/bts-evio-vmix-ops.mp4',
          poster: '/media/bts/poster-evio-vmix.webp',
          alt: 'Three-panel behind-the-scenes clip of Izzul operating vMix live switching monitors at Evio Multimedia'
        },
        {
          id: 'doc-pengrajin',
          code: '02',
          duration: '0:18',
          label: 'Garis Tangan Pengrajin (Doc Cut)',
          role: 'Camera Person & Online Editor',
          note: 'Selected wood-carving, batik painting, and mask sequences from the completed 8-minute documentary.',
          videoSrc: '/media/reels/doc-garis-tangan-pengrajin.mp4',
          poster: '/media/bts/poster-doc-pengrajin.webp',
          alt: 'Artisan carving wood inside Sanggar Peni during Garis Tangan Pengrajin documentary'
        },
        {
          id: 'mahakal-live',
          code: '03',
          duration: '0:14',
          label: 'M4HAKAL at LOTM 2026 (Live)',
          role: 'Live Stage Video Capture',
          note: 'Full-band concert capture under blue and golden stage lighting rigs in Yogyakarta.',
          videoSrc: '/media/reels/concert-mahakal-lotm.mp4',
          poster: '/media/bts/poster-mahakal-live.webp',
          alt: 'M4HAKAL performing live on stage under blue truss lighting at LOTM 2026'
        },
        {
          id: 'wrap-lagi',
          code: '04',
          duration: '0:16',
          label: 'Kenapa Wrap Lagi (9:16 Film)',
          role: 'Director of Photography',
          note: 'Vertical narrative framing and natural daylight pacing from the completed 3:31 short fiction film.',
          videoSrc: '/media/reels/film-kenapa-wrap-lagi.mp4',
          poster: '/media/bts/poster-wrap-lagi.webp',
          alt: 'Two actors walking across a sunlit boardwalk overlooking a lake in Kenapa Wrap Lagi',
          vertical: true
        }
      ],
      photos: [
        {
          id: 'bts-01',
          tag: 'VISION MIXER',
          title: 'STMM On Air TV Control',
          caption: 'Izzul centered at the live studio switcher and lighting desk during multi-cam broadcast ops.',
          src: '/media/bts/bts-01-fisheye-console.webp',
          alt: 'Circular fisheye photo of Izzul Fata operating the broadcast switcher and lighting console at STMM'
        },
        {
          id: 'bts-02',
          tag: 'PEDESTAL CAM',
          title: 'Flow Media Broadcast Camera',
          caption: 'Izzul wearing comms headset operating a Grass Valley studio camera on pedestal.',
          src: '/media/bts/bts-02-flow-pedestal.webp',
          alt: 'Backlit side profile of Izzul Fata operating a Grass Valley broadcast pedestal camera at Flow Media'
        },
        {
          id: 'bts-03',
          tag: 'CINEMA RIG',
          title: "How's It Going to End Set",
          caption: 'Izzul framing a rigged cinema camera alongside the boom operator on set.',
          src: '/media/bts/bts-03-cinema-rig.webp',
          alt: 'Izzul Fata operating a rigged cinema camera with overhead boom mic on a narrative film set'
        },
        {
          id: 'bts-04',
          tag: 'PLAYBACK OPS',
          title: 'Ace One Radio Playback Desk',
          caption: 'Izzul in Matekstosi uniform cueing live VT, bumper, and audio playback tracks.',
          src: '/media/bts/bts-04-aceone-playback.webp',
          alt: 'Izzul Fata wearing studio headphones operating the Ace One Radio playback laptop'
        },
        {
          id: 'bts-05',
          tag: 'ON AIR CONTROL',
          title: 'Native Radio Live Room',
          caption: 'Wide control-room view with active ON AIR tally sign and Izzul seated at the console.',
          src: '/media/bts/bts-05-native-onair.webp',
          alt: 'Wide Native Radio control room with glowing ON AIR sign and Izzul seated with headset at desk'
        },
        {
          id: 'bts-06',
          tag: 'SET WRAP CREW',
          title: 'Short Film Cast & Crew Wrap',
          caption: 'Full production wrap portrait on set with Izzul seated front-left by the clapperboard.',
          src: '/media/bts/bts-06-set-wrap-crew.webp',
          alt: 'Full cast and crew group photo holding a clapperboard with Izzul Fata seated front-left'
        }
      ]
    }
  },
  id: {
    skipToContent: 'Lewati ke konten utama',
    hero: {
      folioLeft: 'Yogyakarta, ID \u00b7 STMM MMTC',
      tagline: 'Setiap Frame, Terukur.',
      statement:
        'Switching vMix live, sinematografi film, fotografi panggung Bukanofficial, dan web full-stack dari Yogyakarta.',
      seeWork: 'Lihat Karya',
      cvCta: 'CV (3 Jalur)',
      playReel: 'Putar Showreel (0:45)',
      playReelShort: 'Showreel 0:45',
      pauseReel: 'Hentikan Reel',
      soundAria: 'Aktifkan atau matikan bunyi klik switcher mekanik',
      switcherAria: 'Program bus switcher hero',
      frames: [
        {
          id: 'broadcast',
          code: '01',
          tag: 'LIVE PGM',
          title: 'Ruang Kontrol Live & Operasi vMix',
          caption: 'STMM ON AIR / Evio Batch #4 / 1080p60 PGM',
          exif: '1080p60 \u00b7 vMix PGM \u00b7 NDI / SDI',
          evStep: 0,
          src: '/media/ingested/proj-01a/01-01-hero-onair-control.webp',
          href: '#proj-01a',
          alt: 'Ruang kontrol siaran langsung dan monitor multi-view saat produksi STMM ON AIR'
        },
        {
          id: 'cinema',
          code: '02',
          tag: 'CINEMA',
          title: 'Set Studio Merah Film Naratif',
          caption: "How's It Going to End / 35mm / f/2.5 / ISO 3200",
          exif: '35mm \u00b7 f/2.5 \u00b7 ISO 3200 \u00b7 Studio',
          evStep: -1,
          src: '/media/ingested/proj-01c/01-01-hero-red-studio.webp',
          href: '#proj-01c',
          alt: 'Suasana syuting film pendek dengan pencahayaan merah di studio'
        },
        {
          id: 'stage',
          code: '03',
          tag: 'STAGE',
          title: 'Bukanofficial: Panggung M4HAKAL',
          caption: 'Arsip Konser / Sony ILCE-6300 / 35mm f/2.2',
          exif: '35mm \u00b7 f/2.2 \u00b7 1/320s \u00b7 ISO 1600',
          evStep: 1,
          src: '/media/ingested/proj-03a/01-01-stage-mahakal.webp',
          href: '#proj-03a',
          alt: 'Foto konser M4HAKAL dengan pencahayaan panggung dramatis oleh Bukanofficial'
        },
        {
          id: 'web',
          code: '04',
          tag: 'WEB+3D',
          title: 'Dhanis Pro & 3D Stage Rig',
          caption: '1.000+ Acara / PostgreSQL / Dhanis AI / Three.js',
          exif: 'React 19 \u00b7 PostgreSQL \u00b7 Three.js r188',
          evStep: 2,
          src: '/media/ingested/proj-04a/01-01-dhanis-desktop.webp',
          href: '#proj-04a',
          alt: 'Pratinjau desktop aplikasi web Dhanis Production dengan katalog dan Dhanis AI'
        }
      ]
    },
    nav: {
      workLabel: 'Karya',
      indexLabel: 'Indeks',
      profile: 'Profil',
      contact: 'Kontak',
      menuOpen: 'Menu',
      menuClose: 'Tutup',
      drawerAria: 'Menu navigasi seluler',
      backToTop: 'Kembali ke atas',
      ariaLabel: 'Bagian portofolio'
    },
    rail: {
      cv: 'CV',
      cvAria: 'CV, buka ringkasan CV 1 halaman (3 jalur)',
      langButton: 'ID',
      langAria: 'ID, ganti bahasa ke English'
    },
    profile: {
      behindVisuals: 'Di Balik Visual',
      letsConnect: 'Mari Terhubung',
      education: 'Pendidikan',
      toolkit: 'Perangkat Produksi',
      career: 'Ringkasan Pengalaman',
      capabilities: 'Keahlian Utama',
      toolkitHint: 'Arahkan atau klik tombol alat untuk melihat detail',
      copied: 'Disalin',
      copyEmail: 'Salin alamat email',
      copiedAnnouncement: 'Alamat email disalin ke papan klip.',
      availability: 'Terbuka untuk Magang/KP Broadcast & Proyek Freelance 2026',
      openCv: 'CV (3 Jalur)'
    },
    cv: {
      dialogLabel: 'CV ATS 1 Halaman Izzulfata Ahsan As Sidqy',
      printBtn: 'Cetak / Simpan CV 1 Halaman (PDF)',
      close: 'Tutup',
      fullNameSub: 'Izzul Fata  |  Yogyakarta, Indonesia',
      summaryHeading: 'Ringkasan Profil',
      experienceHeading: 'Pengalaman',
      projectsHeading: 'Proyek Pilihan',
      educationHeading: 'Pendidikan',
      toolsHeading: 'Perangkat & Stack Teknologi',
      capabilitiesHeading: 'Keahlian Utama',
      qrCaption: 'Pindai untuk WhatsApp',
      trackSwitcherAria: 'Pilih jalur fokus CV',
      tracks: {
        kp: {
          label: 'KP Broadcast & TV',
          roleLine: 'Operator Broadcast, Camera Person & Editor Video (Kandidat KP)',
          summaryText:
            'Mahasiswa Matekstosi STMM "MMTC" Yogyakarta (2024 - Sekarang) yang fokus pada switching siaran langsung (vMix, NDI/SDI, RTMP streaming), playback cueing, operasi multi-kamera, editing offline/online, dan packaging motion broadcast.',
          experience: [
            { org: 'Evio Multimedia (Batch #4)', period: '2026', title: 'Operator vMix & Operator Stream (live multi-cam)' },
            { org: 'Flow Media', period: '2026', title: 'Camera Person (liputan acara live multi-kamera)' },
            { org: 'Ace One Radio & Native Radio', period: '2026', title: 'Operator Playback (cue VT/audio) & Operator vMix' },
            { org: 'STMM On Air TV / Radio', period: '2026', title: 'Dokumentasi Produksi & Dukungan Studio' }
          ],
          projects: [
            { title: 'SEBAB AKIBAT (Film Pendek)', role: 'DOP', note: 'Tata cahaya dan komposisi naratif, STMM MMTC Yogyakarta' },
            { title: "HOW'S IT GOING TO END (Film Pendek)", role: 'Asisten Kamera', note: 'Perakitan rig kamera dan dukungan produksi di lokasi' },
            { title: 'Dokumenter Garis Tangan Pengrajin', role: 'Kamera & Editor Online', note: 'Pengambilan gambar lapangan dan editing online' },
            { title: 'Podcast Ningkost Eps 1 "Gacoan" & 3 Shorts', role: 'Editor & Colorist', note: 'Grading episode penuh dan 3 klip vertikal 1080x1920' },
            { title: 'ILM Balik Botolnya & Algoritma Scroll', role: 'Motion Designer', note: 'PSA 1080p25 bersubtitle & explainer 16:9' }
          ],
          tools: ['vMix Live', 'NDI / SDI / Capture', 'OBS Studio', 'Playback Cueing', 'Kamera & Gimbal', 'Premiere Pro', 'DaVinci Resolve', 'After Effects', 'CapCut', 'Sony ILCE-6300'],
          capabilities: ['Switching vMix Live', 'Streaming RTMP/SRT', 'Playback VT & Audio', 'Operasi Multi-Kamera', 'DOP & Framing', 'Edit Offline/Online', 'Color Grading', 'Packaging Broadcast']
        },
        hybrid: {
          label: 'Hybrid Umum',
          roleLine: 'Hybrid Creative Technologist \u00b7 Broadcast, Film, Foto & Web',
          summaryText:
            'Mahasiswa Matekstosi STMM "MMTC" Yogyakarta yang menggabungkan produksi live broadcast (vMix, streaming, playback, kamera), sinematografi film & dokumenter, motion graphics, fotografi panggung Bukanofficial (Sony ILCE-6300), serta rekayasa web full-stack mandiri.',
          experience: [
            { org: 'Evio Multimedia (Batch #4)', period: '2026', title: 'Operator vMix & Operator Stream' },
            { org: 'Flow Media, Ace One & Native Radio', period: '2026', title: 'Camera Person, Playback & Operator vMix' },
            { org: 'Bukanofficial (Sub-Brand)', period: '2025 - 2026', title: 'Fotografer Panggung, Konser & Editorial' },
            { org: 'Dhanis Production (Live Web)', period: '2025 - 2026', title: 'Solo Full-Stack / Lead Builder (1.000+ acara)' }
          ],
          projects: [
            { title: 'Film Pendek & Dokumenter', role: 'DOP / AC / Editor', note: 'Sebab Akibat, How\'s It Going to End, Garis Tangan Pengrajin' },
            { title: 'Podcast Ningkost & Kenapa Wrap Lagi', role: 'Editor / DOP', note: 'Grading penuh, 3 klip Shorts vertikal, film pendek vertikal' },
            { title: 'ILM Balik Botolnya & Algoritma Scroll', role: 'Motion Designer', note: 'After Effects & Premiere Pro packaging siaran' },
            { title: 'Arsip Konser Bukanofficial', role: 'Fotografer', note: 'M4HAKAL, The Lucy, The Gardens, Showklik 2025, Numinous Crew' },
            { title: 'Dhanis Production & 3D Stage Rig', role: 'Lead Builder', note: 'dhanisproduction.vercel.app (PostgreSQL, Dhanis AI) & Three.js r188' }
          ],
          tools: ['vMix Live', 'Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Sony ILCE-6300', 'Lightroom', 'Photoshop', 'JavaScript / TS', 'PostgreSQL', 'Three.js r188'],
          capabilities: ['Live Broadcast & vMix', 'Kamera & DOP', 'Editing & Warna', 'Motion Graphics', 'Foto Panggung', 'Arahan Visual', 'Web Full-Stack', '3D Interaktif']
        },
        web: {
          label: 'Creative Web Dev',
          roleLine: 'Solo Full-Stack & Creative Web Developer (React, TS, PostgreSQL, Three.js)',
          summaryText:
            'Pembangun web full-stack mandiri yang memadukan frontend UI/UX, backend PostgreSQL, integrasi AI, dan visualisasi Three.js WebGL real-time yang berakar dari industri broadcast dan event.',
          experience: [
            { org: 'Dhanis Production', period: '2025 - 2026', title: 'Solo Full-Stack / Lead Builder (dhanisproduction.vercel.app)' },
            { org: 'Portfolio 2026 & 3D Stage Rig', period: '2026', title: 'React 19 + TypeScript + GSAP + Three.js r188' },
            { org: 'Studio Broadcast STMM MMTC', period: '2026', title: 'Pengalaman Langsung vMix, Streaming & Playback' }
          ],
          projects: [
            { title: 'Platform Web Dhanis Production', role: 'Solo Lead Builder', note: 'Katalog sewa alat real-time untuk 1.000+ acara DIY & Jateng' },
            { title: 'Dhanis AI Package Advisor', role: 'Full-Stack & AI', note: 'Asisten rekomendasi paket alat event otomatis' },
            { title: 'Portal Operasional Internal', role: 'Backend / DB', note: 'Skema PostgreSQL & pelacakan operasional internal' },
            { title: 'Interactive 3D Broadcast Stage Rig', role: 'WebGL / Three.js', note: 'Switcher CAM 1-4 real-time, tally LED & cue lampu' },
            { title: 'Portfolio 2026 Atelier', role: 'Frontend / Motion', note: 'Dwibahasa EN/ID, CV 3 jalur & ekspor PDF 11 halaman' }
          ],
          tools: ['React 19', 'TypeScript', 'JavaScript', 'PostgreSQL', 'Dhanis AI', 'Three.js r188', 'GSAP & Lenis', 'Vite', 'Vercel', 'HTML/CSS A11y'],
          capabilities: ['Frontend UI/UX', 'Katalog Real-Time', 'Integrasi AI', 'Backend PostgreSQL', 'Three.js WebGL', 'Koreografi Motion', 'Layout Responsif', 'Performa & A11y']
        }
      }
    },
    closing: {
      clientsHeading: 'Klien & Pengalaman Proyek',
      collaborate: 'Siap untuk produksi berikutnya.',
      thankYou: 'Terima Kasih.',
      slateTag: 'Yogyakarta, Indonesia \u00b7 2026',
      availabilityNote:
        'Terbuka untuk Magang/KP Broadcast TV/PH, Kru Live, Dokumentasi Bukanofficial & Pembuatan Web',
      scanQr: 'Pindai WhatsApp',
      top: 'Atas',
      profile: 'Profil',
      works: 'Karya',
      pdfDeck: 'Ekspor Deck PDF',
      pauseMotion: 'Jeda Animasi',
      resumeMotion: 'Putar Animasi',
      soundOff: 'Suara Off',
      soundOn: 'Suara On'
    },
    boards: {
      client: 'Klien:',
      role: 'Peran:',
      dossierBtn: 'Dossier Teknis',
      liveDemo: 'Demo Langsung',
      githubRepo: 'Repo GitHub',
      viewChannel: 'Lihat Kanal / Profil',
      preview: 'Pratinjau',
      wireframe: 'Kerangka',
      grid: 'Kisi',
      viewportModeAria: 'Mode lapisan viewport interaktif',
      prevFrame: 'Sebelumnya',
      nextFrame: 'Berikutnya',
      close: 'Tutup',
      arrowEscHint: 'Tombol panah / Esc',
      noMatchTitle: 'Tidak ada board yang cocok',
      noMatchBody: (count) =>
        `Coba kata kunci lain atau reset filter untuk melihat seluruh ${count} board.`,
      showAllBoards: 'Tampilkan Semua Board',
      finalArtwork: 'Karya Akhir',
      pgmView: 'PGM',
      quadView: 'QUAD MV',
      liveBtsBtn: 'BTS LIVE',
      watchReel: 'Putar Reel',
      watchDocReel: 'Putar Cuplikan Dokumenter',
      watchConcertReel: 'Video Panggung Live',
      closePlayer: 'Tutup Video',
      selectReelAria: 'Pilih reel video',
      multiviewAria: 'Mode multiviewer siaran',
      contactSheetLabel: 'Bukanofficial \u00b7 Contact Sheet 35mm \u00b7 Sony ILCE-6300'
    },
    stageRig: {
      camAria: 'Pilih kamera program aktif',
      lightAria: 'Pilih cue pencahayaan panggung',
      cams: ['CAM 1 WIDE', 'CAM 2 FOH', 'CAM 3 STAGE L', 'CAM 4 CRANE'],
      lights: {
        tungsten: 'Tungsten',
        crimson: 'Crimson Live',
        cool: 'Broadcast Cool'
      },
      resetView: 'Reset Kamera',
      orbitHint: 'Seret untuk menggeser sudut kamera',
      camLabel: 'Bus Kamera Program',
      lightLabel: 'Cue Pencahayaan',
      specRigLabel: 'Rig Kamera',
      specRigVal: '4 posisi broadcast (Wide, FOH, Stage Left, Crane) dengan indikator tally aktif',
      specLightLabel: 'Cue Lampu',
      specLightVal: '5 moving-head beam dengan preset Tungsten, Crimson Live & Broadcast Cool real-time',
      specRenderLabel: 'Renderer',
      specRenderVal: 'Three.js r188 WebGL, tone mapping ACES Filmic & dinding LED animasi CanvasTexture'
    },
    dossier: {
      heading: 'Dossier Teknis',
      roleLabel: 'Peran & Kredit',
      signalLabel: 'Alur Sinyal / Pipeline',
      gearLabel: 'Gear & Software',
      fieldLabel: 'Catatan Lapangan',
      deliverablesLabel: 'Hasil Produksi',
      jumpBoard: 'Ke Board Proyek',
      close: 'Tutup'
    },
    gallery: {
      heading: 'Karya Pilihan',
      sub: 'Delapan produksi terverifikasi di bidang siaran langsung, film naratif, motion packaging, fotografi panggung Bukanofficial, dan web full-stack.',
      openDossier: 'Dossier Teknis',
      viewBoard: 'Buka Board',
      filterAria: 'Filter karya pilihan berdasarkan disiplin'
    },
    index: {
      heading: 'Indeks Proyek',
      sub: 'Arsip lengkap kredit terverifikasi, format, dan spesifikasi teknis. Pilih baris mana pun untuk menuju halaman studi kasus atau membuka call sheet teknis.',
      monitorLabel: 'Pratinjau Karya',
      jumpLabel: 'Lihat',
      specBtn: 'Spec',
      colProject: 'Proyek',
      colClient: 'Klien',
      colFormat: 'Format',
      colAction: 'Dossier',
      seeProject: 'Lihat Proyek',
      filterAll: 'Semua (8)',
      filterBroadcast: '01 Broadcast & Film',
      filterMotion: '02 Motion',
      filterPhoto: '03 Fotografi',
      filterWeb: '04 Web & 3D',
      formatBadges: {
        'proj-01a': 'QUAD MV',
        'proj-01b': '9:16 REELS',
        'proj-01c': 'SINEMA / DOK',
        'proj-02a': '16:9 ILM',
        'proj-03a': 'SONY a6300',
        'proj-03b': 'ARSIP ACARA',
        'proj-04a': 'FULL-STACK',
        'proj-04b': '3D STAGE RIG'
      }
    },
    signalFlow: {
      heading: 'Alur Sinyal Broadcast Terverifikasi',
      svgAria: 'Skema interaktif 5 tahap alur sinyal broadcast dari input kamera melalui switcher vMix, playback grafis, audio cueing, hingga streaming SRT/RTMP.',
      tablistAria: 'Tahap alur sinyal broadcast',
      legendPgm: 'Video PGM / SDI / HDMI',
      legendAudio: 'Bus Audio Cue',
      legendIp: 'Stream IP / NDI / SRT',
      stationsLabel: 'Stasiun Terverifikasi',
      protocolLabel: 'Perangkat & Protokol',
      dutyLabel: 'Tanggung Jawab',
      stages: [
        {
          code: '01',
          shortLabel: 'Cam & NDI In',
          svgLine1: 'Multi-Kamera',
          svgLine2: 'NDI / SDI In',
          bus: 'ip',
          title: 'Input Kamera & Capture Card',
          stations: 'Flow Media \u00b7 STMM On Air',
          protocol: 'HDMI / SDI / NDI \u00b7 Capture Card \u00b7 Camcorder & Mirrorless',
          responsibility: 'Menjaga framing sudut kamera live dan mengalirkan sinyal HDMI/SDI atau NDI ke ruang kontrol produksi.'
        },
        {
          code: '02',
          shortLabel: 'vMix Switcher',
          svgLine1: 'vMix Live',
          svgLine2: 'Switcher Bus',
          bus: 'pgm',
          title: 'Switching Program Multi-Kamera',
          stations: 'Evio Multimedia Batch #4 \u00b7 Native Radio',
          protocol: 'vMix Live \u00b7 Bus PGM / PVW \u00b7 Quad Multiview',
          responsibility: 'Menjalankan perpindahan kamera presisi, verifikasi preview, dan pemantauan multiview selama siaran langsung.'
        },
        {
          code: '03',
          shortLabel: 'GFX & VT',
          svgLine1: 'Grafis &',
          svgLine2: 'Playback VT',
          bus: 'pgm',
          title: 'Packaging Overlay & Playback Deck',
          stations: 'Ace One Radio \u00b7 Evio Multimedia Batch #4',
          protocol: 'Lower-Thirds \u00b7 Stinger \u00b7 Cueing VT & Bumper',
          responsibility: 'Menyiapkan dan memutar materi VT, bumper, stinger, serta grafis lower-third sesuai cue rundown.'
        },
        {
          code: '04',
          shortLabel: 'Audio Cue',
          svgLine1: 'Audio Cue &',
          svgLine2: 'Cek Sinkron',
          bus: 'audio',
          title: 'Audio Cueing & Transisi Studio',
          stations: 'Ace One Radio \u00b7 Native Radio \u00b7 STMM On Air',
          protocol: 'Audio Cue Bus \u00b7 Monitoring Program \u00b7 Cek Sinkron',
          responsibility: 'Memastikan sinkronisasi audio-video, level audio stabil, serta transisi cue host dan VT berjalan mulus.'
        },
        {
          code: '05',
          shortLabel: 'SRT / RTMP',
          svgLine1: 'Stream Out &',
          svgLine2: 'Rekam 1080p60',
          bus: 'ip',
          title: 'Encoding Live & Master Lokal',
          stations: 'Evio Multimedia Batch #4 \u00b7 Native Radio',
          protocol: 'SRT / RTMP \u00b7 OBS Studio \u00b7 Master Program 1080p60',
          responsibility: 'Memantau kesehatan stream dari awal hingga selesai sekaligus merekam master 1080p60 untuk arsip dan rekap.'
        }
      ]
    },
    spotlight: {
      railLabel: 'EST. 2026 \u00b7 YOGYAKARTA, ID \u00b7 STMM MMTC',
      heading: 'Empat Disiplin, Satu Alur Produksi',
      tablistAria: 'Pilih disiplin kreatif untuk pratinjau',
      exploreCta: 'Buka Bab',
      filterCta: 'Filter Karya',
      items: [
        {
          code: '01',
          sectionCode: '01',
          title: 'Broadcast & Film',
          formatTag: '01A-01C \\ LIVE PGM & SINEMA',
          credits: 'Evio Multimedia Batch #4 \u00b7 Flow Media \u00b7 Ace One \u00b7 Native Radio',
          summary: 'Switching vMix multi-kamera, kendali streaming, playback cueing, film pendek naratif, dan editing dokumenter online.',
          src: '/media/ingested/proj-01a/01-01-hero-onair-control.webp',
          alt: 'Ruang kontrol siaran langsung dan monitor multi-view saat produksi STMM ON AIR',
          href: '#section-01'
        },
        {
          code: '02',
          sectionCode: '02',
          title: 'Motion & ILM',
          formatTag: '02A \\ 1080P25 & EXPLAINER 16:9',
          credits: 'STMM MMTC Motion Studio \u00b7 After Effects & Premiere Pro',
          summary: 'Tipografi kinetik, packaging layanan masyarakat, sinkronisasi subtitle, dan explainer siap siar.',
          src: '/media/ingested/proj-02a/01-01-hero-algoritma.webp',
          alt: 'Pratinjau motion graphics explainer Algoritma Scroll',
          href: '#section-02'
        },
        {
          code: '03',
          sectionCode: '03',
          title: 'Foto Bukanofficial',
          formatTag: '03A-03B \\ ARSIP SONY ILCE-6300',
          credits: 'M4HAKAL \u00b7 The Lucy \u00b7 The Gardens \u00b7 Showklik \u00b7 Numinous Crew',
          summary: 'Fotografi konser, dokumentasi backstage, potret editorial, dan poster acara dengan grading Lightroom dan Photoshop.',
          src: '/media/ingested/proj-03a/01-01-stage-mahakal.webp',
          alt: 'Foto konser M4HAKAL dengan pencahayaan panggung oleh Bukanofficial',
          href: '#section-03'
        },
        {
          code: '04',
          sectionCode: '04',
          title: 'Web & 3D Stage Rig',
          formatTag: '04A-04B \\ FULL-STACK & THREE.JS',
          credits: 'Dhanis Production (1.000+ Acara) \u00b7 PostgreSQL \u00b7 Three.js r188',
          summary: 'Aplikasi web produksi dengan Dhanis AI serta simulator panggung broadcast 3D interaktif berbasis WebGL.',
          src: '/media/ingested/proj-04b/01-01-stage-rig-preview.webp',
          alt: 'Pratinjau rig panggung siaran dan konser 3D interaktif Three.js r188',
          href: '#section-04'
        }
      ]
    },
    inProduction: {
      kicker: 'Di Lokasi & Ruang Kontrol',
      heading: 'Di Lokasi Produksi',
      sub: 'Dokumentasi langsung keterlibatan Izzul di ruang kontrol broadcast, kamera pedestal, set film naratif, dan panggung konser di Yogyakarta. Tersedia dalam video putar langsung dan galeri foto.',
      reelTablistAria: 'Pilih reel produksi',
      photoHeading: 'Foto Di Balik Layar',
      photoHint: 'Klik foto mana pun untuk layar penuh',
      openFrameAria: 'buka tampilan foto layar penuh',
      reels: [
        {
          id: 'evio-bts',
          code: '01',
          duration: '0:16',
          label: 'Evio Multimedia: Operasi vMix Live',
          role: 'Operator vMix & Stream (BTS)',
          note: 'Rekaman 3 panel booth live saat switching multiview, cueing grafis, dan pemantauan workstation.',
          videoSrc: '/media/reels/bts-evio-vmix-ops.mp4',
          poster: '/media/bts/poster-evio-vmix.webp',
          alt: 'Cuplikan 3 panel Izzul mengoperasikan monitor switching vMix di Evio Multimedia'
        },
        {
          id: 'doc-pengrajin',
          code: '02',
          duration: '0:18',
          label: 'Garis Tangan Pengrajin (Dokumenter)',
          role: 'Camera Person & Editor Online',
          note: 'Rangkaian ukiran kayu, pewarnaan batik, dan topeng Jawa dari dokumenter 8 menit yang telah rampung.',
          videoSrc: '/media/reels/doc-garis-tangan-pengrajin.mp4',
          poster: '/media/bts/poster-doc-pengrajin.webp',
          alt: 'Pengrajin mengukir kayu di Sanggar Peni dalam dokumenter Garis Tangan Pengrajin'
        },
        {
          id: 'mahakal-live',
          code: '03',
          duration: '0:14',
          label: 'M4HAKAL at LOTM 2026 (Live)',
          role: 'Rekaman Panggung Konser',
          note: 'Dokumentasi video panggung penuh di bawah tata cahaya biru dan keemasan di Yogyakarta.',
          videoSrc: '/media/reels/concert-mahakal-lotm.mp4',
          poster: '/media/bts/poster-mahakal-live.webp',
          alt: 'Penampilan live M4HAKAL di bawah rigging lampu biru pada acara LOTM 2026'
        },
        {
          id: 'wrap-lagi',
          code: '04',
          duration: '0:16',
          label: 'Kenapa Wrap Lagi (Film 9:16)',
          role: 'Director of Photography',
          note: 'Komposisi vertikal dan ritme cahaya alami dari film fiksi pendek berdurasi 3:31.',
          videoSrc: '/media/reels/film-kenapa-wrap-lagi.mp4',
          poster: '/media/bts/poster-wrap-lagi.webp',
          alt: 'Dua pemeran berjalan di jembatan kayu menghadap danau pada film Kenapa Wrap Lagi',
          vertical: true
        }
      ],
      photos: [
        {
          id: 'bts-01',
          tag: 'VISION MIXER',
          title: 'Ruang Kontrol STMM On Air TV',
          caption: 'Izzul tepat di tengah konsol switcher dan tata cahaya saat siaran multi-kamera berlangsung.',
          src: '/media/bts/bts-01-fisheye-console.webp',
          alt: 'Foto fisheye Izzul Fata mengoperasikan konsol switcher dan lighting di STMM'
        },
        {
          id: 'bts-02',
          tag: 'KAMERA PEDESTAL',
          title: 'Kamera Broadcast Flow Media',
          caption: 'Izzul mengenakan headset komunikasi saat mengoperasikan kamera studio Grass Valley.',
          src: '/media/bts/bts-02-flow-pedestal.webp',
          alt: 'Siluet cahaya belakang Izzul Fata mengoperasikan kamera pedestal Grass Valley di Flow Media'
        },
        {
          id: 'bts-03',
          tag: 'RIG SINEMA',
          title: "Set How's It Going to End",
          caption: 'Izzul membidik dengan rig kamera sinema bersama operator boom di lokasi syuting.',
          src: '/media/bts/bts-03-cinema-rig.webp',
          alt: 'Izzul Fata mengoperasikan rig kamera sinema bersama mikrofon boom di set film naratif'
        },
        {
          id: 'bts-04',
          tag: 'PLAYBACK OPS',
          title: 'Meja Playback Ace One Radio',
          caption: 'Izzul berseragam Matekstosi menjalankan cueing VT, bumper, dan audio siaran.',
          src: '/media/bts/bts-04-aceone-playback.webp',
          alt: 'Izzul Fata memakai headphone studio saat mengoperasikan laptop playback Ace One Radio'
        },
        {
          id: 'bts-05',
          tag: 'KONTROL ON AIR',
          title: 'Ruang Siaran Native Radio',
          caption: 'Pandangan lebar ruang kontrol dengan lampu ON AIR aktif dan Izzul di meja operator.',
          src: '/media/bts/bts-05-native-onair.webp',
          alt: 'Ruang kontrol lebar Native Radio dengan tanda ON AIR merah dan Izzul di depan konsol'
        },
        {
          id: 'bts-06',
          tag: 'KRU WRAP SYUTING',
          title: 'Foto Kru Film Pendek',
          caption: 'Foto bersama seluruh pemain dan kru saat wrap produksi; Izzul duduk di depan kiri.',
          src: '/media/bts/bts-06-set-wrap-crew.webp',
          alt: 'Foto bersama pemain dan kru memegang clapperboard dengan Izzul Fata duduk di depan kiri'
        }
      ]
    }
  }
};

export function readInitialLocale(): Locale {
  try {
    const param = new URLSearchParams(window.location.search).get('lang')?.toLowerCase();
    if (param === 'id' || param === 'en') return param;
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY)?.toLowerCase();
    if (saved === 'id' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export function persistLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, locale);
  } catch {
    // ignore storage errors
  }
}

const ID_PROFILE_TRANSLATIONS = {
  roleLine: 'Hybrid Creative Technologist \u00b7 Broadcast, Film, Foto & Web',
  bio: [
    'Mahasiswa Matekstosi di STMM "MMTC" Yogyakarta yang aktif di produksi live broadcast (operator vMix, operator stream, playback, camera person), film pendek, editing video, motion graphics, dan fotografi panggung lewat sub-brand Bukanofficial.',
    'Saya juga merancang dan membangun aplikasi web produksi secara mandiri memakai JavaScript, PostgreSQL, React, TypeScript, GSAP, dan Three.js, termasuk Dhanis Production (1.000+ acara DIY & Jateng).'
  ],
  capabilities: [
    'vMix Live & Streaming',
    'Kamera, DOP & Playback',
    'Edit Offline/Online & Warna',
    'Motion Graphics & ILM',
    'Foto Panggung (Bukanofficial)',
    'Pengarah Visual',
    'Web Full-Stack',
    '3D Interaktif & GSAP'
  ],
  education: [
    {
      id: 'edu-1',
      period: '2024\nSekarang',
      organization: 'STMM "MMTC" Yogyakarta',
      title: 'Manajemen Teknik Studio Produksi (Matekstosi)'
    },
    {
      id: 'edu-2',
      period: 'Lulus\n2024',
      organization: 'SMA Negeri 1 Wedung',
      title: 'Sekolah Menengah Atas'
    }
  ],
  career: [
    {
      id: 'car-1',
      period: '2026',
      organization: 'Evio Multimedia (Batch #4)',
      title: 'Operator vMix & Operator Stream'
    },
    {
      id: 'car-2',
      period: '2026',
      organization: 'Flow Media, Ace One & Native Radio',
      title: 'Camera Person, Playback & Operator vMix'
    },
    {
      id: 'car-3',
      period: '2025\n2026',
      organization: 'Bukanofficial (Sub-Brand)',
      title: 'Fotografer Panggung, Konser & Editorial'
    },
    {
      id: 'car-4',
      period: '2025\n2026',
      organization: 'Dhanis Production, Film & Motion',
      title: 'Solo Full-Stack Builder, DOP, Editor & Motion Designer'
    }
  ],
  collaboratorCategories: {
    'col-1': 'Siaran Langsung',
    'col-2': 'Web & Ops Event',
    'col-3': 'Stasiun Live',
    'col-4': 'Radio Siaran',
    'col-5': 'Radio Siaran',
    'col-6': 'Pemotretan Editorial',
    'col-7': 'Arsip Konser',
    'col-8': 'Foto Konser',
    'col-9': 'Acara Musik Live',
    'col-10': 'Podcast & Shorts'
  } as Record<string, string>
};

const ID_SECTIONS: Record<string, Partial<PortfolioSectionMeta>> = {
  '01': {
    headingLine1: 'Broadcast &',
    headingLine2: 'Produksi Video',
    pillItems: ['vMix & Stream', 'Kamera & DOP', 'Film & Editing']
  },
  '02': {
    headingLine1: 'Motion Graphics',
    headingLine2: '& ILM Broadcast',
    pillItems: ['After Effects', 'Tipografi Kinetik', 'Master 1080p25'],
    subRoleNote: 'Alur Kerja Motion Layanan Masyarakat & Explainer Kinetik'
  },
  '03': {
    headingLine1: 'Fotografi &',
    headingLine2: 'Arahan Visual',
    pillItems: ['Bukanofficial', 'Sony ILCE-6300']
  },
  '04': {
    headingLine1: 'Web Kreatif &',
    headingLine2: '3D Stage Rig',
    pillItems: ['Dhanis Pro AI', 'PostgreSQL', 'Three.js r188'],
    subRoleNote: 'Web Produksi Full-Stack & Simulasi Panggung Siaran Real-Time'
  }
};

const ID_PROJECTS: Record<string, Partial<PortfolioProject>> = {
  'proj-01a': {
    title: 'Live Broadcast & Studio Ops',
    subtitle: 'EVIO MULTIMEDIA, FLOW MEDIA, ACE ONE & NATIVE RADIO',
    clientLabel: 'Evio Multimedia Batch #4 & Stasiun STMM MMTC (2026)',
    role: 'Operator vMix, Operator Stream, Camera Person & Playback',
    summary:
      'Switching multi-kamera langsung, kontrol siaran streaming, dan playback studio pada Evio Multimedia Batch #4 (Operator vMix & Stream), Flow Media (Camera Person), Ace One Radio (Operator Playback), Native Radio (Operator vMix), serta dokumentasi STMM On Air TV/Radio.',
    contributionHeading: 'Alur Sinyal & Kontrol Siaran',
    contributionText:
      'Simulasi pengalihan multi-kamera dan daftar babak produksi dari pengalaman live broadcast di Evio Multimedia Batch #4, Flow Media, Ace One Radio, dan Native Radio.',
    dossier: {
      signalFlow:
        'Input kamera HDMI/SDI dan NDI masuk melalui capture card ke vMix -> overlay grafis & lower-third -> bus playback VT dan cueing audio -> pemantauan stream SRT/RTMP dan rekaman lokal.',
      gearStack: ['vMix Live Switcher', 'OBS Studio', 'NDI / SDI / Capture Card', 'Kamera Broadcast & Mirrorless', 'Playback Deck (VT & Bumper)', 'Cueing Audio'],
      fieldNotes: 'Menjaga perpindahan kamera tetap mulus, ketepatan cue grafis, serta sinkronisasi audio selama serah terima siaran studio dan radio.',
      deliverables: [
        'Output program live 1080p60 (Evio Batch #4 & Native Radio)',
        'Feed kamera liputan multi-angle (Flow Media)',
        'Playback VT, bumper, dan stinger (Ace One Radio)',
        'Dokumentasi ruang kontrol & siaran (STMM On Air)'
      ]
    }
  },
  'proj-01b': {
    title: 'NINGKOST PODCAST & REELS',
    subtitle: 'Editing Podcast, Color Grading & Shorts Vertikal 9:16',
    clientLabel: 'Podcast Ningkost & Produksi Film Vertikal',
    role: 'Video Editor, Colorist, Editor Shorts & DOP',
    summary:
      'Pascaproduksi penuh dan color grading Podcast Ningkost Eps 1 "Gacoan", dipotong menjadi tiga klip Shorts vertikal 1080x1920, dipadukan dengan film pendek vertikal "Kenapa Wrap Lagi" (DOP).',
    contributionHeading: 'Editing, Warna & Ritme Vertikal',
    contributionText:
      'Menangani editing offline/online, color grading, ritme B-roll, dan komposisi 9:16 untuk klip sosial ("Fomo Bikin Gelisah", "Remaja Ikut Klitih", "Fomo Bukan Salah Zul") serta sinematografi fiksi pendek vertikal.',
    dossier: {
      signalFlow: 'Sinkronisasi kamera & audio multi-track -> pemotongan alur cerita -> penyamaan warna & grading -> reframe vertikal 9:16, takarir & ekspor master sosial.',
      gearStack: ['Adobe Premiere Pro', 'DaVinci Resolve', 'CapCut', 'Rig Kamera Mirrorless', 'Master Vertikal 1080x1920'],
      fieldNotes: 'Memadatkan percakapan podcast panjang menjadi potongan vertikal 16 detik dengan ritme tajam dan warna kulit seragam antar kamera.',
      deliverables: [
        'Editing & grading episode penuh: Podcast Ningkost Eps 1 "Gacoan"',
        '3 klip Shorts vertikal (Fomo Gelisah, Remaja Klitih, Fomo Bukan Salah Zul)',
        'Sinematografi fiksi pendek vertikal: "Kenapa Wrap Lagi" (DOP)'
      ]
    }
  },
  'proj-01c': {
    title: 'Film Pendek & Dokumenter',
    subtitle: 'SEBAB AKIBAT, HOWS IT GOING TO END & GARIS TANGAN PENGRAJIN',
    clientLabel: 'STMM MMTC & Produksi Film Independen',
    role: 'DOP, Asisten Kamera, Camera Person & Editor Online',
    summary:
      'Pengambilan gambar naratif dan dokumenter pada tiga produksi: "Sebab Akibat" (Director of Photography), "How\'s It Going to End" (Asisten Kamera), serta "Dokumenter Garis Tangan Pengrajin" (Camera Person & Editor Online).',
    contributionHeading: 'Sinematografi & Editing Online',
    contributionText:
      'Menyusun komposisi naratif, dukungan operasional kamera di lokasi syuting, dan editing online dokumenter pada produksi film mahasiswa serta independen di Yogyakarta.',
    dossier: {
      signalFlow: 'Blocking & tata cahaya -> pengambilan gambar tripod/gimbal -> ingest & proxy -> perakitan offline -> conform & finishing online.',
      gearStack: ['Rig Kamera Mirrorless', 'Tripod & Gimbal', 'Setup Monitor Nirkabel', 'Adobe Premiere Pro', 'DaVinci Resolve'],
      fieldNotes: 'Menyeimbangkan tata cahaya terarah di set studio naratif sekaligus bergerak gesit saat mengikuti subjek dokumenter di bengkel pengrajin.',
      deliverables: [
        'Film pendek "Sebab Akibat" (Director of Photography)',
        'Film pendek "How\'s It Going to End" (Asisten Kamera)',
        '"Dokumenter Garis Tangan Pengrajin" (Camera Person & Editor Online)'
      ]
    }
  },
  'proj-02a': {
    title: 'Motion Graphics & ILM',
    subtitle: 'ILM BALIK BOTOLNYA & ALGORITMA SCROLL',
    clientLabel: 'Studio Motion STMM MMTC',
    role: 'Motion Designer & Animator',
    summary:
      'Karya animasi layanan masyarakat dan explainer mencakup "ILM Balik Botolnya" (1080p25 bersubtitle) serta "Algoritma Scroll" (explainer kinetik 16:9), dibangun dengan tipografi terukur, animasi vektor, dan sinkronisasi audio.',
    contributionHeading: 'Alur Kerja Motion',
    contributionText:
      'Merancang aset visual, kurva keyframe, timing sheet, dan render master akhir menggunakan After Effects, Premiere Pro, dan EffectCraft.',
    dossier: {
      signalFlow: 'Naskah & beat board -> aset vektor & tata letak tipografi -> animasi keyframe After Effects -> sinkronisasi subtitle/audio -> master broadcast 1080p25.',
      gearStack: ['Adobe After Effects', 'Adobe Premiere Pro', 'EffectCraft', 'Packaging Siaran (Bumper / Lower-Third / ILM)', 'Master 1080p25'],
      fieldNotes: 'Menyusun grafis data dan teks kinetik agar pesan layanan masyarakat terbaca jelas dalam durasi tayang singkat.',
      deliverables: [
        '"ILM Balik Botolnya" (master PSA 1080p25 bersubtitle)',
        '"Algoritma Scroll" (reel explainer kinetik 16:9)'
      ]
    }
  },
  'proj-03a': {
    title: 'Bukanofficial: Panggung & Editorial',
    subtitle: 'FOTOGRAFI KONSER, EDITORIAL & BACKSTAGE',
    clientLabel: 'Bukanofficial (M4HAKAL, The Lucy, Numinous Crew, Showklik)',
    role: 'Fotografer & Retoucher',
    summary:
      'Arsip fotografi pribadi di bawah Bukanofficial yang mencakup panggung konser (M4HAKAL di LOTM/AXPO/Chroma, The Lucy di 25AM/Chroma, The Gardens, Showklik 2025), potret editorial Numinous Crew, dan dokumentasi backstage.',
    contributionHeading: 'Catatan Kamera & Cahaya',
    contributionText:
      'Klik foto mana pun untuk membuka tampilan contact sheet 35mm layar penuh dengan navigasi keyboard. Tag EXIF asli dibaca langsung dari file Sony ILCE-6300.',
    dossier: {
      signalFlow: 'Metering panggung di bawah sorotan lampu konser -> burst capture Sony ILCE-6300 -> kurasi contact sheet -> grading Lightroom -> retouch Photoshop.',
      gearStack: ['Sony ILCE-6300 (a6300)', 'Adobe Lightroom', 'Adobe Photoshop', 'High-ISO Concert Metering'],
      fieldNotes: 'Menjaga warna kulit alami dan roll-off highlight di bawah lampu LED pekat serta kabut panggung tanpa merusak kontras.',
      deliverables: [
        'Rangkaian konser: M4HAKAL, The Lucy, The Gardens, Showklik 2025',
        'Seri potret editorial: Numinous Crew',
        'Dokumentasi backstage & seleksi contact sheet 35mm'
      ]
    }
  },
  'proj-03b': {
    title: 'Dokumentasi Event & Poster Visual',
    subtitle: 'STMM ON AIR, PETAK UMPET, UPNEXT & INAUGURASI 2026',
    clientLabel: 'Event STMM MMTC & Produksi Independen',
    role: 'Fotografer Event & Visual Designer',
    summary:
      'Dokumentasi acara multi-hari dan visual kunci kampanye meliputi STMM On Air TV/Radio, Petak Umpet, UPNext, Inaugurasi 2026, Kirab 2026, serta poster film seperti Sebab Akibat.',
    contributionHeading: 'Arahan Visual & Pengiriman',
    contributionText:
      'Menghasilkan set foto color-graded, varian monokrom, serta layout poster cetak dan media sosial siap pakai untuk promosi panggung.',
    dossier: {
      signalFlow: 'Penyusunan shot list -> liputan siang dan ruangan gelap -> seleksi cepat -> grading konsisten Lightroom -> komposisi poster Photoshop.',
      gearStack: ['Sony ILCE-6300 (a6300)', 'Adobe Lightroom', 'Adobe Photoshop'],
      fieldNotes: 'Menjaga keseragaman nada visual antara acara luar ruang siang hari, flash keramaian, dan ruang siaran redup.',
      deliverables: [
        'Galeri acara: STMM On Air, Petak Umpet, UPNext, Inaugurasi 2026, Kirab 2026',
        'Poster film & visual promosi (termasuk Sebab Akibat)'
      ]
    }
  },
  'proj-04a': {
    title: 'Dhanis Pro & Web Interaktif',
    subtitle: 'PORTAL SEWA ALAT EVENT FULL-STACK, DHANIS AI & BACKEND OPS',
    clientLabel: 'Dhanis Production (Aplikasi Web Produksi)',
    role: 'Solo Full-Stack / Lead Builder',
    summary:
      'Membangun secara mandiri platform vendor sound system, lighting, dan panggung Yogyakarta untuk 1.000+ acara DIY & Jateng: frontend UI/UX dengan katalog sewa real-time, asisten paket otomatis Dhanis AI, database PostgreSQL, dan portal operasional internal.',
    contributionHeading: 'Stack Produksi, Dhanis AI & Portal Internal',
    contributionText:
      'Ubah tampilan Pratinjau, Kerangka, dan Kisi di kanan, atau buka aplikasi live Dhanis Production dan repo GitHub langsung di bawah.',
    dossier: {
      signalFlow: 'Antarmuka katalog alat responsif -> asisten paket otomatis Dhanis AI -> backend inventaris PostgreSQL -> portal pelacakan operasional internal di Vercel.',
      gearStack: ['JavaScript & TypeScript', 'React 19 & GSAP', 'PostgreSQL', 'Integrasi Dhanis AI', 'Vercel Hosting'],
      fieldNotes: 'Dirancang dan dikerjakan solo dari UX, skema database, hingga prompt rekomendasi AI agar tim event cepat menyusun penawaran paket.',
      deliverables: [
        'Katalog alat event real-time (1.000+ acara DIY & Jateng)',
        'Alur rekomendasi paket otomatis Dhanis AI',
        'Database PostgreSQL & portal operasional internal',
        'Platform portofolio 2026 (React 19 + GSAP + Three.js r188)'
      ]
    }
  },
  'proj-04b': {
    title: 'Interactive 3D Broadcast & Stage Rig',
    subtitle: 'SWITCHER MULTI-KAMERA & KONSOL LAMPU PANGGUNG THREE.JS R188',
    clientLabel: 'R&D Broadcast & Teknologi Kreatif',
    role: 'Creative Technologist & 3D Web Developer',
    summary:
      'Simulator panggung siaran dan konser Three.js r188 real-time yang menyatukan alur switching kamera dan pencahayaan. Pindahkan kamera program aktif (CAM 1 WIDE, CAM 2 FOH, CAM 3 STAGE L, CAM 4 CRANE), amati indikator tally, dan picu preset lampu Tungsten, Crimson Live, atau Broadcast Cool.',
    contributionHeading: 'Rig panggung multi-kamera 3D real-time dibangun dengan Three.js r188',
    dossier: {
      signalFlow: 'Geometri truss, panggung, 4 rig kamera & dinding LED CanvasTexture -> interpolasi kamera aktif (CAM 1-4) dengan tally PGM -> SpotLight & beam volumetrik real-time.',
      gearStack: ['Three.js r188', 'WebGL / ACES Filmic', 'TypeScript', 'React 19', 'Dinding LED CanvasTexture'],
      fieldNotes: 'Dibangun untuk menggantikan demo produk umum dengan konsol interaktif yang selaras dengan peran switching broadcast dan lighting panggung.',
      deliverables: [
        '4 posisi kamera broadcast dengan indikator tally aktif',
        '3 cue lampu real-time (Tungsten, Crimson Live, Broadcast Cool)',
        'Dinding LED animasi & kontrol orbit seret kursor'
      ]
    }
  }
};

export function localizePortfolioState(
  state: PortfolioState,
  baseDefault: PortfolioState,
  locale: Locale
): PortfolioState {
  if (locale === 'en') return state;

  const nextSections = state.sections.map((sec) => {
    const tr = ID_SECTIONS[sec.code];
    if (!tr) return sec;
    return {
      ...sec,
      headingLine1: tr.headingLine1 ?? sec.headingLine1,
      headingLine2: tr.headingLine2 ?? sec.headingLine2,
      pillItems: tr.pillItems ?? sec.pillItems,
      subRoleNote: tr.subRoleNote ?? sec.subRoleNote
    };
  });

  const nextProjects = state.projects.map((proj) => {
    const tr = ID_PROJECTS[proj.id];
    if (!tr) return proj;
    return {
      ...proj,
      title: tr.title ?? proj.title,
      subtitle: tr.subtitle ?? proj.subtitle,
      clientLabel: tr.clientLabel ?? proj.clientLabel,
      role: tr.role ?? proj.role,
      summary: tr.summary ?? proj.summary,
      contributionHeading: tr.contributionHeading ?? proj.contributionHeading,
      contributionText: tr.contributionText ?? proj.contributionText,
      dossier: tr.dossier ?? proj.dossier
    };
  });

  return {
    ...state,
    profile: {
      ...baseDefault.profile,
      roleLine: ID_PROFILE_TRANSLATIONS.roleLine,
      bio: ID_PROFILE_TRANSLATIONS.bio,
      capabilities: ID_PROFILE_TRANSLATIONS.capabilities,
      education: baseDefault.profile.education.map((edu) => {
        const idEntry = ID_PROFILE_TRANSLATIONS.education.find((e) => e.id === edu.id);
        return idEntry ? { ...edu, period: idEntry.period, title: idEntry.title } : edu;
      }),
      career: baseDefault.profile.career.map((item) => {
        const idEntry = ID_PROFILE_TRANSLATIONS.career.find((c) => c.id === item.id);
        return idEntry ? { ...item, period: idEntry.period, title: idEntry.title } : item;
      }),
      collaborators: baseDefault.profile.collaborators.map((col) => ({
        ...col,
        category: ID_PROFILE_TRANSLATIONS.collaboratorCategories[col.id] ?? col.category
      }))
    },
    sections: nextSections,
    projects: nextProjects
  };
}
