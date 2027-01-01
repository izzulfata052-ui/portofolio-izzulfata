import type { PortfolioProject, PortfolioSectionMeta, PortfolioState } from '../data/types';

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

export interface CvDocumentCopy {
  roleLine: string;
  summaryText: string;
  proofHighlights: Array<{ metric: string; label: string; detail: string }>;
  experience: Array<{ org: string; period: string; title: string; bullets: string[] }>;
  toolGroups: Array<{ label: string; items: string[] }>;
  capabilities: string[];
  languages: Array<{ name: string; level: string }>;
  visualStrip: Array<{ code: string; caption: string; src: string; alt: string }>;
  projectGroups: Array<{
    code: string;
    heading: string;
    items: Array<{ title: string; role: string; note: string }>;
  }>;
}

export interface ProductionReelCopy {
  id: string;
  code: string;
  duration: string;
  label: string;
  role: string;
  note: string;
  videoSrc: string;
  embedUrl?: string;
  driveUrl?: string;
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
    photoLabel: string;
    studiesLabel: string;
    profile: string;
    archiveLabel: string;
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
    educationHeading: string;
    toolsHeading: string;
    capabilitiesHeading: string;
    languagesHeading: string;
    pageTwoTitle: string;
    visualStripHeading: string;
    partnersHeading: string;
    directContactHeading: string;
    qrCaption: string;
    page1Tag: string;
    page2Tag: string;
    main: CvDocumentCopy;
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
    photo: string;
    studies: string;
    archive: string;
    pdfDeck: string;
    pauseMotion: string;
    resumeMotion: string;
    soundOff: string;
    soundOn: string;
  };
  boards: {
    client: string;
    eventLabel: string;
    partnerLabel: string;
    role: string;
    dossierBtn: string;
    openPhotoCategory: string;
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
    openDriveFull: string;
    watchConcertReel: string;
    closePlayer: string;
    selectReelAria: string;
    multiviewAria: string;
    contactSheetLabel: string;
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
    openArchiveNote: string;
    openStudiesCta: string;
    openArchiveCta: string;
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
  spotlight: DisciplineSpotlightCopy;
  inProduction: InProductionCopy;
}

