import type { Locale } from '../i18n/translations';

export type ArchiveCategoryId = 'all' | 'broadcast' | 'stage' | 'culture' | 'crew';
export type ArchiveMediaFilter = 'all' | 'video' | 'photo';

export interface ArchiveLocalizedText {
  title: string;
  tag: string;
  project: string;
  role: string;
  caption: string;
  alt: string;
}

export interface ArchiveItem {
  id: string;
  code: string;
  category: Exclude<ArchiveCategoryId, 'all'>;
  mediaType: 'video' | 'photo';
  year: string;
  aspectLabel: string;
  src: string;
  videoSrc?: string;
  vertical?: boolean;
  duration?: string;
  fit?: 'cover' | 'contain';
  objectPosition?: string;
  en: ArchiveLocalizedText;
  idText: ArchiveLocalizedText;
}

export interface ArchiveCategoryMeta {
  id: ArchiveCategoryId;
  code: string;
  label: string;
}

export interface ArchiveUiCopy {
  backToMonograph: string;
  folioLine: string;
  heading: string;
  lead: string;
  statTotalLabel: string;
  statVideoLabel: string;
  statPhotoLabel: string;
  statCatLabel: string;
  categoryAria: string;
  mediaAria: string;
  mediaAll: string;
  mediaVideo: string;
  mediaPhoto: string;
  screeningHeading: string;
  screeningSub: string;
  platesHeading: string;
  platesSub: string;
  playVideoLabel: string;
  closeVideoLabel: string;
  emptyVideoHint: string;
  closingHeading: string;
  closingBody: string;
  closingHomeCta: string;
  closingCvCta: string;
  loadingLabel: string;
  categories: ArchiveCategoryMeta[];
}

export const ARCHIVE_COPY: Record<Locale, ArchiveUiCopy> = {
  en: {
    backToMonograph: 'Back to Monograph',
    folioLine: 'Google Drive Catalog \u00b7 Yogyakarta \u00b7 2025 - 2026',
    heading: 'Full Works Archive',
    lead: 'Thirteen additional unique works from production drives, arranged by category. Zero overlap with the 9-board Monograph or the 5 behind-the-scenes production pages.',
    statTotalLabel: 'Total Works',
    statVideoLabel: 'Video Cuts',
    statPhotoLabel: 'Photo Plates',
    statCatLabel: 'Categories',
    categoryAria: 'Filter archive works by category',
    mediaAria: 'Filter archive works by media type',
    mediaAll: 'All',
    mediaVideo: 'Videos',
    mediaPhoto: 'Photos',
    screeningHeading: 'Screening Room',
    screeningSub: 'Click any frame to play the highlight cut with synced audio.',
    platesHeading: 'Curated Plates',
    platesSub: 'Select any plate to inspect the uncropped image in the Darkroom Lightbox.',
    playVideoLabel: 'Play Highlight',
    closeVideoLabel: 'Show Poster',
    emptyVideoHint: 'Photo-only category',
    closingHeading: 'Return to the Curated Monograph',
    closingBody: 'Browse the 9 primary case-study boards, behind-the-scenes reels, and the 45-second Master Showreel.',
    closingHomeCta: 'Back to 9-Board Monograph',
    closingCvCta: 'Open 3-Track CV',
    loadingLabel: 'Loading Archive...',
    categories: [
      { id: 'all', code: '00', label: 'All' },
      { id: 'broadcast', code: '01', label: 'Broadcast & Radio' },
      { id: 'stage', code: '02', label: 'Stage & Concert' },
      { id: 'culture', code: '03', label: 'Sports, Culture & Editorial' },
      { id: 'crew', code: '04', label: 'Film, Podcast & Crew' }
    ]
  },
  id: {
    backToMonograph: 'Kembali ke Monograf',
    folioLine: 'Katalog Google Drive \u00b7 Yogyakarta \u00b7 2025 - 2026',
    heading: 'Arsip Karya Lengkap',
    lead: 'Tiga belas karya tambahan unik dari arsip Drive produksi, dikelompokkan sesuai kategori tanpa mengulang satu pun foto atau video di Monograf 9 board maupun 5 halaman di balik layar.',
    statTotalLabel: 'Total Karya',
    statVideoLabel: 'Potongan Video',
    statPhotoLabel: 'Galeri Foto',
    statCatLabel: 'Kategori',
    categoryAria: 'Filter karya arsip berdasarkan kategori',
    mediaAria: 'Filter karya arsip berdasarkan jenis media',
    mediaAll: 'Semua',
    mediaVideo: 'Video',
    mediaPhoto: 'Foto',
    screeningHeading: 'Ruang Pemutaran',
    screeningSub: 'Klik bingkai mana pun untuk memutar potongan video lengkap dengan audio seimbang.',
    platesHeading: 'Galeri Foto Pilihan',
    platesSub: 'Klik foto mana pun untuk melihat gambar utuh tanpa crop di Lightbox Darkroom.',
    playVideoLabel: 'Putar Cuplikan',
    closeVideoLabel: 'Tutup Video',
    emptyVideoHint: 'Kategori khusus foto',
    closingHeading: 'Kembali ke Monograf Utama',
    closingBody: 'Lihat kembali 9 board studi kasus utama, video di balik layar, serta Master Showreel 45 detik.',
    closingHomeCta: 'Kembali ke Monograf 9 Board',
    closingCvCta: 'Buka CV 3 Jalur',
    loadingLabel: 'Memuat Arsip...',
    categories: [
      { id: 'all', code: '00', label: 'Semua' },
      { id: 'broadcast', code: '01', label: 'Broadcast & Radio' },
      { id: 'stage', code: '02', label: 'Panggung & Konser' },
      { id: 'culture', code: '03', label: 'Olahraga, Budaya & Editorial' },
      { id: 'crew', code: '04', label: 'Film, Podcast & Kru' }
    ]
  }
};

