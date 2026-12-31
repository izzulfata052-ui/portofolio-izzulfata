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
  fit?: 'cover' | 'contain';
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
    closingBody: 'Jump straight into the 17 unique archive plates and videos (zero duplicates), or return to the 12-board Monograph and 45-second Master Showreel.',
    closingArchiveCta: 'Open Full Archive (17 Works)',
    closingHomeCta: 'Back to 12-Board Monograph',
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
    closingBody: 'Buka 17 foto dan potongan video arsip unik (tanpa duplikat), atau kembali ke Monograf 12 board dan Master Showreel 45 detik.',
    closingArchiveCta: 'Buka Arsip Lengkap (17 Karya)',
    closingHomeCta: 'Kembali ke Monograf 12 Board',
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
      partners: 'Evio Multimedia Batch #4 \u00b7 Flow Media \u00b7 Native Radio \u00b7 Ace One Radio',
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
        'Live FOH & control-room documentation available in /archive'
      ],
      actionLabel: 'Open Broadcast Archive (8 Works)',
      plates: [
        {
          src: '/media/productions/native-radio/01-wa0128-onair-control-wide.webp',
          width: 1400,
          height: 788,
          tag: 'NATIVE RADIO · ON AIR',
          caption: 'Izzul seated inside the Native Radio acoustic control room beneath the active red ON AIR tally sign.',
          alt: 'Wide control room view of Izzulfata and Native Radio broadcast crew beneath the red ON AIR sign'
        },
        {
          src: '/media/productions/ace-one-radio/02-dscf1953-izzul-playback.webp',
          width: 1400,
          height: 788,
          tag: 'ACE ONE · PLAYBACK OPS',
          caption: 'Izzul wearing studio headphones cueing live VT, bumper, and audio playback tracks on the Ace One Radio desk.',
          alt: 'Izzulfata wearing Matekstosi uniform and headphones operating the Ace One Radio playback laptop'
        }
      ]
    },
    idText: {
      title: 'Ruang Kontrol Live Broadcast & Multi-Kamera',
      subtitle: 'Switching Real-Time, Operasi Kamera & Playback Studio',
      partners: 'Evio Multimedia Batch #4 \u00b7 Flow Media \u00b7 Native Radio \u00b7 Ace One Radio',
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
        'Dokumentasi ruang kontrol & FOH tersedia di halaman /archive'
      ],
      actionLabel: 'Buka Arsip Broadcast (8 Karya)',
      plates: [
        {
          src: '/media/productions/native-radio/01-wa0128-onair-control-wide.webp',
          width: 1400,
          height: 788,
          tag: 'NATIVE RADIO · ON AIR',
          caption: 'Izzul di meja operator ruang kontrol akustik Native Radio tepat di bawah lampu tally ON AIR merah aktif.',
          alt: 'Pandangan lebar ruang kontrol Native Radio menampilkan Izzulfata dan kru di bawah lampu ON AIR merah'
        },
        {
          src: '/media/productions/ace-one-radio/02-dscf1953-izzul-playback.webp',
          width: 1400,
          height: 788,
          tag: 'ACE ONE · PLAYBACK OPS',
          caption: 'Izzul mengenakan headphone studio saat menjalankan cue VT, bumper, dan audio di meja playback Ace One Radio.',
          alt: 'Izzulfata berseragam Matekstosi memakai headphone mengoperasikan laptop playback Ace One Radio'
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
        'Short films: Sebab Akibat (DOP), How\'s It Going to End (AC), Short Movie: Kenapa? (9:16 DOP)',
        'Completed 8-minute documentary: Garis Tangan Pengrajin (Camera & Online Editor)',
        'Full 16:9 grade + 3 vertical Shorts cuts for Podcast Ningkost Eps 1 "Gacoan"'
      ],
      actionLabel: 'Open Film & Crew Archive (4 Works)',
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
        'Film pendek: Sebab Akibat (DOP), How\'s It Going to End (AC), Short Movie: Kenapa? (DOP 9:16)',
        'Dokumenter 8 menit: Garis Tangan Pengrajin (Kamera & Editor Online)',
        'Grading penuh 16:9 + 3 klip Shorts vertikal Podcast Ningkost Eps 1 "Gacoan"'
      ],
      actionLabel: 'Buka Arsip Film & Kru (4 Karya)',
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
      actionLabel: 'Open Bukanofficial Photograph (35 Frames)',
      plates: [
        {
          src: '/media/ingested/proj-03c/03-mahakal-lotm-guitar.webp',
          width: 1400,
          height: 933,
          tag: 'M4HAKAL LOTM',
          caption: 'Teal LED backlight cutting through stage haze on denim texture and guitar headstock during M4HAKAL Live at LOTM.',
          alt: 'Concert photo of a guitarist wearing a denim jacket lit from behind by blue LED stage bars at LOTM 2026',
          objectPosition: 'center 28%'
        },
        {
          src: '/media/ingested/proj-03c/02-thelucy-25am-flash.webp',
          width: 960,
          height: 640,
          tag: 'THE LUCY 25AM',
          caption: 'Overhead direct-flash floor frame capturing raw guitar energy outside conventional stage lighting.',
          alt: 'Overhead direct-flash concert photo of a guitarist leaning back on concrete playing a red guitar'
        },
        {
          src: '/media/ingested/proj-03d/01-hero-futsal-finish.webp',
          width: 960,
          height: 640,
          tag: 'FUTSAL 2026',
          caption: 'High-shutter Dutch-angle burst freezing a 1v1 penalty-box finish inside the indoor court.',
          alt: 'Action sports photo of a red-and-black futsal striker shooting 1v1 against the goalkeeper'
        },
        {
          src: '/media/ingested/proj-03d/03-kirab-rebana.webp',
          width: 1400,
          height: 788,
          tag: 'KIRAB BUDAYA 2026',
          caption: 'Hard-daylight documentary frame tracking Javanese lurik ensembles playing rebana drums along the street procession.',
          alt: 'Cultural procession photo of Javanese musicians wearing striped lurik shirts playing rebana drums outdoors',
          objectPosition: 'center 28%'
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
      actionLabel: 'Buka Bukanofficial Photograph (35 Foto)',
      plates: [
        {
          src: '/media/ingested/proj-03c/03-mahakal-lotm-guitar.webp',
          width: 1400,
          height: 933,
          tag: 'M4HAKAL LOTM',
          caption: 'Backlight LED teal menembus kabut panggung menonjolkan tekstur jaket denim dan headstock gitar pada M4HAKAL LOTM.',
          alt: 'Foto konser gitaris berjaket denim dengan cahaya balik lampu LED biru di panggung LOTM 2026',
          objectPosition: 'center 28%'
        },
        {
          src: '/media/ingested/proj-03c/02-thelucy-25am-flash.webp',
          width: 960,
          height: 640,
          tag: 'THE LUCY 25AM',
          caption: 'Bidikan direct-flash dari atas lantai yang menangkap energi solo gitar secara mentah dan dekat.',
          alt: 'Foto konser direct-flash dari atas memperlihatkan gitaris bermain gitar listrik merah sambil bersandar di lantai'
        },
        {
          src: '/media/ingested/proj-03d/01-hero-futsal-finish.webp',
          width: 960,
          height: 640,
          tag: 'FUTSAL 2026',
          caption: 'Burst shutter tinggi bersudut miring membekukan duel 1v1 di depan gawang futsal.',
          alt: 'Foto aksi olahraga penyerang futsal berjersey merah-hitam berhadapan satu lawan satu dengan kiper'
        },
        {
          src: '/media/ingested/proj-03d/03-kirab-rebana.webp',
          width: 1400,
          height: 788,
          tag: 'KIRAB BUDAYA 2026',
          caption: 'Dokumentasi cahaya siang tajam menampilkan barisan penabuh rebana berbaju lurik Jawa dalam arak-arakan kirab budaya.',
          alt: 'Foto kirab budaya barisan musisi Jawa berbaju lurik garis-garis menabuh rebana di jalan desa',
          objectPosition: 'center 28%'
        }
      ]
    }
  },
  {
    id: 'study-04',
    code: '04',
    surface: 'paper',
    year: '2025 - 2026',
    gear: ['React 19', 'TypeScript', 'PostgreSQL', 'Dhanis AI', 'GSAP', 'Vercel'],
    homeHash: '#proj-04a',
    liveDemoUrl: 'https://dhanisproduction.vercel.app',
    repoUrl: 'https://github.com/izzulfata052-ui/dhanisproduction',
    en: {
      title: 'Dhanis Production Full-Stack Web Platform',
      subtitle: 'Solo Full-Stack Event Rental Catalog, Dhanis AI & Internal Ops Portal',
      partners: 'Dhanis Production (1,000+ DIY & Central Java Events)',
      role: 'Solo Full-Stack Lead Builder & Frontend Engineer',
      contextHeading: 'Context & Challenge',
      contextBody: 'Event sound, lighting, and staging vendors field repetitive package-quoting inquiries while tracking fast-changing rental inventory across multiple weekend bookings.',
      executionHeading: 'Architecture & AI Workflow',
      executionBody: 'Dhanis Production pairs a responsive real-time rental catalog with Dhanis AI (automated package recommendation prompts), a PostgreSQL database, and an internal operations portal deployed on Vercel. The same React 19, TypeScript, and GSAP engineering craft powers this bilingual portfolio monograph.',
      deliverablesHeading: 'Stack & Shipped Deliverables',
      deliverables: [
        'Production web app serving 1,000+ DIY & Central Java event operations',
        'Dhanis AI package recommendation flow & PostgreSQL internal ops portal',
        'Portfolio 2026 bilingual monograph (React 19, TypeScript, GSAP & WebGL shader)'
      ],
      actionLabel: 'Inspect Board 04A',
      plates: [
        {
          src: '/media/ingested/proj-04a/01-01-dhanis-desktop.webp',
          width: 960,
          height: 600,
          tag: 'DHANIS DESKTOP',
          caption: 'Desktop catalog interface connecting live equipment inventory with Dhanis AI recommendations.',
          alt: 'Dhanis Production desktop web interface displaying equipment rental catalog and Dhanis AI'
        },
        {
          src: '/media/ingested/proj-04a/02-02-dhanis-mobile.webp',
          width: 780,
          height: 1560,
          fit: 'contain',
          tag: 'DHANIS MOBILE',
          caption: 'Mobile-first equipment browsing and quoting flow built for clients checking packages on the move.',
          alt: 'Dhanis Production mobile responsive web interface preview'
        }
      ]
    },
    idText: {
      title: 'Platform Web Full-Stack Dhanis Production',
      subtitle: 'Katalog Sewa Alat Event Mandiri, Dhanis AI & Portal Operasional',
      partners: 'Dhanis Production (1.000+ Acara DIY & Jateng)',
      role: 'Solo Full-Stack Lead Builder & Frontend Engineer',
      contextHeading: 'Konteks & Tantangan',
      contextBody: 'Vendor tata suara, pencahayaan, dan panggung kerap kewalahan merespons permintaan paket alat berulang di tengah stok sewa yang berubah cepat tiap akhir pekan.',
      executionHeading: 'Arsitektur & Alur AI',
      executionBody: 'Dhanis Production memadukan katalog sewa real-time dengan Dhanis AI (rekomendasi paket otomatis), basis data PostgreSQL, serta portal operasional internal di Vercel. Disiplin React 19, TypeScript, dan GSAP yang sama juga diterapkan pada monograf portofolio dwibahasa ini.',
      deliverablesHeading: 'Stack & Hasil Rilis',
      deliverables: [
        'Aplikasi web produksi untuk operasional 1.000+ acara di DIY & Jateng',
        'Alur rekomendasi paket Dhanis AI & portal internal berbasis PostgreSQL',
        'Monograf portofolio dwibahasa 2026 (React 19, TypeScript, GSAP & shader WebGL)'
      ],
      actionLabel: 'Buka Board 04A',
      plates: [
        {
          src: '/media/ingested/proj-04a/01-01-dhanis-desktop.webp',
          width: 960,
          height: 600,
          tag: 'DHANIS DESKTOP',
          caption: 'Antarmuka desktop katalog sewa alat terhubung langsung ke rekomendasi otomatis Dhanis AI.',
          alt: 'Pratinjau desktop aplikasi web Dhanis Production menampilkan katalog sewa alat dan Dhanis AI'
        },
        {
          src: '/media/ingested/proj-04a/02-02-dhanis-mobile.webp',
          width: 780,
          height: 1560,
          fit: 'contain',
          tag: 'DHANIS MOBILE',
          caption: 'Tampilan mobile untuk memudahkan klien menelusuri katalog alat dan paket langsung dari ponsel.',
          alt: 'Pratinjau responsif seluler aplikasi web Dhanis Production'
        }
      ]
    }
  }
];
