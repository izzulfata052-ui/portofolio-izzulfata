import type { Locale } from '../i18n/translations';
import type { ArchiveCategoryId } from './archiveCatalog';

export type StudyFilterId = 'all' | '01' | '02' | '03' | '04';

export interface StudyPlate {
  src: string;
  width: number;
  height: number;
  tag: string;
  caption: string;
  alt: string;
  objectPosition?: string;
}

export interface StudyNarrative {
  title: string;
  subtitle: string;
  partners: string;
  role: string;
  contextHeading: string;
  contextBody: string;
  executionHeading: string;
  executionBody: string;
  deliverablesHeading: string;
  deliverables: string[];
  actionLabel: string;
  plates: StudyPlate[];
}

export interface ProductionStudyItem {
  id: string;
  code: Exclude<StudyFilterId, 'all'>;
  surface: 'dark' | 'paper';
  year: string;
  videoSrc?: string;
  videoPoster?: string;
  videoDuration?: string;
  gear: string[];
  archiveCat?: Exclude<ArchiveCategoryId, 'all'>;
  homeHash?: string;
  liveDemoUrl?: string;
  repoUrl?: string;
  en: StudyNarrative;
  idText: StudyNarrative;
}

export interface StudiesUiCopy {
  backToMonograph: string;
  folioLine: string;
  heading: string;
  lead: string;
  statStudiesLabel: string;
  statCutsLabel: string;
  statPartnersLabel: string;
  statPlatesLabel: string;
  filterAria: string;
  filterAll: string;
  playCutLabel: string;
  closeCutLabel: string;
  liveDemoLabel: string;
  githubLabel: string;
  plateHint: string;
  closingHeading: string;
  closingBody: string;
  closingArchiveCta: string;
  closingHomeCta: string;
  closingCvCta: string;
  loadingLabel: string;
}

export const STUDIES_COPY: Record<Locale, StudiesUiCopy> = {
  en: {
    backToMonograph: 'Back to Monograph',
    folioLine: 'Production Case Studies \u00b7 Yogyakarta \u00b7 2025 - 2026',
    heading: 'Production Studies',
    lead: 'Four end-to-end breakdowns detailing context, signal pipelines, on-set roles, camera metering, and shipped deliverables across live broadcast, film, Bukanofficial photography, and full-stack web engineering.',
    statStudiesLabel: 'Flagship Studies',
    statCutsLabel: 'Embedded Cuts',
    statPartnersLabel: 'Verified Partners',
    statPlatesLabel: 'Archive Plates',
    filterAria: 'Filter production studies by discipline',
    filterAll: 'All Studies (4)',
    playCutLabel: 'Play Highlight',
    closeCutLabel: 'Show Poster',
    liveDemoLabel: 'Live Demo',
    githubLabel: 'GitHub Repo',
    plateHint: 'Select any plate for Darkroom Lightbox',
    closingHeading: 'Inspect the Full Drive Catalog',
    closingBody: 'Jump straight into the 23 unique archive plates and videos (zero duplicates), or return to the 8-board Monograph and 45-second Master Showreel.',
    closingArchiveCta: 'Open Full Archive (23 Works)',
    closingHomeCta: 'Back to 8-Board Monograph',
    closingCvCta: 'Open 3-Track CV',
    loadingLabel: 'Loading Production Studies...'
  },
  id: {
    backToMonograph: 'Kembali ke Monograf',
    folioLine: 'Studi Kasus Produksi \u00b7 Yogyakarta \u00b7 2025 - 2026',
    heading: 'Studi Produksi',
    lead: 'Empat bedah produksi mendalam mengenai konteks, alur sinyal, peran lapangan, metering kamera, dan hasil akhir di bidang live broadcast, film, fotografi Bukanofficial, serta web full-stack.',
    statStudiesLabel: 'Studi Utama',
    statCutsLabel: 'Cuplikan Video',
    statPartnersLabel: 'Mitra Terverifikasi',
    statPlatesLabel: 'Karya Arsip',
    filterAria: 'Filter studi produksi berdasarkan disiplin',
    filterAll: 'Semua Studi (4)',
    playCutLabel: 'Putar Cuplikan',
    closeCutLabel: 'Tutup Video',
    liveDemoLabel: 'Demo Langsung',
    githubLabel: 'Repo GitHub',
    plateHint: 'Klik foto mana pun untuk Lightbox Darkroom',
    closingHeading: 'Jelajahi Katalog Drive Lengkap',
    closingBody: 'Buka 23 foto dan potongan video arsip unik (tanpa duplikat), atau kembali ke Monograf 8 board dan Master Showreel 45 detik.',
    closingArchiveCta: 'Buka Arsip Lengkap (23 Karya)',
    closingHomeCta: 'Kembali ke Monograf 8 Board',
    closingCvCta: 'Buka CV 3 Jalur',
    loadingLabel: 'Memuat Studi Produksi...'
  }
};