export const UI_COPY: Record<Locale, UiCopy> = {
  en: {
    skipToContent: 'Skip to main content',
    hero: {
      folioLeft: 'Yogyakarta, ID \u00b7 STMM MMTC',
      tagline: 'Shot, Cut, Shipped.',
      statement:
        'Live vMix switching, multi-cam film, Bukanofficial Photograph, and web apps built in Yogyakarta.',
      seeWork: 'See the Work',
      cvCta: 'CV',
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
          caption: 'Concert Archive / Mirrorless Camera / 35mm f/2.2',
          exif: '35mm \u00b7 f/2.2 \u00b7 1/320s \u00b7 ISO 1600',
          evStep: 1,
          src: '/media/ingested/proj-03a/01-01-stage-mahakal.webp',
          href: '#proj-03a',
          alt: 'M4HAKAL live concert stage lighting captured by Bukanofficial'
        },
        {
          id: 'web',
          code: '04',
          tag: 'WEB',
          title: 'Dhanis Production Full-Stack',
          caption: '1,000+ Events / PostgreSQL / Dhanis AI / Vercel',
          exif: 'React 19 \u00b7 PostgreSQL \u00b7 Dhanis AI',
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
      photoLabel: 'Photo',
      studiesLabel: 'Studies',
      profile: 'Profile',
      archiveLabel: 'Archive',
      contact: 'Contact',
      menuOpen: 'Menu',
      menuClose: 'Close',
      drawerAria: 'Mobile navigation menu',
      backToTop: 'Back to top',
      ariaLabel: 'Portfolio sections'
    },
    rail: {
      cv: 'CV',
      cvAria: 'CV, open 2-page A4 printable resume',
      langButton: 'EN',
      langAria: 'EN, switch language to Bahasa Indonesia'
    },
    profile: {
      behindVisuals: 'About Izzulfata',
      letsConnect: "Let's Connect",
      education: 'Creative Education',
      toolkit: 'Production Toolkit',
      career: 'Career Overview',
      capabilities: 'Capabilities',
      toolkitHint: 'Hover or tap a key to see what I use it for',
      copied: 'Copied',
      copyEmail: 'Copy email address',
      copiedAnnouncement: 'Email address copied to clipboard.',
      availability: 'Open for Broadcast, Studio & Freelance 2026',
      openCv: 'CV'
    },
    cv: {
      dialogLabel: 'Full CV of Izzulfata Ahsan As Sidqy (2-Page A4)',
      printBtn: 'Print / Save CV (A4 PDF)',
      close: 'Close',
      fullNameSub: 'Yogyakarta, Indonesia',
      summaryHeading: 'Profile Summary',
      experienceHeading: 'Experience',
      educationHeading: 'Education',
      toolsHeading: 'Production Toolkit',
      capabilitiesHeading: 'Capabilities',
      languagesHeading: 'Languages',
      pageTwoTitle: 'Selected Works & Production Record',
      visualStripHeading: 'Production Stills',
      partnersHeading: 'Productions, Stations & Collaborators',
      directContactHeading: 'Direct Contact',
      qrCaption: 'Scan for WhatsApp',
      page1Tag: '01 / 02',
      page2Tag: '02 / 02',
      main: {
        roleLine: 'Broadcast, Film, Photography & Full-Stack Web',
        summaryText:
          'Matekstosi student at STMM "MMTC" Yogyakarta (2024 - Present) working across live broadcast operations (vMix switching, streaming, playback, studio camera), five completed short films and documentaries, motion graphics, Bukanofficial Photograph (65 curated frames), and solo full-stack web applications including Dhanis Production.',
        proofHighlights: [
          { metric: '05', label: 'Live Stations & Shows', detail: 'Evio, Flow, Ace One, Native, STMM' },
          { metric: '05', label: 'Short Films & Docs', detail: 'DOP, AC & Online Editor' },
          { metric: '65', label: 'Photos / 07 Genres', detail: 'Bukanofficial Personal Brand' },
          { metric: '1,000+', label: 'Events / Web App', detail: 'Dhanis Production & Dhanis AI' }
        ],
        experience: [
          {
            org: 'Evio Multimedia (Batch #4)',
            period: '2026',
            title: 'vMix Operator & Stream Operator',
            bullets: [
              'Operated live 1080p60 multi-cam switching (HDMI/SDI & NDI) with real-time graphics overlays and lower-thirds.',
              'Monitored RTMP/SRT stream stability and local program recording throughout live broadcast runs.'
            ]
          },
          {
            org: 'Flow Media',
            period: '2026',
            title: 'Camera Person (Multi-Cam)',
            bullets: [
              'Operated a broadcast studio camera on pedestal with intercom comms during ON AIR TKP live production.',
              'Maintained framing, focus pulls, and shot transitions following director cues in real time.'
            ]
          },
          {
            org: 'Ace One Radio & Native Radio',
            period: '2026',
            title: 'Playback Operator & vMix Operator',
            bullets: [
              'Cued VT, bumpers, stingers, and audio tracks on schedule, including Drama Radio KISMIS at Ace One Radio.',
              'Ran the vMix control desk for the live News Bulletin Radio broadcast at Native Radio.'
            ]
          },
          {
            org: 'Bukanofficial (Personal Brand)',
            period: '2025 - 2026',
            title: 'Photographer & Visual Director',
            bullets: [
              'Shot and curated 65 selected images across 7 distinct genres: Band, Stage, Gigs, Sports, Culture, Portraits, and Event Docs.',
              'Handled low-light stage exposure, 1/1000s sports burst capture, contact-sheet culling, Lightroom grading, and Photoshop retouching.'
            ]
          },
          {
            org: 'Dhanis Production',
            period: '2025 - 2026',
            title: 'Solo Full-Stack / Lead Builder',
            bullets: [
              'Built a live sound, lighting, and staging rental catalog platform serving 1,000+ events across DIY & Central Java.',
              'Designed the PostgreSQL schema, internal operations portal, and Dhanis AI package recommendation assistant on Vercel.'
            ]
          }
        ],
        toolGroups: [
          { label: 'Broadcast & Live', items: ['OBS Studio', 'NDI / SDI / Capture', 'RTMP / SRT Stream', 'Playback Cueing'] },
          { label: 'Post & Camera', items: ['DaVinci Resolve', 'Photoshop', 'CapCut', 'Multi-Cam & Gimbal'] },
          { label: 'Web & Data', items: ['React 19', 'TypeScript', 'PostgreSQL', 'GSAP & Vercel'] }
        ],
        capabilities: [
          'Live Broadcast & vMix',
          'Camera & DOP',
          'Video Edit & Color',
          'Motion Graphics',
          'Stage Photography',
          'Visual Direction',
          'Full-Stack Web',
          'Motion UI'
        ],
        languages: [
          { name: 'Bahasa Indonesia', level: 'Native / Active' },
          { name: 'English', level: 'Working Proficiency' }
        ],
        visualStrip: [
          {
            code: '01',
            caption: 'Live Broadcast Ops',
            src: '/media/ingested/proj-01a/01-01-hero-onair-control.webp',
            alt: 'STMM ON AIR live broadcast control room switching monitors'
          },
          {
            code: '02',
            caption: 'Narrative Film Set',
            src: '/media/ingested/proj-01c/01-01-hero-red-studio.webp',
            alt: 'Crimson-lit cinema narrative studio set'
          },
          {
            code: '03',
            caption: 'Bukanofficial Stage',
            src: '/media/photography/band/bd-09-axpo-halo-fullband.webp',
            alt: 'M4HAKAL full-band live concert performance under halo stage beams'
          },
          {
            code: '04',
            caption: 'Dhanis Pro Web App',
            src: '/media/ingested/proj-04a/01-01-dhanis-desktop.webp',
            alt: 'Dhanis Production desktop web platform preview'
          }
        ],
        projectGroups: [
          {
            code: '01',
            heading: 'Short Films, Documentary & Podcast',
            items: [
              { title: 'Sebab Akibat', role: 'DOP', note: 'Narrative short film lighting and composition at STMM MMTC Yogyakarta.' },
              { title: "How's It Going to End", role: 'Assistant Camera', note: 'Cinema rig assembly, monitor prep, and on-set camera support.' },
              { title: 'Dokumenter Garis Tangan Pengrajin (08:39)', role: 'Camera & Online Editor', note: 'Field documentary shoot and full online assembly cut.' },
              { title: 'Short Movie: Kenapa? (03:31) & Harga Sebuah Mimpi', role: 'DOP / Camera', note: '9:16 vertical short fiction film and silent short narrative.' },
              { title: 'Podcast Ningkost Eps 1 "Gacoan" & 3 Shorts', role: 'Editor & Colorist', note: 'Full episode color grade and three 1080x1920 vertical Shorts cuts.' }
            ]
          },
          {
            code: '02',
            heading: 'Motion Graphics, ILM & Showreel',
            items: [
              { title: 'ILM Balik Botolnya (1080p25)', role: 'Motion Designer', note: 'Subtitled public-service motion video formatted for broadcast output.' },
              { title: 'Algoritma Scroll (16:9 Explainer)', role: 'Motion Designer', note: 'Kinetic typography, vector scenes, and timed audio sync in After Effects.' },
              { title: 'Master Showreel 2026 (0:45 / 1080p)', role: 'Editor & Motion', note: 'Full HD 1920x1080 cut spanning broadcast ops, films, concerts, and web builds.' }
            ]
          },
          {
            code: '03',
            heading: 'Bukanofficial Photograph (65 Frames / 7 Genres)',
            items: [
              { title: 'Band, Stage & Gigs (30 Frames)', role: 'Photographer', note: 'M4HAKAL (AXPO & LOTM), The Lucy (25AM & Chroma), The Gardens, Showklik 2025, Symphonima, and APKRIND.' },
              { title: 'Sports & Cultural Documentary (15 Frames)', role: 'Photographer', note: 'Futsal 2026 indoor action (UNY & STMM) and Kirab Budaya 2026 natural-light procession.' },
              { title: 'Portraits & Broadcast Docs (20 Frames)', role: 'Photographer', note: 'Numinous Crew, Petak Umpet, UPNext control room, Showklik FOH, Inaugurasi 2026, and BBC News visit.' }
            ]
          },
          {
            code: '04',
            heading: 'Full-Stack Web & AI Engineering',
            items: [
              { title: 'Dhanis Production Web App & Dhanis AI', role: 'Solo Lead Builder', note: 'Live event gear catalog, PostgreSQL database, internal ops portal, and Dhanis AI package advisor.' },
              { title: 'Portfolio 2026 Web App', role: 'Frontend / Motion', note: 'Bilingual EN/ID platform built with React 19, TypeScript, GSAP, 65-frame gallery, /studies, /archive, and 5 BTS pages.' }
            ]
          }
        ]
      }
    },
    closing: {
      clientsHeading: 'Projects & Experience',
      collaborate: 'Open for the next shoot or build.',
      thankYou: 'Thank You.',
      slateTag: 'Yogyakarta, Indonesia \u00b7 2026',
      availabilityNote:
        'Available for TV / PH broadcast roles, live event crew, Bukanofficial shoots, and web projects.',
      scanQr: 'Scan for WhatsApp',
      top: 'Top',
      profile: 'Profile',
      works: 'Works',
      photo: 'Photo',
      studies: 'Studies',
      archive: 'Full Archive',
      pdfDeck: 'Export PDF Deck',
      pauseMotion: 'Pause Motion',
      resumeMotion: 'Resume Motion',
      soundOff: 'Sound Off',
      soundOn: 'Sound On'
    },
    boards: {
      client: 'Production:',
      eventLabel: 'Event:',
      partnerLabel: 'Partner:',
      role: 'Role:',
      dossierBtn: 'Project Details',
      openPhotoCategory: 'Open Full Gallery',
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
      watchDocReel: 'Watch Full Film',
      openDriveFull: 'Open Full Video in Drive',
      watchConcertReel: 'Live Stage Cut',
      closePlayer: 'Show Poster',
      selectReelAria: 'Select video reel',
      multiviewAria: 'Broadcast multiviewer mode',
      contactSheetLabel: 'Bukanofficial \u00b7 35mm Contact Sheet'
    },
    dossier: {
      heading: 'Project Notes',
      roleLabel: 'Role & Credits',
      signalLabel: 'Signal Flow / Pipeline',
      gearLabel: 'Gear & Software',
      fieldLabel: 'Field Notes',
      deliverablesLabel: 'What Shipped',
      jumpBoard: 'Jump to Board',
      close: 'Close'
    },
    gallery: {
      heading: 'Selected Work',
      sub: 'Twelve projects across live broadcast, short film, motion graphics, Bukanofficial photography (7 separate boards), and a live full-stack web app.',
      openDossier: 'Project Notes',
      viewBoard: 'View Board',
      filterAria: 'Filter selected work by discipline',
      openArchiveNote: 'Read 4 project breakdowns or browse 17 extra Drive works (nothing repeated from here): BBC News, Drama Radio KISMIS (Full), Ngobrol Film (Full), Podcast Ningkost (Full), UPNext, Showklik, M4HAKAL Chroma B&W, APKRIND, Inaugurasi, Petak Umpet, and Numinous Crew.',
      openStudiesCta: 'Read 4 Production Studies',
      openArchiveCta: 'Open Full Archive (17 Works)'
    },
    index: {
      heading: 'Project Index',
      sub: 'All 12 projects, formats, and credits in one quick table. Click any row to jump to its board or open its specs.',
      monitorLabel: 'Preview Frame',
      jumpLabel: 'View',
      specBtn: 'Spec',
      colProject: 'Project',
      colClient: 'Production / Event',
      colFormat: 'Format',
      colAction: 'Details',
      seeProject: 'See Project',
      filterAll: 'All (12)',
      filterBroadcast: '01 Broadcast & Film',
      filterMotion: '02 Motion',
      filterPhoto: '03 Photography',
      filterWeb: '04 Web',
      formatBadges: {
        'proj-01a': 'LIVE OPS',
        'proj-01b': '9:16 REELS',
        'proj-01c': 'CINEMA / DOC',
        'proj-02a': '16:9 ILM',
        'proj-03a': 'BAND SETS',
        'proj-03b': 'STAGE LIGHTS',
        'proj-03c': 'GIGS / CLUB',
        'proj-03d': 'SPORTS',
        'proj-03e': 'CULTURE',
        'proj-03f': 'PORTRAITS',
        'proj-03g': 'EVENT DOCS',
        'proj-04a': 'FULL-STACK'
      }
    },
    spotlight: {
      railLabel: 'EST. 2026 \u00b7 YOGYAKARTA, ID \u00b7 STMM MMTC',
      heading: 'Four Things I Do',
      tablistAria: 'Select creative discipline to preview',
      exploreCta: 'See Chapter',
      filterCta: 'Filter Work',
      items: [
        {
          code: '01',
          sectionCode: '01',
          title: 'Broadcast & Film',
          formatTag: '01A-01C \\ LIVE PGM & CINEMA',
          credits: 'Evio Multimedia Batch #4 \u00b7 Flow Media \u00b7 Ace One \u00b7 Native Radio',
          summary: 'Multi-cam vMix switching, stream monitoring, playback cueing, short films, and documentary editing.',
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
          summary: 'Animated titles, public-service videos, synced subtitles, and 16:9 explainers ready for air.',
          src: '/media/ingested/proj-02a/01-01-hero-algoritma.webp',
          alt: 'Algoritma Scroll kinetic explainer motion graphics preview frame',
          href: '#section-02'
        },
        {
          code: '03',
          sectionCode: '03',
          title: 'Bukanofficial Photo',
          formatTag: '03A-03G \\ 7 CATEGORIES',
          credits: 'Band \u00b7 Stage \u00b7 Gigs \u00b7 Sports \u00b7 Culture \u00b7 Portraits \u00b7 Event Docs',
          summary: 'Seven separate galleries with 65 frames covering M4HAKAL, The Lucy, Showklik 2025, Futsal 2026, Kirab Budaya, Numinous Crew, and STMM broadcast docs.',
          src: '/media/photography/band/bd-09-axpo-halo-fullband.webp',
          alt: 'M4HAKAL full-band live concert performance under halo stage beams by Bukanofficial',
          href: '#section-03'
        },
        {
          code: '04',
          sectionCode: '04',
          title: 'Creative Web',
          formatTag: '04A \\ FULL-STACK & DHANIS AI',
          credits: 'Dhanis Production (1,000+ Events) \u00b7 PostgreSQL \u00b7 React 19 \u00b7 Vercel',
          summary: 'Event gear rental platform built solo, complete with Dhanis AI package suggestions, a PostgreSQL backend, and an internal ops portal.',
          src: '/media/ingested/proj-04a/01-01-dhanis-desktop.webp',
          alt: 'Dhanis Production full-stack web application desktop preview showing catalog and Dhanis AI',
          href: '#section-04'
        }
      ]
    },
    inProduction: {
      kicker: 'On Set & Control Room',
      heading: 'In Production',
      sub: 'Open any card below to watch the full broadcast or film and check every behind-the-scenes photo and clip from that shoot.',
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
          duration: '08:39 FULL',
          label: 'Garis Tangan Pengrajin (Full Doc)',
          role: 'Camera Person & Online Editor',
          note: 'Complete uncut 8:39 documentary streamed directly from Google Drive.',
          videoSrc: '/media/reels/doc-garis-tangan-pengrajin.mp4',
          embedUrl: 'https://drive.google.com/file/d/1AcY7AEQ98I9yBSXsaQUaoEpDd2MDCzzt/preview',
          driveUrl: 'https://drive.google.com/file/d/1AcY7AEQ98I9yBSXsaQUaoEpDd2MDCzzt/view',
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
          duration: '03:31 FULL',
          label: 'Short Movie: Kenapa? (9:16 Full)',
          role: 'Director of Photography',
          note: 'Complete uncut 3:31 vertical short fiction film streamed directly from Google Drive.',
          videoSrc: '/media/reels/film-kenapa-wrap-lagi.mp4',
          embedUrl: 'https://drive.google.com/file/d/1coMd5ya_ffDyRUCeWHRBfsR-K0WkEQGs/preview',
          driveUrl: 'https://drive.google.com/file/d/1coMd5ya_ffDyRUCeWHRBfsR-K0WkEQGs/view',
          poster: '/media/ingested/proj-01c/08-poster-kenapa.webp',
          alt: 'Official poster for Short Movie Kenapa? showing two leads sitting beside a park lake',
          vertical: true
        }
      ],
      photos: [
        {
          id: 'bts-01',
          tag: 'VMIX PLAYBACK',
          title: 'vMix Live Cueing Station',
          caption: 'Over-the-shoulder view of Izzul in studio headphones operating vMix playback alongside the printed broadcast rundown.',
          src: '/media/productions/ace-one-radio/01-dscf1909-playback-ots.webp',
          alt: 'Over-the-shoulder photo of Izzulfata wearing studio headphones operating vMix playback beside the printed broadcast rundown'
        },
        {
          id: 'bts-02',
          tag: 'PEDESTAL CAM',
          title: 'Flow Media Broadcast Camera',
          caption: 'Izzul wearing comms headset operating a Grass Valley studio camera on pedestal.',
          src: '/media/bts/bts-02-flow-pedestal.webp',
          alt: 'Backlit side profile of Izzulfata operating a Grass Valley broadcast pedestal camera at Flow Media'
        },
        {
          id: 'bts-03',
          tag: 'CINEMA RIG',
          title: "How's It Going to End Set",
          caption: 'Izzul framing a rigged cinema camera alongside the boom operator on set.',
          src: '/media/bts/bts-03-cinema-rig.webp',
          alt: 'Izzulfata operating a rigged cinema camera with overhead boom mic on a narrative film set'
        },
        {
          id: 'bts-04',
          tag: 'PLAYBACK OPS',
          title: 'Ace One Radio Playback Desk',
          caption: 'Izzul in Matekstosi uniform cueing live VT, bumper, and audio playback tracks.',
          src: '/media/bts/bts-04-aceone-playback.webp',
          alt: 'Izzulfata wearing studio headphones operating the Ace One Radio playback laptop'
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
          alt: 'Full cast and crew group photo holding a clapperboard with Izzulfata seated front-left'
        }
      ]
    }
  },
  id: {
    skipToContent: 'Lewati ke konten utama',
    hero: {
      folioLeft: 'Yogyakarta, ID \u00b7 STMM MMTC',
      tagline: 'Dari Set ke Layar.',
      statement:
        'Pegang vMix live, kamera film, Bukanofficial Photograph, dan bikin website dari Yogyakarta.',
      seeWork: 'Lihat Karya',
      cvCta: 'CV',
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
          caption: 'Arsip Konser / Kamera Mirrorless / 35mm f/2.2',
          exif: '35mm \u00b7 f/2.2 \u00b7 1/320s \u00b7 ISO 1600',
          evStep: 1,
          src: '/media/ingested/proj-03a/01-01-stage-mahakal.webp',
          href: '#proj-03a',
          alt: 'Foto konser M4HAKAL dengan pencahayaan panggung dramatis oleh Bukanofficial'
        },
        {
          id: 'web',
          code: '04',
          tag: 'WEB',
          title: 'Web Full-Stack Dhanis Production',
          caption: '1.000+ Acara / PostgreSQL / Dhanis AI / Vercel',
          exif: 'React 19 \u00b7 PostgreSQL \u00b7 Dhanis AI',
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
      photoLabel: 'Foto',
      studiesLabel: 'Studi',
      profile: 'Profil',
      archiveLabel: 'Arsip',
      contact: 'Kontak',
      menuOpen: 'Menu',
      menuClose: 'Tutup',
      drawerAria: 'Menu navigasi seluler',
      backToTop: 'Kembali ke atas',
      ariaLabel: 'Bagian portofolio'
    },
    rail: {
      cv: 'CV',
      cvAria: 'CV, buka CV lengkap 2 halaman A4',
      langButton: 'ID',
      langAria: 'ID, ganti bahasa ke English'
    },
    profile: {
      behindVisuals: 'Tentang Izzulfata',
      letsConnect: 'Mari Terhubung',
      education: 'Pendidikan',
      toolkit: 'Perangkat Produksi',
      career: 'Ringkasan Pengalaman',
      capabilities: 'Keahlian Utama',
      toolkitHint: 'Arahkan atau klik tombol buat lihat fungsinya',
      copied: 'Disalin',
      copyEmail: 'Salin alamat email',
      copiedAnnouncement: 'Alamat email disalin ke papan klip.',
      availability: 'Terbuka untuk Broadcast, Studio & Freelance 2026',
      openCv: 'CV'
    },
    cv: {
      dialogLabel: 'CV Lengkap Izzulfata Ahsan As Sidqy (2 Halaman A4)',
      printBtn: 'Cetak / Simpan CV (PDF A4)',
      close: 'Tutup',
      fullNameSub: 'Yogyakarta, Indonesia',
      summaryHeading: 'Ringkasan Profil',
      experienceHeading: 'Pengalaman',
      educationHeading: 'Pendidikan',
      toolsHeading: 'Perangkat Produksi',
      capabilitiesHeading: 'Keahlian Utama',
      languagesHeading: 'Bahasa',
      pageTwoTitle: 'Lampiran Proyek & Rekam Produksi',
      visualStripHeading: 'Cuplikan Produksi',
      partnersHeading: 'Produksi, Stasiun & Kolaborator',
      directContactHeading: 'Kontak Langsung',
      qrCaption: 'Pindai untuk WhatsApp',
      page1Tag: '01 / 02',
      page2Tag: '02 / 02',
      main: {
        roleLine: 'Broadcast, Film, Fotografi & Web Full-Stack',
        summaryText:
          'Mahasiswa Matekstosi STMM "MMTC" Yogyakarta (2024 - Sekarang) yang aktif menangani siaran langsung (switching vMix, streaming, playback, kamera studio), lima film pendek dan dokumenter, motion graphics, Bukanofficial Photograph (65 karya terkurasi), serta aplikasi web full-stack mandiri termasuk Dhanis Production.',
        proofHighlights: [
          { metric: '05', label: 'Stasiun & Produksi Live', detail: 'Evio, Flow, Ace One, Native, STMM' },
          { metric: '05', label: 'Film Pendek & Dokumenter', detail: 'DOP, Asisten Kamera & Editor' },
          { metric: '65', label: 'Foto / 07 Kategori', detail: 'Bukanofficial Personal Brand' },
          { metric: '1.000+', label: 'Acara / Web Full-Stack', detail: 'Dhanis Production & Dhanis AI' }
        ],
        experience: [
          {
            org: 'Evio Multimedia (Batch #4)',
            period: '2026',
            title: 'Operator vMix & Operator Stream',
            bullets: [
              'Mengoperasikan switching multi-kamera live 1080p60 (HDMI/SDI & NDI) beserta overlay grafis dan lower-third secara real-time.',
              'Memantau stabilitas stream RTMP/SRT dan perekaman program lokal selama produksi siaran berlangsung.'
            ]
          },
          {
            org: 'Flow Media',
            period: '2026',
            title: 'Camera Person (Multi-Kamera)',
            bullets: [
              'Mengoperasikan kamera broadcast studio pada pedestal dengan sistem interkom dalam produksi siaran langsung ON AIR TKP (Tawa Kejadian Perkara).',
              'Menjaga komposisi framing, fokus, dan perpindahan shot mengikuti arahan pengarah acara secara real-time.'
            ]
          },
          {
            org: 'Ace One Radio & Native Radio',
            period: '2026',
            title: 'Operator Playback & Operator vMix',
            bullets: [
              'Menangani cueing VT, bumper, stinger, dan track audio sesuai rundown, termasuk produksi Drama Radio KISMIS di Ace One Radio.',
              'Mengoperasikan meja vMix ruang kontrol ON AIR pada produksi News Bulletin Radio di Native Radio.'
            ]
          },
          {
            org: 'Bukanofficial (Personal Brand)',
            period: '2025 - 2026',
            title: 'Fotografer & Visual Director',
            bullets: [
              'Memotret dan mengurasi 65 karya pilihan ke dalam 7 kategori murni: Band, Stage, Gigs, Olahraga, Budaya, Potret, dan Dokumentasi Acara.',
              'Menangani pemotretan low-light dan shutter cepat 1/1000s, seleksi contact sheet, color grading Lightroom, dan retouching Photoshop.'
            ]
          },
          {
            org: 'Dhanis Production',
            period: '2025 - 2026',
            title: 'Solo Full-Stack / Lead Builder',
            bullets: [
              'Membangun secara mandiri platform katalog sewa alat sound, lighting, dan panggung untuk vendor yang melayani 1.000+ acara di DIY & Jawa Tengah.',
              'Merancang skema database PostgreSQL, portal operasional internal, dan asisten rekomendasi paket otomatis Dhanis AI di Vercel.'
            ]
          }
        ],
        toolGroups: [
          { label: 'Broadcast & Live', items: ['OBS Studio', 'NDI / SDI / Capture', 'RTMP / SRT Stream', 'Playback Cueing'] },
          { label: 'Pasca & Kamera', items: ['DaVinci Resolve', 'Photoshop', 'CapCut', 'Multi-Cam & Gimbal'] },
          { label: 'Web & Data', items: ['React 19', 'TypeScript', 'PostgreSQL', 'GSAP & Vercel'] }
        ],
        capabilities: [
          'Live Broadcast & vMix',
          'Kamera & DOP',
          'Editing & Warna',
          'Motion Graphics',
          'Foto Panggung',
          'Arahan Visual',
          'Web Full-Stack',
          'Motion UI'
        ],
        languages: [
          { name: 'Bahasa Indonesia', level: 'Aktif / Penutur Asli' },
          { name: 'English', level: 'Komunikasi Kerja' }
        ],
        visualStrip: [
          {
            code: '01',
            caption: 'Ruang Kontrol Live',
            src: '/media/ingested/proj-01a/01-01-hero-onair-control.webp',
            alt: 'Monitor switching ruang kontrol siaran langsung STMM ON AIR'
          },
          {
            code: '02',
            caption: 'Set Film Naratif',
            src: '/media/ingested/proj-01c/01-01-hero-red-studio.webp',
            alt: 'Set studio film pendek dengan tata cahaya merah'
          },
          {
            code: '03',
            caption: 'Panggung Bukanofficial',
            src: '/media/photography/band/bd-09-axpo-halo-fullband.webp',
            alt: 'Penampilan konser penuh M4HAKAL di bawah sorot lampu panggung'
          },
          {
            code: '04',
            caption: 'Web Dhanis Production',
            src: '/media/ingested/proj-04a/01-01-dhanis-desktop.webp',
            alt: 'Pratinjau desktop platform web Dhanis Production'
          }
        ],
        projectGroups: [
          {
            code: '01',
            heading: 'Film Pendek, Dokumenter & Podcast',
            items: [
              { title: 'Sebab Akibat', role: 'DOP', note: 'Tata cahaya dan komposisi film pendek naratif di STMM MMTC Yogyakarta.' },
              { title: "How's It Going to End", role: 'Asisten Kamera', note: 'Perakitan rig kamera sinema, persiapan monitor, dan dukungan kru di lokasi.' },
              { title: 'Dokumenter Garis Tangan Pengrajin (08:39)', role: 'Kamera & Editor Online', note: 'Pengambilan gambar lapangan dan penyusunan editing online penuh.' },
              { title: 'Short Movie: Kenapa? (03:31) & Harga Sebuah Mimpi', role: 'DOP / Kamera', note: 'Film pendek fiksi vertikal 9:16 dan film pendek naratif bisu.' },
              { title: 'Podcast Ningkost Eps 1 "Gacoan" & 3 Shorts', role: 'Editor & Colorist', note: 'Color grading episode penuh dan tiga klip vertikal 1080x1920.' }
            ]
          },
          {
            code: '02',
            heading: 'Motion Graphics, ILM & Showreel',
            items: [
              { title: 'ILM Balik Botolnya (1080p25)', role: 'Motion Designer', note: 'Video layanan masyarakat bersubtitle dengan standar output siaran.' },
              { title: 'Algoritma Scroll (16:9 Explainer)', role: 'Motion Designer', note: 'Tipografi kinetik, adegan vektor, dan sinkronisasi audio di After Effects.' },
              { title: 'Master Showreel 2026 (0:45 / 1080p)', role: 'Editor & Motion', note: 'Kompilasi Full HD 1920x1080 dari siaran langsung, film, konser, dan web.' }
            ]
          },
          {
            code: '03',
            heading: 'Bukanofficial Photograph (65 Foto / 7 Kategori)',
            items: [
              { title: 'Band, Stage & Gigs (30 Foto)', role: 'Fotografer', note: 'M4HAKAL (AXPO & LOTM), The Lucy (25AM & Chroma), The Gardens, Showklik 2025, Symphonima, dan APKRIND.' },
              { title: 'Olahraga & Dokumenter Budaya (15 Foto)', role: 'Fotografer', note: 'Liputan aksi indoor Futsal 2026 (UNY & STMM) serta prosesi cahaya alami Kirab Budaya 2026.' },
              { title: 'Potret & Dokumentasi Broadcast (20 Foto)', role: 'Fotografer', note: 'Numinous Crew, Petak Umpet, ruang kontrol UPNext, meja FOH Showklik, Inaugurasi 2026, dan kunjungan BBC News.' }
            ]
          },
          {
            code: '04',
            heading: 'Pengembangan Web Full-Stack & AI',
            items: [
              { title: 'Aplikasi Web Dhanis Production & Dhanis AI', role: 'Solo Lead Builder', note: 'Katalog sewa alat event real-time, database PostgreSQL, portal operasional internal, dan asisten Dhanis AI.' },
              { title: 'Website Portofolio 2026', role: 'Frontend / Motion', note: 'Platform dwibahasa EN/ID berbasis React 19, TypeScript, GSAP, galeri 65 foto, /studies, /archive, dan 5 halaman BTS.' }
            ]
          }
        ]
      }
    },
    closing: {
      clientsHeading: 'Proyek & Pengalaman',
      collaborate: 'Yuk ngobrol buat proyek berikutnya.',
      thankYou: 'Terima Kasih.',
      slateTag: 'Yogyakarta, Indonesia \u00b7 2026',
      availabilityNote:
        'Terbuka buat proyek broadcast TV atau PH, kru event live, foto Bukanofficial, dan bikin website.',
      scanQr: 'Pindai WhatsApp',
      top: 'Atas',
      profile: 'Profil',
      works: 'Karya',
      photo: 'Foto',
      studies: 'Studi Produksi',
      archive: 'Arsip Karya',
      pdfDeck: 'Ekspor Deck PDF',
      pauseMotion: 'Jeda Animasi',
      resumeMotion: 'Putar Animasi',
      soundOff: 'Suara Off',
      soundOn: 'Suara On'
    },
    boards: {
      client: 'Produksi:',
      eventLabel: 'Acara:',
      partnerLabel: 'Mitra:',
      role: 'Peran:',
      dossierBtn: 'Detail Proyek',
      openPhotoCategory: 'Buka Galeri Penuh',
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
      watchDocReel: 'Tonton Film Penuh',
      openDriveFull: 'Buka Video Penuh di Drive',
      watchConcertReel: 'Video Panggung Live',
      closePlayer: 'Tutup Video',
      selectReelAria: 'Pilih reel video',
      multiviewAria: 'Mode multiviewer siaran',
      contactSheetLabel: 'Bukanofficial \u00b7 Contact Sheet 35mm'
    },
    dossier: {
      heading: 'Catatan Proyek',
      roleLabel: 'Peran & Kredit',
      signalLabel: 'Alur Sinyal / Pipeline',
      gearLabel: 'Gear & Software',
      fieldLabel: 'Catatan Lapangan',
      deliverablesLabel: 'Hasil Akhir',
      jumpBoard: 'Ke Board Proyek',
      close: 'Tutup'
    },
    gallery: {
      heading: 'Karya Pilihan',
      sub: 'Dua belas proyek yang saya kerjakan di siaran langsung, film pendek, motion graphics, foto Bukanofficial (7 board terpisah), dan aplikasi web full-stack.',
      openDossier: 'Catatan Proyek',
      viewBoard: 'Buka Board',
      filterAria: 'Filter karya pilihan berdasarkan disiplin',
      openArchiveNote: 'Baca 4 cerita produksi atau cek 17 karya Drive tambahan (beda semua dari halaman ini): BBC News, Drama Radio KISMIS (Full), Ngobrol Film (Full), Podcast Ningkost (Full), UPNext, Showklik, M4HAKAL Chroma B&W, APKRIND, Inaugurasi, Petak Umpet, dan Numinous Crew.',
      openStudiesCta: 'Baca 4 Studi Produksi',
      openArchiveCta: 'Buka Arsip Lengkap (17 Karya)'
    },
    index: {
      heading: 'Indeks Proyek',
      sub: 'Semua 12 proyek, format, dan kredit dalam satu tabel ringkas. Klik baris mana saja buat loncat ke board-nya atau buka detail alat.',
      monitorLabel: 'Pratinjau Karya',
      jumpLabel: 'Lihat',
      specBtn: 'Spec',
      colProject: 'Proyek',
      colClient: 'Produksi / Acara',
      colFormat: 'Format',
      colAction: 'Detail',
      seeProject: 'Lihat Proyek',
      filterAll: 'Semua (12)',
      filterBroadcast: '01 Broadcast & Film',
      filterMotion: '02 Motion',
      filterPhoto: '03 Fotografi',
      filterWeb: '04 Web',
      formatBadges: {
        'proj-01a': 'LIVE OPS',
        'proj-01b': '9:16 REELS',
        'proj-01c': 'SINEMA / DOK',
        'proj-02a': '16:9 ILM',
        'proj-03a': 'FOTO BAND',
        'proj-03b': 'FOTO STAGE',
        'proj-03c': 'FOTO GIGS',
        'proj-03d': 'OLAHRAGA',
        'proj-03e': 'BUDAYA',
        'proj-03f': 'PROFIL',
        'proj-03g': 'DOKUMENTASI',
        'proj-04a': 'FULL-STACK'
      }
    },
    spotlight: {
      railLabel: 'EST. 2026 \u00b7 YOGYAKARTA, ID \u00b7 STMM MMTC',
      heading: 'Empat Bidang yang Saya Kerjakan',
      tablistAria: 'Pilih disiplin kreatif untuk pratinjau',
      exploreCta: 'Lihat Bab',
      filterCta: 'Filter Karya',
      items: [
        {
          code: '01',
          sectionCode: '01',
          title: 'Broadcast & Film',
          formatTag: '01A-01C \\ LIVE PGM & SINEMA',
          credits: 'Evio Multimedia Batch #4 \u00b7 Flow Media \u00b7 Ace One \u00b7 Native Radio',
          summary: 'Switching vMix multi-kamera, pantau streaming, cue playback, film pendek, dan editing dokumenter.',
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
          summary: 'Judul animasi, video layanan masyarakat, sinkronisasi subtitle, dan explainer 16:9 siap tayang.',
          src: '/media/ingested/proj-02a/01-01-hero-algoritma.webp',
          alt: 'Pratinjau motion graphics explainer Algoritma Scroll',
          href: '#section-02'
        },
        {
          code: '03',
          sectionCode: '03',
          title: 'Foto Bukanofficial',
          formatTag: '03A-03G \\ 7 KATEGORI',
          credits: 'Band \u00b7 Stage \u00b7 Gigs \u00b7 Olahraga \u00b7 Budaya \u00b7 Profil \u00b7 Dokumentasi',
          summary: 'Tujuh galeri foto yang dipisah per jenis: 65 foto dari M4HAKAL, The Lucy, Showklik 2025, Futsal 2026, Kirab Budaya, Numinous Crew, sampai dokumentasi siaran STMM.',
          src: '/media/photography/band/bd-09-axpo-halo-fullband.webp',
          alt: 'Penampilan penuh band M4HAKAL di bawah sorot lampu panggung oleh Bukanofficial',
          href: '#section-03'
        },
        {
          code: '04',
          sectionCode: '04',
          title: 'Web Kreatif',
          formatTag: '04A \\ FULL-STACK & DHANIS AI',
          credits: 'Dhanis Production (1.000+ Acara) \u00b7 PostgreSQL \u00b7 React 19 \u00b7 Vercel',
          summary: 'Web sewa alat event yang saya bangun sendiri lengkap dengan rekomendasi paket Dhanis AI, database PostgreSQL, dan portal operasional internal.',
          src: '/media/ingested/proj-04a/01-01-dhanis-desktop.webp',
          alt: 'Pratinjau desktop aplikasi web full-stack Dhanis Production dengan katalog dan Dhanis AI',
          href: '#section-04'
        }
      ]
    },
    inProduction: {
      kicker: 'Di Lokasi & Ruang Kontrol',
      heading: 'Di Lokasi Produksi',
      sub: 'Klik kartu produksi mana saja di bawah buat nonton hasil siaran atau film utuhnya sekaligus lihat semua foto dan video di balik layar.',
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
          duration: '08:39 FULL',
          label: 'Garis Tangan Pengrajin (Full)',
          role: 'Camera Person & Editor Online',
          note: 'Dokumenter utuh 8:39 tanpa potongan langsung dari Google Drive.',
          videoSrc: '/media/reels/doc-garis-tangan-pengrajin.mp4',
          embedUrl: 'https://drive.google.com/file/d/1AcY7AEQ98I9yBSXsaQUaoEpDd2MDCzzt/preview',
          driveUrl: 'https://drive.google.com/file/d/1AcY7AEQ98I9yBSXsaQUaoEpDd2MDCzzt/view',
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
          duration: '03:31 FULL',
          label: 'Short Movie: Kenapa? (9:16 Full)',
          role: 'Director of Photography',
          note: 'Film pendek vertikal utuh 3:31 tanpa potongan langsung dari Google Drive.',
          videoSrc: '/media/reels/film-kenapa-wrap-lagi.mp4',
          embedUrl: 'https://drive.google.com/file/d/1coMd5ya_ffDyRUCeWHRBfsR-K0WkEQGs/preview',
          driveUrl: 'https://drive.google.com/file/d/1coMd5ya_ffDyRUCeWHRBfsR-K0WkEQGs/view',
          poster: '/media/ingested/proj-01c/08-poster-kenapa.webp',
          alt: 'Poster resmi Short Movie Kenapa? menampilkan dua pemeran duduk menghadap danau',
          vertical: true
        }
      ],
      photos: [
        {
          id: 'bts-01',
          tag: 'PLAYBACK VMIX',
          title: 'Stasiun Cueing vMix Live',
          caption: 'Tangkapan dari balik bahu saat Izzul mengenakan headphone studio dan mengoperasikan playback vMix bersama rundown cetak siaran.',
          src: '/media/productions/ace-one-radio/01-dscf1909-playback-ots.webp',
          alt: 'Foto balik bahu Izzulfata memakai headphone studio mengoperasikan playback vMix di samping rundown cetak siaran'
        },
        {
          id: 'bts-02',
          tag: 'KAMERA PEDESTAL',
          title: 'Kamera Broadcast Flow Media',
          caption: 'Izzul mengenakan headset komunikasi saat mengoperasikan kamera studio Grass Valley.',
          src: '/media/bts/bts-02-flow-pedestal.webp',
          alt: 'Siluet cahaya belakang Izzulfata mengoperasikan kamera pedestal Grass Valley di Flow Media'
        },
        {
          id: 'bts-03',
          tag: 'RIG SINEMA',
          title: "Set How's It Going to End",
          caption: 'Izzul membidik dengan rig kamera sinema bersama operator boom di lokasi syuting.',
          src: '/media/bts/bts-03-cinema-rig.webp',
          alt: 'Izzulfata mengoperasikan rig kamera sinema bersama mikrofon boom di set film naratif'
        },
        {
          id: 'bts-04',
          tag: 'PLAYBACK OPS',
          title: 'Meja Playback Ace One Radio',
          caption: 'Izzul berseragam Matekstosi menjalankan cueing VT, bumper, dan audio siaran.',
          src: '/media/bts/bts-04-aceone-playback.webp',
          alt: 'Izzulfata memakai headphone studio saat mengoperasikan laptop playback Ace One Radio'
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
          alt: 'Foto bersama pemain dan kru memegang clapperboard dengan Izzulfata duduk di depan kiri'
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
  roleLine: 'Broadcast, Film, Foto & Web \u00b7 Yogyakarta',
  bio: [
    'Saya kuliah Matekstosi di STMM "MMTC" Yogyakarta. Sehari-hari saya aktif di balik layar siaran langsung (vMix, streaming, playback, kamera pedestal), mengerjakan lima film pendek dan dokumenter penuh, motion graphics, serta 7 kategori foto murni di bawah Bukanofficial Photograph.',
    'Di sisi web, saya membangun aplikasi full-stack sendiri memakai Visual Studio Code, Antigravity, React, TypeScript, dan PostgreSQL. Salah satunya Dhanis Production yang dipakai buat 1.000+ acara di DIY & Jateng.'
  ],
  capabilities: [
    'vMix Live & Streaming',
    'Kamera, DOP & Playback',
    'Edit Offline/Online & Warna',
    'Motion Graphics & ILM',
    'Bukanofficial Photograph',
    'Arahan Visual',
    'Web Full-Stack (VS Code)',
    'Web AI & Agentic (Antigravity)'
  ],
  toolkitNotes: {
    pr: 'Edit offline/online & color grading',
    ae: 'Motion graphics, ILM & judul kinetik',
    vm: 'Switching siaran live, playback & stream',
    ps: 'Color grading & photo retouching',
    vscode: 'Ngoding web full-stack (React, TypeScript & PostgreSQL)',
    antigravity: 'Alur kerja web agentic, motion & build full-stack'
  } as Record<string, string>,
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
      organization: 'Bukanofficial (Personal Brand)',
      title: 'Foto Band, Stage, Gigs, Olahraga, Budaya & Potret'
    },
    {
      id: 'car-4',
      period: '2025\n2026',
      organization: 'Dhanis Production, 5 Film & Motion',
      title: 'Solo Full-Stack Builder, DOP, AC, Editor & Animator'
    }
  ],
  collaboratorCategories: {
    'col-1': 'Siaran Langsung',
    'col-2': 'Web & Ops Event',
    'col-3': 'Stasiun Live',
    'col-4': 'Radio Siaran',
    'col-5': 'Radio Siaran',
    'col-6': 'Personal Brand Fotografi',
    'col-7': 'Arsip Konser',
    'col-8': 'Podcast & Shorts',
    'col-9': 'Acara Musik Live',
    'col-10': 'Foto Konser',
    'col-11': 'Produksi Film & Editorial',
    'col-12': 'Panggung Musik Live'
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
    subRoleNote: 'Motion layanan masyarakat dan explainer 16:9'
  },
  '03': {
    headingLine1: 'Fotografi &',
    headingLine2: 'Arahan Visual',
    pillItems: ['Bukanofficial', 'Stage & Editorial']
  },
  '04': {
    headingLine1: 'Web Kreatif &',
    headingLine2: 'Aplikasi Full-Stack',
    pillItems: ['Dhanis Pro AI', 'PostgreSQL', 'React & GSAP'],
    subRoleNote: 'Web mandiri dan katalog sewa berbantu AI'
  }
};

