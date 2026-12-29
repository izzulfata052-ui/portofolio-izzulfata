import type { PortfolioProject, PortfolioSectionMeta, PortfolioState } from '../data/types';

export type Locale = 'en' | 'id';

const LANG_STORAGE_KEY = 'izzul_fata_lang';

export interface HeroFrameCopy {
  id: 'broadcast' | 'cinema' | 'stage' | 'web';
  code: string;
  tag: string;
  title: string;
  caption: string;
  src: string;
  href: string;
  alt: string;
}

export interface UiCopy {
  skipToContent: string;
  hero: {
    primaryCta: string;
    cvCta: string;
    inspectCase: string;
    switcherAria: string;
    recLabel: string;
    holdLabel: string;
    availabilityShort: string;
    frames: HeroFrameCopy[];
  };
  nav: {
    profile: string;
    contact: string;
    backToTop: string;
    ariaLabel: string;
    coverLabel: string;
    profileTelemetry: string;
    endSlateTelemetry: string;
  };
  rail: {
    ariaLabel: string;
    studio: string;
    studioAria: string;
    filter: string;
    filterAria: string;
    edit: string;
    editAria: string;
    pause: string;
    play: string;
    pauseAria: string;
    playAria: string;
    pdf: string;
    pdfAria: string;
    cv: string;
    cvAria: string;
    langButton: string;
    langCaption: string;
    langAria: string;
    filterBoards: string;
    close: string;
    all: string;
    searchLabel: string;
    searchPlaceholder: string;
    visibleSuffix: string;
    exportJson: string;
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
    summaryText: string;
    experienceHeading: string;
    projectsHeading: string;
    educationHeading: string;
    toolsHeading: string;
    capabilitiesHeading: string;
    qrCaption: string;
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
    cleanView: string;
    studioMode: string;
  };
  boards: {
    client: string;
    role: string;
    editBoard: string;
    liveDemo: string;
    githubRepo: string;
    viewChannel: string;
    preview: string;
    wireframe: string;
    grid: string;
    viewportModeAria: string;
    inspectTurntable: string;
    exit3d: string;
    watchFinishAria: string;
    resetWatch: string;
    prevFrame: string;
    nextFrame: string;
    close: string;
    arrowEscHint: string;
    noMatchTitle: string;
    noMatchBody: (count: number) => string;
    showAllBoards: string;
    finalArtwork: string;
    setLink: string;
    pgmView: string;
    quadView: string;
    watchReel: string;
    closePlayer: string;
    selectReelAria: string;
    multiviewAria: string;
  };
  index: {
    eyebrow: string;
    heading: string;
    sub: string;
    monitorLabel: string;
    jumpLabel: string;
    countLabel: string;
    formatBadges: Record<string, string>;
  };
}

