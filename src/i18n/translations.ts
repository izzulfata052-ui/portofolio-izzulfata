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
      tagline: 'Every Frame, Engineered.',
      statement:
        'Live vMix switching, multi-cam film, Bukanofficial Photograph, and full-stack web tools built in Yogyakarta.',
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
      fullNameSub: 'Known as Izzulfata  |  Yogyakarta, Indonesia',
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
            'Matekstosi student at STMM "MMTC" Yogyakarta bridging live broadcast production (vMix, streaming, playback, camera), short film & documentary cinematography, motion graphics, Bukanofficial Photograph (Sony ILCE-6300), and solo full-stack web engineering.',
          experience: [
            { org: 'Evio Multimedia (Batch #4)', period: '2026', title: 'vMix Operator & Stream Operator' },
            { org: 'Flow Media, Ace One & Native Radio', period: '2026', title: 'Camera Person, Playback & vMix Operator' },
            { org: 'Bukanofficial (Sub-Brand)', period: '2025 - 2026', title: 'Stage, Concert & Editorial Photographer' },
            { org: 'Dhanis Production (Live Web)', period: '2025 - 2026', title: 'Solo Full-Stack / Lead Builder (1,000+ events)' }
          ],
          projects: [
            { title: 'Short Films & Documentary', role: 'DOP / AC / Editor', note: 'Sebab Akibat, How\'s It Going to End, Short Movie: Kenapa?, Garis Tangan Pengrajin' },
            { title: 'Podcast Ningkost Eps 1 & 3 Shorts', role: 'Editor / Colorist', note: 'Full episode grade and 3 vertical 9:16 social Shorts cuts' },
            { title: 'ILM Balik Botolnya & Algoritma Scroll', role: 'Motion Designer', note: 'After Effects & Premiere Pro broadcast packaging' },
            { title: 'Bukanofficial Concert Archive', role: 'Photographer', note: 'M4HAKAL, The Lucy, The Gardens, Showklik 2025, Numinous Crew' },
            { title: 'Dhanis Production Web App', role: 'Lead Builder', note: 'dhanisproduction.vercel.app (PostgreSQL, Dhanis AI & Vercel)' }
          ],
          tools: ['vMix Live', 'Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Sony ILCE-6300', 'Lightroom', 'Photoshop', 'JavaScript / TS', 'PostgreSQL', 'GSAP'],
          capabilities: ['Live Broadcast & vMix', 'Camera & DOP', 'Video Edit & Color', 'Motion Graphics', 'Stage Photography', 'Visual Direction', 'Full-Stack Web', 'Motion UI']
        },
        web: {
          label: 'Creative Web Dev',
          roleLine: 'Solo Full-Stack & Creative Web Developer (React, TS, PostgreSQL, GSAP)',
          summaryText:
            'Solo full-stack builder combining frontend UI/UX craftsmanship, PostgreSQL backend systems, AI workflow integration, and responsive editorial web engineering.',
          experience: [
            { org: 'Dhanis Production', period: '2025 - 2026', title: 'Solo Full-Stack / Lead Builder (dhanisproduction.vercel.app)' },
            { org: 'Portfolio 2026 Monograph', period: '2026', title: 'React 19 + TypeScript + GSAP + WebGL Shader Engineer' },
            { org: 'Broadcast Studio Ops (STMM MMTC)', period: '2026', title: 'Live vMix, Streaming & Playback Domain Background' }
          ],
          projects: [
            { title: 'Dhanis Production Web Platform', role: 'Solo Lead Builder', note: 'Real-time rental catalog for 1,000+ DIY & Central Java events' },
            { title: 'Dhanis AI Package Advisor', role: 'Full-Stack & AI', note: 'Automated event equipment recommendation workflow' },
            { title: 'Internal Operations Portal', role: 'Backend / DB', note: 'PostgreSQL schema & operational tracking dashboard' },
            { title: 'Portfolio 2026 Monograph', role: 'Frontend / Motion', note: 'Bilingual EN/ID, 3-track print CV, /studies, /archive & 5 BTS pages' }
          ],
          tools: ['React 19', 'TypeScript', 'JavaScript', 'PostgreSQL', 'Dhanis AI', 'GSAP & Lenis', 'Vite', 'Vercel', 'HTML/CSS A11y', 'WebGL Shaders'],
          capabilities: ['Frontend UI/UX', 'Real-Time Catalogs', 'AI Integration', 'PostgreSQL Backend', 'Motion Choreography', 'Responsive Layouts', 'Performance & A11y', 'Technical SEO']
        }
      }
    },
    closing: {
      clientsHeading: 'Projects & Experience',
      collaborate: 'Ready for the next production.',
      thankYou: 'Thank You.',
      slateTag: 'Yogyakarta, Indonesia \u00b7 2026',
      availabilityNote:
        'Open for National TV / PH Broadcast Internships (KP), Live Crew, Bukanofficial Bookings & Web Builds',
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
      dossierBtn: 'Technical Dossier',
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
      contactSheetLabel: 'Bukanofficial \u00b7 35mm Contact Sheet \u00b7 Sony ILCE-6300'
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
      sub: 'Twelve verified productions spanning live broadcast switching, narrative film, motion packaging, pure Bukanofficial photography (7 separate boards), and full-stack web builds.',
      openDossier: 'Technical Dossier',
      viewBoard: 'View Board',
      filterAria: 'Filter selected work by discipline',
      openArchiveNote: 'Read 4 end-to-end production breakdowns or browse 17 unique additional Drive works (zero duplicates) spanning BBC News, Drama Radio KISMIS (Full), Ngobrol Film (Full), Podcast Ningkost (Full), UPNext, Showklik, M4HAKAL Chroma B&W, APKRIND, Inaugurasi, Petak Umpet, and Numinous Crew.',
      openStudiesCta: 'Read 4 Production Studies',
      openArchiveCta: 'Open Full Archive (17 Works)'
    },
    index: {
      heading: 'Project Index',
      sub: 'Complete archive of verified credits, formats, and production specs. Select any row to jump to its spread or open the technical call sheet.',
      monitorLabel: 'Preview Frame',
      jumpLabel: 'View',
      specBtn: 'Spec',
      colProject: 'Project',
      colClient: 'Production / Event',
      colFormat: 'Format',
      colAction: 'Dossier',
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
          formatTag: '03A-03G \\ 7 PURE CATEGORIES',
          credits: 'Band \u00b7 Stage \u00b7 Gigs \u00b7 Sports \u00b7 Culture \u00b7 Portraits \u00b7 Event Docs',
          summary: 'Strictly separated pure galleries on Sony ILCE-6300 covering 65 curated frames across M4HAKAL, The Lucy, Showklik 2025, Futsal 2026, Kirab Budaya, Numinous Crew, and STMM broadcast docs.',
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
          summary: 'Production full-stack rental platform with Dhanis AI automated package advisor, PostgreSQL inventory backend, and internal operations portal.',
          src: '/media/ingested/proj-04a/01-01-dhanis-desktop.webp',
          alt: 'Dhanis Production full-stack web application desktop preview showing catalog and Dhanis AI',
          href: '#section-04'
        }
      ]
    },
    inProduction: {
      kicker: 'On Set & Control Room',
      heading: 'In Production',
      sub: 'Open any production frame below to watch the full uncut broadcast output or film and inspect every behind-the-scenes photo and video from that shoot.',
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
      tagline: 'Setiap Frame, Terukur.',
      statement:
        'Switching vMix live, sinematografi film, Bukanofficial Photograph, dan web full-stack dari Yogyakarta.',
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
      fullNameSub: 'Izzulfata  |  Yogyakarta, Indonesia',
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
            'Mahasiswa Matekstosi STMM "MMTC" Yogyakarta yang menggabungkan produksi live broadcast (vMix, streaming, playback, kamera), sinematografi film & dokumenter, motion graphics, Bukanofficial Photograph (Sony ILCE-6300), serta rekayasa web full-stack mandiri.',
          experience: [
            { org: 'Evio Multimedia (Batch #4)', period: '2026', title: 'Operator vMix & Operator Stream' },
            { org: 'Flow Media, Ace One & Native Radio', period: '2026', title: 'Camera Person, Playback & Operator vMix' },
            { org: 'Bukanofficial (Sub-Brand)', period: '2025 - 2026', title: 'Fotografer Panggung, Konser & Editorial' },
            { org: 'Dhanis Production (Live Web)', period: '2025 - 2026', title: 'Solo Full-Stack / Lead Builder (1.000+ acara)' }
          ],
          projects: [
            { title: 'Film Pendek & Dokumenter', role: 'DOP / AC / Editor', note: 'Sebab Akibat, How\'s It Going to End, Short Movie: Kenapa?, Garis Tangan Pengrajin' },
            { title: 'Podcast Ningkost Eps 1 & 3 Shorts', role: 'Editor / Colorist', note: 'Grading episode penuh dan 3 klip Shorts vertikal 9:16' },
            { title: 'ILM Balik Botolnya & Algoritma Scroll', role: 'Motion Designer', note: 'After Effects & Premiere Pro packaging siaran' },
            { title: 'Arsip Konser Bukanofficial', role: 'Fotografer', note: 'M4HAKAL, The Lucy, The Gardens, Showklik 2025, Numinous Crew' },
            { title: 'Aplikasi Web Dhanis Production', role: 'Lead Builder', note: 'dhanisproduction.vercel.app (PostgreSQL, Dhanis AI & Vercel)' }
          ],
          tools: ['vMix Live', 'Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Sony ILCE-6300', 'Lightroom', 'Photoshop', 'JavaScript / TS', 'PostgreSQL', 'GSAP'],
          capabilities: ['Live Broadcast & vMix', 'Kamera & DOP', 'Editing & Warna', 'Motion Graphics', 'Foto Panggung', 'Arahan Visual', 'Web Full-Stack', 'Motion UI']
        },
        web: {
          label: 'Creative Web Dev',
          roleLine: 'Solo Full-Stack & Creative Web Developer (React, TS, PostgreSQL, GSAP)',
          summaryText:
            'Pembangun web full-stack mandiri yang memadukan frontend UI/UX, backend PostgreSQL, integrasi AI, dan rekayasa web editorial responsif.',
          experience: [
            { org: 'Dhanis Production', period: '2025 - 2026', title: 'Solo Full-Stack / Lead Builder (dhanisproduction.vercel.app)' },
            { org: 'Monograf Portofolio 2026', period: '2026', title: 'React 19 + TypeScript + GSAP + Shader WebGL' },
            { org: 'Studio Broadcast STMM MMTC', period: '2026', title: 'Pengalaman Langsung vMix, Streaming & Playback' }
          ],
          projects: [
            { title: 'Platform Web Dhanis Production', role: 'Solo Lead Builder', note: 'Katalog sewa alat real-time untuk 1.000+ acara DIY & Jateng' },
            { title: 'Dhanis AI Package Advisor', role: 'Full-Stack & AI', note: 'Asisten rekomendasi paket alat event otomatis' },
            { title: 'Portal Operasional Internal', role: 'Backend / DB', note: 'Skema PostgreSQL & pelacakan operasional internal' },
            { title: 'Portfolio 2026 Atelier', role: 'Frontend / Motion', note: 'Dwibahasa EN/ID, CV 3 jalur, /studies, /archive & 5 halaman BTS' }
          ],
          tools: ['React 19', 'TypeScript', 'JavaScript', 'PostgreSQL', 'Dhanis AI', 'GSAP & Lenis', 'Vite', 'Vercel', 'HTML/CSS A11y', 'WebGL Shaders'],
          capabilities: ['Frontend UI/UX', 'Katalog Real-Time', 'Integrasi AI', 'Backend PostgreSQL', 'Koreografi Motion', 'Layout Responsif', 'Performa & A11y', 'SEO Teknis']
        }
      }
    },
    closing: {
      clientsHeading: 'Proyek & Pengalaman',
      collaborate: 'Siap untuk produksi berikutnya.',
      thankYou: 'Terima Kasih.',
      slateTag: 'Yogyakarta, Indonesia \u00b7 2026',
      availabilityNote:
        'Terbuka untuk Magang/KP Broadcast TV/PH, Kru Live, Dokumentasi Bukanofficial & Pembuatan Web',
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
      dossierBtn: 'Dossier Teknis',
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
      contactSheetLabel: 'Bukanofficial \u00b7 Contact Sheet 35mm \u00b7 Sony ILCE-6300'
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
      sub: 'Dua belas produksi terverifikasi mencakup siaran langsung, film naratif, motion packaging, fotografi Bukanofficial murni (7 board terpisah), dan aplikasi web full-stack.',
      openDossier: 'Dossier Teknis',
      viewBoard: 'Buka Board',
      filterAria: 'Filter karya pilihan berdasarkan disiplin',
      openArchiveNote: 'Baca 4 studi produksi mendalam atau telusuri 17 karya Drive unik tambahan (tanpa duplikat) mencakup BBC News, Drama Radio KISMIS (Full), Ngobrol Film (Full), Podcast Ningkost (Full), UPNext, Showklik, M4HAKAL Chroma B&W, APKRIND, Inaugurasi, Petak Umpet, dan Numinous Crew.',
      openStudiesCta: 'Baca 4 Studi Produksi',
      openArchiveCta: 'Buka Arsip Lengkap (17 Karya)'
    },
    index: {
      heading: 'Indeks Proyek',
      sub: 'Arsip lengkap kredit terverifikasi, format, dan spesifikasi teknis. Pilih baris mana pun untuk menuju halaman studi kasus atau membuka call sheet teknis.',
      monitorLabel: 'Pratinjau Karya',
      jumpLabel: 'Lihat',
      specBtn: 'Spec',
      colProject: 'Proyek',
      colClient: 'Produksi / Acara',
      colFormat: 'Format',
      colAction: 'Dossier',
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
          formatTag: '03A-03G \\ 7 KATEGORI MURNI',
          credits: 'Band \u00b7 Stage \u00b7 Gigs \u00b7 Olahraga \u00b7 Budaya \u00b7 Profil \u00b7 Dokumentasi',
          summary: 'Galeri murni terpisah tanpa tercampur pada Sony ILCE-6300 berisi 65 foto pilihan dari M4HAKAL, The Lucy, Showklik 2025, Futsal 2026, Kirab Budaya, Numinous Crew, serta dokumentasi siaran STMM.',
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
          summary: 'Aplikasi web full-stack sewa alat event dengan asisten paket otomatis Dhanis AI, backend PostgreSQL, dan portal operasional internal.',
          src: '/media/ingested/proj-04a/01-01-dhanis-desktop.webp',
          alt: 'Pratinjau desktop aplikasi web full-stack Dhanis Production dengan katalog dan Dhanis AI',
          href: '#section-04'
        }
      ]
    },
    inProduction: {
      kicker: 'Di Lokasi & Ruang Kontrol',
      heading: 'Di Lokasi Produksi',
      sub: 'Buka kartu produksi mana pun di bawah untuk menonton hasil tayangan utuh tanpa potongan beserta seluruh foto dan video di balik layar dari produksi tersebut.',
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
  roleLine: 'Hybrid Creative Technologist \u00b7 Broadcast, Film, Foto & Web',
  bio: [
    'Mahasiswa Matekstosi di STMM "MMTC" Yogyakarta yang aktif di produksi live broadcast (operator vMix, operator stream, playback, camera person), film pendek, editing video, motion graphics, dan Bukanofficial Photograph.',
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
    'col-6': 'Sub-Brand Fotografi',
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
    subRoleNote: 'Alur Kerja Motion Layanan Masyarakat & Explainer Kinetik'
  },
  '03': {
    headingLine1: 'Fotografi &',
    headingLine2: 'Arahan Visual',
    pillItems: ['Bukanofficial', 'Sony ILCE-6300']
  },
  '04': {
    headingLine1: 'Web Kreatif &',
    headingLine2: 'Aplikasi Full-Stack',
    pillItems: ['Dhanis Pro AI', 'PostgreSQL', 'React & GSAP'],
    subRoleNote: 'Web Produksi Full-Stack Mandiri & Alur Sewa Berbasis AI'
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
    clientLabel: 'Podcast Ningkost',
    role: 'Video Editor, Colorist & Editor Shorts',
    summary:
      'Pascaproduksi penuh dan color grading Podcast Ningkost Eps 1 "Gacoan", dipotong menjadi tiga klip Shorts vertikal 1080x1920 dengan warna kulit seragam dan ritme sosial yang tajam.',
    contributionHeading: 'Editing, Warna & Ritme Vertikal',
    contributionText:
      'Menangani editing offline/online, color grading, ritme B-roll, dan komposisi 9:16 untuk ketiga klip sosial ("Fomo Bikin Gelisah", "Remaja Ikut Klitih", "Fomo Bukan Salah Zul").',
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
      'Lima karya film dan dokumenter utuh tanpa potongan: "Dokumenter Garis Tangan Pengrajin" (08:39, Kamera & Editor Online), film pendek vertikal "Short Movie: Kenapa?" (03:31, DOP), "Sebab Akibat" (DOP), film pendek bisu "Harga Sebuah Mimpi", dan "How\'s It Going to End" (Asisten Kamera).',
    contributionHeading: 'Sinematografi & Pemutaran Penuh',
    contributionText:
      'Pilih salah satu dari lima film di bawah untuk menonton tayangan utuh tanpa potongan langsung dari Google Drive.',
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
    title: 'Foto Band',
    subtitle: 'ARSIP PENAMPILAN M4HAKAL & THE LUCY',
    clientLabel: 'M4HAKAL & The Lucy (Bukanofficial)',
    role: 'Fotografer & Retoucher',
    summary:
      'Kumpulan murni fotografi band dan potret musisi tanpa dicampur genre lain: formasi penuh halo dan monitor panggung M4HAKAL (AXPO), duo gitar dan momen bersama penonton (LOTM), serta gitar Stratocaster merah dan fisheye drum The Lucy.',
    contributionHeading: 'Komposisi Musisi & Energi Panggung',
    contributionText:
      'Klik foto mana pun untuk membuka tampilan contact sheet 35mm layar penuh, atau buka seluruh 13 foto Band terkurasi.',
    dossier: {
      signalFlow: 'Penempatan pit dan sisi panggung -> burst capture Sony ILCE-6300 -> kurasi contact sheet -> grading Lightroom -> pembersihan Photoshop.',
      gearStack: ['Sony ILCE-6300 (a6300)', 'Adobe Lightroom', 'Adobe Photoshop', 'Fisheye & Prime Cepat'],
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
      'Seri arsitektur panggung lebar dan sorotan lampu truss menampilkan empat karakter pencahayaan Showklik 2025 (Band A teal, Band B amber, Band C lebar, Band D merah) bersama frame panggung vertikal dan horizontal M4HAKAL AXPO.',
    contributionHeading: 'Arsitektur Cahaya & Kontrol Kontras',
    contributionText:
      'Menyeimbangkan asap panggung, sorot truss, dan layar LED tanpa menghilangkan detail bayangan. Buka seluruh 8 foto Stage melalui tautan galeri.',
    dossier: {
      signalFlow: 'Metering lebar dari FOH -> capture kontras tinggi Sony ILCE-6300 -> pemulihan highlight & separasi warna Lightroom.',
      gearStack: ['Sony ILCE-6300 (a6300)', 'Framing Wide-Angle', 'Adobe Lightroom', 'Adobe Photoshop'],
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
      'Fotografi murni gigs ruang kecil dan panggung klub: trio neon The Gardens, vokalis monokrom & solo lantai direct-flash The Lucy 25AM, sudut overhead drum kit & simbal Gigs Symphonima, serta nuansa film APKRIND Night in 2000.',
    contributionHeading: 'Flash Ruang Sempit & Kedekatan Penonton',
    contributionText:
      'Beradaptasi cepat antara lampu klub neon, flash langsung, dan grain monokrom di ruangan sempit. Buka seluruh 9 foto Gigs di galeri penuh.',
    dossier: {
      signalFlow: 'Metering soundcheck ruangan -> pemotretan depan lantai & riser drum Sony ILCE-6300 -> paduan strobe dan ambient -> grading film Lightroom.',
      gearStack: ['Sony ILCE-6300 (a6300)', 'Direct-Flash Strobe', 'Adobe Lightroom', 'Adobe Photoshop'],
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
      'Murni fotografi aksi lapangan indoor tanpa tercampur genre lain: duel 1v1 melawan UNY, adu sprint sisi garis, duel udara, bingkai kiper di belakang jaring, tendangan nomor 99, dan dribel nomor 16 pada shutter 1/1000s.',
    contributionHeading: 'Shutter Cepat & Antisipasi Lapangan',
    contributionText:
      'Mengambil posisi rendah di garis gawang dan sudut lapangan untuk membekukan kontak bola dan duel di bawah lampu arena indoor.',
    dossier: {
      signalFlow: 'Posisi garis gawang -> burst kontinu 1/1000s Sony ILCE-6300 -> kurasi puncak aksi -> penyesuaian flicker & kontras Lightroom.',
      gearStack: ['Sony ILCE-6300 (a6300)', 'Mode Burst Shutter Tinggi', 'Adobe Lightroom'],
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
      'Murni dokumenter budaya Jawa: arak-arakan jalanan, potret vertikal asap dupa, close-up rebana, ruang doa bercahaya jendela, potret kelompok ansambel adat, dan barisan payung komunitas.',
    contributionHeading: 'Cahaya Alami & Ritme Prosesi',
    contributionText:
      'Mendokumentasikan jalannya prosesi secara hormat dari jalanan hingga ruang doa dengan memanfaatkan cahaya siang alami sepenuhnya.',
    dossier: {
      signalFlow: 'Menyusuri rute di depan prosesi -> capture cahaya alami Sony ILCE-6300 -> penyusunan urutan -> grading hangat konsisten Lightroom.',
      gearStack: ['Sony ILCE-6300 (a6300)', 'Metering Cahaya Siang Alami', 'Adobe Lightroom'],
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
      'Murni arahan potret dan foto profil dengan proporsi vertikal utuh: sesi potret kelompok Petak Umpet bersama seri profil jalanan Numinous Crew warna dan monokrom di tangga kampus, dinding beton, serta hidran merah.',
    contributionHeading: 'Framing Vertikal & Arahan Gaya',
    contributionText:
      'Menjaga postur, aksen warna, dan garis arsitektur bersih tanpa memotong bagian kepala pada seluruh potret profil utuh.',
    dossier: {
      signalFlow: 'Survei lokasi & paduan warna busana -> framing pose/candid Sony ILCE-6300 -> penyesuaian warna & B&W di Lightroom/Photoshop.',
      gearStack: ['Sony ILCE-6300 (a6300)', 'Framing Potret 50mm', 'Adobe Lightroom', 'Adobe Photoshop'],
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
      'Murni dokumentasi acara dan ruang kontrol broadcast hasil jepretan Izzulfata (peran dokumentasi, terpisah dari operator meja): panggung dan kontrol UPNext, meja FOH Showklik, prosesi Inaugurasi 2026, serta kunjungan studio BBC News.',
    contributionHeading: 'Kredit Dokumentasi Jujur',
    contributionText:
      'Foto FOH, switcher, dan interkom di sini mendokumentasikan kru yang bertugas melalui lensa Izzul. Buka seluruh 13 foto dokumentasi di galeri penuh.',
    dossier: {
      signalFlow: 'Dokumentasi ruang kontrol dan sisi panggung -> pemotretan silent shutter -> pemisahan kredit kru vs fotografer -> pengiriman set Lightroom.',
      gearStack: ['Sony ILCE-6300 (a6300)', 'Adobe Lightroom', 'Liputan Acara Low-Light'],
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
      'Membangun secara mandiri platform vendor sound system, lighting, dan panggung Yogyakarta untuk 1.000+ acara DIY & Jateng: frontend UI/UX dengan katalog sewa real-time, asisten paket otomatis Dhanis AI, database PostgreSQL, dan portal operasional internal.',
    contributionHeading: 'Stack Produksi, Dhanis AI & Portal Internal',
    contributionText:
      'Lihat pratinjau mockup desktop dan mobile di sisi kanan, atau buka aplikasi live Dhanis Production dan repo GitHub langsung di bawah.',
    dossier: {
      signalFlow: 'Antarmuka katalog alat responsif -> asisten paket otomatis Dhanis AI -> backend inventaris PostgreSQL -> portal pelacakan operasional internal di Vercel.',
      gearStack: ['JavaScript & TypeScript', 'React 19 & GSAP', 'PostgreSQL', 'Integrasi Dhanis AI', 'Vercel Hosting'],
      fieldNotes: 'Dirancang dan dikerjakan solo dari UX, skema database, hingga prompt rekomendasi AI agar tim event cepat menyusun penawaran paket.',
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
