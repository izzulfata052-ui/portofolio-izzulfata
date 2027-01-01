import type { Locale } from '../i18n/translations';

export type ProductionSlug =
  | 'ace-one-radio'
  | 'evio-multimedia'
  | 'flow-media'
  | 'hows-it-going-to-end'
  | 'native-radio';

export const PRODUCTION_SLUGS: ProductionSlug[] = [
  'ace-one-radio',
  'evio-multimedia',
  'flow-media',
  'hows-it-going-to-end',
  'native-radio'
];

export function isProductionSlug(raw: string | null | undefined): raw is ProductionSlug {
  if (!raw) return false;
  return (PRODUCTION_SLUGS as string[]).includes(raw);
}

export interface ProductionLocalizedMeta {
  title: string;
  subtitle: string;
  role: string;
  location: string;
  summary: string;
  fieldNote: string;
  folderSource: string;
}

export interface ProductionVideoItem {
  id: string;
  code: string;
  duration: string;
  videoSrc: string;
  poster: string;
  width: number;
  height: number;
  vertical?: boolean;
  en: { title: string; tag: string; caption: string; alt: string };
  idText: { title: string; tag: string; caption: string; alt: string };
}

export interface ProductionPhotoItem {
  id: string;
  code: string;
  src: string;
  width: number;
  height: number;
  fit?: 'cover' | 'contain';
  objectPosition?: string;
  en: { title: string; tag: string; caption: string; alt: string };
  idText: { title: string; tag: string; caption: string; alt: string };
}

export interface ProductionProgramOutput {
  id: string;
  duration: string;
  embedUrl: string;
  driveUrl: string;
  poster: string;
  width: number;
  height: number;
  en: { title: string; tag: string; role: string; caption: string; alt: string };
  idText: { title: string; tag: string; role: string; caption: string; alt: string };
}

export interface ProductionPageData {
  slug: ProductionSlug;
  code: string;
  year: string;
  heroSrc: string;
  heroWidth: number;
  heroHeight: number;
  brandLogo?: { src: string; width: number; height: number; alt: string; surface?: 'dark' | 'paper' };
  drivePhotoUrl: string;
  driveVideoUrl?: string;
  gear: string[];
  en: ProductionLocalizedMeta;
  idText: ProductionLocalizedMeta;
  programOutput?: ProductionProgramOutput;
  videos: ProductionVideoItem[];
  photos: ProductionPhotoItem[];
}

export interface ProductionPageUiCopy {
  backToMonograph: string;
  directoryKicker: string;
  directoryHeading: string;
  directorySub: string;
  openPageLabel: string;
  statAssets: string;
  statPhotos: string;
  statVideos: string;
  statYear: string;
  switcherAria: string;
  fieldNoteLabel: string;
  videosHeading: string;
  videosSubSingle: string;
  videosSubMulti: string;
  photosHeading: string;
  photosSub: string;
  playVideo: string;
  closeVideo: string;
  prevProdLabel: string;
  nextProdLabel: string;
  photosUnit: string;
  videoSingular: string;
  videosUnit: string;
  photoOnlyLabel: string;
  closingHeading: string;
  closingBody: string;
  closingArchive: string;
  closingStudies: string;
  closingHome: string;
  closingCv: string;
  loadingLabel: string;
  folderLabel: string;
  drivePhotoBtn: string;
  driveVideoBtn: string;
  driveRootBtn: string;
  outputHeading: string;
  outputSub: string;
  watchFullLabel: string;
  openDriveFullLabel: string;
  outputBadgeLabel: string;
  outputUnit: string;
}

export const PRODUCTION_PAGE_COPY: Record<Locale, ProductionPageUiCopy> = {
  en: {
    backToMonograph: 'Back to Monograph',
    directoryKicker: 'Complete Behind-the-Scenes Folders',
    directoryHeading: 'Dedicated Production Pages',
    directorySub: 'Open any subfolder from SAYA DIBALIK LAYAR (PRODUKSIAN) as its own full page containing every photo and video asset from that production.',
    openPageLabel: 'Open Full Page',
    statAssets: 'Total Assets',
    statPhotos: 'Photos',
    statVideos: 'Videos',
    statYear: 'Year',
    switcherAria: 'Switch behind-the-scenes production page',
    fieldNoteLabel: 'Production Notes',
    videosHeading: 'Behind-the-Scenes Video',
    videosSubSingle: 'Full featured control-room capture trimmed from the 4K studio source with normalized audio.',
    videosSubMulti: 'Playable upright cuts converted directly from the Drive video folder with synced audio.',
    photosHeading: 'Complete Photo Set',
    photosSub: 'Every photo asset from this Drive folder. Select any frame for the uncropped Darkroom Lightbox.',
    playVideo: 'Play Video',
    closeVideo: 'Show Poster',
    prevProdLabel: 'Previous Production',
    nextProdLabel: 'Next Production',
    photosUnit: 'photos',
    videoSingular: 'video',
    videosUnit: 'videos',
    photoOnlyLabel: 'photo set',
    closingHeading: 'Continue Exploring the Portfolio',
    closingBody: 'Browse the 17 unique archive works (zero duplicates), read 4 production case studies, or return to the 12-board Monograph.',
    closingArchive: 'Open Full Archive (17 Works)',
    closingStudies: 'Read 4 Production Studies',
    closingHome: 'Back to Monograph',
    closingCv: 'Open 3-Track CV',
    loadingLabel: 'Loading Production Page...',
    folderLabel: 'Drive Folder',
    drivePhotoBtn: 'Open Photo Folder (Drive)',
    driveVideoBtn: 'Open Video Folder (Drive)',
    driveRootBtn: 'All Drive Folders',
    outputHeading: 'Full Program Output',
    outputSub: 'Watch the complete uncut broadcast stream or finished film directly from Google Drive before inspecting the behind-the-scenes assets below.',
    watchFullLabel: 'Watch Full Output',
    openDriveFullLabel: 'Open Full Video in Drive',
    outputBadgeLabel: 'FULL UNCUT',
    outputUnit: 'full output'
  },
  id: {
    backToMonograph: 'Kembali ke Monograf',
    directoryKicker: 'Folder Di Balik Layar Lengkap',
    directoryHeading: 'Halaman Khusus per Produksi',
    directorySub: 'Buka setiap subfolder dari SAYA DIBALIK LAYAR (PRODUKSIAN) sebagai satu halaman penuh berisi seluruh foto dan video dari produksi tersebut.',
    openPageLabel: 'Buka Halaman Penuh',
    statAssets: 'Total Aset',
    statPhotos: 'Foto',
    statVideos: 'Video',
    statYear: 'Tahun',
    switcherAria: 'Pindah halaman produksi di balik layar',
    fieldNoteLabel: 'Catatan Produksi',
    videosHeading: 'Video Di Balik Layar',
    videosSubSingle: 'Rekaman ruang kontrol unggulan yang dipotong dari sumber 4K studio dengan audio seimbang.',
    videosSubMulti: 'Seluruh klip video vertikal langsung dari folder Drive dengan orientasi tegak dan audio seimbang.',
    photosHeading: 'Galeri Foto Lengkap',
    photosSub: 'Seluruh aset foto dari folder Drive ini. Klik foto mana pun untuk tampilan penuh tanpa crop di Lightbox Darkroom.',
    playVideo: 'Putar Video',
    closeVideo: 'Tutup Video',
    prevProdLabel: 'Produksi Sebelumnya',
    nextProdLabel: 'Produksi Berikutnya',
    photosUnit: 'foto',
    videoSingular: 'video',
    videosUnit: 'video',
    photoOnlyLabel: 'khusus foto',
    closingHeading: 'Lanjutkan Menjelajahi Portofolio',
    closingBody: 'Lihat 17 karya arsip unik (tanpa duplikat), baca 4 studi produksi, atau kembali ke Monograf 12 board.',
    closingArchive: 'Buka Arsip Lengkap (17 Karya)',
    closingStudies: 'Baca 4 Studi Produksi',
    closingHome: 'Kembali ke Monograf',
    closingCv: 'Buka CV 3 Jalur',
    loadingLabel: 'Memuat Halaman Produksi...',
    folderLabel: 'Folder Drive',
    drivePhotoBtn: 'Buka Folder Foto (Drive)',
    driveVideoBtn: 'Buka Folder Video (Drive)',
    driveRootBtn: 'Semua Folder Drive',
    outputHeading: 'Hasil Tayangan Penuh',
    outputSub: 'Tonton hasil siaran langsung atau film utuh tanpa potongan langsung dari Google Drive sebelum menelusuri dokumentasi di balik layar di bawah.',
    watchFullLabel: 'Tonton Tayangan Penuh',
    openDriveFullLabel: 'Buka Video Penuh di Drive',
    outputBadgeLabel: 'FULL UTUH',
    outputUnit: 'tayangan penuh'
  }
};