export const PRODUCTION_STUDIES: ProductionStudyItem[] = [
  {
    id: 'study-01',
    code: '01',
    surface: 'dark',
    year: '2025 - 2026',
    videoSrc: '/media/reels/bts-evio-vmix-ops.mp4',
    videoPoster: '/media/bts/poster-evio-vmix.webp',
    videoDuration: '0:16',
    gear: ['vMix Live Switcher', 'OBS Studio', 'NDI / SDI / HDMI', 'Stream Deck Macro', 'Grass Valley Pedestal', 'VT & Audio Playback'],
    archiveCat: 'broadcast',
    en: {
      title: 'Live Broadcast & Multi-Cam Control Room',
      subtitle: 'Real-Time Switching, Camera Operation & Studio Playback',
      partners: 'Evio Multimedia Batch #4 \u00b7 Flow Media \u00b7 UPNext \u00b7 Native Radio \u00b7 Ace One Radio',
      role: 'vMix Operator, Stream Operator, Camera Person & Playback Operator',
      contextHeading: 'Context & Challenge',
      contextBody: 'Live student broadcasts, multi-cam event streams, and radio studio takeovers leave zero margin for late cues, dropped frames, or out-of-sync audio. Each station required switching cleanly between live camera feeds, rundown graphics, and VT playback while tracking stream health.',
      executionHeading: 'Execution & Signal Pipeline',
      executionBody: 'Camera HDMI/SDI and NDI feeds enter capture cards into vMix with quad multiviewer monitoring. Macro pads trigger lower-thirds and transitions on rundown cues, while playback stations queue bumpers, stingers, and video inserts ahead of presenter handoffs. On the floor, pedestal camera operators stay synchronized through comms headsets.',
      deliverablesHeading: 'Role, Gear & Deliverables',
      deliverables: [
        '1080p60 program switching & SRT/RTMP stream monitoring (Evio Multimedia Batch #4, Native Radio)',
        'Multi-angle Grass Valley pedestal camera coverage (Flow Media)',
        'Queued VT, bumper & stinger playback cues (Ace One Radio)',
        'Live FOH & control-room production documentation (Showklik 2025, UPNext)'
      ],
      actionLabel: 'Open Broadcast Archive (7 Works)',
      plates: [
        {
          src: '/media/archive/arc-b06-upnext-control.webp',
          width: 960,
          height: 540,
          tag: 'UPNEXT CONTROL',
          caption: 'RGB Stream Deck macro pad paired with dual vMix multiview and rundown prompter monitors.',
          alt: 'Live broadcast control room desk with operator at Stream Deck and dual vMix monitors during UPNext'
        },
        {
          src: '/media/archive/arc-b05-showklik-foh.webp',
          width: 960,
          height: 640,
          tag: 'SHOWKLIK FOH',
          caption: 'Front-of-house technical desk running dual multiviewer laptops, wireless intercoms, and live stage checks.',
          alt: 'Wide FOH broadcast desk with multiviewer laptops and intercom headsets facing Showklik 2025 stage'
        }
      ]
    },
    idText: {
      title: 'Ruang Kontrol Live Broadcast & Multi-Kamera',
      subtitle: 'Switching Real-Time, Operasi Kamera & Playback Studio',
      partners: 'Evio Multimedia Batch #4 \u00b7 Flow Media \u00b7 UPNext \u00b7 Native Radio \u00b7 Ace One Radio',
      role: 'Operator vMix, Operator Stream, Camera Person & Operator Playback',
      contextHeading: 'Konteks & Tantangan',
      contextBody: 'Siaran langsung kampus, liputan multi-kamera, dan transisi studio radio menuntut cue grafis tepat waktu serta audio yang sinkron. Setiap produksi membutuhkan pergantian kamera mulus, pemantauan kesehatan stream, dan eksekusi rundown tanpa jeda mati.',
      executionHeading: 'Eksekusi & Alur Sinyal',
      executionBody: 'Sinyal kamera HDMI/SDI dan NDI masuk lewat capture card ke vMix dengan pantauan quad multiviewer. Tombol macro mengeksekusi lower-third dan transisi sesuai rundown, sementara meja playback menyiapkan bumper, stinger, serta insert VT sebelum presenter berpindah segmen. Operator kamera pedestal di lantai studio terhubung melalui headset intercom.',
      deliverablesHeading: 'Peran, Perangkat & Hasil',
      deliverables: [
        'Switching program 1080p60 & pantauan stream SRT/RTMP (Evio Batch #4, Native Radio)',
        'Operasi kamera pedestal Grass Valley multi-angle (Flow Media)',
        'Cueing VT, bumper, dan stinger playback (Ace One Radio)',
        'Dokumentasi teknis FOH & ruang kontrol (Showklik 2025, UPNext)'
      ],
      actionLabel: 'Buka Arsip Broadcast (7 Karya)',
      plates: [
        {
          src: '/media/archive/arc-b06-upnext-control.webp',
          width: 960,
          height: 540,
          tag: 'KONTROL UPNEXT',
          caption: 'Macro pad Stream Deck RGB dipasangkan dengan dua monitor vMix multiview dan teks prompter rundown.',
          alt: 'Meja ruang kontrol siaran langsung memperlihatkan operator di depan Stream Deck dan dua monitor vMix UPNext'
        },
        {
          src: '/media/archive/arc-b05-showklik-foh.webp',
          width: 960,
          height: 640,
          tag: 'FOH SHOWKLIK',
          caption: 'Meja teknis FOH dengan dua laptop multiviewer, intercom nirkabel, dan pemantauan panggung langsung.',
          alt: 'Foto lebar meja teknis FOH dengan laptop multiviewer dan headset intercom menghadap panggung Showklik 2025'
        }
      ]
    }
  },
  {
    id: 'study-02',
    code: '02',
    surface: 'paper',
    year: '2025 - 2026',
    videoSrc: '/media/reels/doc-garis-tangan-pengrajin.mp4',
    videoPoster: '/media/bts/poster-doc-pengrajin.webp',
    videoDuration: '0:18',
    gear: ['Mirrorless Cinema Rig', 'Tripod & Gimbal', 'Adobe Premiere Pro', 'DaVinci Resolve', 'CapCut', '1080x1920 Vertical Pipeline'],
    archiveCat: 'crew',
    en: {
      title: 'Narrative Film, Documentary & Podcast Post',
      subtitle: 'On-Set Camera Craft, Online Assembly & Multi-Cam Color Grading',
      partners: "STMM MMTC \u00b7 Garis Tangan Pengrajin \u00b7 Sebab Akibat \u00b7 How's It Going to End \u00b7 Podcast Ningkost",
      role: 'DOP, Assistant Camera, Online Editor & Colorist',
      contextHeading: 'Context & Challenge',
      contextBody: 'Moving between scripted short films, unscripted craft documentaries, and long-form sunset rooftop podcasts calls for opposite disciplines: controlled lighting and slate discipline on set, fast observational framing in workshops, and disciplined pacing during post-production.',
      executionHeading: 'Execution & Post Pipeline',
      executionBody: 'For narrative sets, blocking and motivated key lights anchor camera rigging and clean slate logging before ingest. In documentary coverage, lightweight camera movement follows artisan hands inside dim rooms. Post workflows handle multi-track sync, offline cuts, DaVinci color matching across sky shifts, and vertical 9:16 reframing for Shorts.',
      deliverablesHeading: 'Role, Gear & Deliverables',
      deliverables: [
        'Short films: Sebab Akibat (DOP), How\'s It Going to End (AC), Kenapa Wrap Lagi (9:16 DOP)',
        'Completed 8-minute documentary: Garis Tangan Pengrajin (Camera & Online Editor)',
        'Full 16:9 grade + 3 vertical Shorts cuts for Podcast Ningkost Eps 1 "Gacoan"'
      ],
      actionLabel: 'Open Film & Crew Archive (2 Works)',
      plates: [
        {
          src: '/media/productions/hows-it-going-to-end/03-dsc05921-clapperboard-14b.webp',
          width: 960,
          height: 540,
          tag: 'SLATE ROLL 14B',
          caption: "Clapperboard logging for Roll 14, Scene B, Shot 1, Take 2 on How's It Going to End.",
          alt: 'Close-up photo of the clapperboard slate for Hows It Going to End before a cinema camera matte box'
        },
        {
          src: '/media/archive/arc-v04-podcast-16x9.webp',
          width: 960,
          height: 540,
          tag: 'ROOFTOP GRADE',
          caption: 'Three-camera sunset color match pulled from the final graded Podcast Ningkost Eps 1 master.',
          alt: 'Sunset rooftop wide frame of two hosts recording Podcast Ningkost with audio mixer on the table'
        }
      ]
    },
    idText: {
      title: 'Film Naratif, Dokumenter & Pascaproduksi Podcast',
      subtitle: 'Tata Kamera Lokasi, Online Editing & Color Grading Multi-Kamera',
      partners: "STMM MMTC \u00b7 Garis Tangan Pengrajin \u00b7 Sebab Akibat \u00b7 How's It Going to End \u00b7 Podcast Ningkost",
      role: 'DOP, Asisten Kamera, Editor Online & Colorist',
      contextHeading: 'Konteks & Tantangan',
      contextBody: 'Beralih antara film fiksi pendek, dokumenter pengrajin tanpa naskah, dan podcast rooftop saat senja menuntut dua disiplin berbeda: pencahayaan terarah serta kerapian slate di set naratif, plus gerak kamera tangkas saat mengikuti subjek dokumenter.',
      executionHeading: 'Eksekusi & Alur Pascaproduksi',
      executionBody: 'Di set fiksi, blocking aktor dan lampu kunci terarah mendahului perakitan rig serta pencatatan clapperboard sebelum ingest. Di ruang pengrajin, kamera bergerak ringkas menangkap detail tangan dan tekstur kayu. Tahap pasca mencakup sinkronisasi audio multi-track, pemotongan offline, penyamaan warna DaVinci, hingga reframe 9:16 untuk Shorts.',
      deliverablesHeading: 'Peran, Perangkat & Hasil',
      deliverables: [
        'Film pendek: Sebab Akibat (DOP), How\'s It Going to End (AC), Kenapa Wrap Lagi (DOP 9:16)',
        'Dokumenter 8 menit: Garis Tangan Pengrajin (Kamera & Editor Online)',
        'Grading penuh 16:9 + 3 klip Shorts vertikal Podcast Ningkost Eps 1 "Gacoan"'
      ],
      actionLabel: 'Buka Arsip Film & Kru (2 Karya)',
      plates: [
        {
          src: '/media/productions/hows-it-going-to-end/03-dsc05921-clapperboard-14b.webp',
          width: 960,
          height: 540,
          tag: 'SLATE ROLL 14B',
          caption: "Pencatatan slate Roll 14, Scene B, Shot 1, Take 2 pada produksi How's It Going to End.",
          alt: 'Foto dekat clapperboard film Hows It Going to End di depan matte box kamera sinema'
        },
        {
          src: '/media/archive/arc-v04-podcast-16x9.webp',
          width: 960,
          height: 540,
          tag: 'GRADE ROOFTOP',
          caption: 'Penyamaan warna tiga kamera saat matahari terbenam pada master final Podcast Ningkost Eps 1.',
          alt: 'Frame lebar senja di rooftop dua pembawa acara merekam Podcast Ningkost dengan mixer audio'
        }
      ]
    }
  },
  {
    id: 'study-03',
    code: '03',
    surface: 'dark',
    year: '2025 - 2026',
    videoSrc: '/media/reels/concert-mahakal-lotm.mp4',
    videoPoster: '/media/bts/poster-mahakal-live.webp',
    videoDuration: '0:14',
    gear: ['Sony ILCE-6300 (a6300)', 'Direct-Flash & Fisheye', 'High-ISO Stage Metering', 'Adobe Lightroom', 'Adobe Photoshop'],
    archiveCat: 'stage',
    en: {
      title: 'Bukanofficial: Stage, Sports & Cultural Archive',
      subtitle: 'Concert Lighting, High-Shutter Action & Documentary Series',
      partners: 'M4HAKAL \u00b7 The Lucy \u00b7 Gigs Symphonima \u00b7 Futsal 2026 \u00b7 Kirab Budaya \u00b7 Numinous Crew',
      role: 'Photographer & Retoucher (Bukanofficial)',
      contextHeading: 'Context & Challenge',
      contextBody: 'Under dense blue/crimson LED washes, moving stage haze, fast indoor futsal collisions, and harsh noon cultural processions, consistent exposure and natural skin tone separation require disciplined spot metering rather than automated recovery.',
      executionHeading: 'Metering & Color Pipeline',
      executionBody: 'Frames are captured on the Sony ILCE-6300 using high-shutter burst sequences for sports and intentional shutter drag or direct flash for late-night gigs. Contact-sheet culling trims hundreds of raw exposures down to cohesive monochrome, film-toned, and editorial galleries graded in Lightroom and cleaned in Photoshop.',
      deliverablesHeading: 'Role, Gear & Deliverables',
      deliverables: [
        'Concert sets: M4HAKAL (LOTM, AXPO, Chroma B&W), The Lucy (25AM, Chroma), The Gardens, Symphonima',
        'Indoor sports action coverage (Futsal 2026 vs UNY & STMM)',
        'Cultural documentary (Kirab Budaya 2026) & Numinous Crew editorial portraits'
      ],
      actionLabel: 'Open Stage Archive (7 Works)',
      plates: [
        {
          src: '/media/archive/arc-s07-thelucy-25am-flash.webp',
          width: 960,
          height: 640,
          tag: 'THE LUCY 25AM',
          caption: 'Overhead direct-flash floor frame capturing raw guitar energy outside conventional stage lighting.',
          alt: 'Overhead direct-flash concert photo of a guitarist leaning back on concrete playing a red guitar'
        },
        {
          src: '/media/archive/arc-c01-futsal-finish.webp',
          width: 960,
          height: 640,
          tag: 'FUTSAL 2026',
          caption: 'High-shutter Dutch-angle burst freezing a 1v1 penalty-box finish inside the indoor court.',
          alt: 'Action sports photo of a red-and-black futsal striker shooting 1v1 against the goalkeeper'
        }
      ]
    },
    idText: {
      title: 'Bukanofficial: Arsip Panggung, Olahraga & Budaya',
      subtitle: 'Pencahayaan Konser, Aksi Shutter Cepat & Seri Dokumenter',
      partners: 'M4HAKAL \u00b7 The Lucy \u00b7 Gigs Symphonima \u00b7 Futsal 2026 \u00b7 Kirab Budaya \u00b7 Numinous Crew',
      role: 'Fotografer & Retoucher (Bukanofficial)',
      contextHeading: 'Konteks & Tantangan',
      contextBody: 'Menghadapi sorotan LED biru dan merah pekat, kabut panggung, duel futsal indoor cepat, serta cahaya siang kirab budaya menuntut kendali spot metering presisi agar detail highlight dan warna kulit tetap terjaga alami.',
      executionHeading: 'Alur Metering & Pewarnaan',
      executionBody: 'Pemotretan memakai Sony ILCE-6300 dengan mode burst shutter tinggi untuk olahraga serta direct-flash atau shutter lambat untuk gigs malam. Seleksi contact sheet menyaring ratusan jepretan menjadi galeri monokrom, tone film, dan editorial yang disatukan lewat Lightroom dan Photoshop.',
      deliverablesHeading: 'Peran, Perangkat & Hasil',
      deliverables: [
        'Seri konser: M4HAKAL (LOTM, AXPO, Chroma B&W), The Lucy (25AM, Chroma), The Gardens, Symphonima',
        'Liputan aksi olahraga indoor (Futsal 2026 vs UNY & STMM)',
        'Dokumenter budaya (Kirab Budaya 2026) & potret editorial Numinous Crew'
      ],
      actionLabel: 'Buka Arsip Panggung (7 Karya)',
      plates: [
        {
          src: '/media/archive/arc-s07-thelucy-25am-flash.webp',
          width: 960,
          height: 640,
          tag: 'THE LUCY 25AM',
          caption: 'Bidikan direct-flash dari atas lantai yang menangkap energi solo gitar secara mentah dan dekat.',
          alt: 'Foto konser direct-flash dari atas memperlihatkan gitaris bermain gitar listrik merah sambil bersandar di lantai'
        },
        {
          src: '/media/archive/arc-c01-futsal-finish.webp',
          width: 960,
          height: 640,
          tag: 'FUTSAL 2026',
          caption: 'Burst shutter tinggi bersudut miring membekukan duel 1v1 di depan gawang futsal.',
          alt: 'Foto aksi olahraga penyerang futsal berjersey merah-hitam berhadapan satu lawan satu dengan kiper'
        }
      ]
    }
  },
  {
    id: 'study-04',
    code: '04',
    surface: 'paper',
    year: '2025 - 2026',
    gear: ['React 19', 'TypeScript', 'PostgreSQL', 'Dhanis AI', 'Three.js r188', 'GSAP & Vercel'],
    homeHash: '#proj-04b',
    liveDemoUrl: 'https://dhanisproduction.vercel.app',
    repoUrl: 'https://github.com/izzulfata052-ui/dhanisproduction',
    en: {
      title: 'Dhanis Production Web & 3D Broadcast Stage Rig',
      subtitle: 'Solo Full-Stack Event Platform & Real-Time WebGL Console',
      partners: 'Dhanis Production (1,000+ DIY & Central Java Events) \u00b7 Creative Tech R&D',
      role: 'Solo Full-Stack Lead Builder & Three.js WebGL Developer',
      contextHeading: 'Context & Challenge',
      contextBody: 'Event sound, lighting, and staging vendors field repetitive package-quoting inquiries while managing fast-changing inventory. Meanwhile, standard creative-dev demos rarely reflect actual broadcast switching and concert lighting workflows.',
      executionHeading: 'Architecture & AI Workflow',
      executionBody: 'Dhanis Production pairs a responsive real-time rental catalog with Dhanis AI (automated package recommendation prompts), a PostgreSQL database, and an internal operations portal deployed on Vercel. In parallel, the Three.js r188 Broadcast Stage Rig models 4 switchable camera positions, live tally LEDs, DMX-inspired lighting cues, and an animated CanvasTexture LED wall.',
      deliverablesHeading: 'Stack & Shipped Deliverables',
      deliverables: [
        'Production web app serving 1,000+ DIY & Central Java event operations',
        'Dhanis AI package recommendation flow & PostgreSQL internal ops portal',
        'Interactive 3D multi-cam broadcast & concert stage rig (Three.js r188, ACES Filmic)'
      ],
      actionLabel: 'Launch 3D Stage Rig',
      plates: [
        {
          src: '/media/ingested/proj-04a/01-01-dhanis-desktop.webp',
          width: 960,
          height: 600,
          tag: 'DHANIS PRO APP',
          caption: 'Desktop catalog interface connecting live equipment inventory with Dhanis AI recommendations.',
          alt: 'Dhanis Production desktop web interface displaying equipment rental catalog and Dhanis AI'
        },
        {
          src: '/media/ingested/proj-04b/01-01-stage-rig-preview.webp',
          width: 960,
          height: 540,
          tag: '3D STAGE RIG',
          caption: 'Real-time Three.js r188 concert stage rig featuring CAM 1-4 tally switching and lighting cues.',
          alt: 'Interactive Three.js r188 3D broadcast and concert stage rig showing warm lighting beams'
        }
      ]
    },
    idText: {
      title: 'Web Dhanis Production & 3D Broadcast Stage Rig',
      subtitle: 'Platform Event Full-Stack Mandiri & Konsol WebGL Real-Time',
      partners: 'Dhanis Production (1.000+ Acara DIY & Jateng) \u00b7 Riset Creative Tech',
      role: 'Solo Full-Stack Lead Builder & Developer Three.js WebGL',
      contextHeading: 'Konteks & Tantangan',
      contextBody: 'Vendor tata suara, pencahayaan, dan panggung kerap kewalahan merespons permintaan paket alat berulang di tengah stok yang dinamis. Di sisi lain, demo web 3D umum jarang mencerminkan alur kerja switching broadcast dan tata cahaya konser yang nyata.',
      executionHeading: 'Arsitektur & Alur AI',
      executionBody: 'Dhanis Production memadukan katalog sewa real-time dengan Dhanis AI (rekomendasi paket otomatis), basis data PostgreSQL, serta portal operasional internal di Vercel. Sebagai pendamping, simulator panggung Three.js r188 menampilkan 4 posisi kamera aktif dengan lampu tally, preset lampu panggung, dan dinding LED CanvasTexture animasi.',
      deliverablesHeading: 'Stack & Hasil Rilis',
      deliverables: [
        'Aplikasi web produksi untuk operasional 1.000+ acara di DIY & Jateng',
        'Alur rekomendasi paket Dhanis AI & portal internal berbasis PostgreSQL',
        'Rig panggung broadcast & konser 3D interaktif (Three.js r188, ACES Filmic)'
      ],
      actionLabel: 'Buka 3D Stage Rig',
      plates: [
        {
          src: '/media/ingested/proj-04a/01-01-dhanis-desktop.webp',
          width: 960,
          height: 600,
          tag: 'APLIKASI DHANIS PRO',
          caption: 'Antarmuka desktop katalog sewa alat terhubung langsung ke rekomendasi otomatis Dhanis AI.',
          alt: 'Pratinjau desktop aplikasi web Dhanis Production menampilkan katalog sewa alat dan Dhanis AI'
        },
        {
          src: '/media/ingested/proj-04b/01-01-stage-rig-preview.webp',
          width: 960,
          height: 540,
          tag: '3D STAGE RIG',
          caption: 'Simulator panggung Three.js r188 dengan perpindahan CAM 1-4, indikator tally, dan cue lampu.',
          alt: 'Pratinjau rig panggung siaran dan konser 3D interaktif Three.js r188 dengan sorotan lampu hangat'
        }
      ]
    }
  }
];