export const UI_COPY: Record<Locale, UiCopy> = {
  en: {
    skipToContent: 'Skip to main content',
    hero: {
      primaryCta: 'View Selected Works',
      cvCta: '1-Page CV',
      inspectCase: 'Inspect Board',
      switcherAria: 'Hero production contact sheet',
      recLabel: 'REC',
      holdLabel: 'HOLD',
      availabilityShort: 'Open for Broadcast KP & Freelance 2026',
      frames: [
        {
          id: 'broadcast',
          code: '01',
          tag: 'BROADCAST',
          title: 'Live Control Room & vMix Ops',
          caption: 'STMM ON AIR / Evio Batch #4 / 1080p60 PGM',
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
          src: '/media/ingested/proj-03a/01-01-stage-mahakal.webp',
          href: '#proj-03a',
          alt: 'M4HAKAL live concert stage lighting captured by Bukanofficial'
        },
        {
          id: 'web',
          code: '04',
          tag: 'WEB',
          title: 'Dhanis Pro & Dhanis AI Portal',
          caption: '1,000+ Events / JavaScript / PostgreSQL / Vercel',
          src: '/media/ingested/proj-04a/01-01-dhanis-desktop.webp',
          href: '#proj-04a',
          alt: 'Dhanis Production web application desktop preview showing catalog and Dhanis AI'
        }
      ]
    },
    nav: {
      profile: 'Profile',
      contact: 'Contact',
      backToTop: 'Back to top',
      ariaLabel: 'Portfolio sections',
      coverLabel: 'MASTER COVER',
      profileTelemetry: 'PROFILE',
      endSlateTelemetry: 'END SLATE'
    },
    rail: {
      ariaLabel: 'Portfolio template controls',
      studio: 'Studio',
      studioAria: 'Open Template Studio to customize boards and profile',
      filter: 'Filter',
      filterAria: 'Open section filter and search',
      edit: 'Edit',
      editAria: 'Toggle inline edit and upload buttons on boards',
      pause: 'Pause',
      play: 'Play',
      pauseAria: 'Pause animations',
      playAria: 'Resume animations',
      pdf: 'PDF',
      pdfAria: 'PDF, print or save 11-page Portfolio Deck',
      cv: 'CV',
      cvAria: 'CV, open 1-page printable resume',
      langButton: 'EN',
      langCaption: 'EN/ID',
      langAria: 'EN, switch language to Bahasa Indonesia',
      filterBoards: 'Filter Boards',
      close: 'Close',
      all: 'All',
      searchLabel: 'Search title, client, or role',
      searchPlaceholder: 'e.g. broadcast, 3D, photography',
      visibleSuffix: 'visible',
      exportJson: 'Export JSON'
    },
    profile: {
      behindVisuals: 'Behind the Visuals',
      letsConnect: "Let's Connect",
      education: 'Creative Education',
      toolkit: 'Creative Toolkit',
      career: 'Career Overview',
      capabilities: 'Capabilities',
      toolkitHint: 'Hover or select a tool to inspect',
      copied: 'Copied',
      copyEmail: 'Copy email address',
      copiedAnnouncement: 'Email address copied to clipboard.',
      availability: 'Open for Broadcast Internship (KP) & Freelance 2026',
      openCv: '1-Page CV'
    },
    cv: {
      dialogLabel: '1-Page Printable CV of Izzulfata Ahsan As Sidqy',
      printBtn: 'Print / Save 1-Page CV (PDF)',
      close: 'Close',
      fullNameSub: 'Known as Izzul Fata  |  Yogyakarta, Indonesia',
      summaryHeading: 'Profile Summary',
      summaryText:
        'Matekstosi (Broadcast Studio Engineering Management) student at STMM "MMTC" Yogyakarta with hands-on production experience in live broadcast (vMix, streaming, playback, camera operation), short film & documentary cinematography, video editing, motion graphics, stage photography (Bukanofficial), and production web development.',
      experienceHeading: 'Broadcast & Production Experience',
      projectsHeading: 'Selected Film, Motion, Photo & Web Projects',
      educationHeading: 'Education',
      toolsHeading: 'Tools & Tech Stack',
      capabilitiesHeading: 'Capabilities',
      qrCaption: 'Scan for WhatsApp'
    },
    closing: {
      clientsHeading: 'Clients & Project Experience',
      collaborate: 'Ready for the next production.',
      thankYou: 'Thank You',
      slateTag: 'SLATE 08 // TAKE 2026 // YOGYAKARTA, ID',
      availabilityNote:
        'Available for Broadcast Internships (KP), Live Production Crew, Photography & Web Builds',
      scanQr: 'Scan for WhatsApp',
      top: 'Top',
      profile: 'Profile',
      works: 'Works',
      cleanView: 'Clean View',
      studioMode: 'Studio Mode'
    },
    boards: {
      client: 'Client:',
      role: 'Role:',
      editBoard: 'Edit Board',
      liveDemo: 'Live Demo',
      githubRepo: 'GitHub Repo',
      viewChannel: 'View Channel / Reel',
      preview: 'Preview',
      wireframe: 'Wireframe',
      grid: 'Grid',
      viewportModeAria: 'Interactive viewport layer mode',
      inspectTurntable: 'Inspect 3D Turntable \u2022 Move Pointer to Orbit',
      exit3d: 'Exit 3D Preview',
      watchFinishAria: '3D watch finish selector',
      resetWatch: 'Reset',
      prevFrame: 'Prev Frame',
      nextFrame: 'Next Frame',
      close: 'Close',
      arrowEscHint: 'Arrow keys / Esc',
      noMatchTitle: 'No matching boards',
      noMatchBody: (count) =>
        `Try a different search keyword or reset the filter to view all ${count} boards.`,
      showAllBoards: 'Show All Boards',
      finalArtwork: 'Final Artwork',
      setLink: 'Set link in Edit Board',
      pgmView: 'PGM',
      quadView: 'QUAD MV',
      watchReel: 'Watch Reel',
      closePlayer: 'Show Poster',
      selectReelAria: 'Select video reel',
      multiviewAria: 'Broadcast multiviewer mode'
    },
    index: {
      eyebrow: 'PRODUCTION INDEX // 01A - 04B',
      heading: 'Selected Works Directory',
      sub: '8 verified productions across broadcast, cinema, photography, and web. Hover or focus any line to preview; select to jump directly to the board.',
      monitorLabel: 'PREVIEW MONITOR',
      jumpLabel: 'Jump to board',
      countLabel: '08 BOARDS',
      formatBadges: {
        'proj-01a': 'QUAD MV',
        'proj-01b': '9:16 REELS',
        'proj-01c': 'CINEMA / DOC',
        'proj-02a': '16:9 ILM',
        'proj-03a': '35MM RAW',
        'proj-03b': 'EVENT ARCHIVE',
        'proj-04a': 'LIVE WEB APP',
        'proj-04b': 'THREE.JS R188'
      }
    }
  },
  id: {
    skipToContent: 'Lewati ke konten utama',
    hero: {
      primaryCta: 'Lihat Karya Pilihan',
      cvCta: 'CV 1 Halaman',
      inspectCase: 'Buka Board',
      switcherAria: 'Pilihan karya utama',
      recLabel: 'REC',
      holdLabel: 'JEDA',
      availabilityShort: 'Terbuka untuk KP Broadcast & Freelance 2026',
      frames: [
        {
          id: 'broadcast',
          code: '01',
          tag: 'BROADCAST',
          title: 'Ruang Kontrol Live & Operasi vMix',
          caption: 'STMM ON AIR / Evio Batch #4 / 1080p60 PGM',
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
          src: '/media/ingested/proj-03a/01-01-stage-mahakal.webp',
          href: '#proj-03a',
          alt: 'Foto konser M4HAKAL dengan pencahayaan panggung dramatis oleh Bukanofficial'
        },
        {
          id: 'web',
          code: '04',
          tag: 'WEB',
          title: 'Portal Dhanis Pro & Dhanis AI',
          caption: '1.000+ Acara / JavaScript / PostgreSQL / Vercel',
          src: '/media/ingested/proj-04a/01-01-dhanis-desktop.webp',
          href: '#proj-04a',
          alt: 'Pratinjau desktop aplikasi web Dhanis Production dengan katalog dan Dhanis AI'
        }
      ]
    },
    nav: {
      profile: 'Profil',
      contact: 'Kontak',
      backToTop: 'Kembali ke atas',
      ariaLabel: 'Bagian portofolio',
      coverLabel: 'SAMPUL UTAMA',
      profileTelemetry: 'PROFIL',
      endSlateTelemetry: 'PENUTUP'
    },
    rail: {
      ariaLabel: 'Kontrol template portofolio',
      studio: 'Studio',
      studioAria: 'Buka Template Studio untuk mengubah board dan profil',
      filter: 'Filter',
      filterAria: 'Buka filter bagian dan pencarian',
      edit: 'Ubah',
      editAria: 'Aktifkan tombol ubah dan unggah di setiap board',
      pause: 'Jeda',
      play: 'Putar',
      pauseAria: 'Jeda animasi',
      playAria: 'Putar kembali animasi',
      pdf: 'PDF',
      pdfAria: 'PDF, cetak atau simpan Portfolio Deck 11 halaman',
      cv: 'CV',
      cvAria: 'CV, buka ringkasan CV 1 halaman',
      langButton: 'ID',
      langCaption: 'ID/EN',
      langAria: 'ID, ganti bahasa ke English',
      filterBoards: 'Filter Board',
      close: 'Tutup',
      all: 'Semua',
      searchLabel: 'Cari judul, klien, atau peran',
      searchPlaceholder: 'mis. broadcast, 3D, fotografi',
      visibleSuffix: 'tampil',
      exportJson: 'Ekspor JSON'
    },
    profile: {
      behindVisuals: 'Di Balik Visual',
      letsConnect: 'Mari Terhubung',
      education: 'Pendidikan',
      toolkit: 'Perangkat Kerja',
      career: 'Ringkasan Pengalaman',
      capabilities: 'Keahlian Utama',
      toolkitHint: 'Arahkan atau pilih ikon alat untuk melihat nama',
      copied: 'Disalin',
      copyEmail: 'Salin alamat email',
      copiedAnnouncement: 'Alamat email disalin ke papan klip.',
      availability: 'Terbuka untuk Magang/KP Broadcast & Proyek Freelance 2026',
      openCv: 'CV 1 Halaman'
    },
    cv: {
      dialogLabel: 'CV Ringkas 1 Halaman Izzulfata Ahsan As Sidqy',
      printBtn: 'Cetak / Simpan CV 1 Halaman (PDF)',
      close: 'Tutup',
      fullNameSub: 'Izzul Fata  |  Yogyakarta, Indonesia',
      summaryHeading: 'Ringkasan Profil',
      summaryText:
        'Mahasiswa Manajemen Teknik Studio Produksi (Matekstosi) STMM "MMTC" Yogyakarta dengan pengalaman langsung di live broadcast (operator vMix, stream, playback, camera person), sinematografi film pendek & dokumenter, editing video, motion graphics, fotografi panggung (Bukanofficial), serta pengembangan web produksi.',
      experienceHeading: 'Pengalaman Broadcast & Produksi',
      projectsHeading: 'Proyek Film, Motion, Fotografi & Web Pilihan',
      educationHeading: 'Pendidikan',
      toolsHeading: 'Perangkat & Stack Teknologi',
      capabilitiesHeading: 'Keahlian Utama',
      qrCaption: 'Pindai untuk WhatsApp'
    },
    closing: {
      clientsHeading: 'Klien & Pengalaman Proyek',
      collaborate: 'Siap untuk produksi berikutnya.',
      thankYou: 'Terima Kasih',
      slateTag: 'SLATE 08 // TAKE 2026 // YOGYAKARTA, ID',
      availabilityNote:
        'Terbuka untuk Magang/KP Broadcast, Kru Produksi Live, Fotografi & Pengembangan Web',
      scanQr: 'Pindai WhatsApp',
      top: 'Atas',
      profile: 'Profil',
      works: 'Karya',
      cleanView: 'Mode Bersih',
      studioMode: 'Mode Studio'
    },
    boards: {
      client: 'Klien:',
      role: 'Peran:',
      editBoard: 'Edit Board',
      liveDemo: 'Demo Langsung',
      githubRepo: 'Repo GitHub',
      viewChannel: 'Lihat Kanal / Profil',
      preview: 'Pratinjau',
      wireframe: 'Kerangka',
      grid: 'Kisi',
      viewportModeAria: 'Mode lapisan viewport interaktif',
      inspectTurntable: 'Putar 3D Turntable \u2022 Gerakkan Kursor',
      exit3d: 'Tutup Pratinjau 3D',
      watchFinishAria: 'Pilihan finishing jam 3D',
      resetWatch: 'Reset',
      prevFrame: 'Sebelumnya',
      nextFrame: 'Berikutnya',
      close: 'Tutup',
      arrowEscHint: 'Tombol panah / Esc',
      noMatchTitle: 'Tidak ada board yang cocok',
      noMatchBody: (count) =>
        `Coba kata kunci lain atau reset filter untuk melihat seluruh ${count} board.`,
      showAllBoards: 'Tampilkan Semua Board',
      finalArtwork: 'Karya Akhir',
      setLink: 'Atur tautan di Edit Board',
      pgmView: 'PGM',
      quadView: 'QUAD MV',
      watchReel: 'Putar Reel',
      closePlayer: 'Tutup Video',
      selectReelAria: 'Pilih reel video',
      multiviewAria: 'Mode multiviewer siaran'
    },
    index: {
      eyebrow: 'INDEKS PRODUKSI // 01A - 04B',
      heading: 'Direktori Karya Pilihan',
      sub: '8 produksi terverifikasi di bidang siaran langsung, film, fotografi, dan web. Arahkan kursor atau fokus pada baris untuk pratinjau; klik untuk langsung melompat ke board.',
      monitorLabel: 'MONITOR PRATINJAU',
      jumpLabel: 'Buka board',
      countLabel: '08 BOARD',
      formatBadges: {
        'proj-01a': 'QUAD MV',
        'proj-01b': '9:16 REELS',
        'proj-01c': 'SINEMA / DOK',
        'proj-02a': '16:9 ILM',
        'proj-03a': '35MM RAW',
        'proj-03b': 'ARSIP ACARA',
        'proj-04a': 'APLIKASI WEB',
        'proj-04b': 'THREE.JS R188'
      }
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
  roleLine: 'Broadcast, Multimedia & Web Developer',
  location: 'Yogyakarta, Indonesia',
  birthLine: 'Yogyakarta \u2022 2026',
  bio: [
    'Mahasiswa Matekstosi di STMM MMTC Yogyakarta yang aktif di produksi live broadcast (operator vMix, operator stream, playback, camera person), film pendek, editing video, motion graphics, dan fotografi panggung lewat personal brand Bukanofficial.',
    'Saya juga membangun aplikasi web dan situs interaktif dengan JavaScript, PostgreSQL, React, TypeScript, GSAP, dan Three.js, termasuk portal sewa alat event dan operasional internal untuk Dhanis Production.'
  ],
  capabilities: [
    'Live Broadcast & vMix',
    'Operator Kamera & Stream',
    'DOP & Edit Film Pendek',
    'Motion Graphics & ILM',
    'Foto Panggung & Editorial',
    'Pengarah Visual',
    'Pengembangan Web',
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
      organization: 'Bukanofficial (Personal Brand)',
      title: 'Fotografer Panggung, Konser & Editorial'
    },
    {
      id: 'car-4',
      period: '2025\n2026',
      organization: 'Film Independen, Motion & Web Dev',
      title: 'DOP, Video Editor, Motion Designer & Web Builder'
    }
  ],
  collaboratorCategories: {
    'col-1': 'Siaran Langsung',
    'col-2': 'Web & Ops Event',
    'col-3': 'Stasiun Live',
    'col-4': 'Radio Siaran',
    'col-5': 'Radio Siaran',
    'col-6': 'Pemotretan Editorial',
    'col-7': 'Konser & Web',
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
    pillItems: ['Panggung & Event', 'Foto Editorial']
  },
  '04': {
    headingLine1: 'Web Kreatif &',
    headingLine2: 'Lab 3D Interaktif',
    pillItems: ['React & TypeScript', 'Three.js WebGL', 'Motion GSAP'],
    subRoleNote: 'Platform Web Produksi & Visualisasi 3D Real-Time'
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
      'Simulasi pengalihan multi-kamera dan daftar babak produksi dari pengalaman live broadcast di Evio Multimedia Batch #4, Flow Media, Ace One Radio, dan Native Radio.'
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
      'Menangani editing offline/online, color grading, ritme B-roll, dan komposisi 9:16 untuk klip sosial ("Fomo Bikin Gelisah", "Remaja Ikut Klitih", "Fomo Bukan Salah Zul") serta sinematografi fiksi pendek vertikal.'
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
      'Menyusun komposisi naratif, dukungan operasional kamera di lokasi syuting, dan editing online dokumenter pada produksi film mahasiswa serta independen di Yogyakarta.'
  },
  'proj-02a': {
    title: 'Motion Graphics & ILM',
    subtitle: 'ILM BALIK BOTOLNYA & ALGORITMA SCROLL',
    clientLabel: 'Studio Motion STMM MMTC',
    role: 'Motion Designer & Animator',
    summary:
      'Karya animasi layanan masyarakat dan explainer mencakup "ILM Balik Botolnya" (1080p25 bersubtitle) serta "Algoritma Scroll" (motion studio 16:9), dibangun dengan tipografi terukur, animasi vektor, dan sinkronisasi audio.',
    contributionHeading: 'Alur Kerja Motion',
    contributionText:
      'Merancang aset visual, kurva keyframe, timing sheet, dan render master akhir menggunakan After Effects, Premiere Pro, dan EffectCraft.'
  },
  'proj-04b': {
    title: 'Lab 3D WebGL Interaktif',
    subtitle: 'MATERIAL PBR REAL-TIME, THREE.JS R188 & TURNTABLE',
    clientLabel: 'Studio R&D Pribadi',
    role: 'Creative Developer & 3D Generalist',
    summary:
      'Studi produk Three.js r188 interaktif dengan material titanium brushed anisotropik, tekstur tali anyaman, jarum OLED aktif, pengganti finishing anodized, dan pencahayaan studio.',
    contributionHeading: 'Visualisasi 3D real-time dibangun dengan Three.js r188'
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
      'Klik foto mana pun untuk membuka lightbox dengan navigasi panah keyboard. Tag EXIF asli (35mm, f/2.2, 1/320s, ISO 1600) terbaca otomatis dari file JPG Sony ILCE-6300.'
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
      'Menghasilkan set foto color-graded, varian monokrom, serta layout poster cetak dan media sosial siap pakai untuk promosi panggung.'
  },
  'proj-04a': {
    title: 'Dhanis Pro & Web Interaktif',
    subtitle: 'PORTAL SEWA ALAT EVENT, M4HAKAL STUDIO & PORTOFOLIO 3D',
    clientLabel: 'Dhanis Production & Proyek Terbuka GitHub',
    role: 'Web Developer & Creative Technologist',
    summary:
      'Membangun Dhanis Pro untuk vendor sound system, lighting, dan panggung Yogyakarta dengan jangkauan 1.000+ acara DIY & Jateng: katalog alat real-time, Dhanis AI pemberi saran paket otomatis, dan portal operasional internal memakai JavaScript, PostgreSQL, dan Vercel, berdampingan dengan Unit Studio M4hakal serta portofolio React 19 + GSAP + Three.js ini.',
    contributionHeading: 'Stack Produksi, Dhanis AI & Portal Internal',
    contributionText:
      'Ubah tampilan Pratinjau, Kerangka, dan Kisi di kanan, atau buka aplikasi live Dhanis Production (katalog + Dhanis AI) dan repo GitHub langsung di bawah.'
  }
};

export function localizePortfolioState(
  state: PortfolioState,
  baseDefault: PortfolioState,
  locale: Locale
): PortfolioState {
  if (locale === 'en') return state;

  const defEduMap = new Map(baseDefault.profile.education.map((e) => [e.id, e]));
  const defCareerMap = new Map(baseDefault.profile.career.map((c) => [c.id, c]));
  const defSecMap = new Map(baseDefault.sections.map((s) => [s.code, s]));
  const defProjMap = new Map(baseDefault.projects.map((p) => [p.id, p]));

  const nextBio = state.profile.bio.map((line, idx) =>
    line === baseDefault.profile.bio[idx] ? ID_PROFILE_TRANSLATIONS.bio[idx] ?? line : line
  );

  const nextCaps = state.profile.capabilities.map((cap, idx) =>
    cap === baseDefault.profile.capabilities[idx]
      ? ID_PROFILE_TRANSLATIONS.capabilities[idx] ?? cap
      : cap
  );

  const nextEdu = state.profile.education.map((edu) => {
    const def = defEduMap.get(edu.id);
    const idEntry = ID_PROFILE_TRANSLATIONS.education.find((e) => e.id === edu.id);
    if (!def || !idEntry) return edu;
    return {
      ...edu,
      period: edu.period === def.period ? idEntry.period : edu.period,
      title: edu.title === def.title ? idEntry.title : edu.title
    };
  });

  const nextCareer = state.profile.career.map((item) => {
    const def = defCareerMap.get(item.id);
    const idEntry = ID_PROFILE_TRANSLATIONS.career.find((c) => c.id === item.id);
    if (!def || !idEntry) return item;
    return {
      ...item,
      period: item.period === def.period ? idEntry.period : item.period,
      title: item.title === def.title ? idEntry.title : item.title
    };
  });

  const nextCollaborators = state.profile.collaborators.map((col) => {
    const idCat = ID_PROFILE_TRANSLATIONS.collaboratorCategories[col.id];
    const defCol = baseDefault.profile.collaborators.find((c) => c.id === col.id);
    if (!idCat || !defCol || col.category !== defCol.category) return col;
    return { ...col, category: idCat };
  });

  const nextSections = state.sections.map((sec) => {
    const def = defSecMap.get(sec.code);
    const tr = ID_SECTIONS[sec.code];
    if (!def || !tr) return sec;
    return {
      ...sec,
      headingLine1: sec.headingLine1 === def.headingLine1 ? tr.headingLine1 ?? sec.headingLine1 : sec.headingLine1,
      headingLine2: sec.headingLine2 === def.headingLine2 ? tr.headingLine2 ?? sec.headingLine2 : sec.headingLine2,
      pillItems:
        sec.pillItems.join('|') === def.pillItems.join('|') && tr.pillItems
          ? tr.pillItems
          : sec.pillItems,
      subRoleNote:
        sec.subRoleNote && sec.subRoleNote === def.subRoleNote
          ? tr.subRoleNote ?? sec.subRoleNote
          : sec.subRoleNote
    };
  });

  const nextProjects = state.projects.map((proj) => {
    const def = defProjMap.get(proj.id);
    const tr = ID_PROJECTS[proj.id];
    if (!def || !tr) return proj;
    return {
      ...proj,
      title: proj.title === def.title ? tr.title ?? proj.title : proj.title,
      subtitle: proj.subtitle === def.subtitle ? tr.subtitle ?? proj.subtitle : proj.subtitle,
      clientLabel: proj.clientLabel === def.clientLabel ? tr.clientLabel ?? proj.clientLabel : proj.clientLabel,
      role: proj.role === def.role ? tr.role ?? proj.role : proj.role,
      summary: proj.summary === def.summary ? tr.summary ?? proj.summary : proj.summary,
      contributionHeading:
        proj.contributionHeading === def.contributionHeading
          ? tr.contributionHeading ?? proj.contributionHeading
          : proj.contributionHeading,
      contributionText:
        proj.contributionText === def.contributionText
          ? tr.contributionText ?? proj.contributionText
          : proj.contributionText
    };
  });

  return {
    ...state,
    profile: {
      ...state.profile,
      roleLine:
        state.profile.roleLine === baseDefault.profile.roleLine
          ? ID_PROFILE_TRANSLATIONS.roleLine
          : state.profile.roleLine,
      bio: nextBio,
      capabilities: nextCaps,
      education: nextEdu,
      career: nextCareer,
      collaborators: nextCollaborators
    },
    sections: nextSections,
    projects: nextProjects
  };
}
