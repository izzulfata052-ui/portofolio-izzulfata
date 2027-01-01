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
  embedUrl?: string;
  driveUrl?: string;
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
    lead: 'Seventeen additional unique works from production drives, arranged by category. Zero overlap with the 12-board Monograph or the 5 behind-the-scenes production pages.',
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
    screeningSub: 'Click any frame to watch the full uncut broadcast, program, or highlight cut.',
    platesHeading: 'Vault of Creations',
    platesSub: 'Additional unique plates outside the main Monograph. Select any frame for the uncropped Darkroom Lightbox, or open Bukanofficial Photograph for grouped shoots.',
    playVideoLabel: 'Play Highlight',
    closeVideoLabel: 'Show Poster',
    emptyVideoHint: 'Photo-only category',
    closingHeading: 'Return to the Curated Monograph',
    closingBody: 'Browse the 12 primary case-study boards, behind-the-scenes reels, and the 45-second Master Showreel.',
    closingHomeCta: 'Back to 12-Board Monograph',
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
    lead: 'Tujuh belas karya tambahan unik dari arsip Drive produksi, dikelompokkan sesuai kategori tanpa mengulang satu pun foto atau video di Monograf 12 board maupun 5 halaman di balik layar.',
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
    screeningSub: 'Klik bingkai mana pun untuk menonton siaran, program penuh tanpa potongan, atau cuplikan highlight.',
    platesHeading: 'Vault of Creations',
    platesSub: 'Foto tambahan unik di luar Monograf utama. Klik bingkai mana pun untuk melihat gambar utuh di Lightbox Darkroom, atau buka Bukanofficial Photograph untuk galeri per sesi.',
    playVideoLabel: 'Putar Cuplikan',
    closeVideoLabel: 'Tutup Video',
    emptyVideoHint: 'Kategori khusus foto',
    closingHeading: 'Kembali ke Monograf Utama',
    closingBody: 'Lihat kembali 12 board studi kasus utama, video di balik layar, serta Master Showreel 45 detik.',
    closingHomeCta: 'Kembali ke Monograf 12 Board',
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
  // 01. BROADCAST & RADIO (2 videos + 6 photos = 8)
  // ==========================================================
  {
    id: 'arc-v02-kismis',
    code: 'BR-V2',
    category: 'broadcast',
    mediaType: 'video',
    year: '2026',
    aspectLabel: '16:9 FULL',
    src: '/media/archive/arc-v02-kismis.webp',
    videoSrc: '/media/reels/arc-drama-radio-kismis.mp4',
    embedUrl: 'https://drive.google.com/file/d/1xv2WzEymSEC2mEm5VZWgSa7cIjJtPuJ1/preview',
    driveUrl: 'https://drive.google.com/file/d/1xv2WzEymSEC2mEm5VZWgSa7cIjJtPuJ1/view',
    duration: '20:55 FULL',
    en: {
      title: 'Drama Radio "KISMIS": Bagandang Nyiru',
      tag: 'AUDIO DRAMA · FULL',
      project: 'Manaprodsi x Matekstosi Joint Practice',
      role: 'Broadcast Production Credit',
      caption: 'Complete uncut 20:55 broadcast episode streamed directly from Google Drive (Ace One Radio joint production).',
      alt: 'Title card frame from Drama Radio KISMIS Episode Bagandang Nyiru'
    },
    idText: {
      title: 'Drama Radio "KISMIS": Bagandang Nyiru',
      tag: 'DRAMA AUDIO · FULL',
      project: 'Praktik Gabungan Manaprodsi x Matekstosi',
      role: 'Kredit Produksi Broadcast',
      caption: 'Episode penuh 20:55 tanpa potongan langsung dari Google Drive (produksi gabungan Ace One Radio).',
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
    objectPosition: 'center 22%',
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
      alt: 'Circular fisheye photo of Izzulfata and radio crew inside the control room overlooking the ON AIR booth'
    },
    idText: {
      title: 'Fisheye Ruang Kontrol Radio',
      tag: 'RADIO ON AIR',
      project: 'Produksi Radio STMM On Air',
      role: 'Operator Kru (Dalam Frame)',
      caption: 'Lensa fisheye melingkar menampilkan Izzul di sisi tengah-kiri bersama kru di dekat konsol audio, monitor KRK, dan jendela ruang siar.',
      alt: 'Foto fisheye melingkar Izzulfata dan kru radio di ruang kontrol menghadap bilik ON AIR'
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
      alt: 'Wide documentation photo by Izzulfata of the live FOH broadcast technical desk with multiviewer laptops and comms headsets facing the stage at Showklik 2025'
    },
    idText: {
      title: 'Showklik 2025: Meja Switching FOH Live (Dok.)',
      tag: 'FOTO DOKUMENTASI',
      project: 'Produksi Teknis Showklik 2025',
      role: 'Fotografer Dokumentasi (Bukanofficial)',
      caption: 'Hasil dokumentasi foto oleh Izzul (Bukanofficial): tangkapan lebar dari belakang meja FOH menampilkan dua laptop multiviewer, headset komunikasi, dan panggung utama (peran dokumentasi, bukan operator alat).',
      alt: 'Foto dokumentasi karya Izzulfata memperlihatkan meja teknis FOH siaran langsung dengan laptop multiviewer dan headset komunikasi menghadap panggung Showklik 2025'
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
      alt: 'Documentation photograph by Izzulfata of the live broadcast control room desk showing an operator at an RGB Stream Deck and dual monitors running vMix and rundown prompter'
    },
      idText: {
      title: 'UPNext On-Air: Operasi vMix & Stream Deck (Dok.)',
      tag: 'FOTO DOKUMENTASI',
      project: 'Siaran Langsung UPNext',
      role: 'Fotografer Dokumentasi (Bukanofficial)',
      caption: 'Hasil dokumentasi foto oleh Izzul (Bukanofficial): stasiun switching siaran memadukan macro pad Stream Deck, dua monitor vMix multiview, dan teks prompter rundown (peran dokumentasi, bukan operator alat).',
      alt: 'Foto dokumentasi karya Izzulfata memperlihatkan operator memakai Stream Deck RGB serta dua monitor vMix dan prompter rundown'
    }
  },
  {
    id: 'arc-b07-bbc-studio-walk',
    code: 'BR-07',
    category: 'broadcast',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '16:9 STILL',
    src: '/media/archive/arc-b07-bbc-studio-walk.webp',
    objectPosition: 'center 20%',
    en: {
      title: 'BBC News Guest Studio Walkthrough',
      tag: 'STUDIO DOC',
      project: 'BBC News Visit at STMM MMTC',
      role: 'Broadcast Documentation',
      caption: 'Alternate studio-floor angle capturing the BBC News guest briefed beside the jib crane and Matekstosi crew.',
      alt: 'BBC News visiting guest walking through the STMM MMTC studio beside a Matekstosi crew member and camera crane'
    },
    idText: {
      title: 'Tur Studio Tamu BBC News',
      tag: 'DOKUMENTASI STUDIO',
      project: 'Kunjungan BBC News di STMM MMTC',
      role: 'Dokumentasi Broadcast',
      caption: 'Sudut pandang tambahan di lantai studio saat tamu BBC News mendapat penjelasan di samping crane kamera dan kru Matekstosi.',
      alt: 'Tamu BBC News berjalan di lantai studio STMM MMTC didampingi kru Matekstosi di samping crane kamera'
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
    objectPosition: 'center 22%',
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
  // 03. SPORTS, CULTURE & EDITORIAL (0 videos + 3 photos = 3)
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
    objectPosition: 'center 25%',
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
  {
    id: 'arc-c07-inaugurasi-bem-flag',
    code: 'SC-07',
    category: 'culture',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '16:9 EVENT',
    src: '/media/archive/arc-c07-inaugurasi-bem-flag.webp',
    objectPosition: 'center 20%',
    en: {
      title: 'Inaugurasi 2026: BEM STMM MMTC Flag Ceremony',
      tag: 'EVENT COVERAGE',
      project: 'Inaugurasi STMM MMTC 2026',
      role: 'Event Photographer',
      caption: 'Stage inauguration moment documenting student officers holding the official BEM STMM MMTC Yogyakarta banner.',
      alt: 'Stage ceremony frame showing STMM MMTC Yogyakarta student representatives holding the BEM banner'
    },
    idText: {
      title: 'Inaugurasi 2026: Prosesi Bendera BEM STMM MMTC',
      tag: 'LIPUTAN ACARA',
      project: 'Inaugurasi STMM MMTC 2026',
      role: 'Fotografer Acara',
      caption: 'Momen pelantikan panggung mendokumentasikan perwakilan mahasiswa memegang bendera resmi BEM STMM MMTC Yogyakarta.',
      alt: 'Foto prosesi panggung perwakilan mahasiswa STMM MMTC Yogyakarta memegang bendera resmi BEM'
    }
  },

  // ==========================================================
  // 04. FILM, PODCAST & CREW BTS (2 videos + 2 photos = 4)
  // ==========================================================
  {
    id: 'arc-v04-podcast-16x9',
    code: 'CR-V1',
    category: 'crew',
    mediaType: 'video',
    year: '2026',
    aspectLabel: '16:9 FULL',
    src: '/media/archive/arc-v04-podcast-16x9.webp',
    videoSrc: '/media/reels/arc-podcast-ningkost-16x9.mp4',
    embedUrl: 'https://drive.google.com/file/d/1Ob7XLO6VmWuDs9iJGO9gMgzwJHWFN5rm/preview',
    driveUrl: 'https://drive.google.com/file/d/1Ob7XLO6VmWuDs9iJGO9gMgzwJHWFN5rm/view',
    duration: '11:45 FULL',
    en: {
      title: 'Podcast Ningkost Eps 1: Rooftop Full Episode',
      tag: 'GRADED · FULL',
      project: 'Podcast Ningkost Eps 1 "Gacoan"',
      role: 'Video Editor & Colorist',
      caption: 'Complete uncut 11:45 graded 16:9 rooftop episode streamed directly from Google Drive.',
      alt: 'Wide sunset rooftop frame of two hosts recording Podcast Ningkost with audio mixer on the table'
    },
    idText: {
      title: 'Podcast Ningkost Eps 1: Episode Penuh Rooftop',
      tag: 'GRADED · FULL',
      project: 'Podcast Ningkost Eps 1 "Gacoan"',
      role: 'Editor Video & Colorist',
      caption: 'Episode penuh 11:45 tanpa potongan dalam rasio 16:9 hasil color grading langsung dari Google Drive.',
      alt: 'Frame lebar senja di rooftop dua pembawa acara merekam Podcast Ningkost dengan mixer audio'
    }
  },
  {
    id: 'arc-v05-ngobrol-film',
    code: 'CR-V2',
    category: 'crew',
    mediaType: 'video',
    year: '2025',
    aspectLabel: '16:9 FULL',
    src: '/media/archive/arc-v05-ngobrol-film.webp',
    embedUrl: 'https://drive.google.com/file/d/18dLYAAamx_ngoYDL5KoBkHcN_XVBvun4/preview',
    driveUrl: 'https://drive.google.com/file/d/18dLYAAamx_ngoYDL5KoBkHcN_XVBvun4/view',
    duration: 'FULL',
    en: {
      title: 'Ngobrol Film (18 March 2025)',
      tag: 'TALKSHOW · FULL',
      project: 'STMM MMTC Broadcast Talkshow',
      role: 'Broadcast & Video Production Crew',
      caption: 'Complete uncut broadcast talkshow master (596.3 MB on Google Drive) recorded 18 March 2025.',
      alt: 'Title card slate for Ngobrol Film STMM MMTC broadcast talkshow 18 March 2025'
    },
    idText: {
      title: 'Ngobrol Film (18 Maret 2025)',
      tag: 'TALKSHOW · FULL',
      project: 'Program Talkshow Broadcast STMM MMTC',
      role: 'Kru Produksi Broadcast & Video',
      caption: 'Master program talkshow utuh tanpa potongan (596,3 MB di Google Drive) rekaman 18 Maret 2025.',
      alt: 'Slate judul program talkshow broadcast STMM MMTC Ngobrol Film 18 Maret 2025'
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
      objectPosition: 'center 22%',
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
    },
  {
    id: 'arc-k09-numinous-cone',
    code: 'CR-09',
    category: 'crew',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '2:3 EDITORIAL',
    src: '/media/archive/arc-k09-numinous-cone.webp',
    fit: 'contain',
    en: {
      title: 'Numinous Crew: Campus Steps & Orange Cone',
      tag: 'CREW EDITORIAL',
      project: 'Photoshoot Numinous Crew',
      role: 'Photographer (Bukanofficial)',
      caption: 'Full-length candid editorial frame of a Matekstosi crew member carrying a traffic cone across outdoor campus stairs.',
      alt: 'Editorial vertical portrait of a Matekstosi crew member carrying an orange traffic cone up outdoor steps'
    },
    idText: {
      title: 'Numinous Crew: Tangga Kampus & Cone Oranye',
      tag: 'EDITORIAL KRU',
      project: 'Photoshoot Numinous Crew',
      role: 'Fotografer (Bukanofficial)',
      caption: 'Potret editorial utuh menampilkan anggota kru Matekstosi berjalan membawa traffic cone oranye di tangga luar kampus.',
      alt: 'Potret vertikal editorial anggota kru Matekstosi membawa traffic cone oranye menaiki tangga luar ruangan'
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
      },
      {
        name: 'KARYA YANG SAYA HASILKAN / VIDEO',
        url: 'https://drive.google.com/drive/folders/1rvaIg7euWj5P48FiSFgRIa41iPLcrUds',
        noteEn: 'Full uncut broadcast streams & films',
        noteId: 'Video penuh siaran & film tanpa potongan'
      },
      {
        name: 'LIVESTREAM EVIO BATCH #4 (FULL)',
        url: 'https://drive.google.com/drive/folders/1Cw_cvoz7wnG-875YeNk5kWRh_DAt7PZh',
        noteEn: 'SIMPRO Evio Multimedia full stream',
        noteId: 'Rekaman penuh SIMPRO Evio Multimedia'
      },
      {
        name: 'NGOBROL FILM (FULL)',
        url: 'https://drive.google.com/drive/folders/18teErc-gO0Z5DGIYZUAXPNH8__mbRnoU',
        noteEn: 'Full broadcast talkshow archive',
        noteId: 'Arsip penuh talkshow Ngobrol Film'
      },
      {
        name: 'DOKUMENTER GARIS TANGAN PENGRAJIN',
        url: 'https://drive.google.com/drive/folders/1LlnGq1T6DDSjfOg3oc5OvNVmjWAJnPpL',
        noteEn: 'Full 08:39 documentary master',
        noteId: 'Master dokumenter penuh 08:39'
      },
      {
        name: 'PODCAST NINGKOST EPS 1 "GACOAN"',
        url: 'https://drive.google.com/drive/folders/1Z34WQe2Z0Ec3ZMKXSGc0J0QkFMbAUtW3',
        noteEn: 'Full 11:45 graded episode + Shorts',
        noteId: 'Episode penuh 11:45 + klip Shorts'
      },
      {
        name: "HOW'S IT GOING TO END (720)",
        url: 'https://drive.google.com/drive/folders/1f-S1rXbjDD3psxAevyxnaCVEe5gvNrpq',
        noteEn: 'Full short film finale (2.52 GB)',
        noteId: 'Film pendek penuh (2,52 GB)'
      },
      {
        name: 'SHORT MOVIE: KENAPA? (9:16)',
        url: 'https://drive.google.com/drive/folders/1MQfkithTvBFUzpyX6cb6trFtAUt_LGay',
        noteEn: 'Full 03:31 vertical 9:16 film',
        noteId: 'Film vertikal penuh 03:31'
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
      },
      {
        name: 'ON AIR 6 (TV)',
        url: 'https://drive.google.com/drive/folders/1OcqGqnuGK7er6bmm43_iNy0bKIp2nOGx',
        noteEn: 'TV control room session 6',
        noteId: 'Sesi ruang kontrol TV 6'
      },
      {
        name: 'ON AIR RADIO SEMESTER 4 / RADIO',
        url: 'https://drive.google.com/drive/folders/1xdI6S3LGLcxQfyEsczffwtkQaxI38Bp6',
        noteEn: 'Semester 4 radio documentation',
        noteId: 'Dokumentasi radio Semester 4'
      },
      {
        name: 'MATEKS X MANARITA KELOMPOK 2 SEM. 5',
        url: 'https://drive.google.com/drive/folders/1rpn0x8BsgdHyBU3AjhQh4-JyGSMv0Uw6',
        noteEn: '4-camera TV studio practice',
        noteId: 'Praktik studio TV 4 kamera'
      },
      {
        name: 'BBC NEWS VISIT',
        url: 'https://drive.google.com/drive/folders/1GzyzBihaQFVl8i2itADZel6qgQgf-aAO',
        noteEn: 'BBC News guest studio coverage',
        noteId: 'Dokumentasi kunjungan tamu BBC News'
      }
    ]
  },
  {
    id: 'stage',
    code: '02',
    titleEn: 'Band, Stage & Gigs',
    titleId: 'Band, Stage & Gigs',
    folders: [
      {
        name: 'M4HAKAL',
        url: 'https://drive.google.com/drive/folders/1PUWjflLECsiL8NrQi1badqIdquMd1rRm',
        noteEn: 'Band performance set',
        noteId: 'Set penampilan band'
      },
      {
        name: 'M4HAKAL AXPO 2026',
        url: 'https://drive.google.com/drive/folders/1KMcegnZN87miHZHma6m-Rrxu2-Il-EmR',
        noteEn: 'WIDE & PERFORM subfolders',
        noteId: 'Subfolder WIDE & PERFORM'
      },
      {
        name: 'MAHAKAL AT LOTM 2026',
        url: 'https://drive.google.com/drive/folders/18O9dtc4Ex93CtmdtatlXpYrJRBZDai-D',
        noteEn: 'Stage lighting JPG originals',
        noteId: 'JPG asli tata cahaya panggung'
      },
      {
        name: 'mahakal at chroma 2026',
        url: 'https://drive.google.com/drive/folders/1F35O0H9uiwGcuRpL8JTZQa1QV1LHDooJ',
        noteEn: 'Color & B&W subfolders',
        noteId: 'Subfolder Warna & b&w'
      },
      {
        name: 'SHOWKLIK 2025',
        url: 'https://drive.google.com/drive/folders/1nC6OT4i3XwsNwwdo0jJIYCFG0EvY2hlH',
        noteEn: 'Band A-D & TEKNIK subfolders',
        noteId: 'Subfolder Band A-D & TEKNIK'
      },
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
        name: 'GIGS SYMPHONIMA 2026',
        url: 'https://drive.google.com/drive/folders/1lLxyK3nP8VZsXBm5v1H-Gn8tGEtBTwgZ',
        noteEn: 'Intimate club gig photos',
        noteId: 'Foto gigs klub intim'
      },
      {
        name: 'APKRIND / FOTO',
        url: 'https://drive.google.com/drive/folders/1wW9T5QrCKPzp8E5pEAIuyXUHtHpAGupP',
        noteEn: 'APKRIND live gig stills',
        noteId: 'Foto panggung live APKRIND'
      },
      {
        name: 'APKRIND / MP4',
        url: 'https://drive.google.com/drive/folders/1WvDH8YK2bS-Fe4ViV6B8p1cASp578N33',
        noteEn: 'Original MP4 footage folder',
        noteId: 'Folder rekaman MP4 asli'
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
      }
    ]
  },
  {
    id: 'sports',
    code: '03',
    titleEn: 'Sports Photography',
    titleId: 'Foto Olahraga',
    folders: [
      {
        name: 'Futsal 09102026',
        url: 'https://drive.google.com/drive/folders/1yfBDhVlVhWfPK6n_k_-Ed15dNvwnahno',
        noteEn: 'Full 50-frame match set',
        noteId: 'Set lengkap 50 foto pertandingan'
      }
    ]
  },
  {
    id: 'culture',
    code: '04',
    titleEn: 'Cultural Documentary',
    titleId: 'Foto Budaya',
    folders: [
      {
        name: 'FOTO KIRAB 2026',
        url: 'https://drive.google.com/drive/folders/1jEeX6WfZ88NSnDZMRswJtp0CsLGqD7-q',
        noteEn: 'Menuju makam & Foto bersama subfolders',
        noteId: 'Subfolder Menuju makam & Foto bersama'
      }
    ]
  },
  {
    id: 'portraits',
    code: '05',
    titleEn: 'Portraits & Profile',
    titleId: 'Foto Profil & Potret',
    folders: [
      {
        name: 'PROFILE SAYA',
        url: 'https://drive.google.com/drive/folders/1VWGAtpYvhxuRENsTgIWrBOqF-vdQf1bv',
        noteEn: 'Portraits and profile assets',
        noteId: 'Foto potret dan profil'
      },
      {
        name: 'PHOTOSHOOT NUMINOUS CREW',
        url: 'https://drive.google.com/drive/folders/1HQFt8Np8ODFh64tiyJs1tJ8CLlKA7-oY',
        noteEn: 'Studio crew portrait session',
        noteId: 'Sesi potret studio kru'
      },
      {
        name: 'PETAK UMPET / poster',
        url: 'https://drive.google.com/drive/folders/1SASFfVk4lAg2ay1rI3pSsmRcvy_kOexV',
        noteEn: 'Visual session portrait plates',
        noteId: 'Foto sesi potret visual'
      }
    ]
  },
  {
    id: 'crew',
    code: '06',
    titleEn: 'Film, Podcast & Crew',
    titleId: 'Film, Podcast & Kru',
    folders: [
      {
        name: 'KARYA YANG SAYA HASILKAN / FOTO',
        url: 'https://drive.google.com/drive/folders/1zz8b8tRGDWwxg9Enx59XW2g9zvj6WWR5',
        noteEn: 'Parent folder across 31 photo sets',
        noteId: 'Folder induk 31 subfolder foto'
      },
      {
        name: 'JUDUL FILM PENDEK (HORIZONTAL)',
        url: 'https://drive.google.com/drive/folders/1n5VWa5xvB38jXsAhHp4b3E66_lyghu-T',
        noteEn: 'Official film posters (How\'s It Going to End & Sebab Akibat)',
        noteId: 'Poster resmi film (How\'s It Going to End & Sebab Akibat)'
      },
      {
        name: 'Poster Kenapa',
        url: 'https://drive.google.com/drive/folders/1p7wbV6dIFoeJPP2DCcM_zysLO1bP-A_w',
        noteEn: 'Official Short Movie: Kenapa? poster',
        noteId: 'Poster resmi Short Movie: Kenapa?'
      },
      {
        name: 'POSTER SEBAB AKIBAT',
        url: 'https://drive.google.com/drive/folders/1GCgv5jC7KJSD4yynq7oXp6N6G-5SmJ-d',
        noteEn: 'Contains Harga Sebuah Mimpi official poster',
        noteId: 'Berisi poster resmi film Harga Sebuah Mimpi'
      },
      {
        name: 'PETAK UMPET',
        url: 'https://drive.google.com/drive/folders/108oXQ25LpDFS6Jm7vqBQNKVyEW51tM1R',
        noteEn: 'Short film documentation',
        noteId: 'Dokumentasi film pendek'
      },
      {
        name: 'NAMA & LOGO STASIUN',
        url: 'https://drive.google.com/drive/folders/18OXBLzWGEq4HdjpQy-5PNCLoNaQVSrXe',
        noteEn: 'Ace One Radio, Flow Media & Native Radio logos',
        noteId: 'Logo resmi Ace One Radio, Flow Media & Native Radio'
      }
    ]
  },
  {
    id: 'logos',
    code: '07',
    titleEn: 'Brand & Project Logos',
    titleId: 'Logo Proyek & Brand',
    folders: [
      {
        name: 'Logo personal branding (bukanofficial)',
        url: 'https://drive.google.com/drive/folders/1lUbiCcakc7J2FmneWMB-MZXFJoSkg2I6',
        noteEn: 'Official Bukanofficial wordmark assets',
        noteId: 'Aset logo resmi Bukanofficial'
      },
      {
        name: 'Logo mahakal',
        url: 'https://drive.google.com/drive/folders/1vnqOSVDpyKbQlqz7JKz-USx8Zel9LSsJ',
        noteEn: 'M4HAKAL monochrome emblem variants',
        noteId: 'Varian logo monokrom M4HAKAL'
      },
      {
        name: 'Logo podcast nigkost',
        url: 'https://drive.google.com/drive/folders/1RqSVTpXG0iOp5_Gkn-jUpLlSIU9RjM58',
        noteEn: 'Podcast Ningkost official logo',
        noteId: 'Logo resmi Podcast Ningkost'
      },
      {
        name: 'Logo dhanis production',
        url: 'https://drive.google.com/drive/folders/1HAlkAp1Al3YqBMZFXP-bhexL_7Ka26BG',
        noteEn: 'Dhanis Production official PNG logo',
        noteId: 'Logo PNG resmi Dhanis Production'
      },
      {
        name: 'Logo showklik',
        url: 'https://drive.google.com/drive/folders/1DcAsZVNkmgRSJ-kWeCEDLt_efXkKl2XU',
        noteEn: 'Showklik official PNG logo',
        noteId: 'Logo PNG resmi Showklik'
      },
      {
        name: 'Logo evio multimedia',
        url: 'https://drive.google.com/drive/folders/19XIBJf-DPGN_gyZ0Uj3DlT3njuGvJIEB',
        noteEn: 'Evio Multimedia official PNG logo',
        noteId: 'Logo PNG resmi Evio Multimedia'
      },
      {
        name: 'Logo numinous',
        url: 'https://drive.google.com/drive/folders/1p3U7OrRJwqF7c3L9AxCbvEFlhyDSuSVI',
        noteEn: 'Numinous Production official PNG logo',
        noteId: 'Logo PNG resmi Numinous Production'
      },
      {
        name: 'Logo The gardens',
        url: 'https://drive.google.com/drive/folders/1cI0WRLKa8GMehSY7n2fV1ZG3GNfyThAq',
        noteEn: 'The Gardens crest PNG logo',
        noteId: 'Logo PNG resmi The Gardens'
      },
      {
        name: 'The Lucy',
        url: 'https://drive.google.com/drive/folders/1LWmodqvwnmHdn53hPhHdDBhZhetkwJJn',
        noteEn: 'The Lucy official PNG logo',
        noteId: 'Logo PNG resmi The Lucy'
      }
    ]
  }
];