export const PRODUCTION_PAGES: ProductionPageData[] = [
  // ==========================================================
  // 01. ACE ONE RADIO (9 photos + 1 video = 10 assets)
  // ==========================================================
  {
    slug: 'ace-one-radio',
    code: '01',
    year: '2026',
    heroSrc: '/media/productions/ace-one-radio/02-dscf1953-izzul-playback.webp',
    heroWidth: 1400,
    heroHeight: 788,
    brandLogo: {
      src: '/media/logos/brands/ace-one-radio.webp',
      width: 560,
      height: 310,
      alt: 'Ace One Radio'
    },
    drivePhotoUrl: 'https://drive.google.com/drive/folders/1QGIDiEespkZLEoFUQi-CULYX5tJShTH-',
    driveVideoUrl: 'https://drive.google.com/drive/folders/1Fhn-sj0ESJ44XnAjv2sJkirXT6LyboDA',
    gear: ['Playback Laptop', 'Studio Headphones', 'Radio Broadcast Rack', 'Comms Headset', 'Cue Sheet & Rundown'],
    en: {
      title: 'Ace One Radio',
      subtitle: 'Live Studio Playback Operations & On-Air Desk',
      role: 'Playback Operator (VT, Bumper & Audio Cueing)',
      location: 'STMM MMTC Yogyakarta',
      summary: 'Complete behind-the-scenes documentation from Ace One Radio broadcast sessions, capturing playback laptop cueing, headset audio checks, crew coordination, and the official crew poster.',
      fieldNote: 'Focused on tight audio cues, smooth bumper/stinger timing, and clear handoffs with the studio director and console team during live radio runs.',
      folderSource: 'SAYA DIBALIK LAYAR / ACE ONE RADIO'
    },
    idText: {
      title: 'Ace One Radio',
      subtitle: 'Operasi Playback Studio & Meja Siaran On-Air',
      role: 'Operator Playback (Cueing VT, Bumper & Audio)',
      location: 'STMM MMTC Yogyakarta',
      summary: 'Dokumentasi lengkap di balik layar produksi siaran Ace One Radio, mencakup pengoperasian laptop playback, cek audio lewat headset, koordinasi kru, serta poster kru resmi.',
      fieldNote: 'Fokus pada ketepatan waktu cue audio, transisi bumper dan stinger yang rapi, serta komunikasi cepat bersama pengarah acara di ruang kontrol.',
      folderSource: 'SAYA DIBALIK LAYAR / ACE ONE RADIO'
    },
    programOutput: {
      id: 'ace-out-kismis',
      duration: '20:55 FULL',
      embedUrl: 'https://drive.google.com/file/d/1xv2WzEymSEC2mEm5VZWgSa7cIjJtPuJ1/preview',
      driveUrl: 'https://drive.google.com/file/d/1xv2WzEymSEC2mEm5VZWgSa7cIjJtPuJ1/view',
      poster: '/media/productions/ace-one-radio/output-kismis-poster.webp',
      width: 1280,
      height: 720,
      en: {
        title: 'Drama Radio "KISMIS": Episode Bagandang Nyiru',
        tag: 'AUDIO DRAMA · FULL',
        role: 'Playback Operator (VT, Bumper & Audio Cueing)',
        caption: 'Complete 20:55 joint practice broadcast (Manaprodsi x Matekstosi) served straight from KARYA YANG SAYA HASILKAN / VIDEO with no cuts.',
        alt: 'Moonlit road visual scene with audio spectrum from Drama Radio KISMIS Episode Bagandang Nyiru'
      },
      idText: {
        title: 'Drama Radio "KISMIS": Episode Bagandang Nyiru',
        tag: 'DRAMA RADIO · FULL',
        role: 'Operator Playback (Cueing VT, Bumper & Audio)',
        caption: 'Tayangan penuh 20:55 praktik gabungan Manaprodsi x Matekstosi langsung dari folder KARYA YANG SAYA HASILKAN / VIDEO tanpa potongan.',
        alt: 'Adegan visual jalan diterangi lentera dengan spektrum audio dari Drama Radio KISMIS Episode Bagandang Nyiru'
      }
    },
    videos: [
      {
        id: 'ace-v01',
        code: 'V-01',
        duration: '0:28',
        videoSrc: '/media/reels/bts-aceone-playback-ops.mp4',
        poster: '/media/productions/ace-one-radio/v01-playback-ops.webp',
        width: 960,
        height: 540,
        en: {
          title: 'Live Playback Operations (4K Source Cut)',
          tag: 'CONTROL ROOM CUT',
          caption: 'Two continuous moments trimmed from the 147-second DCI 4K session (DSCF2389.MOV) showing Izzul cueing playback alongside director briefing and headset audio monitoring.',
          alt: 'Ace One Radio control room video showing Izzulfata operating the playback laptop with crew briefing'
        },
        idText: {
          title: 'Operasi Playback Live (Potongan Sumber 4K)',
          tag: 'CUPLIKAN KONTROL',
          caption: 'Dua segmen aktif dari rekaman DCI 4K berdurasi 147 detik (DSCF2389.MOV) saat Izzul menjalankan cueing laptop playback bersama pengarahan sutradara dan cek audio headset.',
          alt: 'Video ruang kontrol Ace One Radio menampilkan Izzulfata mengoperasikan laptop playback bersama kru'
        }
      }
    ],
    photos: [
      {
        id: 'ace-p01',
        code: '01',
        src: '/media/productions/ace-one-radio/01-dscf1909-playback-ots.webp',
        width: 1400,
        height: 788,
        en: {
          title: 'Over-the-Shoulder Cueing Desk',
          tag: 'PLAYBACK DESK',
          caption: 'View past the operator headset onto active broadcast playback software and printed rundown notes.',
          alt: 'Over-the-shoulder view of the Ace One Radio playback laptop interface and printed rundown'
        },
        idText: {
          title: 'Sudut Belakang Meja Cueing',
          tag: 'MEJA PLAYBACK',
          caption: 'Tampilan dari belakang headset operator menuju software playback aktif dan catatan rundown cetak.',
          alt: 'Foto dari belakang bahu memperlihatkan antarmuka laptop playback Ace One Radio dan rundown cetak'
        }
      },
      {
        id: 'ace-p02',
        code: '02',
        src: '/media/productions/ace-one-radio/02-dscf1953-izzul-playback.webp',
        width: 1400,
        height: 788,
        objectPosition: 'center 25%',
        en: {
          title: 'Izzul at the Playback Laptop',
          tag: 'IN FRAME',
          caption: 'Izzul wearing Matekstosi uniform and studio headphones preparing live audio cues.',
          alt: 'Izzulfata wearing studio headphones operating the Ace One Radio playback laptop'
        },
        idText: {
          title: 'Izzul di Meja Laptop Playback',
          tag: 'DALAM FRAME',
          caption: 'Izzul berseragam Matekstosi mengenakan headphone studio saat menyiapkan cue audio siaran.',
          alt: 'Izzulfata memakai headphone studio saat mengoperasikan laptop playback Ace One Radio'
        }
      },
      {
        id: 'ace-p03',
        code: '03',
        src: '/media/productions/ace-one-radio/03-dscf2054-console-crew.webp',
        width: 1400,
        height: 788,
        objectPosition: 'center 24%',
        en: {
          title: 'Control Room Console Coordination',
          tag: 'CREW BRIEF',
          caption: 'Broadcast crew reviewing audio levels and program transitions between segments.',
          alt: 'Ace One Radio crew members smiling and coordinating at the studio audio console'
        },
        idText: {
          title: 'Koordinasi Kru di Konsol Audio',
          tag: 'KOORDINASI',
          caption: 'Kru siaran memeriksa level audio dan alur perpindahan segmen di ruang kontrol.',
          alt: 'Kru Ace One Radio berkoordinasi di meja konsol audio ruang kontrol'
        }
      },
      {
        id: 'ace-p04',
        code: '04',
        src: '/media/productions/ace-one-radio/04-dscf2056-desk-trio.webp',
        width: 1400,
        height: 788,
        objectPosition: 'center 25%',
        en: {
          title: 'Audio & Playback Trio Lineup',
          tag: 'ON AIR OPS',
          caption: 'Three control-room operators monitoring live studio hardware and playback cues.',
          alt: 'Three Ace One Radio operators wearing headsets monitoring broadcast hardware at the desk'
        },
        idText: {
          title: 'Tiga Operator Meja Siaran',
          tag: 'OPERASI ON AIR',
          caption: 'Tiga operator ruang kontrol memantau perangkat keras siaran dan antrean playback.',
          alt: 'Tiga operator Ace One Radio mengenakan headset memantau perangkat siaran'
        }
      },
      {
        id: 'ace-p05',
        code: '05',
        src: '/media/productions/ace-one-radio/05-dscf2149-operators-focus.webp',
        width: 1400,
        height: 788,
        objectPosition: 'center 22%',
        en: {
          title: 'Live Segment Focus',
          tag: 'IN FRAME',
          caption: 'Close frame of Izzul and co-operator tracking incoming cues during an active broadcast block.',
          alt: 'Close frame of Izzulfata and a colleague focused on the Ace One Radio playback desk'
        },
        idText: {
          title: 'Fokus Segmen Siaran Langsung',
          tag: 'DALAM FRAME',
          caption: 'Tangkapan dekat Izzul bersama rekan operator memantau antrean cue saat blok siaran berlangsung.',
          alt: 'Foto dekat Izzulfata dan rekan operator fokus pada meja playback Ace One Radio'
        }
      },
      {
        id: 'ace-p06',
        code: '06',
        src: '/media/productions/ace-one-radio/06-dscf2150-rack-desk.webp',
        width: 1400,
        height: 788,
        objectPosition: 'center 22%',
        en: {
          title: 'Equipment Rack & Control Bay',
          tag: 'STUDIO RACK',
          caption: 'Wide desk perspective highlighting the broadcast rack behind the playback operators.',
          alt: 'Ace One Radio operators seated in front of the studio broadcast equipment rack'
        },
        idText: {
          title: 'Rak Perangkat & Meja Kontrol',
          tag: 'RAK STUDIO',
          caption: 'Perspektif lebar meja operator dengan latar rak perangkat broadcast studio.',
          alt: 'Operator Ace One Radio duduk di depan rak perangkat broadcast studio'
        }
      },
      {
        id: 'ace-p07',
        code: '07',
        src: '/media/productions/ace-one-radio/07-dscf2176-studio-wrap.webp',
        width: 1400,
        height: 788,
        objectPosition: 'center 25%',
        en: {
          title: 'Post-Broadcast Studio Debrief',
          tag: 'CREW WRAP',
          caption: 'Matekstosi crew celebrating and debriefing inside the radio control room after broadcast sign-off.',
          alt: 'Ace One Radio crew laughing and debriefing inside the broadcast control room after wrap'
        },
        idText: {
          title: 'Evaluasi Kru Usai Siaran',
          tag: 'WRAP KRU',
          caption: 'Suasana evaluasi santai kru Matekstosi di ruang kontrol setelah siaran selesai.',
          alt: 'Kru Ace One Radio berdiskusi dan tertawa di ruang kontrol setelah siaran selesai'
        }
      },
      {
        id: 'ace-p08',
        code: '08',
        src: '/media/productions/ace-one-radio/08-izzul-playback-poster.webp',
        width: 1120,
        height: 1400,
        fit: 'contain',
        en: {
          title: 'Official Playback Crew Poster',
          tag: 'CREW POSTER',
          caption: 'Ace One Radio identity poster crediting Izzulfata Ahsan As Sidqy as Playback Operator.',
          alt: 'Official Ace One Radio Playback poster featuring Izzulfata Ahsan As Sidqy'
        },
        idText: {
          title: 'Poster Resmi Kru Playback',
          tag: 'POSTER KRU',
          caption: 'Poster identitas resmi Ace One Radio untuk Izzulfata Ahsan As Sidqy sebagai Operator Playback.',
          alt: 'Poster resmi Playback Ace One Radio menampilkan Izzulfata Ahsan As Sidqy'
        }
      },
      {
        id: 'ace-p09',
        code: '09',
        src: '/media/productions/ace-one-radio/09-wa0074-studio-wrap-group.webp',
        width: 1400,
        height: 788,
        objectPosition: 'center 35%',
        en: {
          title: 'Acoustic Room Post-Show Crew',
          tag: 'CREW WRAP',
          caption: 'Wide group wrap photograph gathering the Ace One Radio broadcast crew inside the acoustic studio room.',
          alt: 'Wide group wrap photo of the full Ace One Radio crew seated and standing inside the acoustic studio'
        },
        idText: {
          title: 'Foto Wrap Seluruh Kru Studio',
          tag: 'WRAP KRU',
          caption: 'Foto penutupan bersama seluruh kru produksi Ace One Radio di dalam ruang studio akustik.',
          alt: 'Foto grup lebar seluruh kru Ace One Radio setelah siaran di ruang akustik'
        }
      }
    ]
  },

  // ==========================================================
  // 02. EVIO MULTIMEDIA (10 photos + 5 videos = 15 assets)
  // ==========================================================
  {
    slug: 'evio-multimedia',
    code: '02',
    year: '2026',
    heroSrc: '/media/productions/evio-multimedia/01-img2589-simulation-hall.webp',
    heroWidth: 1400,
    heroHeight: 788,
    brandLogo: {
      src: '/media/logos/brands/evio-multimedia-dark.webp',
      width: 560,
      height: 225,
      alt: 'Evio Multimedia',
      surface: 'paper'
    },
    drivePhotoUrl: 'https://drive.google.com/drive/folders/1nDH0CGSxWS5X62FHTAOhCjgR9j0XreoB',
    driveVideoUrl: 'https://drive.google.com/drive/folders/1TODPbUwO9bG2oDWMm3scwn1dWxQgw0tM',
    gear: ['vMix Live Switcher', 'Hollyland Wireless Comms', 'Sony HD Camcorder', 'Quad Multiview', 'RTMP / SRT Stream'],
    en: {
      title: 'Evio Multimedia',
      subtitle: 'Batch #4 Training, Multi-Cam Switching & Live Production',
      role: 'vMix Operator & Stream Operator',
      location: 'Evio Multimedia Studio, Yogyakarta',
      summary: 'All 15 behind-the-scenes assets from Evio Multimedia Batch #4 training and simulation broadcasts, pairing 10 field/control-room photos (including the stitched 4K simulation hall wide shot) with 5 upright video clips.',
      fieldNote: 'Covered live switching desks, multi-view monitoring, camera rigging, cabling discipline, and live stream verification during full-scale hall simulations.',
      folderSource: 'SAYA DIBALIK LAYAR / EVIO MULTIMEDIA'
    },
    idText: {
      title: 'Evio Multimedia',
      subtitle: 'Training Batch #4, Switching Multi-Kamera & Produksi Live',
      role: 'Operator vMix & Operator Stream',
      location: 'Studio Evio Multimedia, Yogyakarta',
      summary: 'Seluruh 15 aset di balik layar pelatihan dan simulasi siaran Evio Multimedia Batch #4, memadukan 10 foto lapangan/ruang kontrol (termasuk foto lebar aula simulasi 4K) dengan 5 video vertikal.',
      fieldNote: 'Meliputi operasi meja switcher, pantauan multiview, rigging kamera, kerapian kabel, dan verifikasi siaran langsung dalam simulasi produksi skala penuh.',
      folderSource: 'SAYA DIBALIK LAYAR / EVIO MULTIMEDIA'
    },
    programOutput: {
      id: 'evio-out-simpro',
      duration: 'FULL STREAM',
      embedUrl: 'https://drive.google.com/file/d/1lQgRouk71DUlgsyud2N5EdG55MshysT8/preview',
      driveUrl: 'https://drive.google.com/file/d/1lQgRouk71DUlgsyud2N5EdG55MshysT8/view',
      poster: '/media/productions/evio-multimedia/01-img2589-simulation-hall.webp',
      width: 1400,
      height: 788,
      en: {
        title: 'SIMPRO Evio Multimedia Batch #4 (Kelompok B)',
        tag: 'LIVESTREAM · FULL',
        role: 'vMix Operator & Stream Operator',
        caption: 'Complete uncut livestream output recorded during the Evio Multimedia Batch #4 simulation production (1.01 GB master stored on Google Drive).',
        alt: 'Wide simulation hall production view from Evio Multimedia Batch 4 livestream setup'
      },
      idText: {
        title: 'SIMPRO Evio Multimedia Batch #4 (Kelompok B)',
        tag: 'LIVESTREAM · FULL',
        role: 'Operator vMix & Operator Stream',
        caption: 'Hasil siaran langsung penuh tanpa potongan dari simulasi produksi Evio Multimedia Batch #4 (master 1,01 GB di Google Drive).',
        alt: 'Foto lebar aula simulasi produksi siaran langsung Evio Multimedia Batch 4'
      }
    },
    videos: [
      {
        id: 'evio-v01',
        code: 'V-01',
        duration: '0:08',
        videoSrc: '/media/reels/bts-evio-01-switcher.mp4',
        poster: '/media/productions/evio-multimedia/v01-switcher.webp',
        width: 540,
        height: 960,
        vertical: true,
        en: {
          title: 'vMix Switcher Desk (IMG_2523)',
          tag: 'SWITCHER BTS',
          caption: 'Close vertical clip of Izzul checking preview cuts and headset comms at the vMix switching desk.',
          alt: 'Vertical video of Izzulfata operating the vMix switcher desk during Evio Multimedia training'
        },
        idText: {
          title: 'Meja Switcher vMix (IMG_2523)',
          tag: 'BTS SWITCHER',
          caption: 'Klip vertikal dekat saat Izzul memeriksa preview kamera dan intercom di meja switcher vMix.',
          alt: 'Video vertikal Izzulfata mengoperasikan meja switcher vMix saat latihan Evio Multimedia'
        }
      },
      {
        id: 'evio-v02',
        code: 'V-02',
        duration: '0:10',
        videoSrc: '/media/reels/bts-evio-02-multiview.mp4',
        poster: '/media/productions/evio-multimedia/v02-multiview.webp',
        width: 540,
        height: 960,
        vertical: true,
        en: {
          title: 'Quad Multiview Monitoring (IMG_2524)',
          tag: 'MULTIVIEW BTS',
          caption: 'Side-profile recording tracking multi-camera tiles across stacked broadcast displays.',
          alt: 'Vertical video of Izzulfata monitoring stacked quad multiview screens at Evio Multimedia'
        },
        idText: {
          title: 'Pemantauan Quad Multiview (IMG_2524)',
          tag: 'BTS MULTIVIEW',
          caption: 'Rekaman samping saat memantau tampilan multi-kamera pada susunan monitor siaran.',
          alt: 'Video vertikal Izzulfata memantau susunan monitor multiview di Evio Multimedia'
        }
      },
      {
        id: 'evio-v03',
        code: 'V-03',
        duration: '0:06',
        videoSrc: '/media/reels/bts-evio-03-workstation.mp4',
        poster: '/media/productions/evio-multimedia/v03-workstation.webp',
        width: 540,
        height: 960,
        vertical: true,
        en: {
          title: 'Dark Workstation Ops (IMG_2535)',
          tag: 'WORKSTATION',
          caption: 'Front view of Izzul managing graphics and stream checks inside the darkened booth.',
          alt: 'Vertical video of Izzulfata working at a darkened broadcast workstation inside Evio Multimedia'
        },
        idText: {
          title: 'Operasi Workstation Gelap (IMG_2535)',
          tag: 'WORKSTATION',
          caption: 'Tampak depan Izzul menjalankan grafis dan cek stream di ruang kontrol redup.',
          alt: 'Video vertikal Izzulfata bekerja di workstation siaran ruang gelap Evio Multimedia'
        }
      },
      {
        id: 'evio-v04',
        code: 'V-04',
        duration: '0:08',
        videoSrc: '/media/reels/bts-evio-04-stagehall.mp4',
        poster: '/media/productions/evio-multimedia/v04-stagehall.webp',
        width: 540,
        height: 960,
        vertical: true,
        en: {
          title: 'Live Simulation Hall Floor (IMG_3270)',
          tag: 'FLOOR OPS',
          caption: 'Wide hall check capturing stage lighting cues, crew coordination, and camera blocking.',
          alt: 'Vertical video showing the full Evio Multimedia live simulation stage hall and production crew'
        },
        idText: {
          title: 'Lantai Aula Simulasi Live (IMG_3270)',
          tag: 'FLOOR OPS',
          caption: 'Pantauan aula simulasi memperlihatkan tata cahaya panggung, koordinasi kru, dan posisi kamera.',
          alt: 'Video vertikal aula simulasi produksi langsung Evio Multimedia lengkap dengan kru'
        }
      },
      {
        id: 'evio-v05',
        code: 'V-05',
        duration: '0:11',
        videoSrc: '/media/reels/bts-evio-05-audio-bus.mp4',
        poster: '/media/productions/evio-multimedia/v05-audio-bus.webp',
        width: 540,
        height: 960,
        vertical: true,
        en: {
          title: 'Digital Audio Bus & Meters',
          tag: 'AUDIO BUS',
          caption: 'Eleven-second vMix audio mixer check tracking stereo meters, DeckLink input buses, and master faders during Evio Multimedia training.',
          alt: 'Vertical video tracking live vMix digital audio meters and broadcast bus faders during Evio Multimedia training'
        },
        idText: {
          title: 'Meter Bus Audio Digital',
          tag: 'BUS AUDIO',
          caption: 'Rekaman 11 detik memantau level meter stereo vMix, jalur DeckLink, dan fader master saat sesi training Evio Multimedia.',
          alt: 'Video vertikal memantau meter audio digital vMix dan fader bus saat training Evio Multimedia'
        }
      }
    ],
    photos: [
      {
        id: 'evio-p01',
        code: '01',
        src: '/media/productions/evio-multimedia/01-img2589-simulation-hall.webp',
        width: 1400,
        height: 788,
        en: {
          title: 'Simulation Broadcast Hall (4K HEIC)',
          tag: 'WIDE STAGE',
          caption: 'Wide stitched frame (from 40 HEIC tiles) showing the full Evio Multimedia training stage, home band, lighting truss, and dual cameras.',
          alt: 'Wide photo of the Evio Multimedia training simulation hall with home band stage, lighting truss, and multi-cam crew'
        },
        idText: {
          title: 'Aula Simulasi Siaran (HEIC 4K)',
          tag: 'PANGGUNG LEBAR',
          caption: 'Foto lebar hasil penggabungan 40 tile HEIC menampilkan panggung pelatihan Evio Multimedia, home band, truss lampu, dan kru multi-kamera.',
          alt: 'Foto lebar aula simulasi pelatihan Evio Multimedia dengan panggung home band, truss lampu, dan kru multi-kamera'
        }
      },
      {
        id: 'evio-p02',
        code: '02',
        src: '/media/productions/evio-multimedia/02-img2535-workstation.webp',
        width: 787,
        height: 1400,
        fit: 'contain',
        en: {
          title: 'Dark Booth Workstation',
          tag: 'IN FRAME',
          caption: 'Izzul focused on live production cues inside the low-light monitoring room.',
          alt: 'Vertical portrait of Izzulfata working at a broadcast desk inside a dark control room'
        },
        idText: {
          title: 'Meja Kontrol Ruang Gelap',
          tag: 'DALAM FRAME',
          caption: 'Izzul fokus memantau cue produksi di dalam ruang kontrol minim cahaya.',
          alt: 'Foto vertikal Izzulfata bekerja di meja kontrol ruang gelap Evio Multimedia'
        }
      },
      {
        id: 'evio-p03',
        code: '03',
        src: '/media/productions/evio-multimedia/03-evio-vmix-overlay.webp',
        width: 1050,
        height: 1400,
        objectPosition: 'center 38%',
        en: {
          title: 'vMix Overlay Template Setup',
          tag: 'VMIX GFX',
          caption: 'Wall monitor displaying lower-third and split-box broadcast graphic templates during training.',
          alt: 'Wall monitor under the Evio Multimedia logo showing vMix overlay templates'
        },
        idText: {
          title: 'Setup Template Overlay vMix',
          tag: 'GRAFIS VMIX',
          caption: 'Monitor dinding menampilkan template grafis lower-third dan split-box saat sesi pelatihan.',
          alt: 'Monitor dinding di bawah logo Evio Multimedia menampilkan template overlay vMix'
        }
      },
      {
        id: 'evio-p04',
        code: '04',
        src: '/media/productions/evio-multimedia/04-evio-vmix-multiview.webp',
        width: 1050,
        height: 1400,
        objectPosition: 'center 38%',
        en: {
          title: 'vMix Input Matrix Test',
          tag: 'INPUT CHECK',
          caption: 'Testing multi-layer vMix scenes, slides, and video inserts on the studio wall display.',
          alt: 'Monitor displaying a multi-layer vMix input matrix at Evio Multimedia'
        },
        idText: {
          title: 'Uji Matriks Input vMix',
          tag: 'CEK INPUT',
          caption: 'Pengujian susunan scene multi-layer vMix, slide, dan insert video pada layar studio.',
          alt: 'Monitor menampilkan matriks input multi-layer vMix di Evio Multimedia'
        }
      },
      {
        id: 'evio-p05',
        code: '05',
        src: '/media/productions/evio-multimedia/05-evio-desk-cabling.webp',
        width: 1050,
        height: 1400,
        objectPosition: 'center 42%',
        en: {
          title: 'Signal Cabling & Test Call',
          tag: 'SIGNAL PREP',
          caption: 'Pre-stream table showing HDMI capture lines, power strips, and remote video feed testing.',
          alt: 'Broadcast training table with signal cables and dual test feeds on the Evio Multimedia display'
        },
        idText: {
          title: 'Kabel Sinyal & Uji Koneksi',
          tag: 'PERSIAPAN SINYAL',
          caption: 'Meja pra-siaran memperlihatkan jalur capture HDMI, distribusi daya, dan uji feed video jarak jauh.',
          alt: 'Meja pelatihan broadcast dengan kabel sinyal dan uji feed ganda di layar Evio Multimedia'
        }
      },
      {
        id: 'evio-p06',
        code: '06',
        src: '/media/productions/evio-multimedia/06-evio-studio-floor.webp',
        width: 1050,
        height: 1400,
        objectPosition: 'center 35%',
        en: {
          title: 'Training Studio Rig Bay',
          tag: 'STUDIO RIG',
          caption: 'Compact training desk pairing an on-tripod camcorder with live whiteboard planning.',
          alt: 'Inside the Evio Multimedia training room showing a rigged camcorder and operator desk'
        },
        idText: {
          title: 'Area Rig Studio Pelatihan',
          tag: 'RIG STUDIO',
          caption: 'Meja latihan ringkas memadukan camcorder di tripod dengan catatan teknis di papan layar.',
          alt: 'Suasana ruang pelatihan Evio Multimedia menampilkan rig camcorder dan meja operator'
        }
      },
      {
        id: 'evio-p07',
        code: '07',
        src: '/media/productions/evio-multimedia/07-evio-sony-camcorder.webp',
        width: 1050,
        height: 1400,
        objectPosition: 'center 42%',
        en: {
          title: 'Sony HD Broadcast Camcorder',
          tag: 'CAMERA GEAR',
          caption: 'Handheld inspection of the labeled Evio Sony HD camcorder prior to tripod mounting.',
          alt: 'Close-up photo of an Evio Multimedia Sony HD broadcast camcorder held before setup'
        },
        idText: {
          title: 'Camcorder Broadcast Sony HD',
          tag: 'UNIT KAMERA',
          caption: 'Pemeriksaan fisik unit camcorder Sony HD berlabel Evio sebelum dipasang ke tripod.',
          alt: 'Foto dekat camcorder broadcast Sony HD milik Evio Multimedia sebelum pemasangan'
        }
      },
      {
        id: 'evio-p08',
        code: '08',
        src: '/media/productions/evio-multimedia/08-evio-vmix-hollyland.webp',
        width: 1050,
        height: 1400,
        objectPosition: 'center 42%',
        en: {
          title: 'vMix & Hollyland Monitor Stack',
          tag: 'LIVE RACK',
          caption: 'Active program stack combining vMix outputs, audio meters, and Hollyland wireless views.',
          alt: 'Stacked live monitors displaying vMix outputs and Hollyland wireless feeds'
        },
        idText: {
          title: 'Tumpukan Monitor vMix & Hollyland',
          tag: 'RAK LIVE',
          caption: 'Susunan layar program aktif memadukan output vMix, meter audio, dan umpan nirkabel Hollyland.',
          alt: 'Susunan monitor live menampilkan output vMix dan feed nirkabel Hollyland'
        }
      },
      {
        id: 'evio-p09',
        code: '09',
        src: '/media/productions/evio-multimedia/09-evio-field-cam.webp',
        width: 1050,
        height: 1400,
        objectPosition: 'center 42%',
        en: {
          title: 'Field Event Camera Position',
          tag: 'FIELD OPS',
          caption: 'On-location camcorder framing an indoor ceremony stage with live flip-out preview.',
          alt: 'Field broadcast camcorder mounted on a fluid head framing an indoor event stage'
        },
        idText: {
          title: 'Posisi Kamera Liputan Lapangan',
          tag: 'OPS LAPANGAN',
          caption: 'Camcorder lapangan pada fluid head membidik panggung acara indoor lewat monitor lipat.',
          alt: 'Camcorder broadcast di atas tripod membidik panggung acara indoor'
        }
      },
      {
        id: 'evio-p10',
        code: '10',
        src: '/media/productions/evio-multimedia/10-evio-crew-shift.webp',
        width: 1050,
        height: 1400,
        objectPosition: 'center 32%',
        en: {
          title: 'Control Room Shift Crew',
          tag: 'IN FRAME',
          caption: 'Team check-in inside the live broadcast booth with Izzul in the foreground wearing comms headset.',
          alt: 'Control room crew portrait with Izzulfata wearing a comms headset in the foreground'
        },
        idText: {
          title: 'Kru Shift Ruang Kontrol',
          tag: 'DALAM FRAME',
          caption: 'Momen bersama kru di ruang siaran dengan Izzul di depan mengenakan headset intercom.',
          alt: 'Foto kru ruang kontrol dengan Izzulfata mengenakan headset intercom di latar depan'
        }
      }
    ]
  },

  // ==========================================================
  // 03. FLOW MEDIA (8 photos, 0 videos = 8 assets)
  // ==========================================================
  {
    slug: 'flow-media',
    code: '03',
    year: '2026',
    heroSrc: '/media/productions/flow-media/01-dsc01491-pedestal-silhouette.webp',
    heroWidth: 1400,
    heroHeight: 933,
    brandLogo: {
      src: '/media/logos/brands/flow-media-light.webp',
      width: 560,
      height: 196,
      alt: 'Flow Media'
    },
    drivePhotoUrl: 'https://drive.google.com/drive/folders/1zQkoOlmSUKgxCsiKyIYMErjUPXhhSF-F',
    gear: ['Grass Valley Pedestal Cam', 'Teleprompter / Viewfinder', 'Intercom Headset', 'Studio Lighting Grid'],
    en: {
      title: 'Flow Media',
      subtitle: 'Multi-Cam Pedestal Camera Coverage & Studio Set',
      role: 'Camera Person (Grass Valley Pedestal)',
      location: 'STMM MMTC Studio, Yogyakarta',
      summary: 'All 8 still frames documenting Flow Media live multi-camera production, from backlit pedestal silhouettes and over-the-shoulder viewfinder shots to full cast/crew wrap and the official Crew Camera poster.',
      fieldNote: 'Photo-only production folder. Maintained smooth dolly/pedestal framing and steady headroom under studio cues communicated over headset.',
      folderSource: 'SAYA DIBALIK LAYAR / FL0W MEDIA'
    },
    idText: {
      title: 'Flow Media',
      subtitle: 'Liputan Kamera Pedestal Multi-Cam & Set Studio',
      role: 'Camera Person (Pedestal Grass Valley)',
      location: 'Studio STMM MMTC, Yogyakarta',
      summary: 'Seluruh 8 foto dokumentasi produksi multi-kamera Flow Media, mulai dari siluet operator kamera pedestal dan sudut viewfinder hingga foto kru lengkap serta poster resmi Crew Camera.',
      fieldNote: 'Folder khusus foto (tanpa video). Menjaga framing pedestal tetap halus dan headroom stabil mengikuti arahan director lewat headset intercom.',
      folderSource: 'SAYA DIBALIK LAYAR / FL0W MEDIA'
    },
    programOutput: {
      id: 'flow-out-onair',
      duration: 'FULL STREAM',
      embedUrl: 'https://drive.google.com/file/d/1wdHTa09Yqn9qfONiamMKQPPQkB5ET_RC/preview',
      driveUrl: 'https://drive.google.com/file/d/1wdHTa09Yqn9qfONiamMKQPPQkB5ET_RC/view',
      poster: '/media/productions/flow-media/06-dsc01527-stage-drama.webp',
      width: 1400,
      height: 933,
      en: {
        title: 'ON AIR Flow Media: TKP - Tawa Kejadian Perkara',
        tag: 'ON AIR · FULL',
        role: 'Camera Person (Grass Valley Pedestal)',
        caption: 'Full uncut broadcast recording from the joint practice ON AIR Flow Media (Manaprodsi x Matekstosi 2), 1.63 GB master on Google Drive.',
        alt: 'Live studio comedy drama stage set during ON AIR Flow Media broadcast production'
      },
      idText: {
        title: 'ON AIR Flow Media: TKP - Tawa Kejadian Perkara',
        tag: 'ON AIR · FULL',
        role: 'Camera Person (Pedestal Grass Valley)',
        caption: 'Rekaman penuh tanpa potongan dari praktik gabungan ON AIR Flow Media (Manaprodsi x Matekstosi 2), master 1,63 GB di Google Drive.',
        alt: 'Panggung drama komedi studio saat siaran langsung ON AIR Flow Media'
      }
    },
    videos: [],
    photos: [
      {
        id: 'flow-p01',
        code: '01',
        src: '/media/productions/flow-media/01-dsc01491-pedestal-silhouette.webp',
        width: 1400,
        height: 933,
        objectPosition: 'center 25%',
        en: {
          title: 'Pedestal Camera Silhouette',
          tag: 'IN FRAME',
          caption: 'Side silhouette of Izzul operating the studio broadcast camera facing the lit stage set.',
          alt: 'Side silhouette of Izzulfata operating a broadcast pedestal camera inside the Flow Media studio'
        },
        idText: {
          title: 'Siluet Operator Kamera Pedestal',
          tag: 'DALAM FRAME',
          caption: 'Siluet samping Izzul mengoperasikan kamera pedestal studio menghadap set panggung utama.',
          alt: 'Siluet samping Izzulfata mengoperasikan kamera pedestal broadcast di studio Flow Media'
        }
      },
      {
        id: 'flow-p02',
        code: '02',
        src: '/media/productions/flow-media/02-dsc01113-ots-viewfinder.webp',
        width: 1400,
        height: 933,
        en: {
          title: 'Over-the-Shoulder Viewfinder',
          tag: 'VIEWFINDER',
          caption: 'Framing check directly past Izzul headset onto the live talent feed inside the camera monitor.',
          alt: 'Over-the-shoulder view past Izzulfata checking live talent framing in the studio camera monitor'
        },
        idText: {
          title: 'Pantauan Viewfinder Belakang Bahu',
          tag: 'VIEWFINDER',
          caption: 'Cek komposisi langsung dari belakang bahu Izzul menuju feed narasumber di monitor kamera.',
          alt: 'Foto dari belakang bahu Izzulfata mengecek framing narasumber pada monitor kamera studio'
        }
      },
      {
        id: 'flow-p03',
        code: '03',
        src: '/media/productions/flow-media/03-dsc01117-pedestal-front.webp',
        width: 1400,
        height: 933,
        objectPosition: 'center 22%',
        en: {
          title: 'Front Pedestal Control',
          tag: 'IN FRAME',
          caption: 'Izzul dialing focus and zoom grip controls on the Grass Valley studio rig.',
          alt: 'Front-side view of Izzulfata adjusting controls on a Grass Valley pedestal camera'
        },
        idText: {
          title: 'Kendali Fokus Kamera Pedestal',
          tag: 'DALAM FRAME',
          caption: 'Izzul menyesuaikan fokus dan zoom pada kamera studio Grass Valley di lantai produksi.',
          alt: 'Tampak depan-samping Izzulfata mengatur kendali kamera pedestal Grass Valley'
        }
      },
      {
        id: 'flow-p04',
        code: '04',
        src: '/media/productions/flow-media/04-dsc01497-pedestal-stage.webp',
        width: 1400,
        height: 933,
        objectPosition: 'center 25%',
        en: {
          title: 'Rear Stage Tracking Shot',
          tag: 'ON AIR FLOOR',
          caption: 'Tracking performers during live blocking under overhead studio spotlights.',
          alt: 'Rear view of broadcast camera operator tracking performers on the lit Flow Media stage'
        },
        idText: {
          title: 'Sudut Belakang Tracking Panggung',
          tag: 'LANTAI ON AIR',
          caption: 'Mengikuti pergerakan penampil saat blocking panggung di bawah sorotan lampu studio.',
          alt: 'Tampak belakang operator kamera mengikuti penampil di panggung Flow Media'
        }
      },
      {
        id: 'flow-p05',
        code: '05',
        src: '/media/productions/flow-media/05-dsc01512-pos-ronda-band.webp',
        width: 1400,
        height: 933,
        en: {
          title: 'Pos Ronda Set & Home Band',
          tag: 'STUDIO SET',
          caption: 'Live program house band performing inside the custom Pos Ronda stage build.',
          alt: 'Live band smiling and performing on the Pos Ronda set during Flow Media studio broadcast'
        },
        idText: {
          title: 'Set Pos Ronda & Home Band',
          tag: 'SET STUDIO',
          caption: 'Home band program siaran tampil di depan set panggung Pos Ronda.',
          alt: 'Home band tampil dan tersenyum di set Pos Ronda saat siaran studio Flow Media'
        }
      },
      {
        id: 'flow-p06',
        code: '06',
        src: '/media/productions/flow-media/06-dsc01527-stage-drama.webp',
        width: 1400,
        height: 933,
        en: {
          title: 'Live Variety Sketch Blocking',
          tag: 'LIVE PROGRAM',
          caption: 'Wide studio floor capture of actors and host performing before the seated live audience.',
          alt: 'Live variety sketch cast performing on stage in front of a seated studio audience'
        },
        idText: {
          title: 'Blocking Sketsa Acara Live',
          tag: 'PROGRAM LIVE',
          caption: 'Tangkapan lantai studio saat pemeran dan pembawa acara tampil di depan penonton.',
          alt: 'Pemeran sketsa tampil di panggung depan penonton studio Flow Media'
        }
      },
      {
        id: 'flow-p07',
        code: '07',
        src: '/media/productions/flow-media/07-jsh08054-crew-group.webp',
        width: 1400,
        height: 933,
        objectPosition: 'center 35%',
        en: {
          title: 'Flow Media Full Crew Wrap',
          tag: 'CREW WRAP',
          caption: 'Group wrap portrait uniting camera, floor, lighting, talent, and control-room teams.',
          alt: 'Full Flow Media cast and production crew group photo taken on the studio floor'
        },
        idText: {
          title: 'Foto Kru Lengkap Flow Media',
          tag: 'WRAP KRU',
          caption: 'Potret penutupan bersama tim kamera, floor, lighting, talent, dan ruang kontrol.',
          alt: 'Foto bersama seluruh kru dan pengisi acara Flow Media di lantai studio'
        }
      },
      {
        id: 'flow-p08',
        code: '08',
        src: '/media/productions/flow-media/08-izzul-crew-camera-poster.webp',
        width: 1120,
        height: 1400,
        fit: 'contain',
        en: {
          title: 'Official Crew Camera Poster',
          tag: 'CREW POSTER',
          caption: 'Official Flow Media crew card crediting Izzulfata Ahsan As Sidqy on camera operations.',
          alt: 'Official Flow Media Crew Camera poster featuring Izzulfata Ahsan As Sidqy'
        },
        idText: {
          title: 'Poster Resmi Crew Camera',
          tag: 'POSTER KRU',
          caption: 'Poster identitas resmi Flow Media atas nama Izzulfata Ahsan As Sidqy sebagai kru kamera.',
          alt: 'Poster resmi Flow Media Crew Camera menampilkan Izzulfata Ahsan As Sidqy'
        }
      }
    ]
  },

  // ==========================================================
  // 04. HOW'S IT GOING TO END (14 photos, 0 videos = 14 assets)
  // ==========================================================
  {
    slug: 'hows-it-going-to-end',
    code: '04',
    year: '2026',
    heroSrc: '/media/productions/hows-it-going-to-end/01-dsc05005-crimson-studio.webp',
    heroWidth: 1400,
    heroHeight: 788,
    brandLogo: {
      src: '/media/logos/brands/numinous-production.webp',
      width: 560,
      height: 171,
      alt: 'Numinous Production'
    },
    drivePhotoUrl: 'https://drive.google.com/drive/folders/128Gdqz_2l-lZlrCKx5G8O1D2p5g0Uhvs',
    gear: ['Cinema Camera Rig', 'Wireless Video Transmitter', 'Matte Box & Follow Focus', 'Boom Mic', 'Clapperboard Slate'],
    en: {
      title: "How's It Going to End",
      subtitle: 'Short Film Production Stills & Camera Department',
      role: 'Assistant Camera (Rigging, Focus & Slate Support)',
      location: 'Yogyakarta (STMM & Location Set)',
      summary: 'All 14 behind-the-scenes photographs from the short film set, tracking crimson studio lighting, wireless camera rig builds, Roll 14B slating, focus adjustments, and full cast/crew wrap.',
      fieldNote: 'Photo-only production folder. Supported camera assembly, wireless transmitter mounting, lens swaps, and fast resets between indoor and studio setups.',
      folderSource: "SAYA DIBALIK LAYAR / HOW'S IT GOING TO END"
    },
    idText: {
      title: "How's It Going to End",
      subtitle: 'Foto Produksi Film Pendek & Departemen Kamera',
      role: 'Asisten Kamera (Rigging, Fokus & Slate)',
      location: 'Yogyakarta (Studio STMM & Lokasi)',
      summary: 'Seluruh 14 foto di balik layar produksi film pendek ini, mendokumentasikan tata cahaya studio merah, perakitan rig kamera nirkabel, slate Roll 14B, penyetelan fokus, dan foto wrap kru.',
      fieldNote: 'Folder khusus foto (tanpa video). Mendukung perakitan rig kamera, pemasangan pemancar video nirkabel, pergantian lensa, serta reset cepat antar set.',
      folderSource: "SAYA DIBALIK LAYAR / HOW'S IT GOING TO END"
    },
    programOutput: {
      id: 'higte-out-film',
      duration: 'FULL FILM',
      embedUrl: 'https://drive.google.com/file/d/1dSq01w1knCzz1xFfTJ-LYViaWsNuhxJ4/preview',
      driveUrl: 'https://drive.google.com/file/d/1dSq01w1knCzz1xFfTJ-LYViaWsNuhxJ4/view',
      poster: '/media/ingested/proj-01c/07-poster-hows-it-going-to-end.webp',
      width: 960,
      height: 1440,
      en: {
        title: "HOW'S IT GOING TO END: Finale",
        tag: 'SHORT FILM · FULL',
        role: 'Assistant Camera (Rigging, Focus & Slate)',
        caption: 'Full uncut short film finale (2.52 GB master on Google Drive) from the Numinous Production crew.',
        alt: "Official poster for How's It Going to End (2026) by Numinous Production"
      },
      idText: {
        title: "HOW'S IT GOING TO END: Finale",
        tag: 'FILM PENDEK · FULL',
        role: 'Asisten Kamera (Rigging, Fokus & Slate)',
        caption: 'Film pendek utuh tanpa potongan (master 2,52 GB di Google Drive) karya tim Numinous Production.',
        alt: "Poster resmi film How's It Going to End (2026) karya Numinous Production"
      }
    },
    videos: [],
    photos: [
      {
        id: 'higte-p01',
        code: '01',
        src: '/media/productions/hows-it-going-to-end/01-dsc05005-crimson-studio.webp',
        width: 1400,
        height: 788,
        en: {
          title: 'Crimson Studio Wide Blocking',
          tag: 'STUDIO SET',
          caption: 'Wide establishing frame of the saturated crimson-lit studio set during scene rehearsal.',
          alt: 'Wide photo of film crew rehearsing on a crimson-lit studio set for Hows It Going to End'
        },
        idText: {
          title: 'Blocking Lebar Studio Merah',
          tag: 'SET STUDIO',
          caption: 'Tangkapan lebar set studio dengan pencahayaan merah pekat saat latihan adegan.',
          alt: 'Foto lebar kru film berlatih di set studio merah Hows It Going to End'
        }
      },
      {
        id: 'higte-p02',
        code: '02',
        src: '/media/productions/hows-it-going-to-end/02-dsc05885-rig-boom-ops.webp',
        width: 1400,
        height: 788,
        objectPosition: 'center 22%',
        en: {
          title: 'Cinema Rig & Overhead Boom',
          tag: 'IN FRAME',
          caption: 'Izzul framing a rigged cinema camera while boom operator tracks dialogue above.',
          alt: 'Izzulfata operating a rigged cinema camera under an overhead boom microphone on set'
        },
        idText: {
          title: 'Rig Sinema & Boom Atas',
          tag: 'DALAM FRAME',
          caption: 'Izzul membidik dengan rig kamera sinema sementara operator boom mengikuti dialog di atas.',
          alt: 'Izzulfata mengoperasikan rig kamera sinema di bawah mikrofon boom saat syuting'
        }
      },
      {
        id: 'higte-p03',
        code: '03',
        src: '/media/productions/hows-it-going-to-end/03-dsc05921-clapperboard-14b.webp',
        width: 1400,
        height: 788,
        en: {
          title: 'Clapperboard Slate Roll 14B',
          tag: 'SLATE 14B',
          caption: 'Close frame of Roll 14, Scene B, Shot 1, Take 2 held before the matte box.',
          alt: 'Clapperboard slate for Hows It Going to End held in front of a cinema matte box'
        },
        idText: {
          title: 'Slate Clapperboard Roll 14B',
          tag: 'SLATE 14B',
          caption: 'Pencatatan Roll 14, Scene B, Shot 1, Take 2 tepat di depan matte box kamera.',
          alt: 'Clapperboard film Hows It Going to End di depan matte box kamera sinema'
        }
      },
      {
        id: 'higte-p04',
        code: '04',
        src: '/media/productions/hows-it-going-to-end/04-dsc05323-wireless-rig.webp',
        width: 1400,
        height: 788,
        objectPosition: 'center 20%',
        en: {
          title: 'Dual-Monitor Wireless Rig',
          tag: 'IN FRAME',
          caption: 'Izzul carrying the rigged cinema package fitted with side monitor and coiled SDI cable.',
          alt: 'Izzulfata holding a rigged cinema camera with dual side monitors and wireless SDI cable'
        },
        idText: {
          title: 'Rig Kamera Monitor Ganda',
          tag: 'DALAM FRAME',
          caption: 'Izzul memegang rig kamera sinema lengkap dengan monitor samping dan kabel SDI.',
          alt: 'Izzulfata memegang rig kamera sinema dengan monitor samping dan kabel SDI'
        }
      },
      {
        id: 'higte-p05',
        code: '05',
        src: '/media/productions/hows-it-going-to-end/05-dsc05326-set-blocking.webp',
        width: 1400,
        height: 788,
        objectPosition: 'center 24%',
        en: {
          title: 'Bedroom Scene Blocking',
          tag: 'BLOCKING',
          caption: 'Director and camera team discussing camera height inside the practical bedroom location.',
          alt: 'Camera crew discussing shot blocking inside an indoor bedroom film location'
        },
        idText: {
          title: 'Blocking Adegan Kamar',
          tag: 'BLOCKING',
          caption: 'Sutradara dan tim kamera menyamakan tinggi sudut bidik di lokasi kamar.',
          alt: 'Kru kamera mendiskusikan blocking gambar di lokasi syuting kamar'
        }
      },
      {
        id: 'higte-p06',
        code: '06',
        src: '/media/productions/hows-it-going-to-end/06-dsc05947-monitor-profile.webp',
        width: 1400,
        height: 788,
        objectPosition: 'center 25%',
        en: {
          title: 'Side-Profile Exposure Check',
          tag: 'IN FRAME',
          caption: 'Checking window backlighting on the bright rig monitor before rolling.',
          alt: 'Side profile of Izzulfata checking exposure on the cinema camera monitor near a window'
        },
        idText: {
          title: 'Cek Eksposur Profil Samping',
          tag: 'DALAM FRAME',
          caption: 'Memeriksa cahaya balik jendela pada monitor rig sebelum kamera merekam.',
          alt: 'Profil samping Izzulfata mengecek eksposur pada monitor kamera dekat jendela'
        }
      },
      {
        id: 'higte-p07',
        code: '07',
        src: '/media/productions/hows-it-going-to-end/07-dsc06423-transmitter-rig.webp',
        width: 1400,
        height: 788,
        en: {
          title: 'Wireless Video Transmitter Setup',
          tag: 'TX RIG',
          caption: 'Low-light angle showing dual antennas on the wireless video transmitter feeding video village.',
          alt: 'Close dark frame showing wireless video transmitter antennas mounted on the cinema rig'
        },
        idText: {
          title: 'Setup Pemancar Video Nirkabel',
          tag: 'RIG TX',
          caption: 'Sudut minim cahaya menampilkan antena ganda pemancar video nirkabel ke monitor sutradara.',
          alt: 'Foto dekat antena pemancar video nirkabel yang terpasang pada rig kamera'
        }
      },
      {
        id: 'higte-p08',
        code: '08',
        src: '/media/productions/hows-it-going-to-end/08-dsc06561-lens-adjust.webp',
        width: 1400,
        height: 788,
        objectPosition: 'center 24%',
        en: {
          title: 'Two-Person Rig Calibration',
          tag: 'IN FRAME',
          caption: 'Assistant camera and DOP calibrating cage balance, focus ring, and battery mount.',
          alt: 'Two camera crew members including Izzulfata adjusting a tripod-mounted cinema rig'
        },
        idText: {
          title: 'Kalibrasi Rig Berdua',
          tag: 'DALAM FRAME',
          caption: 'Asisten kamera dan DOP menyetel keseimbangan cage, cincin fokus, dan baterai rig.',
          alt: 'Dua kru kamera termasuk Izzulfata menyetel rig kamera sinema di atas tripod'
        }
      },
      {
        id: 'higte-p09',
        code: '09',
        src: '/media/productions/hows-it-going-to-end/09-dsc05164-vertical-portrait.webp',
        width: 787,
        height: 1400,
        fit: 'contain',
        en: {
          title: 'Low-Key Camera Portrait',
          tag: 'PORTRAIT',
          caption: 'Vertical moody on-set portrait beside the rigged matte box between takes.',
          alt: 'Moody vertical portrait of Izzulfata standing beside the cinema rig between takes'
        },
        idText: {
          title: 'Potret Lokasi Low-Key',
          tag: 'POTRET',
          caption: 'Potret vertikal bernuansa gelap di samping matte box kamera saat jeda take.',
          alt: 'Potret vertikal Izzulfata di samping rig kamera sinema saat jeda syuting'
        }
      },
      {
        id: 'higte-p10',
        code: '10',
        src: '/media/productions/hows-it-going-to-end/10-dsc05878-focus-pull-a.webp',
        width: 787,
        height: 1400,
        fit: 'contain',
        en: {
          title: 'Tripod Lock & Focus Check A',
          tag: 'CAMERA OPS',
          caption: 'Vertical frame inspecting front optics and wireless transmitter position.',
          alt: 'Vertical photo of Izzulfata inspecting the front lens and rig balance on tripod'
        },
        idText: {
          title: 'Cek Kunci Tripod & Fokus A',
          tag: 'OPERASI KAMERA',
          caption: 'Tangkapan vertikal memeriksa optik depan dan posisi pemancar nirkabel.',
          alt: 'Foto vertikal Izzulfata memeriksa lensa depan dan keseimbangan rig di tripod'
        }
      },
      {
        id: 'higte-p11',
        code: '11',
        src: '/media/productions/hows-it-going-to-end/11-dsc05880-focus-pull-b.webp',
        width: 787,
        height: 1400,
        fit: 'contain',
        en: {
          title: 'Tripod Lock & Focus Check B',
          tag: 'CAMERA OPS',
          caption: 'Alternate vertical angle dialing lens focus before action call.',
          alt: 'Vertical photo of Izzulfata adjusting focus on the rigged tripod camera'
        },
        idText: {
          title: 'Cek Kunci Tripod & Fokus B',
          tag: 'OPERASI KAMERA',
          caption: 'Sudut vertikal alternatif saat menyetel fokus lensa sebelum aba-aba mulai.',
          alt: 'Foto vertikal Izzulfata menyetel fokus pada rig kamera di atas tripod'
        }
      },
      {
        id: 'higte-p12',
        code: '12',
        src: '/media/productions/hows-it-going-to-end/12-dsc06759-camera-team.webp',
        width: 787,
        height: 1400,
        fit: 'contain',
        en: {
          title: 'Camera Department Trio',
          tag: 'TEAM PHOTO',
          caption: 'High-angle vertical portrait of the three-person camera unit wrapping the final scene.',
          alt: 'Vertical high-angle photo of the three-person camera team smiling around the rig'
        },
        idText: {
          title: 'Trio Departemen Kamera',
          tag: 'TIM KAMERA',
          caption: 'Potret vertikal sudut tinggi tiga anggota departemen kamera usai menyelesaikan adegan.',
          alt: 'Foto vertikal tiga kru kamera tersenyum bersama rig sinema'
        }
      },
      {
        id: 'higte-p13',
        code: '13',
        src: '/media/productions/hows-it-going-to-end/13-dsc06710-wrap-hug.webp',
        width: 1400,
        height: 788,
        objectPosition: 'center 25%',
        en: {
          title: 'Picture Wrap Celebration',
          tag: 'WRAP MOMENT',
          caption: 'Emotional moment right after calling picture wrap on the final shoot day.',
          alt: 'Cast and crew hugging happily right after calling picture wrap on set'
        },
        idText: {
          title: 'Momen Penutupan Syuting',
          tag: 'MOMEN WRAP',
          caption: 'Ekspresi hangat pemain dan kru tepat setelah aba-aba wrap di hari terakhir syuting.',
          alt: 'Kru dan pemeran berpelukan gembira usai menyelesaikan hari terakhir syuting'
        }
      },
      {
        id: 'higte-p14',
        code: '14',
        src: '/media/productions/hows-it-going-to-end/14-dsc06832-full-crew-wrap.webp',
        width: 1400,
        height: 788,
        objectPosition: 'center 35%',
        en: {
          title: 'Full Cast & Crew Wrap Portrait',
          tag: 'CREW WRAP',
          caption: 'Complete production family portrait holding the clapperboard and hero frame prop.',
          alt: 'Full cast and crew group photo holding the clapperboard for Hows It Going to End'
        },
        idText: {
          title: 'Foto Bersama Pemain & Kru',
          tag: 'WRAP KRU',
          caption: 'Potret lengkap seluruh tim produksi memegang clapperboard dan properti foto utama.',
          alt: 'Foto bersama seluruh pemain dan kru film Hows It Going to End memegang clapperboard'
        }
      }
    ]
  },

  // ==========================================================
  // 05. NATIVE RADIO (4 photos + 3 videos = 7 assets)
  // ==========================================================
  {
    slug: 'native-radio',
    code: '05',
    year: '2026',
    heroSrc: '/media/productions/native-radio/01-wa0128-onair-control-wide.webp',
    heroWidth: 1400,
    heroHeight: 788,
    brandLogo: {
      src: '/media/logos/brands/native-radio.webp',
      width: 560,
      height: 234,
      alt: 'Native Radio'
    },
    drivePhotoUrl: 'https://drive.google.com/drive/folders/18CTo2qJlYZrUpIHeEUEU5B3jxVRbKcNk',
    driveVideoUrl: 'https://drive.google.com/drive/folders/1eVliFHsEfqE0Q4lq6Fi2EkndkP7t4Cwy',
    gear: ['vMix Live Switcher', 'Audio Mixing Console', 'Dual-Box Stream Output', 'ON AIR Tally Sign', 'Studio Intercom'],
    en: {
      title: 'Native Radio',
      subtitle: 'Live Control Room Switching, Audio Bus & Broadcast Crew',
      role: 'vMix Operator & Control Room Ops',
      location: 'STMM MMTC Yogyakarta',
      summary: 'All 7 assets from the Native Radio live broadcast sessions, combining 4 control-room photos with 3 upright video clips capturing hardware switcher keys, mixer teamwork, and live dual-box transmission.',
      fieldNote: 'Balanced live vMix camera switching with audio console level monitoring inside an acoustic control room under active ON AIR tally light.',
      folderSource: 'SAYA DIBALIK LAYAR / NATIVE RADIO'
    },
    idText: {
      title: 'Native Radio',
      subtitle: 'Switching Ruang Kontrol, Bus Audio & Kru Siaran',
      role: 'Operator vMix & Ruang Kontrol',
      location: 'STMM MMTC Yogyakarta',
      summary: 'Seluruh 7 aset dari sesi siaran langsung Native Radio, menggabungkan 4 foto ruang kontrol dengan 3 video vertikal yang merekam tombol switcher fisik, kerja tim mixer, dan transmisi dual-box.',
      fieldNote: 'Menyeimbangkan perpindahan kamera vMix dengan pemantauan level konsol audio di ruang kontrol akustik selama lampu tally ON AIR menyala.',
      folderSource: 'SAYA DIBALIK LAYAR / NATIVE RADIO'
    },
    programOutput: {
      id: 'nat-out-onair',
      duration: 'FULL STREAM',
      embedUrl: 'https://drive.google.com/file/d/1NU8wonDcxeK08zF17DWQm4S7AO84t_Yk/preview',
      driveUrl: 'https://drive.google.com/file/d/1NU8wonDcxeK08zF17DWQm4S7AO84t_Yk/view',
      poster: '/media/productions/native-radio/01-wa0128-onair-control-wide.webp',
      width: 1400,
      height: 788,
      en: {
        title: 'ON AIR Kelompok 2: News Bulletin Radio',
        tag: 'NEWS BULLETIN · FULL',
        role: 'vMix Operator & Control Room Playback',
        caption: 'Complete uncut broadcast stream from Native Radio Kelompok 2 News Bulletin Radio (511 MB master on Google Drive).',
        alt: 'Wide ON AIR control room view at Native Radio during live broadcast session'
      },
      idText: {
        title: 'ON AIR Kelompok 2: News Bulletin Radio',
        tag: 'BULETIN BERITA · FULL',
        role: 'Operator vMix & Playback Ruang Kontrol',
        caption: 'Hasil siaran penuh tanpa potongan dari program News Bulletin Radio Kelompok 2 Native Radio (master 511 MB di Google Drive).',
        alt: 'Pandangan lebar ruang kontrol ON AIR Native Radio saat siaran langsung'
      }
    },
    videos: [
      {
        id: 'nat-v01',
        code: 'V-01',
        duration: '0:05',
        videoSrc: '/media/reels/bts-native-01-mixer-crew.mp4',
        poster: '/media/productions/native-radio/v01-mixer-crew.webp',
        width: 540,
        height: 960,
        vertical: true,
        en: {
          title: 'Mixer Desk Crew Coordination',
          tag: 'MIXER BTS',
          caption: 'Quick upright pan across the live audio console and crew wearing comms headsets.',
          alt: 'Vertical video panning across Native Radio crew operating the live audio mixing console'
        },
        idText: {
          title: 'Koordinasi Kru Meja Mixer',
          tag: 'BTS MIXER',
          caption: 'Gerakan kamera vertikal melintasi konsol audio live dan kru berheadset komunikasi.',
          alt: 'Video vertikal kru Native Radio mengoperasikan konsol mixer audio saat siaran'
        }
      },
      {
        id: 'nat-v02',
        code: 'V-02',
        duration: '0:03',
        videoSrc: '/media/reels/bts-native-02-onair-monitor.mp4',
        poster: '/media/productions/native-radio/v02-onair-monitor.webp',
        width: 540,
        height: 960,
        vertical: true,
        en: {
          title: 'On-Air Program Wall Output',
          tag: 'PGM MONITOR',
          caption: 'Short clip confirming live split-screen speaker layout on the upper studio monitor.',
          alt: 'Vertical video showing the live split-screen program feed on the Native Radio wall monitor'
        },
        idText: {
          title: 'Output Monitor Program On-Air',
          tag: 'MONITOR PGM',
          caption: 'Klip singkat menampilkan susunan pembicara split-screen live pada monitor dinding studio.',
          alt: 'Video vertikal memperlihatkan feed program split-screen di monitor dinding Native Radio'
        }
      },
      {
        id: 'nat-v03',
        code: 'V-03',
        duration: '0:09',
        videoSrc: '/media/reels/arc-native-switcher-bts.mp4',
        poster: '/media/productions/native-radio/v03-native-switcher.webp',
        width: 540,
        height: 960,
        vertical: true,
        en: {
          title: 'Live vMix Switcher Keys',
          tag: 'SWITCHER BTS',
          caption: 'Upright control-room clip highlighting dual-box live stream output and illuminated switcher buttons.',
          alt: 'Vertical video of the Native Radio illuminated vMix switcher panel and multiview monitor'
        },
        idText: {
          title: 'Panel Tombol Switcher vMix Live',
          tag: 'BTS SWITCHER',
          caption: 'Rekaman ruang kontrol memperlihatkan layar dual-box siaran dan tombol tally switcher aktif.',
          alt: 'Video vertikal panel tombol switcher vMix menyala dan monitor multiview di Native Radio'
        }
      }
    ],
    photos: [
      {
        id: 'nat-p01',
        code: '01',
        src: '/media/productions/native-radio/01-wa0128-onair-control-wide.webp',
        width: 1400,
        height: 788,
        en: {
          title: 'ON AIR Control Room Wide',
          tag: 'IN FRAME',
          caption: 'Wide acoustic control room view under the glowing red ON AIR sign with Izzul at the console.',
          alt: 'Wide Native Radio control room photo with glowing ON AIR sign and full operator crew'
        },
        idText: {
          title: 'Lebar Ruang Kontrol ON AIR',
          tag: 'DALAM FRAME',
          caption: 'Tangkapan lebar ruang kontrol akustik di bawah lampu ON AIR merah bersama seluruh kru.',
          alt: 'Foto lebar ruang kontrol Native Radio dengan tanda ON AIR merah menyala dan kru lengkap'
        }
      },
      {
        id: 'nat-p02',
        code: '02',
        src: '/media/productions/native-radio/02-wa0079-mixer-side.webp',
        width: 1050,
        height: 1400,
        objectPosition: 'center 28%',
        en: {
          title: 'vMix Playback Desk Side Angle',
          tag: 'IN FRAME',
          caption: 'Side perspective capturing Izzul and fellow Matekstosi operators running vMix playback during the broadcast session (not the audio mixer).',
          alt: 'Vertical side-angle photo of Izzulfata and crew running vMix playback at Native Radio'
        },
        idText: {
          title: 'Sudut Samping Playback vMix',
          tag: 'DALAM FRAME',
          caption: 'Sudut samping menangkap Izzul dan rekan Matekstosi menjalankan playback dari vMix saat siaran (bukan operator mixer audio).',
          alt: 'Foto vertikal sudut samping Izzulfata dan kru menjalankan playback vMix di Native Radio'
        }
      },
      {
        id: 'nat-p03',
        code: '03',
        src: '/media/productions/native-radio/03-wa0171-vmix-dualbox.webp',
        width: 1050,
        height: 1400,
        objectPosition: 'center 42%',
        en: {
          title: 'vMix Dual-Box Live Switch',
          tag: 'VMIX OPS',
          caption: 'Close vertical shot over the operator shoulder watching the dual-box live stream layout.',
          alt: 'Close vertical photo behind an operator running dual-box live switching in vMix at Native Radio'
        },
        idText: {
          title: 'Switching Dual-Box vMix Live',
          tag: 'OPERASI VMIX',
          caption: 'Tangkapan vertikal dekat di belakang operator yang memantau tata letak dual-box siaran.',
          alt: 'Foto vertikal dekat di belakang operator menjalankan switching dual-box vMix Native Radio'
        }
      },
      {
        id: 'nat-p04',
        code: '04',
        src: '/media/productions/native-radio/04-wa0233-crew-banner.webp',
        width: 787,
        height: 1400,
        fit: 'contain',
        en: {
          title: 'Native Radio Team Banner Shot',
          tag: 'TEAM PHOTO',
          caption: 'Control-room team photo celebrating behind the studio table holding the Native Radio banner.',
          alt: 'Vertical group portrait of the Native Radio crew holding the purple station banner inside the studio'
        },
        idText: {
          title: 'Foto Kru dengan Banner Native Radio',
          tag: 'TIM SIARAN',
          caption: 'Potret tim ruang kontrol memegang banner stasiun Native Radio setelah siaran.',
          alt: 'Foto grup vertikal kru Native Radio memegang banner stasiun ungu di dalam studio'
        }
      }
    ]
  }
];