const ID_PROJECTS: Record<string, Partial<PortfolioProject>> = {
  'proj-01a': {
    title: 'Live Broadcast & Studio Ops',
    subtitle: 'EVIO MULTIMEDIA, FLOW MEDIA, ACE ONE & NATIVE RADIO',
    clientLabel: 'Evio Multimedia Batch #4 & Stasiun STMM MMTC (2026)',
    role: 'Operator vMix, Operator Stream, Camera Person & Playback',
    summary:
      'Pegang switching multi-kamera live, pantau streaming, dan playback studio di Evio Multimedia Batch #4 (Operator vMix & Stream), Flow Media (Camera Person), Ace One Radio (Operator Playback), Native Radio (Operator vMix), plus dokumentasi STMM On Air.',
    contributionHeading: 'Alur Sinyal & Kontrol Siaran',
    contributionText:
      'Pindah-pindah feed kamera dan setup ruang kontrol dari Evio Multimedia Batch #4, Flow Media, Ace One Radio, dan Native Radio.',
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
    clientLabel: 'Podcast Ningkost',
    role: 'Video Editor, Colorist & Editor Shorts',
    summary:
      'Edit penuh dan color grading Podcast Ningkost Eps 1 "Gacoan", lalu dipotong jadi tiga klip Shorts vertikal 1080x1920 dengan warna kulit seragam dan tempo yang enak ditonton.',
    contributionHeading: 'Editing, Warna & Ritme Vertikal',
    contributionText:
      'Ngerjain offline/online edit, color grading, B-roll, dan framing 9:16 buat ketiga klipnya ("Fomo Bikin Gelisah", "Remaja Ikut Klitih", "Fomo Bukan Salah Zul").',
    dossier: {
      signalFlow: 'Sinkronisasi kamera & audio multi-track -> pemotongan alur cerita -> penyamaan warna & grading -> reframe vertikal 9:16, takarir & ekspor master sosial.',
      gearStack: ['Adobe Premiere Pro', 'DaVinci Resolve', 'CapCut', 'Rig Kamera Mirrorless', 'Master Vertikal 1080x1920'],
      fieldNotes: 'Memadatkan percakapan podcast panjang menjadi klip vertikal penuh (0:55 hingga 1:40) dengan ritme tajam dan warna kulit seragam antar kamera.',
      deliverables: [
        'Editing & grading episode penuh: Podcast Ningkost Eps 1 "Gacoan"',
        '3 klip Shorts vertikal (Fomo Gelisah, Remaja Klitih, Fomo Bukan Salah Zul)'
      ]
    }
  },
  'proj-01c': {
    title: 'Film Pendek & Dokumenter',
    subtitle: 'GARIS TANGAN, SHORT MOVIE: KENAPA?, SEBAB AKIBAT, HARGA SEBUAH MIMPI & HOWS IT GOING TO END',
    clientLabel: 'STMM MMTC & Produksi Film Independen',
    role: 'DOP, Asisten Kamera, Camera Person & Editor Online',
    summary:
      'Lima film utuh tanpa dipotong: "Dokumenter Garis Tangan Pengrajin" (08:39, Kamera & Editor Online), film vertikal "Short Movie: Kenapa?" (03:31, DOP), "Sebab Akibat" (DOP), film bisu "Harga Sebuah Mimpi", dan "How\'s It Going to End" (Asisten Kamera).',
    contributionHeading: 'Sinematografi & Pemutaran Penuh',
    contributionText:
      'Klik poster mana saja di bawah buat nonton versi penuhnya langsung dari Google Drive.',
    dossier: {
      signalFlow: 'Blocking & tata cahaya -> pengambilan gambar tripod/gimbal -> ingest & proxy -> perakitan offline -> conform & finishing online.',
      gearStack: ['Rig Kamera Mirrorless', 'Tripod & Gimbal', 'Setup Monitor Nirkabel', 'Adobe Premiere Pro', 'DaVinci Resolve'],
      fieldNotes: 'Menyeimbangkan tata cahaya terarah di set studio naratif sekaligus bergerak gesit saat mengikuti subjek dokumenter di bengkel pengrajin.',
      deliverables: [
        '"Dokumenter Garis Tangan Pengrajin" - versi penuh 08:39 (Kamera & Editor Online)',
        '"Short Movie: Kenapa?" vertikal 9:16 - versi penuh 03:31 (DOP)',
        'Film pendek "Sebab Akibat" - versi penuh (Director of Photography)',
        'Film pendek bisu "Harga Sebuah Mimpi" - versi penuh',
        'Film pendek "How\'s It Going to End" - versi penuh (Asisten Kamera)'
      ]
    }
  },
  'proj-02a': {
    title: 'Motion Graphics & ILM',
    subtitle: 'ILM BALIK BOTOLNYA & ALGORITMA SCROLL',
    clientLabel: 'Studio Motion STMM MMTC',
    role: 'Motion Designer & Animator',
    summary:
      'Animasi layanan masyarakat dan video explainer, termasuk "ILM Balik Botolnya" (1080p25 bersubtitle) dan "Algoritma Scroll" (16:9), lengkap dengan teks animasi, grafis vektor, dan sinkronisasi audio.',
    contributionHeading: 'Alur Kerja Motion',
    contributionText:
      'Bikin aset grafis, atur easing keyframe, timing sheet, sampai render akhir di After Effects, Premiere Pro, dan EffectCraft.',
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
    title: 'Foto Band',
    subtitle: 'ARSIP PENAMPILAN M4HAKAL & THE LUCY',
    clientLabel: 'M4HAKAL & The Lucy (Bukanofficial)',
    role: 'Fotografer & Retoucher',
    summary:
      'Foto band dan potret musisi tanpa dicampur genre lain: formasi penuh halo dan monitor panggung M4HAKAL (AXPO), duet gitar dan foto bareng penonton (LOTM), plus gitar Stratocaster merah dan fisheye drum The Lucy.',
    contributionHeading: 'Komposisi Musisi & Energi Panggung',
    contributionText:
      'Klik foto mana saja buat buka contact sheet 35mm layar penuh, atau langsung lihat semua 13 foto Band.',
    dossier: {
      signalFlow: 'Penempatan pit dan sisi panggung -> burst capture -> kurasi contact sheet -> grading Lightroom -> pembersihan Photoshop.',
      gearStack: ['Kamera Mirrorless', 'Adobe Lightroom', 'Adobe Photoshop', 'Fisheye & Prime Cepat'],
      fieldNotes: 'Memprioritaskan siluet instrumen yang bersih, kontak mata musisi, dan warna kulit alami di bawah sorot lampu merah dan tungsten.',
      deliverables: [
        'Seleksi foto band M4HAKAL AXPO, LOTM & Chroma',
        'Seri The Lucy Chroma & sudut fisheye belakang drum',
        'Arsip lengkap 13 foto Band murni di /photography/band'
      ]
    }
  },
  'proj-03b': {
    title: 'Foto Stage & Panggung',
    subtitle: 'SHOWKLIK 2025 & ARSITEKTUR CAHAYA M4HAKAL AXPO 2026',
    clientLabel: 'Showklik 2025 & M4HAKAL AXPO (Bukanofficial)',
    role: 'Fotografer Panggung & Colorist',
    summary:
      'Foto panggung lebar dan sorotan lampu truss dari empat nuansa warna Showklik 2025 (Band A teal, Band B amber, Band C lebar, Band D merah) bareng frame panggung vertikal dan horizontal M4HAKAL AXPO.',
    contributionHeading: 'Arsitektur Cahaya & Kontrol Kontras',
    contributionText:
      'Nahan asap panggung, sorot truss, dan layar LED supaya bayangan tetap punya detail. Klik fotonya buat lihat ukuran besar, atau buka semua 8 foto Stage.',
    dossier: {
      signalFlow: 'Metering lebar dari FOH -> capture kontras tinggi -> pemulihan highlight & separasi warna Lightroom.',
      gearStack: ['Kamera Mirrorless', 'Framing Wide-Angle', 'Adobe Lightroom', 'Adobe Photoshop'],
      fieldNotes: 'Menangkap geometri panggung penuh agar tata lampu, rigging truss, dan siluet penampil terbaca jelas.',
      deliverables: [
        'Set pencahayaan Showklik 2025 (Band A teal, B amber, C lebar, D merah)',
        'Studi sorot lampu vertikal & arena lebar M4HAKAL AXPO',
        'Arsip lengkap 8 foto Stage murni di /photography/stage'
      ]
    },
    galleryImages: [
      { id: '03b-1', url: '/media/photography/stage/st-05-showklik-bandc-wide.webp', caption: 'Showklik 2025: Panggung Lebar Band C' },
      { id: '03b-2', url: '/media/photography/stage/st-07-axpo-wide-red-vert.webp', caption: 'M4HAKAL AXPO: Sorot Merah Vertikal' },
      { id: '03b-3', url: '/media/photography/stage/st-08-axpo-wide-stage.webp', caption: 'M4HAKAL AXPO: Rig Panggung Arena Lebar' },
      { id: '03b-4', url: '/media/photography/stage/st-03-showklik-banda-teal.webp', caption: 'Showklik 2025: Backlight Teal Band A' },
      { id: '03b-5', url: '/media/photography/stage/st-04-showklik-bandb-amber.webp', caption: 'Showklik 2025: Cahaya Amber Band B' },
      { id: '03b-6', url: '/media/photography/stage/st-06-showklik-bandd-crimson.webp', caption: 'Showklik 2025: Siluet Merah Band D' }
    ]
  },
  'proj-03c': {
    title: 'Foto Gigs',
    subtitle: 'THE GARDENS, THE LUCY 25AM, GIGS SYMPHONIMA & APKRIND',
    clientLabel: 'Arsip Gigs Independen (Bukanofficial)',
    role: 'Fotografer & Retoucher',
    summary:
      'Foto gigs ruang kecil dan panggung klub: trio neon The Gardens, vokalis hitam-putih dan solo lantai direct-flash The Lucy 25AM, sudut atas drum kit dan simbal Gigs Symphonima, plus nuansa film APKRIND Night in 2000.',
    contributionHeading: 'Flash Ruang Sempit & Kedekatan Penonton',
    contributionText:
      'Ganti cepat antara lampu neon klub, flash langsung, dan hitam-putih bergrain di ruangan kecil. Cek semua 9 foto Gigs di galeri penuh.',
    dossier: {
      signalFlow: 'Metering soundcheck ruangan -> pemotretan depan lantai & riser drum -> paduan strobe dan ambient -> grading film Lightroom.',
      gearStack: ['Kamera Mirrorless', 'Direct-Flash Strobe', 'Adobe Lightroom', 'Adobe Photoshop'],
      fieldNotes: 'Memotret dekat dengan musisi dan amplifier di ruangan berplafon rendah sambil menjaga energi penonton tetap hidup.',
      deliverables: [
        'Set gigs trio neon The Gardens & nuansa film APKRIND',
        'Pilihan flash lantai & vokalis monokrom The Lucy 25AM',
        'Sudut overhead drum Gigs Symphonima (9 foto total di /photography/gigs)'
      ]
    },
    galleryImages: [
      { id: '03c-1', url: '/media/photography/gigs/gg-08-gardens-neon-trio.webp', caption: 'The Gardens: Trio Panggung Neon' },
      { id: '03c-2', url: '/media/photography/gigs/gg-10-25am-vocal-bw.webp', caption: 'The Lucy di 25AM: Vokalis Monokrom' },
      { id: '03c-3', url: '/media/ingested/proj-03c/02-thelucy-25am-flash.webp', caption: 'The Lucy di 25AM: Solo Lantai Direct-Flash' },
      { id: '03c-4', url: '/media/photography/gigs/gg-07-symphonima-overhead-kit.webp', caption: 'Gigs Symphonima: Sudut Atas Drum Kit' },
      { id: '03c-5', url: '/media/archive/arc-s02-apkrind-film.webp', caption: 'APKRIND: Nuansa Film Night in 2000' },
      { id: '03c-6', url: '/media/ingested/proj-03c/04-symphonima-cymbal.webp', caption: 'Gigs Symphonima: Sudut Atas Simbal' }
    ]
  },
  'proj-03d': {
    title: 'Foto Olahraga',
    subtitle: 'FUTSAL 2026: UNY, STMM & LIPUTAN TURNAMEN',
    clientLabel: 'Liputan Pertandingan Futsal 2026 (Bukanofficial)',
    role: 'Fotografer Olahraga',
    summary:
      'Foto aksi lapangan indoor yang dipisah sendiri: duel 1v1 lawan UNY, adu sprint pinggir garis, duel udara, kiper di balik jaring, tendangan nomor 99, dan dribel nomor 16 di shutter 1/1000s.',
    contributionHeading: 'Shutter Cepat & Antisipasi Lapangan',
    contributionText:
      'Duduk rendah di garis gawang dan pojok lapangan buat bekuin benturan bola dan duel di bawah lampu arena indoor.',
    dossier: {
      signalFlow: 'Posisi garis gawang -> burst kontinu 1/1000s -> kurasi puncak aksi -> penyesuaian flicker & kontras Lightroom.',
      gearStack: ['Kamera Mirrorless', 'Mode Burst Shutter Tinggi', 'Adobe Lightroom'],
      fieldNotes: 'Mengantisipasi gerak kiper dan tekel sisi garis lebih awal agar separasi tubuh dan geometri jaring tetap tajam.',
      deliverables: [
        'Seri aksi Futsal 2026 melawan UNY & STMM',
        '6 foto lapangan pilihan di beranda; 7 total di /photography/sports'
      ]
    },
    galleryImages: [
      { id: '03d-1', url: '/media/ingested/proj-03d/01-hero-futsal-finish.webp', caption: 'Futsal 2026: Duel 1v1 Melawan UNY' },
      { id: '03d-2', url: '/media/photography/sports/sp-05-futsal-sprint-duel.webp', caption: 'Futsal 2026: Adu Sprint Sisi Lapangan' },
      { id: '03d-3', url: '/media/ingested/proj-03d/02-futsal-aerial.webp', caption: 'Futsal 2026: Duel Udara' },
      { id: '03d-4', url: '/media/photography/sports/sp-03-futsal-keeper-net.webp', caption: 'Futsal 2026: Kiper di Balik Jaring' },
      { id: '03d-5', url: '/media/photography/sports/sp-04-futsal-strike-99.webp', caption: 'Futsal 2026: Tendangan Nomor 99' },
      { id: '03d-6', url: '/media/photography/sports/sp-07-futsal-dribble-16.webp', caption: 'Futsal 2026: Dribel Nomor 16' }
    ]
  },
  'proj-03e': {
    title: 'Foto Budaya',
    subtitle: 'KIRAB BUDAYA 2026: PROSESI, RITUAL & KOMUNITAS',
    clientLabel: 'Kirab Budaya 2026 (Bukanofficial)',
    role: 'Fotografer Dokumenter',
    summary:
      'Foto dokumenter budaya Jawa: arak-arakan jalanan, potret vertikal asap dupa, close-up rebana, ruang doa kena sinar jendela, potret kelompok ansambel adat, dan barisan payung warga.',
    contributionHeading: 'Cahaya Alami & Ritme Prosesi',
    contributionText:
      'Ngikutin jalannya prosesi pelan-pelan dari jalan sampai ruang doa cuma pakai cahaya alami.',
    dossier: {
      signalFlow: 'Menyusuri rute di depan prosesi -> capture cahaya alami -> penyusunan urutan -> grading hangat konsisten Lightroom.',
      gearStack: ['Kamera Mirrorless', 'Metering Cahaya Siang Alami', 'Adobe Lightroom'],
      fieldNotes: 'Menjaga keaslian warna kulit dan tenun pakaian di bawah terik matahari siang, asap dupa, dan tirai tipis ruang doa.',
      deliverables: [
        'Rangkaian prosesi, ritual & potret ansambel Kirab Budaya 2026',
        '6 foto dokumenter di beranda; 8 total di /photography/culture'
      ]
    },
    galleryImages: [
      { id: '03e-1', url: '/media/photography/culture/cu-04-kirab-street-march.webp', caption: 'Kirab Budaya 2026: Arak-Arakan Jalan' },
      { id: '03e-2', url: '/media/photography/culture/cu-03-kirab-incense.webp', caption: 'Kirab Budaya 2026: Potret Asap Dupa' },
      { id: '03e-3', url: '/media/photography/culture/cu-05-kirab-rebana-close.webp', caption: 'Kirab Budaya 2026: Detail Rebana' },
      { id: '03e-4', url: '/media/ingested/proj-03d/04-kirab-prayer.webp', caption: 'Kirab Budaya 2026: Ruang Doa Bersama' },
      { id: '03e-5', url: '/media/photography/culture/cu-07-kirab-ensemble-group.webp', caption: 'Kirab Budaya 2026: Ansambel Tradisional' },
      { id: '03e-6', url: '/media/photography/culture/cu-08-kirab-community-umbrellas.webp', caption: 'Kirab Budaya 2026: Barisan Payung Warga' }
    ]
  },
  'proj-03f': {
    title: 'Foto Profil & Potret',
    subtitle: 'SESI EDITORIAL NUMINOUS CREW & PETAK UMPET',
    clientLabel: 'Numinous Crew & Petak Umpet (Bukanofficial)',
    role: 'Fotografer Potret & Retoucher',
    summary:
      'Potret dan foto profil vertikal utuh: sesi grup Petak Umpet bareng seri profil jalanan Numinous Crew warna dan hitam-putih di tangga kampus, dinding beton, dan hidran merah.',
    contributionHeading: 'Framing Vertikal & Arahan Gaya',
    contributionText:
      'Ngatur pose santai, aksen warna, dan garis bangunan supaya bagian kepala enggak kepotong.',
    dossier: {
      signalFlow: 'Survei lokasi & paduan warna busana -> framing pose/candid -> penyesuaian warna & B&W di Lightroom/Photoshop.',
      gearStack: ['Kamera Mirrorless', 'Framing Potret 50mm', 'Adobe Lightroom', 'Adobe Photoshop'],
      fieldNotes: 'Memanfaatkan garis bayangan matahari dengan tekstur beton dan bata agar subjek tampil tegas dan natural.',
      deliverables: [
        'Set potret visual Petak Umpet',
        'Seri foto profil warna & monokrom Numinous Crew',
        'Arsip lengkap 7 foto Profil murni di /photography/portraits'
      ]
    },
    galleryImages: [
      { id: '03f-1', url: '/media/ingested/proj-03b/02-02-mockup-petakumpet.webp', caption: 'Petak Umpet: Potret Kelompok Visual' },
      { id: '03f-2', url: '/media/photography/portraits/pt-06-numinous-hydrant-color.webp', caption: 'Numinous Crew: Potret Warna Hidran Merah' },
      { id: '03f-3', url: '/media/archive/arc-k09-numinous-cone.webp', caption: 'Numinous Crew: Tangga Kampus & Cone' },
      { id: '03f-4', url: '/media/photography/portraits/pt-07-numinous-concrete-color.webp', caption: 'Numinous Crew: Potret Dinding Beton' },
      { id: '03f-5', url: '/media/ingested/proj-03a/05-05-portrait-numinous.webp', caption: 'Numinous Crew: Profil Editorial Jalanan' },
      { id: '03f-6', url: '/media/ingested/proj-03d/05-numinous-hydrant-bw.webp', caption: 'Numinous Crew: Hidran Monokrom' }
    ]
  },
  'proj-03g': {
    title: 'Dokumentasi Acara & Broadcast',
    subtitle: 'UPNEXT, FOH SHOWKLIK, INAUGURASI 2026 & KUNJUNGAN BBC NEWS',
    clientLabel: 'Dokumentasi Kampus & Broadcast STMM MMTC',
    role: 'Fotografer Dokumentasi (Bukanofficial)',
    summary:
      'Dokumentasi acara dan ruang kontrol dari balik kamera saya (kredit dokumentasi, terpisah dari tugas operator meja): panggung dan kontrol UPNext, meja FOH Showklik, prosesi Inaugurasi 2026, sampai kunjungan studio BBC News.',
    contributionHeading: 'Kredit Dokumentasi Jujur',
    contributionText:
      'Foto FOH, switcher, dan interkom di sini nunjukin kru yang bertugas dari lensa saya. Buka semua 13 foto dokumentasi di galeri.',
    dossier: {
      signalFlow: 'Dokumentasi ruang kontrol dan sisi panggung -> pemotretan silent shutter -> pemisahan kredit kru vs fotografer -> pengiriman set Lightroom.',
      gearStack: ['Kamera Mirrorless', 'Adobe Lightroom', 'Liputan Acara Low-Light'],
      fieldNotes: 'Memisahkan secara jujur dokumentasi fotografi Izzul dari peran operator teknis meja switcher atau FOH.',
      deliverables: [
        'Dokumentasi panggung & ruang kontrol vMix UPNext',
        'Dokumentasi meja FOH Showklik 2025',
        'Prosesi Inaugurasi 2026 & kunjungan studio BBC News (13 foto di /photography/documentation)'
      ]
    },
    galleryImages: [
      { id: '03g-1', url: '/media/ingested/proj-03b/01-01-hero-upnext.webp', caption: 'UPNext: Ruang Kontrol Siaran (Dok.)' },
      { id: '03g-2', url: '/media/ingested/proj-03b/05-05-c-inaugurasi-flag.webp', caption: 'Inaugurasi 2026: Kru Switcher & Hollyland (Dok.)' },
      { id: '03g-3', url: '/media/archive/arc-b05-showklik-foh.webp', caption: 'Showklik 2025: Meja FOH Live (Dok.)' },
      { id: '03g-4', url: '/media/archive/arc-b06-upnext-control.webp', caption: 'UPNext On-Air: vMix & Stream Deck (Dok.)' },
      { id: '03g-5', url: '/media/photography/documentation/dc-15-bbc-guest-phone.webp', caption: 'Kunjungan BBC News: Tur Studio (Dok.)' },
      { id: '03g-6', url: '/media/archive/arc-c07-inaugurasi-bem-flag.webp', caption: 'Inaugurasi 2026: Prosesi Bendera BEM STMM MMTC' }
    ]
  },
  'proj-04a': {
    title: 'Dhanis Pro & Web Interaktif',
    subtitle: 'PORTAL SEWA ALAT EVENT FULL-STACK, DHANIS AI & BACKEND OPS',
    clientLabel: 'Dhanis Production (Aplikasi Web Produksi)',
    role: 'Solo Full-Stack / Lead Builder',
    summary:
      'Dibangun sendiri buat vendor sound system, lighting, dan panggung Yogyakarta yang pegang 1.000+ acara di DIY & Jateng: katalog sewa real-time, rekomendasi paket Dhanis AI, database PostgreSQL, dan portal operasional internal.',
    contributionHeading: 'Stack Produksi, Dhanis AI & Portal Internal',
    contributionText:
      'Lihat tampilan laptop dan HP di sebelah kanan, atau langsung buka aplikasi Dhanis Production dan repo GitHub-nya di bawah.',
    dossier: {
      signalFlow: 'Antarmuka katalog alat responsif -> asisten paket otomatis Dhanis AI -> backend inventaris PostgreSQL -> portal pelacakan operasional internal di Vercel.',
      gearStack: ['JavaScript & TypeScript', 'React 19 & GSAP', 'PostgreSQL', 'Integrasi Dhanis AI', 'Vercel Hosting'],
      fieldNotes: 'Dikerjain sendiri dari desain tampilan, skema database, sampai prompt AI supaya tim event bisa bikin penawaran paket lebih cepat.',
      deliverables: [
        'Katalog alat event real-time (1.000+ acara DIY & Jateng)',
        'Alur rekomendasi paket otomatis Dhanis AI',
        'Database PostgreSQL & portal operasional internal',
        'Platform portofolio 2026 (React 19 + TypeScript + GSAP + shader WebGL)'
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
      dossier: tr.dossier ?? proj.dossier,
      galleryImages: tr.galleryImages ?? proj.galleryImages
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
        return idEntry
          ? {
              ...item,
              period: idEntry.period,
              organization: idEntry.organization ?? item.organization,
              title: idEntry.title
            }
          : item;
      }),
      toolkit: baseDefault.profile.toolkit.map((tool) => ({
        ...tool,
        note: ID_PROFILE_TRANSLATIONS.toolkitNotes[tool.id] ?? tool.note
      })),
      collaborators: baseDefault.profile.collaborators.map((col) => ({
        ...col,
        category: ID_PROFILE_TRANSLATIONS.collaboratorCategories[col.id] ?? col.category
      }))
    },
    sections: nextSections,
    projects: nextProjects
  };
}
