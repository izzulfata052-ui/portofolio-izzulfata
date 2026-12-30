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
    lead: 'Thirty-two additional verified works from production drives, arranged by category. None of these plates repeat the main frames on the 8-board Monograph.',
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
    closingBody: 'Browse the 8 primary case-study boards, the interactive Three.js 3D broadcast stage rig, and the 45-second Master Showreel.',
    closingHomeCta: 'Back to 8-Board Monograph',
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
    lead: 'Tiga puluh dua karya tambahan terverifikasi dari arsip Drive produksi, dikelompokkan sesuai kategori tanpa mengulang foto utama pada Monograf 8 board.',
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
    closingBody: 'Lihat kembali 8 board studi kasus utama, rig panggung broadcast 3D interaktif Three.js, serta Master Showreel 45 detik.',
    closingHomeCta: 'Kembali ke Monograf 8 Board',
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
  // 01. BROADCAST & RADIO (3 videos + 4 photos = 7)
  // ==========================================================
  {
    id: 'arc-v01-native-switcher',
    code: 'BR-V1',
    category: 'broadcast',
    mediaType: 'video',
    year: '2026',
    aspectLabel: '9:16 BTS',
    src: '/media/archive/arc-v01-native-switcher.webp',
    videoSrc: '/media/reels/arc-native-switcher-bts.mp4',
    vertical: true,
    duration: '0:09',
    en: {
      title: 'Native Radio: Live vMix Switcher Desk',
      tag: 'LIVE BTS VIDEO',
      project: 'Native Radio STMM MMTC',
      role: 'vMix Operator & Control Room Ops',
      caption: 'Upright control-room capture showing the dual-box live stream output and illuminated hardware switcher keys during broadcast.',
      alt: 'Vertical video poster of the Native Radio vMix live switcher desk and multiview output monitor'
    },
    idText: {
      title: 'Native Radio: Meja Switcher vMix Live',
      tag: 'VIDEO BTS LIVE',
      project: 'Native Radio STMM MMTC',
      role: 'Operator vMix & Ruang Kontrol',
      caption: 'Rekaman vertikal ruang kontrol saat layar dual-box siaran dan tombol tally switcher aktif mengawal program.',
      alt: 'Poster video vertikal meja switcher vMix live dan monitor multiview di Native Radio'
    }
  },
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
    id: 'arc-b04-evio-stack',
    code: 'BR-04',
    category: 'broadcast',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '3:4 BTS',
    src: '/media/archive/arc-b04-evio-stack.webp',
    objectPosition: 'center 42%',
    en: {
      title: 'Evio Multimedia: vMix & Hollyland Stack',
      tag: 'SWITCHER RACK',
      project: 'Evio Multimedia Batch #4',
      role: 'vMix & Stream Operator',
      caption: 'Live production monitor stack displaying active vMix multi-view program feeds alongside wireless comms monitoring.',
      alt: 'Close vertical view of the vMix multi-view switcher monitors and control panel at Evio Multimedia'
    },
    idText: {
      title: 'Evio Multimedia: Rak vMix & Hollyland',
      tag: 'RAK SWITCHER',
      project: 'Evio Multimedia Batch #4',
      role: 'Operator vMix & Stream',
      caption: 'Susunan monitor produksi saat siaran menampilkan feed multi-view vMix dan pemantauan sinyal nirkabel.',
      alt: 'Foto vertikal dekat monitor multi-view vMix dan panel kendali di Evio Multimedia'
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
      title: 'Showklik 2025: Live FOH Switching Desk',
      tag: 'LIVE FOH',
      project: 'Showklik 2025 Technical Production',
      role: 'Bukanofficial Tech Documentation',
      caption: 'Wide behind-the-desk frame showing dual multiviewer laptops, comms headsets, and live concert stage monitoring.',
      alt: 'Wide photo of the live FOH broadcast technical desk with multiviewer laptops and comms headsets facing the stage at Showklik 2025'
    },
    idText: {
      title: 'Showklik 2025: Meja Switching FOH Live',
      tag: 'FOH LIVE',
      project: 'Produksi Teknis Showklik 2025',
      role: 'Dokumentasi Teknis Bukanofficial',
      caption: 'Tangkapan lebar dari belakang meja FOH menampilkan dua laptop multiviewer, headset komunikasi, dan panggung utama.',
      alt: 'Foto lebar meja teknis FOH siaran langsung dengan laptop multiviewer dan headset komunikasi menghadap panggung Showklik 2025'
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
      title: 'UPNext On-Air: vMix & Stream Deck Ops',
      tag: 'CONTROL ROOM',
      project: 'UPNext Live Broadcast',
      role: 'Bukanofficial Control Room Doc',
      caption: 'Live switching station pairing an RGB Stream Deck macro pad, dual monitors for vMix program feeds, and rundown prompter script.',
      alt: 'Live broadcast control room desk showing an operator using an RGB Stream Deck and dual monitors running vMix and rundown prompter'
    },
    idText: {
      title: 'UPNext On-Air: Operasi vMix & Stream Deck',
      tag: 'RUANG KONTROL',
      project: 'Siaran Langsung UPNext',
      role: 'Dokumentasi Kontrol Bukanofficial',
      caption: 'Stasiun switching siaran memadukan macro pad Stream Deck, dua monitor vMix multiview, dan teks prompter rundown.',
      alt: 'Meja ruang kontrol siaran langsung memperlihatkan operator memakai Stream Deck RGB serta dua monitor vMix dan prompter rundown'
    }
  },

  // ==========================================================
  // 02. STAGE & CONCERT (0 videos + 6 photos = 6)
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
  {
    id: 'arc-s03-symphonima-cymbal',
    code: 'ST-03',
    category: 'stage',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '16:9 LIVE',
    src: '/media/archive/arc-s03-symphonima-cymbal.webp',
    en: {
      title: 'Gigs Symphonima: Overhead Cymbal Angle',
      tag: 'STAGE ANGLE',
      project: 'Gigs Symphonima 2026',
      role: 'Photographer (Bukanofficial)',
      caption: 'High-angle framing peering past a bronze Zildjian cymbal onto the red-bassist and rhythm section mid-song.',
      alt: 'High-angle concert photo shooting past a drum cymbal toward a bassist playing on stage'
    },
    idText: {
      title: 'Gigs Symphonima: Sudut Atas Simbal',
      tag: 'SUDUT PANGGUNG',
      project: 'Gigs Symphonima 2026',
      role: 'Fotografer (Bukanofficial)',
      caption: 'Komposisi sudut tinggi melewati simbal Zildjian mengarah ke pemain bas berbaju gelap dan rekan band.',
      alt: 'Foto konser sudut atas melewati simbal drum ke arah pemain bas di panggung'
    }
  },
  {
    id: 'arc-s04-symphonima-silhouette',
    code: 'ST-04',
    category: 'stage',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '9:16 STAGE',
    src: '/media/archive/arc-s04-symphonima-silhouette.webp',
    fit: 'contain',
    en: {
      title: 'Gigs Symphonima: Violet Backlight',
      tag: 'VERTICAL STAGE',
      project: 'Gigs Symphonima 2026',
      role: 'Photographer (Bukanofficial)',
      caption: 'Vertical concert portrait framing the guitarist against a cool blue projection screen with warm overhead rim light.',
      alt: 'Vertical concert portrait of a guitarist backlit by a blue and violet stage screen'
    },
    idText: {
      title: 'Gigs Symphonima: Siluet Cahaya Ungu',
      tag: 'PANGGUNG VERTIKAL',
      project: 'Gigs Symphonima 2026',
      role: 'Fotografer (Bukanofficial)',
      caption: 'Potret vertikal gitaris di depan layar proyeksi biru-ungu dengan rim light hangat dari rig atas.',
      alt: 'Potret konser vertikal gitaris diterangi layar panggung biru dan ungu'
    }
  },
  {
    id: 'arc-s05-thelucy-wide',
    code: 'ST-05',
    category: 'stage',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '3:2 WIDE',
    src: '/media/archive/arc-s05-thelucy-wide.webp',
    en: {
      title: 'The Lucy: Full Band Wide Frame',
      tag: 'LIVE CONCERT',
      project: 'The Lucy Live Set',
      role: 'Photographer (Bukanofficial)',
      caption: 'Balanced wide concert capture covering the full band formation, illuminated LED backdrop, and audience silhouettes.',
      alt: 'Wide concert photograph of The Lucy performing live in front of a blue LED backdrop and audience'
    },
    idText: {
      title: 'The Lucy: Formasi Band Penuh',
      tag: 'KONSER LIVE',
      project: 'Penampilan Live The Lucy',
      role: 'Fotografer (Bukanofficial)',
      caption: 'Bidikan lebar merangkum seluruh formasi band, latar visual LED biru, dan siluet penonton di depan panggung.',
      alt: 'Foto konser lebar band The Lucy tampil di depan latar LED biru dan penonton'
    }
  },
  {
    id: 'arc-s06-thelucy-backstage',
    code: 'ST-06',
    category: 'stage',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '3:2 BACKSTAGE',
    src: '/media/archive/arc-s06-thelucy-backstage.webp',
    objectPosition: 'center 25%',
    en: {
      title: 'The Lucy: Pre-Show Setlist Check',
      tag: 'BACKSTAGE',
      project: 'The Lucy Live Set',
      role: 'Photographer (Bukanofficial)',
      caption: 'Quiet green-room moment prior to stage call as band members review the printed cue sheet and setlist.',
      alt: 'Backstage photo of two band members reviewing a printed setlist before going on stage'
    },
    idText: {
      title: 'The Lucy: Cek Setlist Backstage',
      tag: 'BACKSTAGE',
      project: 'Penampilan Live The Lucy',
      role: 'Fotografer (Bukanofficial)',
      caption: 'Momen tenang di ruang tunggu menjelang naik panggung saat anggota band memeriksa lembar setlist.',
      alt: 'Foto backstage dua personel band membaca lembar setlist sebelum naik panggung'
    }
  },
  {
    id: 'arc-s07-thelucy-25am-flash',
    code: 'ST-07',
    category: 'stage',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '3:2 FLASH',
    src: '/media/archive/arc-s07-thelucy-25am-flash.webp',
    en: {
      title: 'The Lucy at 25AM: Direct-Flash Floor Solo',
      tag: 'CONCERT FLASH',
      project: 'The Lucy at 25AM',
      role: 'Photographer (Bukanofficial)',
      caption: 'Overhead direct-flash capture of the guitarist leaning back on concrete beside a multi-FX pedal mid-solo.',
      alt: 'Overhead direct-flash concert photo of a guitarist leaning back on the concrete floor playing a red electric guitar'
    },
    idText: {
      title: 'The Lucy di 25AM: Solo Lantai Direct-Flash',
      tag: 'FLASH KONSER',
      project: 'The Lucy di 25AM',
      role: 'Fotografer (Bukanofficial)',
      caption: 'Tangkapan direct-flash dari atas memperlihatkan gitaris bersandar di lantai beton bersama pedal multi-FX saat solo.',
      alt: 'Foto konser direct-flash dari atas memperlihatkan gitaris bermain gitar listrik merah sambil bersandar di lantai'
    }
  },

  // ==========================================================
  // 03. SPORTS, CULTURE & EDITORIAL (0 videos + 7 photos = 7)
  // ==========================================================
  {
    id: 'arc-c01-futsal-finish',
    code: 'SC-01',
    category: 'culture',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '3:2 SPORTS',
    src: '/media/archive/arc-c01-futsal-finish.webp',
    en: {
      title: 'Futsal 2026: 1v1 Box Finish vs UNY',
      tag: 'SPORTS ACTION',
      project: 'Futsal Coverage 09 Oct 2026',
      role: 'Photographer (Bukanofficial)',
      caption: 'Dutch-angle action frame freezing a striker lunging inside the penalty box against the diving goalkeeper.',
      alt: 'Action sports photo of a red-and-black futsal striker shooting 1v1 against the goalkeeper'
    },
    idText: {
      title: 'Futsal 2026: Duel 1v1 Melawan UNY',
      tag: 'AKSI OLAHRAGA',
      project: 'Liputan Futsal 09 Okt 2026',
      role: 'Fotografer (Bukanofficial)',
      caption: 'Sudut miring menangkap momen penyerang melompat melepaskan tembakan di depan kiper lawan.',
      alt: 'Foto aksi olahraga penyerang futsal berjersey merah-hitam berhadapan satu lawan satu dengan kiper'
    }
  },
  {
    id: 'arc-c02-futsal-aerial',
    code: 'SC-02',
    category: 'culture',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '3:2 SPORTS',
    src: '/media/archive/arc-c02-futsal-aerial.webp',
    objectPosition: 'center 22%',
    en: {
      title: 'Futsal 2026: Mid-Air Challenge',
      tag: 'SPORTS ACTION',
      project: 'Futsal Coverage 09 Oct 2026',
      role: 'Photographer (Bukanofficial)',
      caption: 'High-shutter sports capture of an airborne challenge between red-black #13 and the STMM defender.',
      alt: 'High-speed sports photo of two futsal players colliding mid-air during a match'
    },
    idText: {
      title: 'Futsal 2026: Duel Udara',
      tag: 'AKSI OLAHRAGA',
      project: 'Liputan Futsal 09 Okt 2026',
      role: 'Fotografer (Bukanofficial)',
      caption: 'Shutter cepat membekukan duel udara intens antara pemain nomor 13 melawan bek STMM.',
      alt: 'Foto kecepatan tinggi dua pemain futsal berebut bola di udara saat pertandingan'
    }
  },
  {
    id: 'arc-c03-kirab-rebana',
    code: 'SC-03',
    category: 'culture',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '16:9 DOC',
    src: '/media/archive/arc-c03-kirab-rebana.webp',
    en: {
      title: 'Kirab Budaya 2026: Rebana Procession',
      tag: 'CULTURAL DOC',
      project: 'Foto Kirab Budaya 2026',
      role: 'Photographer (Bukanofficial)',
      caption: 'Candid daylight documentary shot of Javanese rebana percussionists dressed in lurik and blangkon walking past the mosque.',
      alt: 'Daylight cultural documentary photo of Javanese rebana musicians in traditional lurik marching down the street'
    },
    idText: {
      title: 'Kirab Budaya 2026: Arak-Arakan Rebana',
      tag: 'DOKUMENTER BUDAYA',
      project: 'Foto Kirab Budaya 2026',
      role: 'Fotografer (Bukanofficial)',
      caption: 'Dokumentasi luar ruang penabuh rebana berpakaian lurik dan blangkon berjalan melintasi halaman masjid.',
      alt: 'Foto dokumenter siang hari rombongan penabuh rebana berpakaian tradisional lurik berjalan beriringan'
    }
  },
  {
    id: 'arc-c04-kirab-prayer',
    code: 'SC-04',
    category: 'culture',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '16:9 DOC',
    src: '/media/archive/arc-c04-kirab-prayer.webp',
    objectPosition: 'center 25%',
    en: {
      title: 'Kirab Budaya 2026: Prayer Chamber',
      tag: 'CULTURAL DOC',
      project: 'Foto Kirab Budaya 2026',
      role: 'Photographer (Bukanofficial)',
      caption: 'Ceremonial prayer frame shot through sheer white curtains capturing elders in batik, lurik, and peci beside flower offerings.',
      alt: 'Ceremonial documentary photo of Javanese elders praying together behind sheer white curtains'
    },
    idText: {
      title: 'Kirab Budaya 2026: Doa Bersama',
      tag: 'DOKUMENTER BUDAYA',
      project: 'Foto Kirab Budaya 2026',
      role: 'Fotografer (Bukanofficial)',
      caption: 'Bidikan menembus tirai putih tipis mengabadikan prosesi doa bersama para sesepuh dalam balutan batik dan lurik.',
      alt: 'Foto dokumenter prosesi doa bersama para sesepuh di balik tirai putih'
    }
  },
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
  {
    id: 'arc-c07-numinous-hydrant-bw',
    code: 'SC-07',
    category: 'culture',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '2:3 B&W',
    src: '/media/archive/arc-c07-numinous-hydrant-bw.webp',
    fit: 'contain',
    en: {
      title: 'Numinous Crew: Hydrant Monochrome',
      tag: 'B&W PORTRAIT',
      project: 'Numinous Crew Lookbook',
      role: 'Photographer (Bukanofficial)',
      caption: 'Vertical black-and-white street editorial portrait leaning beside a weathered metal hydrant box.',
      alt: 'Black and white vertical editorial portrait of a model leaning against a metal hydrant box'
    },
    idText: {
      title: 'Numinous Crew: Potret Hydrant Monokrom',
      tag: 'POTRET B&W',
      project: 'Lookbook Numinous Crew',
      role: 'Fotografer (Bukanofficial)',
      caption: 'Potret editorial jalanan hitam-putih vertikal bersandar di samping kotak hydrant logam bertekstur.',
      alt: 'Potret editorial vertikal hitam putih seorang model bersandar di kotak hydrant logam'
    }
  },

  // ==========================================================
  // 04. FILM, PODCAST & CREW BTS (1 video + 7 photos = 8)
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
    id: 'arc-k01-flow-ots-monitor',
    code: 'CR-01',
    category: 'crew',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '3:2 BTS',
    src: '/media/archive/arc-k01-flow-ots-monitor.webp',
    en: {
      title: 'Flow Media: Over-the-Shoulder Monitor',
      tag: 'CAMERA OPS',
      project: 'Flow Media Live Event',
      role: 'Camera Person (In Frame)',
      caption: 'Over-the-shoulder perspective past Izzul in comms headset checking talent framing inside the live viewfinder monitor.',
      alt: 'Over-the-shoulder photo past Izzul Fata looking at a live broadcast camera monitor facing the lit stage'
    },
    idText: {
      title: 'Flow Media: Sudut Monitor Kamera',
      tag: 'OPERASI KAMERA',
      project: 'Acara Live Flow Media',
      role: 'Camera Person (Dalam Frame)',
      caption: 'Sudut pandang dari belakang bahu Izzul saat mengecek framing narasumber di layar viewfinder kamera broadcast.',
      alt: 'Foto dari belakang bahu Izzul Fata memantau layar monitor kamera broadcast menghadap panggung'
    }
  },
  {
    id: 'arc-k02-flow-pedestal-front',
    code: 'CR-02',
    category: 'crew',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '3:2 BTS',
    src: '/media/archive/arc-k02-flow-pedestal-front.webp',
    objectPosition: 'center 25%',
    en: {
      title: 'Flow Media: Pedestal Operator Front',
      tag: 'IN PRODUCTION',
      project: 'Flow Media Live Event',
      role: 'Camera Person (In Frame)',
      caption: 'Front-angle frame capturing Izzul adjusting the Grass Valley studio camera controls and dolly position on the floor.',
      alt: 'Front-side photo of Izzul Fata operating a pedestal broadcast camera during a live event'
    },
    idText: {
      title: 'Flow Media: Operator Kamera Pedestal',
      tag: 'DI PRODUKSI',
      project: 'Acara Live Flow Media',
      role: 'Camera Person (Dalam Frame)',
      caption: 'Tangkapan depan saat Izzul mengatur kendali kamera pedestal Grass Valley di lantai produksi.',
      alt: 'Foto tampak depan-samping Izzul Fata mengoperasikan kamera pedestal broadcast saat acara live'
    }
  },
  {
    id: 'arc-k03-flow-crew-poster',
    code: 'CR-03',
    category: 'crew',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '4:5 POSTER',
    src: '/media/archive/arc-k03-flow-crew-poster.webp',
    fit: 'contain',
    en: {
      title: 'Flow Media: Crew Camera ID Poster',
      tag: 'CREW GRAPHIC',
      project: 'Flow Media Broadcast Crew',
      role: 'Camera Person (Izzulfata)',
      caption: 'Official crew identification graphic issued for Flow Media live broadcast operations listing Izzulfata Ahsan As Sidqy.',
      alt: 'Official Flow Media Crew Camera poster featuring Izzulfata Ahsan As Sidqy'
    },
    idText: {
      title: 'Flow Media: Poster Kru Kamera Resmi',
      tag: 'GRAFIS KRU',
      project: 'Kru Broadcast Flow Media',
      role: 'Camera Person (Izzulfata)',
      caption: 'Grafis identitas kru resmi produksi live broadcast Flow Media atas nama Izzulfata Ahsan As Sidqy.',
      alt: 'Poster resmi Flow Media Crew Camera menampilkan Izzulfata Ahsan As Sidqy'
    }
  },
  {
    id: 'arc-k04-aceone-desk',
    code: 'CR-04',
    category: 'crew',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '16:9 BTS',
    src: '/media/archive/arc-k04-aceone-desk.webp',
    objectPosition: 'center 25%',
    en: {
      title: 'Ace One Radio: Playback Workstation',
      tag: 'PLAYBACK OPS',
      project: 'Ace One Radio On Air',
      role: 'Playback Operator (In Frame)',
      caption: 'Tight workstation angle showing Izzul monitoring cues with studio headphones at the laptop playback desk.',
      alt: 'Close side photo of Izzul Fata wearing headphones at the Ace One Radio playback laptop'
    },
    idText: {
      title: 'Ace One Radio: Meja Playback',
      tag: 'OPERASI PLAYBACK',
      project: 'Siaran Ace One Radio',
      role: 'Operator Playback (Dalam Frame)',
      caption: 'Sudut dekat meja operator saat Izzul memantau cue audio dengan headphone di depan laptop playback.',
      alt: 'Foto samping dekat Izzul Fata memakai headphone di meja laptop playback Ace One Radio'
    }
  },
  {
    id: 'arc-k05-native-mixer-crew',
    code: 'CR-05',
    category: 'crew',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '3:4 BTS',
    src: '/media/archive/arc-k05-native-mixer-crew.webp',
    objectPosition: 'center 28%',
    en: {
      title: 'Native Radio: Audio Console & Crew',
      tag: 'CONTROL ROOM',
      project: 'Native Radio Live Broadcast',
      role: 'vMix & Crew Support (In Frame)',
      caption: 'Side control-room angle documenting the audio mixing desk, monitor line, and Matekstosi crew during live transmission.',
      alt: 'Vertical control-room photo of Izzul Fata and crew members operating the Native Radio audio mixer desk'
    },
    idText: {
      title: 'Native Radio: Konsol Audio & Kru',
      tag: 'RUANG KONTROL',
      project: 'Siaran Langsung Native Radio',
      role: 'Operator vMix & Kru (Dalam Frame)',
      caption: 'Sudut samping ruang kontrol menampilkan meja mixer audio dan koordinasi kru Matekstosi saat siaran langsung.',
      alt: 'Foto vertikal ruang kontrol Izzul Fata dan kru mengoperasikan konsol mixer Native Radio'
    }
  },
  {
    id: 'arc-k06-evio-studio-room',
    code: 'CR-06',
    category: 'crew',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '3:4 BTS',
    src: '/media/archive/arc-k06-evio-studio-room.webp',
    objectPosition: 'center 35%',
    en: {
      title: 'Evio Multimedia: Studio Rig Setup',
      tag: 'TRAINING OPS',
      project: 'Evio Multimedia Batch #4',
      role: 'vMix & Stream Operator',
      caption: 'Pre-broadcast training bay showing the Evio Multimedia backdrop, field camera rig, and cabling workstation.',
      alt: 'Vertical photo inside the Evio Multimedia studio room showing camera rigging and operator desk'
    },
    idText: {
      title: 'Evio Multimedia: Setup Rig Studio',
      tag: 'PERSIAPAN OPS',
      project: 'Evio Multimedia Batch #4',
      role: 'Operator vMix & Stream',
      caption: 'Suasana ruang latihan pra-siaran menampilkan papan Evio Multimedia, rig kamera lapangan, dan meja kabel.',
      alt: 'Foto vertikal di ruang studio Evio Multimedia menampilkan rig kamera dan meja operator'
    }
  },
  {
    id: 'arc-k07-higte-clapperboard',
    code: 'CR-07',
    category: 'crew',
    mediaType: 'photo',
    year: '2026',
    aspectLabel: '16:9 FILM SET',
    src: '/media/archive/arc-k07-higte-clapperboard.webp',
    en: {
      title: "How's It Going to End: Slate 14B",
      tag: 'CLAPPERBOARD',
      project: "Short Film: How's It Going to End",
      role: 'Assistant Camera',
      caption: 'On-set slate reading Roll 14, Scene B, Shot 1, Take 2 captured directly in front of the cinema camera matte box.',
      alt: 'Close-up photo of the clapperboard slate for Hows It Going to End held before a cinema camera rig'
    },
    idText: {
      title: "How's It Going to End: Slate 14B",
      tag: 'CLAPPERBOARD',
      project: "Film Pendek: How's It Going to End",
      role: 'Asisten Kamera',
      caption: 'Dokumentasi slate lokasi syuting untuk Roll 14 Scene B Shot 1 Take 2 tepat di depan matte box kamera.',
      alt: 'Foto dekat clapperboard film Hows It Going to End di depan rig kamera sinema'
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