export const ARCHIVE_ITEMS: ArchiveItem[] = [
  // ==========================================================
  // 01. BROADCAST & RADIO (2 videos + 5 photos = 7)
  // ==========================================================
  {
    id: 'arc-v02-kismis',
    code: 'BR-V2',
    category: 'broadcast',
    mediaType: 'video',
    year: '2026',
    aspectLabel: '16:9 CUT',
    src: '/media/archive/arc-v02-kismis.webp',
    videoSrc: '/media/reels/arc-drama-radio-kismis.mp4',
    duration: '0:18',
    en: {
      title: 'Drama Radio "KISMIS": Bagandang Nyiru',
      tag: 'AUDIO DRAMA CUT',
      project: 'Manaprodsi x Matekstosi Joint Practice',
      role: 'Broadcast Production Credit',
      caption: 'Three-beat highlight reel featuring the glass-shatter opener, ON AIR announcer desk with live audio spectrum, and bedroom drama scene.',
      alt: 'Title card frame from Drama Radio KISMIS Episode Bagandang Nyiru'
    },
    idText: {
      title: 'Drama Radio "KISMIS": Bagandang Nyiru',
      tag: 'CUPLIKAN DRAMA AUDIO',
      project: 'Praktik Gabungan Manaprodsi x Matekstosi',
      role: 'Kredit Produksi Broadcast',
      caption: 'Rangkuman tiga babak menampilkan pembuka kaca pecah, meja penyiar ON AIR dengan spektrum audio, dan adegan drama suara.',
      alt: 'Frame judul Drama Radio KISMIS Episode Bagandang Nyiru'
    }
  },
  {
    id: 'arc-v03-bbc-visit',
    code: 'BR-V3',
    category: 'broadcast',
    mediaType: 'video',
    year: '2026',
    aspectLabel: '16:9 DOC',
    src: '/media/archive/arc-v03-bbc-visit.webp',
    videoSrc: '/media/reels/arc-bbc-studio-visit.mp4',
    duration: '0:08',
    en: {
      title: 'BBC News Guest Studio Tour',
      tag: 'STUDIO FOOTAGE',
      project: 'BBC News Visit at STMM MMTC',
      role: 'Broadcast Documentation',
      caption: 'Unscripted studio walkthrough clip capturing the visiting BBC News guest speaking alongside Matekstosi crew.',
      alt: 'Video frame of the BBC News visiting guest walking through the STMM MMTC broadcast studio with crew'
    },
    idText: {
      title: 'Kunjungan Studio Tamu BBC News',
      tag: 'REKAMAN STUDIO',
      project: 'Kunjungan BBC News di STMM MMTC',
      role: 'Dokumentasi Broadcast',
      caption: 'Cuplikan singkat tur studio saat tamu BBC News berdiskusi langsung bersama kru Matekstosi.',
      alt: 'Cuplikan video tamu BBC News berjalan di studio broadcast STMM MMTC bersama kru'
    }
  },
  {
    id: 'arc-b01-studio-floor',
    code: 'BR-01',
    category: 'broadcast',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '3:2 FISHEYE',
    src: '/media/archive/arc-b01-studio-floor.webp',
    en: {
      title: 'Mateks x Manarita: 4-Cam Studio Floor',
      tag: 'TV STUDIO',
      project: 'Mateks x Manarita Sem. 5 On Air',
      role: 'Bukanofficial Documentation',
      caption: 'Wide fisheye studio floor view capturing four broadcast pedestal cameras, comms-headset operators, lit set, and overhead grid.',
      alt: 'Wide fisheye view of four pedestal broadcast cameras and crew inside a lit television studio'
    },
    idText: {
      title: 'Mateks x Manarita: Lantai Studio 4 Kamera',
      tag: 'STUDIO TV',
      project: 'On Air Mateks x Manarita Sem. 5',
      role: 'Dokumentasi Bukanofficial',
      caption: 'Tangkapan fisheye lebar menampilkan empat kamera pedestal broadcast, operator headset, set utama, dan rigging lampu atas.',
      alt: 'Foto fisheye lebar empat kamera pedestal broadcast dan kru di studio televisi'
    }
  },
  {
    id: 'arc-b02-bbc-newsroom',
    code: 'BR-02',
    category: 'broadcast',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '16:9 STILL',
    src: '/media/archive/arc-b02-bbc-newsroom.webp',
    objectPosition: 'center 25%',
    en: {
      title: 'BBC News Guest Studio Brief',
      tag: 'STUDIO DOC',
      project: 'BBC News Visit at STMM MMTC',
      role: 'Broadcast Documentation',
      caption: 'Visiting BBC News guest wearing press credentials in conversation with a Matekstosi representative beside camera pedestals.',
      alt: 'BBC News guest speaking with a Matekstosi crew member inside the broadcast studio'
    },
    idText: {
      title: 'Diskusi Studio Tamu BBC News',
      tag: 'DOKUMENTASI STUDIO',
      project: 'Kunjungan BBC News di STMM MMTC',
      role: 'Dokumentasi Broadcast',
      caption: 'Tamu BBC News berdiskusi dengan perwakilan Matekstosi di area lantai studio di depan kamera pedestal.',
      alt: 'Tamu BBC News berbicara dengan kru Matekstosi di dalam studio broadcast'
    }
  },
  {
    id: 'arc-b03-radio-fisheye',
    code: 'BR-03',
    category: 'broadcast',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: 'FISHEYE',
    src: '/media/archive/arc-b03-radio-fisheye.webp',
    en: {
      title: 'Radio Control Room Circular Fisheye',
      tag: 'ON AIR RADIO',
      project: 'STMM On Air Radio Production',
      role: 'Crew Operator (In Frame)',
      caption: 'Circular fisheye frame inside the radio control room showing Izzul at center-left beside the console, KRK monitor, and booth glass.',
      alt: 'Circular fisheye photo of Izzul Fata and radio crew inside the control room overlooking the ON AIR booth'
    },
    idText: {
      title: 'Fisheye Ruang Kontrol Radio',
      tag: 'RADIO ON AIR',
      project: 'Produksi Radio STMM On Air',
      role: 'Operator Kru (Dalam Frame)',
      caption: 'Lensa fisheye melingkar menampilkan Izzul di sisi tengah-kiri bersama kru di dekat konsol audio, monitor KRK, dan jendela ruang siar.',
      alt: 'Foto fisheye melingkar Izzul Fata dan kru radio di ruang kontrol menghadap bilik ON AIR'
    }
  },
  {
    id: 'arc-b05-showklik-foh',
    code: 'BR-05',
    category: 'broadcast',
    mediaType: 'photo',
    year: '2025',
    aspectLabel: '3:2 FOH',
    src: '/media/archive/arc-b05-showklik-foh.webp',
    objectPosition: 'center 35%',
    en: {
      title: 'Showklik 2025: Live FOH Switching Desk (Doc)',
      tag: 'DOC PHOTO',
      project: 'Showklik 2025 Technical Production',
      role: 'Event Documentation Photographer (Bukanofficial)',
      caption: 'Photographed by Izzul (Bukanofficial): wide documentation behind the live FOH desk showing dual multiviewer laptops, comms headsets, and stage monitoring (documentation credit, not FOH operator).',
      alt: 'Wide documentation photo by Izzul Fata of the live FOH broadcast technical desk with multiviewer laptops and comms headsets facing the stage at Showklik 2025'
    },
    idText: {
      title: 'Showklik 2025: Meja Switching FOH Live (Dok.)',
      tag: 'FOTO DOKUMENTASI',
      project: 'Produksi Teknis Showklik 2025',
      role: 'Fotografer Dokumentasi (Bukanofficial)',
      caption: 'Hasil dokumentasi foto oleh Izzul (Bukanofficial): tangkapan lebar dari belakang meja FOH menampilkan dua laptop multiviewer, headset komunikasi, dan panggung utama (peran dokumentasi, bukan operator alat).',
      alt: 'Foto dokumentasi karya Izzul Fata memperlihatkan meja teknis FOH siaran langsung dengan laptop multiviewer dan headset komunikasi menghadap panggung Showklik 2025'
    }
  },
  {
    id: 'arc-b06-upnext-control',
    code: 'BR-06',
    category: 'broadcast',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '16:9 ON AIR',
    src: '/media/archive/arc-b06-upnext-control.webp',
    en: {
      title: 'UPNext On-Air: vMix & Stream Deck Ops (Doc)',
      tag: 'DOC PHOTO',
      project: 'UPNext Live Broadcast',
      role: 'Event Documentation Photographer (Bukanofficial)',
      caption: 'Photographed by Izzul (Bukanofficial): live switching station pairing an RGB Stream Deck macro pad, dual vMix program monitors, and rundown prompter script (documentation credit, not desk operator).',
      alt: 'Documentation photograph by Izzul Fata of the live broadcast control room desk showing an operator at an RGB Stream Deck and dual monitors running vMix and rundown prompter'
    },
    idText: {
      title: 'UPNext On-Air: Operasi vMix & Stream Deck (Dok.)',
      tag: 'FOTO DOKUMENTASI',
      project: 'Siaran Langsung UPNext',
      role: 'Fotografer Dokumentasi (Bukanofficial)',
      caption: 'Hasil dokumentasi foto oleh Izzul (Bukanofficial): stasiun switching siaran memadukan macro pad Stream Deck, dua monitor vMix multiview, dan teks prompter rundown (peran dokumentasi, bukan operator alat).',
      alt: 'Foto dokumentasi karya Izzul Fata memperlihatkan operator memakai Stream Deck RGB serta dua monitor vMix dan prompter rundown'
    }
  },

  // ==========================================================
  // 02. STAGE & CONCERT (0 videos + 2 photos = 2)
  // ==========================================================
  {
    id: 'arc-s01-mahakal-chroma-bw',
    code: 'ST-01',
    category: 'stage',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '3:2 B&W',
    src: '/media/archive/arc-s01-mahakal-chroma-bw.webp',
    objectPosition: 'center 25%',
    en: {
      title: 'M4HAKAL at Chroma 2026 (Monochrome)',
      tag: 'B&W CONCERT',
      project: 'M4HAKAL at Chroma 2026',
      role: 'Photographer (Bukanofficial)',
      caption: 'High-contrast monochrome concert frame of the guitarist illuminated by stage backlight flare and natural grain.',
      alt: 'High-contrast black and white photo of a guitarist performing on stage at Chroma 2026'
    },
    idText: {
      title: 'M4HAKAL di Chroma 2026 (Monokrom)',
      tag: 'KONSER B&W',
      project: 'M4HAKAL di Chroma 2026',
      role: 'Fotografer (Bukanofficial)',
      caption: 'Potret konser hitam-putih berkontras tinggi dengan cahaya balik panggung dan tekstur grain alami.',
      alt: 'Foto konser hitam putih gitaris bermain di panggung Chroma 2026'
    }
  },
  {
    id: 'arc-s02-apkrind-film',
    code: 'ST-02',
    category: 'stage',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '3:2 FILM',
    src: '/media/archive/arc-s02-apkrind-film.webp',
    objectPosition: 'center 28%',
    en: {
      title: 'APKRIND Tone Film: Night in 2000',
      tag: 'FILM GRADE',
      project: 'APKRIND Live Event',
      role: 'Photographer (Bukanofficial)',
      caption: 'Warm film-toned live set capturing the frontman gesturing skyward under a disco ball and foil stage backdrop.',
      alt: 'Film-toned live concert frame of a vocalist pointing upward beneath a disco ball and band backdrop'
    },
    idText: {
      title: 'APKRIND Tone Film: Night in 2000',
      tag: 'GRADE FILM',
      project: 'Acara Live APKRIND',
      role: 'Fotografer (Bukanofficial)',
      caption: 'Pengolahan warna bernuansa film hangat menangkap vokalis menunjuk ke atas di bawah bola disko dan latar panggung.',
      alt: 'Foto konser bernuansa film menampilkan vokalis menunjuk ke atas di bawah bola disko'
    }
  },

  // ==========================================================
  // 03. SPORTS, CULTURE & EDITORIAL (0 videos + 2 photos = 2)
  // ==========================================================
  {
    id: 'arc-c05-inaugurasi-led',
    code: 'SC-05',
    category: 'culture',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '16:9 EVENT',
    src: '/media/archive/arc-c05-inaugurasi-led.webp',
    en: {
      title: 'Inaugurasi 2026: Halftone LED Stage',
      tag: 'EVENT COVERAGE',
      project: 'Inaugurasi STMM MMTC 2026',
      role: 'Event Photographer',
      caption: 'Wide stage frame contrasting speakers on podiums against a large monochrome halftone crowd graphic projected on the LED wall.',
      alt: 'Wide event photo of presenters standing before a giant monochrome halftone LED wall during Inaugurasi 2026'
    },
    idText: {
      title: 'Inaugurasi 2026: Panggung LED Halftone',
      tag: 'LIPUTAN ACARA',
      project: 'Inaugurasi STMM MMTC 2026',
      role: 'Fotografer Acara',
      caption: 'Komposisi lebar memadukan pembawa acara di panggung dengan latar visual LED monokrom halftone.',
      alt: 'Foto lebar panggung Inaugurasi 2026 dengan pembawa acara di depan layar LED halftone besar'
    }
  },
  {
    id: 'arc-c06-petakumpet-doorway',
    code: 'SC-06',
    category: 'culture',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '3:2 EDITORIAL',
    src: '/media/archive/arc-c06-petakumpet-doorway.webp',
    objectPosition: 'center 30%',
    en: {
      title: 'Petak Umpet: Heritage Doorway Frame',
      tag: 'EDITORIAL SERIES',
      project: 'Petak Umpet Visual Session',
      role: 'Photographer (Bukanofficial)',
      caption: 'Symmetrical ensemble portrait framed cleanly inside carved wooden heritage doors and brick courtyard columns.',
      alt: 'Editorial group portrait of four subjects standing inside wide wooden heritage doors'
    },
    idText: {
      title: 'Petak Umpet: Bingkai Pintu Klasik',
      tag: 'SERI EDITORIAL',
      project: 'Sesi Visual Petak Umpet',
      role: 'Fotografer (Bukanofficial)',
      caption: 'Potret kelompok simetris memanfaatkan bingkai pintu kayu tua dan pilar bata halaman.',
      alt: 'Potret editorial empat orang berdiri di bingkai pintu kayu klasik lebar'
    }
  },

  // ==========================================================
  // 04. FILM, PODCAST & CREW BTS (1 video + 1 photo = 2)
  // ==========================================================
  {
    id: 'arc-v04-podcast-16x9',
    code: 'CR-V1',
    category: 'crew',
    mediaType: 'video',
    year: '2026',
    aspectLabel: '16:9 GRADED',
    src: '/media/archive/arc-v04-podcast-16x9.webp',
    videoSrc: '/media/reels/arc-podcast-ningkost-16x9.mp4',
    duration: '0:18',
    en: {
      title: 'Podcast Ningkost Eps 1: Rooftop Cut',
      tag: 'GRADED HIGHLIGHT',
      project: 'Podcast Ningkost Eps 1 "Gacoan"',
      role: 'Video Editor & Colorist',
      caption: 'Three-angle sunset rooftop highlight pulled from the full graded 16:9 episode, balancing warm sky highlights across cameras.',
      alt: 'Wide sunset rooftop frame of two hosts recording Podcast Ningkost with audio mixer on the table'
    },
    idText: {
      title: 'Podcast Ningkost Eps 1: Cut Rooftop',
      tag: 'HIGHLIGHT GRADED',
      project: 'Podcast Ningkost Eps 1 "Gacoan"',
      role: 'Editor Video & Colorist',
      caption: 'Cuplikan tiga sudut kamera saat senja di rooftop dari episode penuh 16:9 yang telah melalui proses color grading.',
      alt: 'Frame lebar senja di rooftop dua pembawa acara merekam Podcast Ningkost dengan mixer audio'
    }
  },
  {
      id: 'arc-k08-showklik-lighting-rig',
      code: 'CR-08',
      category: 'crew',
      mediaType: 'photo',
      year: '2025',
      aspectLabel: '3:2 RIGGING',
      src: '/media/archive/arc-k08-showklik-lighting-rig.webp',
      objectPosition: 'center 25%',
      en: {
        title: 'Showklik 2025: Stage Lighting Rigging Crew',
        tag: 'TECH CREW',
        project: 'Showklik 2025 Technical Production',
        role: 'Bukanofficial Backstage Doc',
        caption: 'Candid load-in frame documenting a lighting technician rigging stage PAR fixtures and cables before showtime.',
        alt: 'Backstage photo of a lighting crew technician setting up stage PAR fixtures on a truss bar at Showklik 2025'
      },
      idText: {
        title: 'Showklik 2025: Kru Rigging Lampu Panggung',
        tag: 'KRU TEKNIS',
        project: 'Produksi Teknis Showklik 2025',
        role: 'Dokumentasi Backstage Bukanofficial',
        caption: 'Momen persiapan panggung saat teknisi tata cahaya memasang dan merapikan lampu PAR sebelum acara dimulai.',
        alt: 'Foto backstage teknisi tata cahaya memasang lampu PAR di bar rigging panggung Showklik 2025'
      }
    }
  ];

export interface DriveFolderLink {
  name: string;
  url: string;
  noteEn: string;
  noteId: string;
}

export interface DriveFolderGroup {
  id: string;
  code: string;
  titleEn: string;
  titleId: string;
  folders: DriveFolderLink[];
}

export const DRIVE_ROOT_URL =
  'https://drive.google.com/drive/folders/1vfRgVaAbx3yuVJFyAvk-vZociPPaIHBC';

export const DRIVE_FOLDER_GROUPS: DriveFolderGroup[] = [
  {
    id: 'bts',
    code: '00',
    titleEn: 'Behind-the-Scenes Parent Folders',
    titleId: 'Folder Induk Di Balik Layar',
    folders: [
      {
        name: 'SAYA DIBALIK LAYAR (PRODUKSIAN)',
        url: 'https://drive.google.com/drive/folders/14QnJwEvXc0KAvNVPglJkAGDkVcon-0lr',
        noteEn: 'All 5 productions root folder',
        noteId: 'Induk seluruh 5 produksi'
      },
      {
        name: 'BTS / FOTO (5 Subfolders)',
        url: 'https://drive.google.com/drive/folders/1Out1tbbPwm0LrniFiAdN0GIIuKoGMr9-',
        noteEn: '45 production still assets',
        noteId: '45 foto dokumentasi produksi'
      },
      {
        name: 'BTS / VIDEO (3 Subfolders)',
        url: 'https://drive.google.com/drive/folders/1tzNz6BO5ZKTjYcLCVKNEgqliw_aWWviD',
        noteEn: '9 original BTS video clips',
        noteId: '9 klip video asli BTS'
      }
    ]
  },
  {
    id: 'broadcast',
    code: '01',
    titleEn: 'Broadcast & Radio',
    titleId: 'Broadcast & Radio',
    folders: [
      {
        name: 'ON AIR KELOMPOK 3',
        url: 'https://drive.google.com/drive/folders/1OJlLIOhRHV7VLRgKjp4AbhJSILIWCbU_',
        noteEn: 'Group 3 live broadcast set',
        noteId: 'Dokumentasi siaran Kelompok 3'
      },
      {
        name: 'ON AIR RADIO & TV',
        url: 'https://drive.google.com/drive/folders/18zLt9er2wGFUkNgwTXR2R0qm3mWqH2-v',
        noteEn: 'Joint radio and TV studio run',
        noteId: 'Sesi studio radio dan TV'
      },
      {
        name: 'ON AIR RADIO MATEKS X MAPRODSI (11/02/2026)',
        url: 'https://drive.google.com/drive/folders/1kSufNcQr-pKWntVW64Bc6GNTNUc7dUUk',
        noteEn: 'Joint broadcast documentation',
        noteId: 'Dokumentasi siaran gabungan'
      },
      {
        name: 'ON AIR RADIO SEMESTER 4',
        url: 'https://drive.google.com/drive/folders/1I2Ty33RUENlTEfTvAIAX5RoUEMcUB3DI',
        noteEn: 'Semester 4 studio folder',
        noteId: 'Folder studio Semester 4'
      },
      {
        name: 'ON AIR TV & RADIO',
        url: 'https://drive.google.com/drive/folders/1IsHh0T2lXvJM9BYY1UYdmDs77nmo-6pv',
        noteEn: 'Multi-cam broadcast captures',
        noteId: 'Tangkapan broadcast multi-kamera'
      },
      {
        name: 'ON AIR TV (6), (4) & RADIO (3)',
        url: 'https://drive.google.com/drive/folders/13j3T4YPAIXpH1zUX4yMB6d3JGORL97et',
        noteEn: 'Cross-team production run',
        noteId: 'Sesi produksi lintas tim'
      },
      {
        name: 'ON AIR RADIO',
        url: 'https://drive.google.com/drive/folders/1GVf8aXpJeF4r5R9EC6koTfQPlR4CdxXs',
        noteEn: 'Radio broadcast stills archive',
        noteId: 'Arsip foto siaran radio'
      }
    ]
  },
  {
    id: 'stage',
    code: '02',
    titleEn: 'Stage & Concert',
    titleId: 'Panggung & Konser',
    folders: [
      {
        name: 'THE GARDENS',
        url: 'https://drive.google.com/drive/folders/19gP12JeSSyMQvuGJLVsQ4GkXRg18qfJt',
        noteEn: 'Live music stage coverage',
        noteId: 'Liputan panggung musik live'
      },
      {
        name: 'THE LUCY',
        url: 'https://drive.google.com/drive/folders/1cjhDwv9mJKMwvZvWvrcjJ5G9CGdGZ0xZ',
        noteEn: 'Band concert set',
        noteId: 'Set konser band'
      },
      {
        name: 'THE LUCY AT 25AM',
        url: 'https://drive.google.com/drive/folders/1qqe7pKf2z93qqpnBkbcoMiTTDnCcf3UG',
        noteEn: 'Full event photo dump',
        noteId: 'Folder foto acara lengkap'
      },
      {
        name: 'The lucy at chroma 2026',
        url: 'https://drive.google.com/drive/folders/1QQovZNAL2ETzBLkZMjv-dDRdYcJsJwWv',
        noteEn: 'Chroma 2026 live gallery',
        noteId: 'Galeri live Chroma 2026'
      },
      {
        name: 'UPNext',
        url: 'https://drive.google.com/drive/folders/1BCp5QjfCqPLiiJsUrv-yLYFGNHqsYT6j',
        noteEn: 'Control and stage stills',
        noteId: 'Foto panggung dan kontrol'
      },
      {
        name: 'INAUGURASI 2026 / JPG',
        url: 'https://drive.google.com/drive/folders/1dVSxHOvVCdA2UJ0b8xv6gj03CjuxNcol',
        noteEn: 'Edited JPG selections',
        noteId: 'Seleksi JPG siap pakai'
      },
      {
        name: 'INAUGURASI 2026 / RAW',
        url: 'https://drive.google.com/drive/folders/1X8Vu0pDEak-E9YUJfHmgtXsTXceQEby7',
        noteEn: 'Original unedited RAW files',
        noteId: 'Berkas RAW asli belum edit'
      },
      {
        name: 'MAHAKAL AT LOTM 2026',
        url: 'https://drive.google.com/drive/folders/18O9dtc4Ex93CtmdtatlXpYrJRBZDai-D',
        noteEn: 'Stage lighting JPG originals',
        noteId: 'JPG asli tata cahaya panggung'
      }
    ]
  },
  {
    id: 'culture',
    code: '03',
    titleEn: 'Sports, Culture & Editorial',
    titleId: 'Olahraga, Budaya & Editorial',
    folders: [
      {
        name: 'Futsal 09102026',
        url: 'https://drive.google.com/drive/folders/1yfBDhVlVhWfPK6n_k_-Ed15dNvwnahno',
        noteEn: 'Full 50-frame match set',
        noteId: 'Set lengkap 50 foto pertandingan'
      },
      {
        name: 'APKRIND / FOTO',
        url: 'https://drive.google.com/drive/folders/1wW9T5QrCKPzp8E5pEAIuyXUHtHpAGupP',
        noteEn: 'Editorial still frames',
        noteId: 'Foto dokumentasi editorial'
      },
      {
        name: 'APKRIND / MP4',
        url: 'https://drive.google.com/drive/folders/1WvDH8YK2bS-Fe4ViV6B8p1cASp578N33',
        noteEn: 'Original MP4 footage folder',
        noteId: 'Folder rekaman MP4 asli'
      },
      {
        name: 'PROFILE SAYA',
        url: 'https://drive.google.com/drive/folders/1VWGAtpYvhxuRENsTgIWrBOqF-vdQf1bv',
        noteEn: 'Portraits and profile assets',
        noteId: 'Foto potret dan profil'
      }
    ]
  },
  {
    id: 'crew',
    code: '04',
    titleEn: 'Film, Podcast & Crew',
    titleId: 'Film, Podcast & Kru',
    folders: [
      {
        name: 'JUDUL FILM PENDEK (HORIZONTAL)',
        url: 'https://drive.google.com/drive/folders/1n5VWa5xvB38jXsAhHp4b3E66_lyghu-T',
        noteEn: 'Horizontal film assets',
        noteId: 'Aset film pendek horizontal'
      },
      {
        name: 'PETAK UMPET',
        url: 'https://drive.google.com/drive/folders/108oXQ25LpDFS6Jm7vqBQNKVyEW51tM1R',
        noteEn: 'Short film documentation',
        noteId: 'Dokumentasi film pendek'
      },
      {
        name: 'PHOTOSHOOT NUMINOUS CREW',
        url: 'https://drive.google.com/drive/folders/1HQFt8Np8ODFh64tiyJs1tJ8CLlKA7-oY',
        noteEn: 'Studio crew portrait session',
        noteId: 'Sesi potret studio kru'
      },
      {
        name: 'NAMA STASIUN',
        url: 'https://drive.google.com/drive/folders/18OXBLzWGEq4HdjpQy-5PNCLoNaQVSrXe',
        noteEn: 'Station identity folder',
        noteId: 'Folder identitas stasiun'
      }
    ]
  }
];
