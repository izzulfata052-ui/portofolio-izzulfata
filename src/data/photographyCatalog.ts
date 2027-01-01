import type { Locale } from '../i18n/translations';

export type PhotographyCollectionSlug =
  | 'band'
  | 'stage'
  | 'gigs'
  | 'sports'
  | 'culture'
  | 'portraits'
  | 'documentation';

export const PHOTOGRAPHY_SLUGS: PhotographyCollectionSlug[] = [
  'band',
  'stage',
  'gigs',
  'sports',
  'culture',
  'portraits',
  'documentation'
];

export function isPhotographySlug(
  raw: string | null | undefined
): raw is PhotographyCollectionSlug {
  if (!raw) return false;
  return (PHOTOGRAPHY_SLUGS as string[]).includes(raw);
}

export interface PhotographyFrameLocalized {
  title: string;
  shoot: string;
  role: string;
  caption: string;
  alt: string;
}

export interface PhotographyFrame {
  id: string;
  code: string;
  src: string;
  width: number;
  height: number;
  fit?: 'cover' | 'contain';
  objectPosition?: string;
  aspectLabel: string;
  year: string;
  cameraNote: string;
  en: PhotographyFrameLocalized;
  idText: PhotographyFrameLocalized;
}

export interface PhotographyShootGroup {
  id: string;
  name: string;
  year: string;
  driveUrl?: string;
  en: { subtitle: string; roleNote: string };
  idText: { subtitle: string; roleNote: string };
  frames: PhotographyFrame[];
}

export interface PhotographyCollectionLocalized {
  title: string;
  shortTitle: string;
  subtitle: string;
  role: string;
  summary: string;
}

export interface PhotographyCollection {
  slug: PhotographyCollectionSlug;
  code: string;
  surface: 'dark' | 'paper';
  coverSrc: string;
  coverWidth: number;
  coverHeight: number;
  coverPosition?: string;
  gear: string[];
  driveLinks: Array<{ label: string; url: string }>;
  en: PhotographyCollectionLocalized;
  idText: PhotographyCollectionLocalized;
  shoots: PhotographyShootGroup[];
}

export interface PhotographyUiCopy {
  backToMonograph: string;
  backToAllPhotos: string;
  folioLine: string;
  heading: string;
  lead: string;
  statFrames: string;
  statCollections: string;
  statShoots: string;
  statBody: string;
  statYear: string;
  switcherAria: string;
  allCollectionsLabel: string;
  openCollectionLabel: string;
  openDriveFolder: string;
  prevCollectionLabel: string;
  nextCollectionLabel: string;
  framesUnit: string;
  shootsUnit: string;
  collectionCodeLabel: string;
  loadingLabel: string;
  closingHeading: string;
  closingBody: string;
  closingArchive: string;
  closingStudies: string;
  closingHome: string;
  closingCv: string;
  btsStripLabel: string;
}

export const PHOTOGRAPHY_COPY: Record<Locale, PhotographyUiCopy> = {
  en: {
    backToMonograph: 'Back to Monograph',
    backToAllPhotos: 'All Categories',
    folioLine: 'Bukanofficial Archive \u00b7 Sony ILCE-6300 \u00b7 2025 - 2026',
    heading: 'Bukanofficial Photograph',
    lead: 'Dedicated gallery organizing 65 verified photographs and documentation stills into 7 strictly separated categories: Band, Stage, Gigs, Sports, Culture, Portraits & Profile, and Event & Broadcast Documentation. Zero mixing between genres, each linked straight to its Google Drive folder.',
    statFrames: 'Total Frames',
    statCollections: 'Pure Categories',
    statShoots: 'Named Shoots',
    statBody: 'Primary Body',
    statYear: 'Year',
    switcherAria: 'Switch Bukanofficial Photograph category',
    allCollectionsLabel: 'All',
    openCollectionLabel: 'Open Dedicated Page',
    openDriveFolder: 'Open Drive Folder',
    prevCollectionLabel: 'Previous Category',
    nextCollectionLabel: 'Next Category',
    framesUnit: 'frames',
    shootsUnit: 'shoots',
    collectionCodeLabel: 'Category',
    loadingLabel: 'Loading Bukanofficial Photograph...',
    closingHeading: 'Inspect the Rest of the Portfolio',
    closingBody: 'Jump to Vault of Creations on /archive for unseen video cuts and extra Drive folders, read 4 Production Studies, or return to the 12-board Monograph.',
    closingArchive: 'Open Vault of Creations (/archive)',
    closingStudies: 'Read 4 Production Studies',
    closingHome: 'Back to Monograph',
    closingCv: 'Open 3-Track CV',
    btsStripLabel: 'Dedicated Behind-the-Scenes Pages'
  },
  id: {
    backToMonograph: 'Kembali ke Monograf',
    backToAllPhotos: 'Semua Kategori',
    folioLine: 'Arsip Bukanofficial \u00b7 Sony ILCE-6300 \u00b7 2025 - 2026',
    heading: 'Bukanofficial Photograph',
    lead: 'Galeri khusus berisi 65 foto dan dokumentasi terverifikasi yang dipisah murni ke 7 kategori tanpa tercampur: Band, Stage, Gigs, Olahraga, Budaya, Profil & Potret, serta Dokumentasi Acara & Broadcast. Setiap sesi terhubung langsung ke folder Google Drive aslinya.',
    statFrames: 'Total Foto',
    statCollections: 'Kategori Murni',
    statShoots: 'Sesi Liputan',
    statBody: 'Kamera Utama',
    statYear: 'Tahun',
    switcherAria: 'Pindah kategori Bukanofficial Photograph',
    allCollectionsLabel: 'Semua',
    openCollectionLabel: 'Buka Halaman Khusus',
    openDriveFolder: 'Buka Folder Drive',
    prevCollectionLabel: 'Kategori Sebelumnya',
    nextCollectionLabel: 'Kategori Berikutnya',
    framesUnit: 'foto',
    shootsUnit: 'sesi',
    collectionCodeLabel: 'Kategori',
    loadingLabel: 'Memuat Bukanofficial Photograph...',
    closingHeading: 'Telusuri Bagian Portofolio Lainnya',
    closingBody: 'Buka Vault of Creations di /archive untuk potongan video penuh dan indeks folder Drive, baca 4 Studi Produksi, atau kembali ke Monograf 12 board.',
    closingArchive: 'Buka Vault of Creations (/archive)',
    closingStudies: 'Baca 4 Studi Produksi',
    closingHome: 'Kembali ke Monograf',
    closingCv: 'Buka CV 3 Jalur',
    btsStripLabel: 'Halaman Khusus Di Balik Layar'
  }
};

export const PHOTOGRAPHY_COLLECTIONS: PhotographyCollection[] = [
  // ==========================================================
  // 01. BAND PHOTOGRAPHY (13 pure band frames)
  // ==========================================================
  {
    slug: 'band',
    code: '01',
    surface: 'dark',
    coverSrc: '/media/photography/band/bd-09-axpo-halo-fullband.webp',
    coverWidth: 1400,
    coverHeight: 933,
    coverPosition: 'center 26%',
    gear: ['Sony ILCE-6300', 'Fisheye & Prime', 'Stage Metering', 'Lightroom Color'],
    driveLinks: [
      {
        label: 'MAHAKAL AT LOTM 2026',
        url: 'https://drive.google.com/drive/folders/18O9dtc4Ex93CtmdtatlXpYrJRBZDai-D'
      },
      {
        label: 'M4HAKAL AXPO 2026',
        url: 'https://drive.google.com/drive/folders/1KMcegnZN87miHZHma6m-Rrxu2-Il-EmR'
      },
      {
        label: 'mahakal at chroma 2026',
        url: 'https://drive.google.com/drive/folders/1F35O0H9uiwGcuRpL8JTZQa1QV1LHDooJ'
      },
      {
        label: 'THE LUCY',
        url: 'https://drive.google.com/drive/folders/1cjhDwv9mJKMwvZvWvrcjJ5G9CGdGZ0xZ'
      },
      {
        label: 'The lucy at chroma 2026',
        url: 'https://drive.google.com/drive/folders/1QQovZNAL2ETzBLkZMjv-dDRdYcJsJwWv'
      }
    ],
    en: {
      title: 'Band Photography',
      shortTitle: 'Band',
      subtitle: 'M4HAKAL (LOTM, AXPO, Chroma) & The Lucy (Live, Chroma, Backstage)',
      role: 'Band Photographer & Colorist (Bukanofficial)',
      summary: 'Dedicated band coverage focused purely on M4HAKAL and The Lucy: full-band formations, live instrument close-ups, camera-monitor crossover frames, crowd bond, monochrome sets, and backstage setlist moments.'
    },
    idText: {
      title: 'Foto Band',
      shortTitle: 'Band',
      subtitle: 'M4HAKAL (LOTM, AXPO, Chroma) & The Lucy (Live, Chroma, Backstage)',
      role: 'Fotografer Band & Colorist (Bukanofficial)',
      summary: 'Liputan khusus band yang murni menampilkan M4HAKAL dan The Lucy: formasi lengkap, detail instrumen, frame monitor kamera siaran, kebersamaan dengan penonton, seri monokrom, dan momen backstage.'
    },
    shoots: [
      {
        id: 'mahakal-band',
        name: 'M4HAKAL Live Band Sets',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/18O9dtc4Ex93CtmdtatlXpYrJRBZDai-D',
        en: {
          subtitle: 'LOTM 2026, AXPO 2026 & Chroma 2026 color and monochrome frames',
          roleNote: 'Photographer & Colorist (Bukanofficial)'
        },
        idText: {
          subtitle: 'LOTM 2026, AXPO 2026 & Chroma 2026 versi warna dan monokrom',
          roleNote: 'Fotografer & Colorist (Bukanofficial)'
        },
        frames: [
          {
            id: 'bd-01',
            code: 'BD-01',
            src: '/media/photography/band/bd-09-axpo-halo-fullband.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 26%',
            aspectLabel: '3:2 BAND',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · LED Halo Beams',
            en: {
              title: 'M4HAKAL AXPO: Full-Band LED Halo',
              shoot: 'M4HAKAL Live Band Sets',
              role: 'Band Photographer (Bukanofficial)',
              caption: 'Full-band composition framing vocalist, guitarist, and keyboardist inside the glowing M4HAKAL halo screen.',
              alt: 'Full-band concert photograph of M4HAKAL framed against a giant glowing circular logo LED backdrop at AXPO 2026'
            },
            idText: {
              title: 'M4HAKAL AXPO: Formasi Band & Halo LED',
              shoot: 'M4HAKAL Live Band Sets',
              role: 'Fotografer Band (Bukanofficial)',
              caption: 'Komposisi formasi penuh membingkai vokalis, gitaris, dan kibordis di dalam lingkaran LED M4HAKAL.',
              alt: 'Foto konser formasi penuh M4HAKAL di depan layar LED lingkaran menyala pada AXPO 2026'
            }
          },
          {
            id: 'bd-02',
            code: 'BD-02',
            src: '/media/ingested/proj-03a/01-01-stage-mahakal.webp',
            width: 1400,
            height: 933,
            aspectLabel: '3:2 DUO',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Warm Stage Wash',
            en: {
              title: 'M4HAKAL LOTM: Guitar & Bass Duo',
              shoot: 'M4HAKAL Live Band Sets',
              role: 'Band Photographer (Bukanofficial)',
              caption: 'Warm amber stage light framing bass and guitar interaction across the neck silhouette.',
              alt: 'Warm orange-lit concert photo of M4HAKAL guitarists performing side by side on stage'
            },
            idText: {
              title: 'M4HAKAL LOTM: Duet Gitar & Bass',
              shoot: 'M4HAKAL Live Band Sets',
              role: 'Fotografer Band (Bukanofficial)',
              caption: 'Cahaya panggung jingga hangat membingkai interaksi gitar dan bass di atas panggung.',
              alt: 'Foto konser bernuansa jingga hangat menampilkan duet gitaris M4HAKAL di atas panggung'
            }
          },
          {
            id: 'bd-03',
            code: 'BD-03',
            src: '/media/photography/band/bd-08-axpo-monitor-crimson.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 35%',
            aspectLabel: '3:2 CAM MON',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Through Camera Monitor',
            en: {
              title: 'M4HAKAL AXPO: Crimson Vocalist on Camera Monitor',
              shoot: 'M4HAKAL Live Band Sets',
              role: 'Band Photographer (Bukanofficial)',
              caption: 'Over-the-shoulder Blackmagic camera monitor showing 1080p24 rule-of-thirds framing on the vocalist.',
              alt: 'Concert photo taken over a Blackmagic camera monitor showing M4HAKAL vocalist bathed in red stage light'
            },
            idText: {
              title: 'M4HAKAL AXPO: Vokalis di Monitor Kamera',
              shoot: 'M4HAKAL Live Band Sets',
              role: 'Fotografer Band (Bukanofficial)',
              caption: 'Bidikan dari belakang monitor kamera Blackmagic menampilkan grid 1080p24 pada vokalis berlatar merah.',
              alt: 'Foto konser dari belakang monitor kamera Blackmagic memperlihatkan vokalis M4HAKAL bercahaya merah'
            }
          },
          {
            id: 'bd-04',
            code: 'BD-04',
            src: '/media/ingested/proj-03a/02-02-portrait-bassist.webp',
            width: 1200,
            height: 1800,
            fit: 'contain',
            aspectLabel: '2:3 BASS',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Split Blue/Red Wash',
            en: {
              title: 'M4HAKAL AXPO: Bassist Portrait (Blue Wash)',
              shoot: 'M4HAKAL Live Band Sets',
              role: 'Band Photographer (Bukanofficial)',
              caption: 'Low-angle vertical frame catching split cyan and warm wash on natural wood bass grain.',
              alt: 'Vertical concert portrait of a bassist playing a natural wood bass guitar under blue and red stage lighting'
            },
            idText: {
              title: 'M4HAKAL AXPO: Potret Bassist (Blue Wash)',
              shoot: 'M4HAKAL Live Band Sets',
              role: 'Fotografer Band (Bukanofficial)',
              caption: 'Bingkai vertikal sudut rendah menangkap gradasi cahaya biru dan merah di bodi kayu bass.',
              alt: 'Potret konser vertikal bassist memainkan bass kayu di bawah cahaya biru dan merah'
            }
          },
          {
            id: 'bd-05',
            code: 'BD-05',
            src: '/media/ingested/proj-03c/03-mahakal-lotm-guitar.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 28%',
            aspectLabel: '3:2 LED',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Teal Backlight',
            en: {
              title: 'M4HAKAL LOTM: Teal Backlit Guitarist',
              shoot: 'M4HAKAL Live Band Sets',
              role: 'Band Photographer (Bukanofficial)',
              caption: 'Blue LED bars cutting through venue haze across denim fabric and guitar headstock.',
              alt: 'Concert photo of a guitarist wearing a denim jacket lit from behind by blue LED stage bars at LOTM 2026'
            },
            idText: {
              title: 'M4HAKAL LOTM: Gitaris Backlight Teal',
              shoot: 'M4HAKAL Live Band Sets',
              role: 'Fotografer Band (Bukanofficial)',
              caption: 'Sorotan bar LED biru menembus kabut panggung menonjolkan tekstur jaket denim dan headstock gitar.',
              alt: 'Foto konser gitaris berjaket denim dengan cahaya balik lampu LED biru di LOTM 2026'
            }
          },
          {
            id: 'bd-06',
            code: 'BD-06',
            src: '/media/photography/band/bd-10-mahakal-chroma-color.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 24%',
            aspectLabel: '3:2 CHROMA',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Direct Flash',
            en: {
              title: 'M4HAKAL at Chroma 2026 (Color Full Band)',
              shoot: 'M4HAKAL Live Band Sets',
              role: 'Band Photographer (Bukanofficial)',
              caption: 'Wide direct-flash group capture anchoring the full band beneath the hand-lettered CHROMA backdrop.',
              alt: 'Wide color concert photo of M4HAKAL performing beneath the CHROMA stage sign'
            },
            idText: {
              title: 'M4HAKAL di Chroma 2026 (Formasi Warna)',
              shoot: 'M4HAKAL Live Band Sets',
              role: 'Fotografer Band (Bukanofficial)',
              caption: 'Tangkapan lebar direct-flash menampilkan seluruh personel M4HAKAL di bawah logo CHROMA.',
              alt: 'Foto konser warna lebar M4HAKAL tampil di bawah logo panggung CHROMA'
            }
          },
          {
            id: 'bd-07',
            code: 'BD-07',
            src: '/media/archive/arc-s01-mahakal-chroma-bw.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 25%',
            aspectLabel: '3:2 B&W',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Monochrome Grain',
            en: {
              title: 'M4HAKAL at Chroma 2026 (Monochrome)',
              shoot: 'M4HAKAL Live Band Sets',
              role: 'Band Photographer (Bukanofficial)',
              caption: 'High-contrast monochrome concert frame illuminated by stage backlight flare and natural grain.',
              alt: 'High-contrast black and white photo of a guitarist performing on stage at Chroma 2026'
            },
            idText: {
              title: 'M4HAKAL di Chroma 2026 (Monokrom)',
              shoot: 'M4HAKAL Live Band Sets',
              role: 'Fotografer Band (Bukanofficial)',
              caption: 'Potret konser hitam putih berkontras tinggi dengan flare cahaya balik dan tekstur grain alami.',
              alt: 'Foto konser hitam putih gitaris bermain di panggung Chroma 2026'
            }
          },
          {
            id: 'bd-08',
            code: 'BD-08',
            src: '/media/ingested/proj-03a/07-07-stage-mahakal-crowd.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 30%',
            aspectLabel: '3:2 GROUP',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Post-Set Crowd Shot',
            en: {
              title: 'M4HAKAL LOTM: Band & Crowd Together',
              shoot: 'M4HAKAL Live Band Sets',
              role: 'Band Photographer (Bukanofficial)',
              caption: 'Closing group frame celebrating M4HAKAL together with fans right after finishing their LOTM 2026 set.',
              alt: 'Group photo of M4HAKAL band members posing with their audience after performing at LOTM 2026'
            },
            idText: {
              title: 'M4HAKAL LOTM: Band Bersama Penonton',
              shoot: 'M4HAKAL Live Band Sets',
              role: 'Fotografer Band (Bukanofficial)',
              caption: 'Momen kebersamaan penutup set M4HAKAL bersama seluruh penonton dan penggemar di LOTM 2026.',
              alt: 'Foto bersama personel band M4HAKAL dengan penonton seusai tampil di LOTM 2026'
            }
          }
        ]
      },
      {
        id: 'the-lucy-band',
        name: 'The Lucy Live & Backstage',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/1cjhDwv9mJKMwvZvWvrcjJ5G9CGdGZ0xZ',
        en: {
          subtitle: 'Full-band LED wides, curved stage fisheye, Chroma guitarist, drum view & green room',
          roleNote: 'Photographer & Retoucher (Bukanofficial)'
        },
        idText: {
          subtitle: 'Panggung lebar LED, fisheye melengkung, gitaris Chroma, drum & backstage',
          roleNote: 'Fotografer & Retoucher (Bukanofficial)'
        },
        frames: [
          {
            id: 'bd-09',
            code: 'BD-09',
            src: '/media/ingested/proj-03c/01-hero-thelucy-wide.webp',
            width: 1400,
            height: 933,
            aspectLabel: '3:2 WIDE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Cyan Stage Wash',
            en: {
              title: 'The Lucy Full-Band Stage Wide',
              shoot: 'The Lucy Live & Backstage',
              role: 'Band Photographer (Bukanofficial)',
              caption: 'Symmetric full-band framing anchored by the LED moon backdrop and teal floor beams.',
              alt: 'Wide concert photograph of The Lucy performing on a cyan-lit stage beneath a glowing circular backdrop'
            },
            idText: {
              title: 'Formasi Penuh The Lucy',
              shoot: 'The Lucy Live & Backstage',
              role: 'Fotografer Band (Bukanofficial)',
              caption: 'Komposisi simetris full-band dengan latar lingkaran LED dan sorotan lampu teal dari lantai.',
              alt: 'Foto konser lebar The Lucy tampil di panggung bercahaya biru cyan di bawah layar lingkaran'
            }
          },
          {
            id: 'bd-10',
            code: 'BD-10',
            src: '/media/photography/band/bd-11-thelucy-fisheye-wide.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 32%',
            aspectLabel: '3:2 FISHEYE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Ultra-Wide Fisheye',
            en: {
              title: 'The Lucy: Curved Stage Fisheye Wide',
              shoot: 'The Lucy Live & Backstage',
              role: 'Band Photographer (Bukanofficial)',
              caption: 'Full-width fisheye uniting THE LUCY stage-skirt wordmark, crimson uplights, and glowing LED screen.',
              alt: 'Wide fisheye concert shot of The Lucy performing on a curved stage with glowing red lights and band logos'
            },
            idText: {
              title: 'The Lucy: Fisheye Panggung Melengkung',
              shoot: 'The Lucy Live & Backstage',
              role: 'Fotografer Band (Bukanofficial)',
              caption: 'Fisheye ultra-lebar memadukan logo panggung THE LUCY, lampu lantai merah, dan layar LED belakang.',
              alt: 'Foto konser fisheye lebar The Lucy di panggung melengkung dengan lampu merah dan logo band'
            }
          },
          {
            id: 'bd-11',
            code: 'BD-11',
            src: '/media/photography/band/bd-12-thelucy-chroma-guitar.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 26%',
            aspectLabel: '3:2 CHROMA',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · High-Angle Flash',
            en: {
              title: 'The Lucy at Chroma: Red Stratocaster Overhead',
              shoot: 'The Lucy Live & Backstage',
              role: 'Band Photographer (Bukanofficial)',
              caption: 'High-angle direct-flash frame isolating the guitarist leaning deep into his red Stratocaster.',
              alt: 'High-angle concert photo of The Lucy guitarist in white shirt and cap playing a red electric guitar'
            },
            idText: {
              title: 'The Lucy Chroma: Sudut Atas Gitar Merah',
              shoot: 'The Lucy Live & Backstage',
              role: 'Fotografer Band (Bukanofficial)',
              caption: 'Direct-flash sudut tinggi menonjolkan gitaris berkemeja putih memainkan Stratocaster merah.',
              alt: 'Foto konser sudut atas gitaris The Lucy berkemeja putih dan topi bermain gitar listrik merah'
            }
          },
          {
            id: 'bd-12',
            code: 'BD-12',
            src: '/media/ingested/proj-03a/03-03-stage-drum-fisheye.webp',
            width: 1400,
            height: 933,
            aspectLabel: '3:2 DRUMS',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Ultra-Wide Fisheye',
            en: {
              title: 'The Lucy: Behind-the-Kit Drum Fisheye',
              shoot: 'The Lucy Live & Backstage',
              role: 'Band Photographer (Bukanofficial)',
              caption: 'Behind-the-kit fisheye perspective looking past cymbals across the wood stage and packed hall.',
              alt: 'Wide fisheye concert shot from behind the drum kit looking out over the band and auditorium crowd'
            },
            idText: {
              title: 'The Lucy: Fisheye Belakang Set Drum',
              shoot: 'The Lucy Live & Backstage',
              role: 'Fotografer Band (Bukanofficial)',
              caption: 'Perspektif fisheye dari belakang drum menyorot lantai kayu panggung hingga deretan penonton.',
              alt: 'Foto konser fisheye lebar dari belakang drum menghadap seluruh panggung dan penonton auditorium'
            }
          },
          {
            id: 'bd-13',
            code: 'BD-13',
            src: '/media/ingested/proj-03c/06-thelucy-backstage.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 24%',
            aspectLabel: '3:2 BACKSTAGE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Green Room Candid',
            en: {
              title: 'The Lucy: Green Room Setlist Review',
              shoot: 'The Lucy Live & Backstage',
              role: 'Band Photographer (Bukanofficial)',
              caption: 'Quiet candid moment backstage as members check printed setlists and song order before showtime.',
              alt: 'Candid backstage photo of two band members seated on black sofas reading printed setlists before going on stage'
            },
            idText: {
              title: 'The Lucy: Cek Setlist Backstage',
              shoot: 'The Lucy Live & Backstage',
              role: 'Fotografer Band (Bukanofficial)',
              caption: 'Momen tenang di balik panggung saat personel meninjau urutan lagu cetak sebelum tampil.',
              alt: 'Foto candid backstage dua personel band duduk di sofa hitam membaca lembaran setlist'
            }
          }
        ]
      }
    ]
  },

  // ==========================================================
  // 02. STAGE & CONCERT LIGHTING (8 pure stage frames)
  // ==========================================================
  {
    slug: 'stage',
    code: '02',
    surface: 'paper',
    coverSrc: '/media/photography/stage/st-05-showklik-bandc-wide.webp',
    coverWidth: 1400,
    coverHeight: 933,
    coverPosition: 'center 32%',
    gear: ['Sony ILCE-6300', 'Fisheye Ultra-Wide', 'LED Highlight Recovery', 'Lightroom Color'],
    driveLinks: [
      {
        label: 'SHOWKLIK 2025',
        url: 'https://drive.google.com/drive/folders/1nC6OT4i3XwsNwwdo0jJIYCFG0EvY2hlH'
      },
      {
        label: 'M4HAKAL AXPO 2026 / WIDE',
        url: 'https://drive.google.com/drive/folders/1WbuWvKNla6RBmIWqjOWbSSLC-r2KM_9H'
      },
      {
        label: 'INAUGURASI 2026 / JPG',
        url: 'https://drive.google.com/drive/folders/1dVSxHOvVCdA2UJ0b8xv6gj03CjuxNcol'
      }
    ],
    en: {
      title: 'Stage & Concert Lighting',
      shortTitle: 'Stage',
      subtitle: 'Showklik 2025 Main Stage, AXPO Wide Auditorium & Inaugurasi LED Wall',
      role: 'Stage Photographer (Bukanofficial)',
      summary: 'Wide architectural stage frames built around lighting design, truss symmetry, giant LED backdrops, and crowd scale across campus auditoriums and live music stages.'
    },
    idText: {
      title: 'Foto Stage & Panggung',
      shortTitle: 'Stage',
      subtitle: 'Panggung Utama Showklik 2025, Auditorium AXPO & LED Wall Inaugurasi',
      role: 'Fotografer Stage (Bukanofficial)',
      summary: 'Bidikan panggung lebar yang menonjolkan tata cahaya, simetri rigging, layar LED raksasa, dan atmosfer keramaian auditorium maupun panggung musik live.'
    },
    shoots: [
      {
        id: 'showklik-stage',
        name: 'Showklik 2025 Main Stage',
        year: '2025',
        driveUrl: 'https://drive.google.com/drive/folders/1nC6OT4i3XwsNwwdo0jJIYCFG0EvY2hlH',
        en: {
          subtitle: 'Band A through Band D stage lighting palettes and finale energy',
          roleNote: 'Stage Photographer (Bukanofficial)'
        },
        idText: {
          subtitle: 'Ragam warna tata cahaya panggung dari Band A hingga Band D dan finale',
          roleNote: 'Fotografer Stage (Bukanofficial)'
        },
        frames: [
          {
            id: 'st-01',
            code: 'ST-01',
            src: '/media/photography/stage/st-05-showklik-bandc-wide.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 32%',
            aspectLabel: '3:2 STAGE',
            year: '2025',
            cameraNote: 'Sony ILCE-6300 · Cyan/Crimson Fisheye',
            en: {
              title: 'Showklik Band C: Full-Room Fisheye Stage',
              shoot: 'Showklik 2025 Main Stage',
              role: 'Stage Photographer (Bukanofficial)',
              caption: 'Symmetric auditorium fisheye contrasting cyan ceiling beams against warm red stage lighting.',
              alt: 'Wide fisheye concert photo of Showklik 2025 stage framed by cyan ceiling lights and red stage washes'
            },
            idText: {
              title: 'Showklik Band C: Fisheye Panggung Utama',
              shoot: 'Showklik 2025 Main Stage',
              role: 'Fotografer Stage (Bukanofficial)',
              caption: 'Fisheye simetris dari belakang penonton memadukan cahaya langit-langit biru cyan dan panggung merah.',
              alt: 'Foto fisheye lebar panggung Showklik 2025 berpadu lampu langit-langit cyan dan sorot merah'
            }
          },
          {
            id: 'st-02',
            code: 'ST-02',
            src: '/media/ingested/proj-03a/04-04-stage-showklik.webp',
            width: 1400,
            height: 933,
            aspectLabel: '3:2 FINALE',
            year: '2025',
            cameraNote: 'Sony ILCE-6300 · Red LED Stage',
            en: {
              title: 'Showklik 2025: Crimson Stage Finale',
              shoot: 'Showklik 2025 Main Stage',
              role: 'Stage Photographer (Bukanofficial)',
              caption: 'Crowd perspective framing vocalist arms wide beneath crimson projection visuals.',
              alt: 'Stage finale photo at Showklik 2025 showing a vocalist raising both arms before a red projection backdrop'
            },
            idText: {
              title: 'Showklik 2025: Puncak Panggung Merah',
              shoot: 'Showklik 2025 Main Stage',
              role: 'Fotografer Stage (Bukanofficial)',
              caption: 'Sudut penonton membingkai vokalis merentangkan tangan di depan visual proyeksi merah.',
              alt: 'Foto puncak acara Showklik 2025 memperlihatkan vokalis merentangkan tangan di depan layar merah'
            }
          },
          {
            id: 'st-03',
            code: 'ST-03',
            src: '/media/photography/stage/st-03-showklik-banda-teal.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 22%',
            aspectLabel: '3:2 TEAL',
            year: '2025',
            cameraNote: 'Sony ILCE-6300 · Teal/Red Backdrop',
            en: {
              title: 'Showklik Band A: Teal Projection & Bass',
              shoot: 'Showklik 2025 Main Stage',
              role: 'Stage Photographer (Bukanofficial)',
              caption: 'Electric teal backdrop lines pairing with warm red rim light behind the five-string bassist.',
              alt: 'Stage concert photo of a bassist illuminated by teal geometric projection and warm crimson rim lights'
            },
            idText: {
              title: 'Showklik Band A: Proyeksi Teal & Bass',
              shoot: 'Showklik 2025 Main Stage',
              role: 'Fotografer Stage (Bukanofficial)',
              caption: 'Proyeksi geometris biru kehijauan berpadu rim light merah hangat di belakang pemain bass.',
              alt: 'Foto panggung bassist diterangi layar proyeksi geometris teal dan lampu tepi merah'
            }
          },
          {
            id: 'st-04',
            code: 'ST-04',
            src: '/media/photography/stage/st-04-showklik-bandb-amber.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 22%',
            aspectLabel: '3:2 AMBER',
            year: '2025',
            cameraNote: 'Sony ILCE-6300 · Warm Amber Backlight',
            en: {
              title: 'Showklik Band B: Amber Stage Edge & Cam',
              shoot: 'Showklik 2025 Main Stage',
              role: 'Stage Photographer (Bukanofficial)',
              caption: 'Crouched frontman catching amber tungsten flares with live broadcast camera operator entering right.',
              alt: 'Live stage shot showing a vocalist crouched under amber spotlights beside a broadcast camera operator'
            },
            idText: {
              title: 'Showklik Band B: Sorot Amber & Kamera Live',
              shoot: 'Showklik 2025 Main Stage',
              role: 'Fotografer Stage (Bukanofficial)',
              caption: 'Vokalis berpose di tepi panggung bermandikan sorot amber bersama kameramen broadcast di kanan.',
              alt: 'Foto panggung vokalis di bawah lampu amber bersama operator kamera broadcast'
            }
          },
          {
            id: 'st-05',
            code: 'ST-05',
            src: '/media/photography/stage/st-06-showklik-bandd-crimson.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 24%',
            aspectLabel: '3:2 CRIMSON',
            year: '2025',
            cameraNote: 'Sony ILCE-6300 · Deep Crimson Wash',
            en: {
              title: 'Showklik Band D: Outstretched Crowd Chorus',
              shoot: 'Showklik 2025 Main Stage',
              role: 'Stage Photographer (Bukanofficial)',
              caption: 'Frontman welcoming the audience beneath deep crimson side washes and raised phone silhouettes.',
              alt: 'Concert photo of vocalist spreading arms wide in white shirt under red stage lighting above raised crowd hands'
            },
            idText: {
              title: 'Showklik Band D: Puncak Chorus Merah',
              shoot: 'Showklik 2025 Main Stage',
              role: 'Fotografer Stage (Bukanofficial)',
              caption: 'Vokalis berkemeja putih merentangkan tangan di bawah cahaya merah dikelilingi siluet penonton.',
              alt: 'Foto konser vokalis berkemeja putih merentangkan tangan di atas lautan tangan penonton'
            }
          }
        ]
      },
      {
        id: 'auditorium-led-stages',
        name: 'AXPO Auditorium & Inaugurasi LED Stage',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/1WbuWvKNla6RBmIWqjOWbSSLC-r2KM_9H',
        en: {
          subtitle: 'Architectural wide auditorium frames and giant monochrome LED walls',
          roleNote: 'Stage Photographer (Bukanofficial)'
        },
        idText: {
          subtitle: 'Bidikan lebar arsitektur auditorium dan layar LED monokrom raksasa',
          roleNote: 'Fotografer Stage (Bukanofficial)'
        },
        frames: [
          {
            id: 'st-06',
            code: 'ST-06',
            src: '/media/photography/stage/st-07-axpo-wide-red-vert.webp',
            width: 933,
            height: 1400,
            fit: 'contain',
            aspectLabel: '2:3 FISHEYE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Tilted Vertical Fisheye',
            en: {
              title: 'AXPO Stage: Vertical Red Auditorium Sweep',
              shoot: 'AXPO Auditorium & Inaugurasi LED Stage',
              role: 'Stage Photographer (Bukanofficial)',
              caption: 'Diagonal vertical fisheye linking packed auditorium rows, glowing ceiling ribs, and stage truss.',
              alt: 'Vertical tilted fisheye photo of the packed AXPO 2026 auditorium and glowing stage LED screen'
            },
            idText: {
              title: 'Panggung AXPO: Sapuan Vertikal Auditorium',
              shoot: 'AXPO Auditorium & Inaugurasi LED Stage',
              role: 'Fotografer Stage (Bukanofficial)',
              caption: 'Fisheye vertikal miring menyatukan barisan penonton padat, dinding merah auditorium, dan panggung.',
              alt: 'Foto fisheye vertikal miring auditorium AXPO 2026 yang penuh penonton dan layar LED'
            }
          },
          {
            id: 'st-07',
            code: 'ST-07',
            src: '/media/photography/stage/st-08-axpo-wide-stage.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 30%',
            aspectLabel: '3:2 WIDE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Side-Stage Fisheye',
            en: {
              title: 'AXPO Stage: Side-Stage Floor & LED Wall',
              shoot: 'AXPO Auditorium & Inaugurasi LED Stage',
              role: 'Stage Photographer (Bukanofficial)',
              caption: 'Warm amber floor uplights tracing full wooden stage layout against the massive monochrome LED screen.',
              alt: 'Wide side-stage fisheye photo revealing wooden stage floor, uplights, band layout, and giant LED wall'
            },
            idText: {
              title: 'Panggung AXPO: Sudut Samping & Layar LED',
              shoot: 'AXPO Auditorium & Inaugurasi LED Stage',
              role: 'Fotografer Stage (Bukanofficial)',
              caption: 'Uplight lantai amber menyorot seluruh tata letak panggung kayu di depan layar LED monokrom besar.',
              alt: 'Foto fisheye lebar dari samping panggung memperlihatkan lantai kayu, lampu sorot, dan layar LED raksasa'
            }
          },
          {
            id: 'st-08',
            code: 'ST-08',
            src: '/media/archive/arc-c05-inaugurasi-led.webp',
            width: 1400,
            height: 788,
            aspectLabel: '16:9 LED',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · LED Wall Balance',
            en: {
              title: 'Inaugurasi 2026: Halftone LED Stage',
              shoot: 'AXPO Auditorium & Inaugurasi LED Stage',
              role: 'Stage Photographer (Bukanofficial)',
              caption: 'Wide stage frame contrasting speakers on podiums against a large monochrome halftone LED wall.',
              alt: 'Wide event photo of presenters standing before a giant monochrome halftone LED wall during Inaugurasi 2026'
            },
            idText: {
              title: 'Inaugurasi 2026: Panggung LED Halftone',
              shoot: 'AXPO Auditorium & Inaugurasi LED Stage',
              role: 'Fotografer Stage (Bukanofficial)',
              caption: 'Komposisi lebar memadukan pembawa acara di panggung dengan visual LED monokrom halftone.',
              alt: 'Foto lebar panggung Inaugurasi 2026 dengan pembawa acara di depan layar LED halftone besar'
            }
          }
        ]
      }
    ]
  },

  // ==========================================================
  // 03. GIGS & CLUB SETS (9 pure intimate gig frames)
  // ==========================================================
  {
    slug: 'gigs',
    code: '03',
    surface: 'dark',
    coverSrc: '/media/photography/gigs/gg-08-gardens-neon-trio.webp',
    coverWidth: 1400,
    coverHeight: 933,
    coverPosition: 'center 24%',
    gear: ['Sony ILCE-6300', 'Direct Flash', 'High-ISO Film Grain', 'Lightroom Grade'],
    driveLinks: [
      {
        label: 'GIGS SYMPHONIMA 2026',
        url: 'https://drive.google.com/drive/folders/1lLxyK3nP8VZsXBm5v1H-Gn8tGEtBTwgZ'
      },
      {
        label: 'THE GARDENS',
        url: 'https://drive.google.com/drive/folders/19gP12JeSSyMQvuGJLVsQ4GkXRg18qfJt'
      },
      {
        label: 'THE LUCY AT 25AM',
        url: 'https://drive.google.com/drive/folders/1qqe7pKf2z93qqpnBkbcoMiTTDnCcf3UG'
      },
      {
        label: 'APKRIND TONE FILM',
        url: 'https://drive.google.com/drive/folders/1FcHzCAxEldm8hiMk3QTD5uDeo6Y6Hcof'
      }
    ],
    en: {
      title: 'Gigs & Club Sets',
      shortTitle: 'Gigs',
      subtitle: 'Gigs Symphonima, The Gardens, 25AM Floor & APKRIND Tone Film',
      role: 'Gigs Photographer (Bukanofficial)',
      summary: 'Close-range intimate music rooms, direct-flash floor solos, overhead drum sticks, neon bar backlights, raw monochrome vocals, and nostalgic DIY film-tone gig nights.'
    },
    idText: {
      title: 'Foto Gigs',
      shortTitle: 'Gigs',
      subtitle: 'Gigs Symphonima, The Gardens, 25AM Floor & APKRIND Tone Film',
      role: 'Fotografer Gigs (Bukanofficial)',
      summary: 'Suasana musik ruang sempit dan klub intim: direct-flash lantai, sudut atas stik drum, neon bar belakang panggung, potret vokal hitam putih, hingga tone film DIY yang mentah.'
    },
    shoots: [
      {
        id: 'symphonima-gigs',
        name: 'Gigs Symphonima 2026',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/1R-9tx0xE7Z5Z8KMUimxc7OISrI88O7Gd',
        en: {
          subtitle: 'Overhead cymbals, drummer sticks, bass lines & backlit silhouettes',
          roleNote: 'Gigs Photographer (Bukanofficial)'
        },
        idText: {
          subtitle: 'Sudut atas simbal, stik drum, garis bass & siluet panggung',
          roleNote: 'Fotografer Gigs (Bukanofficial)'
        },
        frames: [
          {
            id: 'gg-01',
            code: 'GG-01',
            src: '/media/photography/gigs/gg-07-symphonima-overhead-kit.webp',
            width: 1400,
            height: 788,
            objectPosition: 'center 25%',
            aspectLabel: '16:9 OVERHEAD',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · High-Angle Grain',
            en: {
              title: 'Gigs Symphonima: Drummer & Floor Overhead',
              shoot: 'Gigs Symphonima 2026',
              role: 'Gigs Photographer (Bukanofficial)',
              caption: 'Raw overhead angle looking past drum sticks and bronze cymbals onto tangled cables and band.',
              alt: 'Overhead intimate gig photo from behind the drummer looking down at cymbals, cables, and musicians'
            },
            idText: {
              title: 'Gigs Symphonima: Sudut Atas Drummer',
              shoot: 'Gigs Symphonima 2026',
              role: 'Fotografer Gigs (Bukanofficial)',
              caption: 'Sudut tinggi mentah menyorot stik drum, simbal perunggu, kabel lantai, dan formasi band di bawah.',
              alt: 'Foto gigs sudut atas melewati stik drum dan simbal menuju kabel panggung dan personel band'
            }
          },
          {
            id: 'gg-02',
            code: 'GG-02',
            src: '/media/ingested/proj-03c/04-symphonima-cymbal.webp',
            width: 1400,
            height: 788,
            aspectLabel: '16:9 FLASH',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Overhead Flash',
            en: {
              title: 'Gigs Symphonima: Bass & Cymbal Overhead',
              shoot: 'Gigs Symphonima 2026',
              role: 'Gigs Photographer (Bukanofficial)',
              caption: 'High-angle direct flash pairing red bass fretboard lines with worn Zildjian bronze texture.',
              alt: 'Overhead concert photo capturing a bassist playing beside a bright Zildjian drum cymbal at Gigs Symphonima'
            },
            idText: {
              title: 'Gigs Symphonima: Bass & Simbal Atas',
              shoot: 'Gigs Symphonima 2026',
              role: 'Fotografer Gigs (Bukanofficial)',
              caption: 'Direct flash sudut atas memadukan garis fretboard bass merah dengan tekstur perunggu simbal Zildjian.',
              alt: 'Foto gigs sudut atas memperlihatkan bassist bermain di samping simbal Zildjian di Gigs Symphonima'
            }
          },
          {
            id: 'gg-03',
            code: 'GG-03',
            src: '/media/ingested/proj-03c/05-symphonima-silhouette.webp',
            width: 787,
            height: 1400,
            fit: 'contain',
            aspectLabel: '9:16 GIG',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Backlit Haze',
            en: {
              title: 'Gigs Symphonima: Blue Backdrop Silhouette',
              shoot: 'Gigs Symphonima 2026',
              role: 'Gigs Photographer (Bukanofficial)',
              caption: 'Vertical silhouette against blue projection haze with warm overhead rim light on hair and neck.',
              alt: 'Vertical concert photo of a guitarist silhouetted against a blue projection backdrop'
            },
            idText: {
              title: 'Gigs Symphonima: Siluet Gitaris Latar Biru',
              shoot: 'Gigs Symphonima 2026',
              role: 'Fotografer Gigs (Bukanofficial)',
              caption: 'Siluet vertikal di depan proyeksi biru dengan cahaya tepi hangat pada bahu dan gitar.',
              alt: 'Foto gigs vertikal gitaris berbentuk siluet di depan layar proyeksi biru'
            }
          }
        ]
      },
      {
        id: 'the-gardens-gigs',
        name: 'The Gardens',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/19gP12JeSSyMQvuGJLVsQ4GkXRg18qfJt',
        en: {
          subtitle: 'Neon phoenix lounge trio and intimate acoustic bar room',
          roleNote: 'Gigs Photographer & Colorist (Bukanofficial)'
        },
        idText: {
          subtitle: 'Trio akustik neon phoenix dan ruang bar akustik intim',
          roleNote: 'Fotografer Gigs & Colorist (Bukanofficial)'
        },
        frames: [
          {
            id: 'gg-04',
            code: 'GG-04',
            src: '/media/photography/gigs/gg-08-gardens-neon-trio.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 24%',
            aspectLabel: '3:2 NEON',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Cyan & Red Neon',
            en: {
              title: 'The Gardens: Neon Phoenix Acoustic Trio',
              shoot: 'The Gardens',
              role: 'Gigs Photographer (Bukanofficial)',
              caption: 'Moody cyan bar backlight contrasting against red neon phoenix wings behind the seated trio.',
              alt: 'Intimate club gig photo of an acoustic trio lit by blue LED tubes beside a glowing red neon phoenix sign'
            },
            idText: {
              title: 'The Gardens: Trio Akustik Neon Phoenix',
              shoot: 'The Gardens',
              role: 'Fotografer Gigs (Bukanofficial)',
              caption: 'Cahaya belakang tabung biru kontras dengan sayap neon merah di balik trio akustik.',
              alt: 'Foto gigs klub intim trio akustik berlatar lampu LED biru dan neon phoenix merah menyala'
            }
          },
          {
            id: 'gg-05',
            code: 'GG-05',
            src: '/media/ingested/proj-03a/06-06-stage-gardens.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 24%',
            aspectLabel: '3:2 CLUB',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Neon Tube Bars',
            en: {
              title: 'The Gardens: Live Acoustic Room',
              shoot: 'The Gardens',
              role: 'Gigs Photographer (Bukanofficial)',
              caption: 'Intimate club performance balancing cyan LED wall tubes against crisp vocalist metering.',
              alt: 'Intimate concert photo of a vocalist and band performing beneath glowing blue vertical tube lights at The Gardens'
            },
            idText: {
              title: 'The Gardens: Set Akustik Intim',
              shoot: 'The Gardens',
              role: 'Fotografer Gigs (Bukanofficial)',
              caption: 'Pertunjukan klub intim menyeimbangkan lampu tabung LED biru dengan eksposur vokalis yang bersih.',
              alt: 'Foto konser intim vokalis dan band tampil di bawah lampu tabung vertikal biru di The Gardens'
            }
          }
        ]
      },
      {
        id: 'the-lucy-25am-gigs',
        name: 'The Lucy at 25AM',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/1qqe7pKf2z93qqpnBkbcoMiTTDnCcf3UG',
        en: {
          subtitle: 'Direct-flash concrete floor solo & intimate monochrome vocal portrait',
          roleNote: 'Gigs Photographer & Colorist (Bukanofficial)'
        },
        idText: {
          subtitle: 'Solo lantai beton direct-flash & potret vokal monokrom intim',
          roleNote: 'Fotografer Gigs & Colorist (Bukanofficial)'
        },
        frames: [
          {
            id: 'gg-06',
            code: 'GG-06',
            src: '/media/ingested/proj-03c/02-thelucy-25am-flash.webp',
            width: 1400,
            height: 933,
            aspectLabel: '3:2 FLASH',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Direct Flash',
            en: {
              title: '25AM Gig: Direct-Flash Floor Solo',
              shoot: 'The Lucy at 25AM',
              role: 'Gigs Photographer (Bukanofficial)',
              caption: 'Overhead direct-flash floor frame capturing raw guitar energy outside stage trusses.',
              alt: 'Overhead direct-flash concert photo of a guitarist leaning back on concrete playing a red guitar'
            },
            idText: {
              title: '25AM Gig: Solo Lantai Direct-Flash',
              shoot: 'The Lucy at 25AM',
              role: 'Fotografer Gigs (Bukanofficial)',
              caption: 'Bidikan direct-flash dari atas lantai yang menangkap energi solo gitar secara mentah dan dekat.',
              alt: 'Foto gigs direct-flash dari atas memperlihatkan gitaris bermain gitar listrik merah di lantai'
            }
          },
          {
            id: 'gg-07',
            code: 'GG-07',
            src: '/media/photography/gigs/gg-10-25am-vocal-bw.webp',
            width: 933,
            height: 1400,
            fit: 'contain',
            aspectLabel: '2:3 B&W',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Monochrome Portrait',
            en: {
              title: '25AM Gig: Intimate Vocal Monochrome',
              shoot: 'The Lucy at 25AM',
              role: 'Gigs Photographer (Bukanofficial)',
              caption: 'Emotional black-and-white close frame capturing hand-over-heart phrasing against dark stage bokeh.',
              alt: 'Black and white intimate gig portrait of vocalist singing into microphone with hand pressed over chest'
            },
            idText: {
              title: '25AM Gig: Potret Vokal Monokrom',
              shoot: 'The Lucy at 25AM',
              role: 'Fotografer Gigs (Bukanofficial)',
              caption: 'Close-up hitam putih penuh emosi menangkap penghayatan vokalis dengan latar bokeh gelap.',
              alt: 'Potret gigs hitam putih vokalis bernyanyi ke mikrofon sambil meletakkan tangan di dada'
            }
          }
        ]
      },
      {
        id: 'apkrind-gigs',
        name: 'APKRIND Tone Film',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/1wW9T5QrCKPzp8E5pEAIuyXUHtHpAGupP',
        en: {
          subtitle: 'Night in 2000 warm film grade & raw DIY Marshall amp flash frames',
          roleNote: 'Gigs Photographer & Colorist (Bukanofficial)'
        },
        idText: {
          subtitle: 'Pengolahan warna film hangat Night in 2000 & flash ampli Marshall DIY',
          roleNote: 'Fotografer Gigs & Colorist (Bukanofficial)'
        },
        frames: [
          {
            id: 'gg-08',
            code: 'GG-08',
            src: '/media/archive/arc-s02-apkrind-film.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 22%',
            aspectLabel: '3:2 FILM',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Warm Film Grade',
            en: {
              title: 'APKRIND Tone Film: Night in 2000',
              shoot: 'APKRIND Tone Film',
              role: 'Gigs Photographer (Bukanofficial)',
              caption: 'Warm film-toned live frame capturing the frontman gesturing skyward under a disco ball.',
              alt: 'Film-toned live concert frame of a vocalist pointing upward beneath a disco ball and band backdrop'
            },
            idText: {
              title: 'APKRIND Tone Film: Night in 2000',
              shoot: 'APKRIND Tone Film',
              role: 'Fotografer Gigs (Bukanofficial)',
              caption: 'Pengolahan warna film hangat menangkap vokalis menunjuk ke atas di bawah bola disko.',
              alt: 'Foto gigs bernuansa film menampilkan vokalis menunjuk ke atas di bawah bola disko'
            }
          },
          {
            id: 'gg-09',
            code: 'GG-09',
            src: '/media/photography/gigs/gg-09-apkrind-amp-vert.webp',
            width: 933,
            height: 1400,
            fit: 'contain',
            aspectLabel: '2:3 DIY',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Raw Film Flash',
            en: {
              title: 'APKRIND: Bassist & Marshall Amp Stack',
              shoot: 'APKRIND Tone Film',
              role: 'Gigs Photographer (Bukanofficial)',
              caption: 'Dutch-angle vertical flash shot pairing red bass guitar beside vintage Marshall cabinets.',
              alt: 'Vertical tilted film-flash gig photo of a bassist beside a Marshall amp stack under NIGHT IN 2000 banner'
            },
            idText: {
              title: 'APKRIND: Bassist & Amp Marshall',
              shoot: 'APKRIND Tone Film',
              role: 'Fotografer Gigs (Bukanofficial)',
              caption: 'Bidikan vertikal miring dengan flash film menampilkan bass merah di samping tumpukan ampli Marshall.',
              alt: 'Foto gigs vertikal miring bassist di sebelah ampli Marshall berlatar spanduk NIGHT IN 2000'
            }
          }
        ]
      }
    ]
  },

  // ==========================================================
  // 04. SPORTS PHOTOGRAPHY (7 pure Futsal 2026 action frames)
  // ==========================================================
  {
    slug: 'sports',
    code: '04',
    surface: 'paper',
    coverSrc: '/media/ingested/proj-03d/01-hero-futsal-finish.webp',
    coverWidth: 1400,
    coverHeight: 933,
    gear: ['Sony ILCE-6300', '1/1000s High-Shutter', 'Burst Tracking', 'Lightroom Color'],
    driveLinks: [
      {
        label: 'Futsal 09102026 (Full Folder)',
        url: 'https://drive.google.com/drive/folders/1yfBDhVlVhWfPK6n_k_-Ed15dNvwnahno'
      }
    ],
    en: {
      title: 'Sports Photography',
      shortTitle: 'Sports',
      subtitle: 'Futsal 2026 Indoor Tournament (STMM vs UNY & Campus Matchups)',
      role: 'Sports Photographer (Bukanofficial)',
      summary: '100% pure indoor sports action series freezing penalty-box duels, goalkeeper saves, shoulder-to-shoulder sprints, aerial challenges, ball control, and raw post-goal emotion.'
    },
    idText: {
      title: 'Foto Olahraga',
      shortTitle: 'Olahraga',
      subtitle: 'Turnamen Futsal Indoor 2026 (STMM vs UNY & Laga Kampus)',
      role: 'Fotografer Olahraga (Bukanofficial)',
      summary: 'Seri 100% murni aksi olahraga indoor: duel kotak penalti, aksi penjaga gawang, adu sprint fisik, perebutan bola udara, kontrol dribble, hingga ekspresi kemenangan.'
    },
    shoots: [
      {
        id: 'futsal-2026',
        name: 'Futsal 2026 Indoor Action',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/1yfBDhVlVhWfPK6n_k_-Ed15dNvwnahno',
        en: {
          subtitle: 'Seven selected peak-action frames from the Futsal 09102026 indoor archive',
          roleNote: 'Sports Photographer (Bukanofficial)'
        },
        idText: {
          subtitle: 'Tujuh momen puncak aksi terpilih dari arsip pertandingan Futsal 09102026',
          roleNote: 'Fotografer Olahraga (Bukanofficial)'
        },
        frames: [
          {
            id: 'sp-01',
            code: 'SP-01',
            src: '/media/ingested/proj-03d/01-hero-futsal-finish.webp',
            width: 1400,
            height: 933,
            aspectLabel: '3:2 ACTION',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · High-Shutter Burst',
            en: {
              title: 'Futsal 2026: 1v1 Penalty-Box Finish',
              shoot: 'Futsal 2026 Indoor Action',
              role: 'Sports Photographer (Bukanofficial)',
              caption: 'Dutch-angle action frame freezing striker stride and UNY goalkeeper lunge inside the box.',
              alt: 'Action sports photo of a red-and-black futsal striker shooting 1v1 against the goalkeeper'
            },
            idText: {
              title: 'Futsal 2026: Duel 1v1 Depan Gawang',
              shoot: 'Futsal 2026 Indoor Action',
              role: 'Fotografer Olahraga (Bukanofficial)',
              caption: 'Sudut miring dinamis membekukan langkah penyerang dan kesiapan kiper UNY di kotak penalti.',
              alt: 'Foto aksi olahraga penyerang futsal berjersey merah-hitam berhadapan satu lawan satu dengan kiper'
            }
          },
          {
            id: 'sp-02',
            code: 'SP-02',
            src: '/media/ingested/proj-03d/02-futsal-aerial.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 20%',
            aspectLabel: '3:2 DUEL',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · High-Shutter Burst',
            en: {
              title: 'Futsal 2026: Mid-Air Challenge Duel',
              shoot: 'Futsal 2026 Indoor Action',
              role: 'Sports Photographer (Bukanofficial)',
              caption: 'Sharp mid-air collision capturing jersey motion, tape wrap, and player focus under indoor LEDs.',
              alt: 'Action photo of two futsal players jumping into an intense mid-air challenge on an indoor blue court'
            },
            idText: {
              title: 'Futsal 2026: Duel Udara Perebutan Bola',
              shoot: 'Futsal 2026 Indoor Action',
              role: 'Fotografer Olahraga (Bukanofficial)',
              caption: 'Momen lompatan udara membekukan gerak jersey dan ekspresi fokus kedua pemain di bawah lampu lapangan.',
              alt: 'Foto aksi dua pemain futsal berduel di udara di atas lapangan indoor biru'
            }
          },
          {
            id: 'sp-03',
            code: 'SP-03',
            src: '/media/photography/sports/sp-05-futsal-sprint-duel.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 18%',
            aspectLabel: '3:2 SPRINT',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Telephoto Compression',
            en: {
              title: 'Futsal 2026: Shoulder-to-Shoulder Sprint',
              shoot: 'Futsal 2026 Indoor Action',
              role: 'Sports Photographer (Bukanofficial)',
              caption: 'Tight 1v1 physical duel between #30 and #25 frozen crisply against shallow court bokeh.',
              alt: 'Close action photo of two futsal players (#30 in red-black and #25 in yellow-blue) battling shoulder to shoulder'
            },
            idText: {
              title: 'Futsal 2026: Adu Sprint Bahu ke Bahu',
              shoot: 'Futsal 2026 Indoor Action',
              role: 'Fotografer Olahraga (Bukanofficial)',
              caption: 'Duel fisik ketat antara pemain #30 dan #25 tertangkap tajam dengan latar lapangan blur dangkal.',
              alt: 'Foto aksi dekat dua pemain futsal (#30 merah-hitam dan #25 kuning-biru) berduel bahu ke bahu'
            }
          },
          {
            id: 'sp-04',
            code: 'SP-04',
            src: '/media/photography/sports/sp-04-futsal-strike-99.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 22%',
            aspectLabel: '3:2 STRIKE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Tilted Action Frame',
            en: {
              title: 'Futsal 2026: STMM #99 First-Pump Moment',
              shoot: 'Futsal 2026 Indoor Action',
              role: 'Sports Photographer (Bukanofficial)',
              caption: 'Dynamic diagonal horizon framing STMM #99 raising his fist in relief right over the match ball.',
              alt: 'Dynamic tilted sports photo of STMM futsal player #99 raising his arm smiling beside the ball'
            },
            idText: {
              title: 'Futsal 2026: Selebrasi STMM #99',
              shoot: 'Futsal 2026 Indoor Action',
              role: 'Fotografer Olahraga (Bukanofficial)',
              caption: 'Horizon miring dinamis membingkai pemain STMM #99 mengepalkan tangan tepat di atas bola.',
              alt: 'Foto olahraga sudut miring pemain futsal STMM #99 mengangkat tangan tersenyum di samping bola'
            }
          },
          {
            id: 'sp-05',
            code: 'SP-05',
            src: '/media/photography/sports/sp-03-futsal-keeper-net.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 22%',
            aspectLabel: '3:2 KEEPER',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Net Framing',
            en: {
              title: 'Futsal 2026: Goalkeeper Command in Box',
              shoot: 'Futsal 2026 Indoor Action',
              role: 'Sports Photographer (Bukanofficial)',
              caption: 'Crisp goalkeeper frame gripping the ball inside the goalposts scanning teammates for distribution.',
              alt: 'Futsal goalkeeper wearing black kit holding the ball inside the white goal net scanning the court'
            },
            idText: {
              title: 'Futsal 2026: Penguasaan Kiper di Gawang',
              shoot: 'Futsal 2026 Indoor Action',
              role: 'Fotografer Olahraga (Bukanofficial)',
              caption: 'Kiper berseragam hitam memegang bola di dalam gawang sembari membaca pergerakan rekan setim.',
              alt: 'Kiper futsal berkostum hitam memegang bola di dalam gawang putih mengamati lapangan'
            }
          },
          {
            id: 'sp-06',
            code: 'SP-06',
            src: '/media/photography/sports/sp-07-futsal-dribble-16.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 20%',
            aspectLabel: '3:2 DRIBBLE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Head-On Focus',
            en: {
              title: 'Futsal 2026: #16 Close Ball Control',
              shoot: 'Futsal 2026 Indoor Action',
              role: 'Sports Photographer (Bukanofficial)',
              caption: 'Arms stretched wide for balance as #16 kills ball speed cleanly with the right instep.',
              alt: 'Action photo of white-jersey futsal player #16 controlling the ball with arms extended for balance'
            },
            idText: {
              title: 'Futsal 2026: Kontrol Bola #16',
              shoot: 'Futsal 2026 Indoor Action',
              role: 'Fotografer Olahraga (Bukanofficial)',
              caption: 'Kedua lengan terbuka menjaga keseimbangan saat pemain #16 menghentikan bola dengan kaki kanan.',
              alt: 'Foto aksi pemain futsal berjersey putih nomor 16 mengontrol bola sambil merentangkan lengan'
            }
          },
          {
            id: 'sp-07',
            code: 'SP-07',
            src: '/media/photography/sports/sp-06-futsal-smile-goal.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 20%',
            aspectLabel: '3:2 EMOTION',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Candid Expression',
            en: {
              title: 'Futsal 2026: Post-Goal Relief',
              shoot: 'Futsal 2026 Indoor Action',
              role: 'Sports Photographer (Bukanofficial)',
              caption: 'Unfiltered smiling reaction from the STMM captain right in front of the opposing net.',
              alt: 'Candid sports portrait of smiling STMM futsal player wearing black headband jogging past the goal'
            },
            idText: {
              title: 'Futsal 2026: Ekspresi Selepas Gol',
              shoot: 'Futsal 2026 Indoor Action',
              role: 'Fotografer Olahraga (Bukanofficial)',
              caption: 'Reaksi senyum alami pemain STMM berikat kepala hitam melintas tepat di depan gawang.',
              alt: 'Potret olahraga candid pemain futsal STMM berikat kepala hitam tersenyum di depan gawang'
            }
          }
        ]
      }
    ]
  },

  // ==========================================================
  // 05. CULTURAL DOCUMENTARY (8 pure Kirab Budaya 2026 frames)
  // ==========================================================
  {
    slug: 'culture',
    code: '05',
    surface: 'dark',
    coverSrc: '/media/photography/culture/cu-04-kirab-street-march.webp',
    coverWidth: 1400,
    coverHeight: 788,
    coverPosition: 'center 24%',
    gear: ['Sony ILCE-6300', 'Natural Daylight', 'Window Diffused Light', 'Lightroom Color'],
    driveLinks: [
      {
        label: 'FOTO KIRAB 2026 (Parent)',
        url: 'https://drive.google.com/drive/folders/1jEeX6WfZ88NSnDZMRswJtp0CsLGqD7-q'
      },
      {
        label: 'Menuju makam',
        url: 'https://drive.google.com/drive/folders/1CTrRDH-1EHMiT2xgW46yRFon6ULK5s3x'
      },
      {
        label: 'Foto bersama',
        url: 'https://drive.google.com/drive/folders/1HWpvdn2Zihox8uIKCSzJMx0ymJ4NMMQ2'
      }
    ],
    en: {
      title: 'Cultural Documentary',
      shortTitle: 'Culture',
      subtitle: 'Kirab Budaya Desa Bungo 2026 (Kec. Wedung, Kab. Demak)',
      role: 'Cultural Documentary Photographer (Bukanofficial)',
      summary: '100% pure Javanese cultural storytelling capturing the complete Kirab Budaya 2026 procession: smoking incense rituals, sunlit street banners, striped lurik rebana ensembles, prayer chambers, and traditional community portraits.'
    },
    idText: {
      title: 'Foto Budaya',
      shortTitle: 'Budaya',
      subtitle: 'Kirab Budaya Desa Bungo 2026 (Kec. Wedung, Kab. Demak)',
      role: 'Fotografer Dokumenter Budaya (Bukanofficial)',
      summary: 'Seri 100% murni dokumenter budaya Jawa saat Kirab Budaya 2026: ritual pedupaan kemenyan, arak-arakan spanduk jalan desa, barisan penabuh rebana lurik, doa bersama, dan potret masyarakat berbusana adat.'
    },
    shoots: [
      {
        id: 'kirab-menuju-makam',
        name: 'Kirab Budaya: Menuju Makam Procession',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/1CTrRDH-1EHMiT2xgW46yRFon6ULK5s3x',
        en: {
          subtitle: 'Incense rituals, street banner march, rebana drummers & opening prayer',
          roleNote: 'Documentary Photographer (Bukanofficial)'
        },
        idText: {
          subtitle: 'Ritual kemenyan, arak-arakan jalan desa, penabuh rebana & doa bersama',
          roleNote: 'Fotografer Dokumenter (Bukanofficial)'
        },
        frames: [
          {
            id: 'cu-01',
            code: 'CU-01',
            src: '/media/photography/culture/cu-03-kirab-incense.webp',
            width: 787,
            height: 1400,
            fit: 'contain',
            aspectLabel: '9:16 RITUAL',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Pendopo Shade',
            en: {
              title: 'Kirab Budaya: Incense & Flower Offerings',
              shoot: 'Kirab Budaya: Menuju Makam Procession',
              role: 'Documentary Photographer (Bukanofficial)',
              caption: 'Vertical lead portrait holding the smoking incense brazier framed symmetrically by women in batik.',
              alt: 'Vertical documentary portrait of a Javanese procession leader holding a smoking incense vessel flanked by women holding flower bowls'
            },
            idText: {
              title: 'Kirab Budaya: Pedupaan & Bunga Sesaji',
              shoot: 'Kirab Budaya: Menuju Makam Procession',
              role: 'Fotografer Dokumenter (Bukanofficial)',
              caption: 'Potret vertikal pembawa pedupaan berasap diapit simetris oleh barisan ibu berbusana batik membawa bunga.',
              alt: 'Potret dokumenter vertikal pemimpin kirab memegang pedupaan berasap diapit perempuan membawa bokor bunga'
            }
          },
          {
            id: 'cu-02',
            code: 'CU-02',
            src: '/media/photography/culture/cu-04-kirab-street-march.webp',
            width: 1400,
            height: 788,
            objectPosition: 'center 24%',
            aspectLabel: '16:9 MARCH',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Morning Daylight',
            en: {
              title: 'Kirab Budaya: Desa Bungo Street Banner',
              shoot: 'Kirab Budaya: Menuju Makam Procession',
              role: 'Documentary Photographer (Bukanofficial)',
              caption: 'Opening march beneath sunlit trees with the Kirab Budaya Desa Bungo banner and golden tiered umbrellas.',
              alt: 'Wide daylight photo of youth carrying the Kirab Budaya Desa Bungo banner and tiered golden umbrellas'
            },
            idText: {
              title: 'Kirab Budaya: Arak-Arakan Desa Bungo',
              shoot: 'Kirab Budaya: Menuju Makam Procession',
              role: 'Fotografer Dokumenter (Bukanofficial)',
              caption: 'Pembukaan pawai di bawah terik pagi dengan spanduk Kirab Budaya Desa Bungo dan payung susun emas.',
              alt: 'Foto siang lebar barisan pemuda membawa spanduk Kirab Budaya Desa Bungo dan payung emas bertingkat'
            }
          },
          {
            id: 'cu-03',
            code: 'CU-03',
            src: '/media/ingested/proj-03d/03-kirab-rebana.webp',
            width: 1400,
            height: 788,
            objectPosition: 'center 28%',
            aspectLabel: '16:9 REBANA',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Hard Daylight',
            en: {
              title: 'Kirab Budaya: Lurik Rebana Ensemble',
              shoot: 'Kirab Budaya: Menuju Makam Procession',
              role: 'Documentary Photographer (Bukanofficial)',
              caption: 'Hard-daylight documentary frame tracking striped lurik musicians marching with rebana drums.',
              alt: 'Cultural procession photo of Javanese musicians wearing striped lurik shirts playing rebana drums outdoors'
            },
            idText: {
              title: 'Kirab Budaya: Barisan Penabuh Rebana',
              shoot: 'Kirab Budaya: Menuju Makam Procession',
              role: 'Fotografer Dokumenter (Bukanofficial)',
              caption: 'Dokumentasi cahaya siang tajam menampilkan barisan musisi lurik Jawa menabuh rebana di jalan desa.',
              alt: 'Foto kirab budaya barisan musisi Jawa berbaju lurik garis-garis menabuh rebana di jalan desa'
            }
          },
          {
            id: 'cu-04',
            code: 'CU-04',
            src: '/media/photography/culture/cu-05-kirab-rebana-close.webp',
            width: 1400,
            height: 788,
            objectPosition: 'center 18%',
            aspectLabel: '16:9 DETAIL',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Side-Light Motion',
            en: {
              title: 'Kirab Budaya: Rebana Drummers in Cadence',
              shoot: 'Kirab Budaya: Menuju Makam Procession',
              role: 'Documentary Photographer (Bukanofficial)',
              caption: 'Medium street frame emphasizing matching orange-striped lurik weave and hand rhythm on frame drums.',
              alt: 'Medium documentary shot of Javanese elders in striped lurik and blangkon playing rebana drums during procession'
            },
            idText: {
              title: 'Kirab Budaya: Irama Tabuhan Rebana',
              shoot: 'Kirab Budaya: Menuju Makam Procession',
              role: 'Fotografer Dokumenter (Bukanofficial)',
              caption: 'Bidikan medium jalanan menonjolkan tekstur kain lurik garis jingga dan ritme tangan menabuh rebana.',
              alt: 'Foto dokumenter medium penabuh rebana berbaju lurik dan blangkon saat arak-arakan'
            }
          },
          {
            id: 'cu-05',
            code: 'CU-05',
            src: '/media/ingested/proj-03d/04-kirab-prayer.webp',
            width: 1400,
            height: 788,
            objectPosition: 'center 22%',
            aspectLabel: '16:9 PRAYER',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Diffused Window Light',
            en: {
              title: 'Kirab Budaya: Opening Prayer Chamber',
              shoot: 'Kirab Budaya: Menuju Makam Procession',
              role: 'Documentary Photographer (Bukanofficial)',
              caption: 'Quiet indoor prayer sequence in traditional beskap and batik framed against backlit lace curtains.',
              alt: 'Traditional Javanese community elders praying indoors in batik and beskap attire during Kirab Budaya 2026'
            },
            idText: {
              title: 'Kirab Budaya: Doa Pembukaan Tradisional',
              shoot: 'Kirab Budaya: Menuju Makam Procession',
              role: 'Fotografer Dokumenter (Bukanofficial)',
              caption: 'Momen hening doa bersama berbusana beskap dan batik berlatar cahaya tirai putih lembut.',
              alt: 'Tokoh adat Jawa berdoa bersama mengenakan batik dan beskap saat Kirab Budaya 2026'
            }
          }
        ]
      },
      {
        id: 'kirab-foto-bersama',
        name: 'Kirab Budaya: Traditional Attire & Community',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/1HWpvdn2Zihox8uIKCSzJMx0ymJ4NMMQ2',
        en: {
          subtitle: 'Lurik portraits, keris elders, sage kebaya & ceremonial umbrellas under the pendopo',
          roleNote: 'Documentary Photographer (Bukanofficial)'
        },
        idText: {
          subtitle: 'Potret lurik, tokoh berkeris, kebaya hijau sage & payung susun di pendopo',
          roleNote: 'Fotografer Dokumenter (Bukanofficial)'
        },
        frames: [
          {
            id: 'cu-06',
            code: 'CU-06',
            src: '/media/photography/culture/cu-06-kirab-lurik-portrait.webp',
            width: 787,
            height: 1400,
            fit: 'contain',
            aspectLabel: '9:16 ATTIRE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Pendopo Portrait',
            en: {
              title: 'Kirab Budaya: Blue Lurik & Parang Batik',
              shoot: 'Kirab Budaya: Traditional Attire & Community',
              role: 'Documentary Photographer (Bukanofficial)',
              caption: 'Full-length warm portrait celebrating Javanese blue-striped lurik, blangkon, and classic parang batik.',
              alt: 'Vertical portrait of a smiling Javanese man wearing striped blue lurik, blangkon, and parang batik'
            },
            idText: {
              title: 'Kirab Budaya: Lurik Biru & Batik Parang',
              shoot: 'Kirab Budaya: Traditional Attire & Community',
              role: 'Fotografer Dokumenter (Bukanofficial)',
              caption: 'Potret penuh hangat menampilkan lurik garis biru, blangkon, dan jarik batik parang klasik.',
              alt: 'Potret vertikal pria Jawa tersenyum mengenakan lurik biru, blangkon, dan batik parang'
            }
          },
          {
            id: 'cu-07',
            code: 'CU-07',
            src: '/media/photography/culture/cu-07-kirab-ensemble-group.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 24%',
            aspectLabel: '3:2 GROUP',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Pendopo Group',
            en: {
              title: 'Kirab Budaya: Rebana & Keris Ensemble',
              shoot: 'Kirab Budaya: Traditional Attire & Community',
              role: 'Documentary Photographer (Bukanofficial)',
              caption: 'Group frame uniting the rebana musicians, incense bearer, and ceremonial keris holder under timber eaves.',
              alt: 'Group portrait of Javanese rebana musicians and elders holding drums, incense, and keris under a wooden pendopo'
            },
            idText: {
              title: 'Kirab Budaya: Foto Bersama Rebana & Keris',
              shoot: 'Kirab Budaya: Traditional Attire & Community',
              role: 'Fotografer Dokumenter (Bukanofficial)',
              caption: 'Foto bersama seluruh rombongan penabuh rebana, pembawa pedupaan, dan pemegang keris di pendopo kayu.',
              alt: 'Foto kelompok penabuh rebana dan sesepuh Jawa memegang rebana, pedupaan, serta keris di pendopo'
            }
          },
          {
            id: 'cu-08',
            code: 'CU-08',
            src: '/media/photography/culture/cu-08-kirab-community-umbrellas.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 24%',
            aspectLabel: '3:2 COMMUNITY',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Ceremonial Framing',
            en: {
              title: 'Kirab Budaya: Kebaya, Beskap & Golden Umbrellas',
              shoot: 'Kirab Budaya: Traditional Attire & Community',
              role: 'Documentary Photographer (Bukanofficial)',
              caption: 'Balanced community portrait beneath three golden ceremonial umbrellas in sage kebaya and batik.',
              alt: 'Community portrait in sage-green kebaya, lurik, and beskap beneath three golden ceremonial umbrellas'
            },
            idText: {
              title: 'Kirab Budaya: Kebaya, Beskap & Payung Emas',
              shoot: 'Kirab Budaya: Traditional Attire & Community',
              role: 'Fotografer Dokumenter (Bukanofficial)',
              caption: 'Potret kelompok simetris berbusana kebaya hijau sage, lurik, dan beskap di bawah tiga payung emas.',
              alt: 'Potret bersama masyarakat berkebaya hijau sage, lurik, dan beskap di bawah tiga payung susun emas'
            }
          }
        ]
      }
    ]
  },

  // ==========================================================
  // 06. PORTRAITS & PROFILE (7 pure portrait/profile frames)
  // ==========================================================
  {
    slug: 'portraits',
    code: '06',
    surface: 'paper',
    coverSrc: '/media/photography/portraits/pt-06-numinous-hydrant-color.webp',
    coverWidth: 933,
    coverHeight: 1400,
    coverPosition: 'center 20%',
    gear: ['Sony ILCE-6300', 'Hard-Key Studio Light', 'Architectural Framing', 'Lightroom Monochrome'],
    driveLinks: [
      {
        label: 'PROFILE SAYA',
        url: 'https://drive.google.com/drive/folders/1VWGAtpYvhxuRENsTgIWrBOqF-vdQf1bv'
      },
      {
        label: 'PHOTOSHOOT NUMINOUS CREW',
        url: 'https://drive.google.com/drive/folders/1HQFt8Np8ODFh64tiyJs1tJ8CLlKA7-oY'
      },
      {
        label: 'PETAK UMPET / poster',
        url: 'https://drive.google.com/drive/folders/1SASFfVk4lAg2ay1rI3pSsmRcvy_kOexV'
      }
    ],
    en: {
      title: 'Portraits & Profile',
      shortTitle: 'Portraits',
      subtitle: 'Profile Saya, Photoshoot Numinous Crew & Petak Umpet Cast',
      role: 'Portrait & Editorial Photographer (Bukanofficial)',
      summary: '100% pure portrait and profile archive combining personal campus profile photography, studio hard-key chiaroscuro, bold outdoor color studies, monochrome portraits, and symmetrical cast key visuals.'
    },
    idText: {
      title: 'Foto Profil & Potret',
      shortTitle: 'Potret',
      subtitle: 'Profile Saya, Photoshoot Numinous Crew & Pemeran Petak Umpet',
      role: 'Fotografer Potret & Editorial (Bukanofficial)',
      summary: 'Arsip 100% murni potret dan profil: foto profil kampus pribadi, potret studio chiaroscuro, studi warna dinding luar ruang, potret monokrom, dan key visual kelompok simetris.'
    },
    shoots: [
      {
        id: 'profile-and-numinous',
        name: 'Profile Saya & Photoshoot Numinous Crew',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/1HQFt8Np8ODFh64tiyJs1tJ8CLlKA7-oY',
        en: {
          subtitle: 'Personal profile portrait, red hydrant editorial, studio concrete & B&W portraits',
          roleNote: 'Photographer & Retoucher (Bukanofficial)'
        },
        idText: {
          subtitle: 'Foto profil pribadi, editorial hydrant merah, dinding beton studio & monokrom',
          roleNote: 'Fotografer & Retoucher (Bukanofficial)'
        },
        frames: [
          {
            id: 'pt-01',
            code: 'PT-01',
            src: '/media/archive/arc-k09-numinous-cone.webp',
            width: 933,
            height: 1400,
            fit: 'contain',
            aspectLabel: '2:3 PROFILE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Profile Saya',
            en: {
              title: 'Izzulfata: Campus Steps Profile Portrait',
              shoot: 'Profile Saya & Photoshoot Numinous Crew',
              role: 'Personal Profile Asset (Bukanofficial)',
              caption: 'Official full-length personal profile frame carrying an orange traffic cone in STMM Matekstosi uniform.',
              alt: 'Full-length personal profile portrait of Izzulfata wearing STMM Matekstosi shirt carrying an orange cone up stairs'
            },
            idText: {
              title: 'Izzulfata: Potret Profil Tangga Kampus',
              shoot: 'Profile Saya & Photoshoot Numinous Crew',
              role: 'Aset Profil Pribadi (Bukanofficial)',
              caption: 'Foto profil resmi penuh berseragam Matekstosi STMM MMTC sembari membawa traffic cone oranye.',
              alt: 'Potret profil penuh Izzulfata berseragam Matekstosi STMM membawa traffic cone oranye di tangga kampus'
            }
          },
          {
            id: 'pt-02',
            code: 'PT-02',
            src: '/media/photography/portraits/pt-06-numinous-hydrant-color.webp',
            width: 933,
            height: 1400,
            fit: 'contain',
            aspectLabel: '2:3 COLOR',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Natural Shade',
            en: {
              title: 'Numinous Crew: Red Hydrant Editorial',
              shoot: 'Profile Saya & Photoshoot Numinous Crew',
              role: 'Portrait Photographer (Bukanofficial)',
              caption: 'Bold crimson hydrant cabinet anchoring a relaxed editorial portrait against dark weathered concrete.',
              alt: 'Editorial vertical portrait of a crew member leaning against a red metal hydrant cabinet by a concrete wall'
            },
            idText: {
              title: 'Numinous Crew: Editorial Hydrant Merah',
              shoot: 'Profile Saya & Photoshoot Numinous Crew',
              role: 'Fotografer Potret (Bukanofficial)',
              caption: 'Kotak hydrant merah menyala memperkuat kontras potret editorial di depan dinding beton tua.',
              alt: 'Potret editorial vertikal anggota kru bersandar di kotak hydrant merah berlatar dinding beton'
            }
          },
          {
            id: 'pt-03',
            code: 'PT-03',
            src: '/media/photography/portraits/pt-07-numinous-concrete-color.webp',
            width: 933,
            height: 1400,
            fit: 'contain',
            aspectLabel: '2:3 STUDIO',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Directional Hard Light',
            en: {
              title: 'Numinous Crew: Slate Wall Full-Body',
              shoot: 'Profile Saya & Photoshoot Numinous Crew',
              role: 'Portrait Photographer (Bukanofficial)',
              caption: 'Minimalist full-length studio frame carved by directional side light and elongated floor shadow.',
              alt: 'Minimalist full-body editorial portrait standing against a grey concrete wall with dramatic side shadow'
            },
            idText: {
              title: 'Numinous Crew: Full-Body Dinding Beton',
              shoot: 'Profile Saya & Photoshoot Numinous Crew',
              role: 'Fotografer Potret (Bukanofficial)',
              caption: 'Potret penuh minimalis dibentuk cahaya samping keras dan bayangan lantai memanjang.',
              alt: 'Potret editorial penuh minimalis berdiri di depan dinding beton abu dengan bayangan samping tajam'
            }
          },
          {
            id: 'pt-04',
            code: 'PT-04',
            src: '/media/ingested/proj-03a/05-05-portrait-numinous.webp',
            width: 1200,
            height: 1800,
            fit: 'contain',
            aspectLabel: '2:3 CHIAROSCURO',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Hard-Key Light',
            en: {
              title: 'Numinous Crew: Hard-Key Chiaroscuro',
              shoot: 'Profile Saya & Photoshoot Numinous Crew',
              role: 'Portrait Photographer (Bukanofficial)',
              caption: 'Single directional hard key casting crisp wall shadow behind matte black hoodie embroidery.',
              alt: 'Editorial studio portrait lit with hard directional side light against a white wall'
            },
            idText: {
              title: 'Numinous Crew: Hard-Key Chiaroscuro',
              shoot: 'Profile Saya & Photoshoot Numinous Crew',
              role: 'Fotografer Potret (Bukanofficial)',
              caption: 'Lampu kunci tunggal keras membentuk bayangan tajam di dinding putih di belakang subjek.',
              alt: 'Potret editorial studio dengan cahaya samping keras di depan dinding putih'
            }
          },
          {
            id: 'pt-05',
            code: 'PT-05',
            src: '/media/ingested/proj-03d/05-numinous-hydrant-bw.webp',
            width: 933,
            height: 1400,
            fit: 'contain',
            aspectLabel: '2:3 B&W',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Monochrome Grade',
            en: {
              title: 'Numinous Crew: Hydrant Wall Monochrome',
              shoot: 'Profile Saya & Photoshoot Numinous Crew',
              role: 'Portrait Photographer (Bukanofficial)',
              caption: 'Black and white outdoor portrait pairing relaxed stance with weathered concrete wall texture.',
              alt: 'Black and white portrait of a crew member leaning beside a metal hydrant cabinet against a cracked wall'
            },
            idText: {
              title: 'Numinous Crew: Monokrom Dinding Hydrant',
              shoot: 'Profile Saya & Photoshoot Numinous Crew',
              role: 'Fotografer Potret (Bukanofficial)',
              caption: 'Potret hitam putih luar ruang memadukan pose santai dengan tekstur dinding retak.',
              alt: 'Potret hitam putih anggota kru bersandar di kotak hydrant berlatar dinding retak'
            }
          }
        ]
      },
      {
        id: 'petak-umpet-cast',
        name: 'Petak Umpet Cast Key Visuals',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/1SASFfVk4lAg2ay1rI3pSsmRcvy_kOexV',
        en: {
          subtitle: 'Symmetrical heritage wooden doorway ensemble cast portraits',
          roleNote: 'Portrait Photographer (Bukanofficial)'
        },
        idText: {
          subtitle: 'Seri potret pemeran simetris berbingkai pintu kayu klasik',
          roleNote: 'Fotografer Potret (Bukanofficial)'
        },
        frames: [
          {
            id: 'pt-06',
            code: 'PT-06',
            src: '/media/ingested/proj-03b/02-02-mockup-petakumpet.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 25%',
            aspectLabel: '3:2 CAST',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Natural Shade',
            en: {
              title: 'Petak Umpet: Doorway Ensemble Frame A',
              shoot: 'Petak Umpet Cast Key Visuals',
              role: 'Portrait Photographer (Bukanofficial)',
              caption: 'Playful peeking pose framed symmetrically between tall carved wooden shutters and brick walls.',
              alt: 'Editorial group photo of four kids peeking around tall wooden heritage doors framed by brick walls'
            },
            idText: {
              title: 'Petak Umpet: Bingkai Pintu Frame A',
              shoot: 'Petak Umpet Cast Key Visuals',
              role: 'Fotografer Potret (Bukanofficial)',
              caption: 'Pose mengintip ceria terbingkai simetris di antara daun pintu kayu tinggi dan dinding bata.',
              alt: 'Foto kelompok editorial empat anak mengintip di balik pintu kayu klasik berdinding bata'
            }
          },
          {
            id: 'pt-07',
            code: 'PT-07',
            src: '/media/archive/arc-c06-petakumpet-doorway.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 25%',
            aspectLabel: '3:2 CAST',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Natural Shade',
            en: {
              title: 'Petak Umpet: Doorway Ensemble Frame B',
              shoot: 'Petak Umpet Cast Key Visuals',
              role: 'Portrait Photographer (Bukanofficial)',
              caption: 'Alternate symmetrical doorway grouping balancing brick courtyard columns and open louvered doors.',
              alt: 'Editorial group portrait of four subjects standing inside wide wooden heritage doors'
            },
            idText: {
              title: 'Petak Umpet: Bingkai Pintu Frame B',
              shoot: 'Petak Umpet Cast Key Visuals',
              role: 'Fotografer Potret (Bukanofficial)',
              caption: 'Variasi komposisi simetris memanfaatkan pilar bata halaman dan daun pintu kayu terbuka.',
              alt: 'Potret editorial empat orang berdiri di bingkai pintu kayu klasik lebar'
            }
          }
        ]
      }
    ]
  },

  // ==========================================================
  // 07. EVENT & BROADCAST DOCUMENTATION (13 pure doc frames)
  // ==========================================================
  {
    slug: 'documentation',
    code: '07',
    surface: 'dark',
    coverSrc: '/media/ingested/proj-03b/01-01-hero-upnext.webp',
    coverWidth: 1400,
    coverHeight: 788,
    gear: ['Sony ILCE-6300', 'Fisheye Lens', 'Mixed Studio Light', 'Event Documentation'],
    driveLinks: [
      {
        label: 'UPNext',
        url: 'https://drive.google.com/drive/folders/1BCp5QjfCqPLiiJsUrv-yLYFGNHqsYT6j'
      },
      {
        label: 'BBC NEWS',
        url: 'https://drive.google.com/drive/folders/1GzyzBihaQFVl8i2itADZel6qgQgf-aAO'
      },
      {
        label: 'INAUGURASI 2026 / JPG',
        url: 'https://drive.google.com/drive/folders/1dVSxHOvVCdA2UJ0b8xv6gj03CjuxNcol'
      },
      {
        label: 'SHOWKLIK 2025 / TEKNIK',
        url: 'https://drive.google.com/drive/folders/1tZR_9f4tOeCKH6fAp-pT3wCQRVCK_EdL'
      }
    ],
    en: {
      title: 'Event & Broadcast Documentation',
      shortTitle: 'Docs',
      subtitle: 'UPNext, BBC News Visit, ON AIR Floors, Showklik FOH & Inaugurasi Ceremony',
      role: 'Documentation Photographer (Bukanofficial)',
      summary: 'Pure documentation photography capturing technical desks, studio camera floors, BBC News campus visits, lighting load-ins, and official ceremony coverage. FOH/switcher frames are strictly credited as Izzul documentation photography.'
    },
    idText: {
      title: 'Dokumentasi Acara & Broadcast',
      shortTitle: 'Dokumentasi',
      subtitle: 'UPNext, Kunjungan BBC News, Lantai ON AIR, FOH Showklik & Inaugurasi',
      role: 'Fotografer Dokumentasi (Bukanofficial)',
      summary: 'Dokumentasi murni di belakang meja teknis, lantai studio multi-kamera, kunjungan BBC News, pemasangan rigging, serta prosesi resmi kampus. Foto meja FOH/switcher dikreditkan secara jujur sebagai hasil dokumentasi foto Izzul.'
    },
    shoots: [
      {
        id: 'broadcast-studio-bbc',
        name: 'UPNext, ON AIR Studio & BBC News Visit',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/1GzyzBihaQFVl8i2itADZel6qgQgf-aAO',
        en: {
          subtitle: 'Live TV/radio studio floors, BBC News visit & outdoor cinema rig documentation',
          roleNote: 'Documentation Photographer (UPNext desk doc, not operator; Radio fisheye in frame)'
        },
        idText: {
          subtitle: 'Lantai studio TV/radio, kunjungan BBC News & dokumentasi rig kamera luar ruang',
          roleNote: 'Fotografer Dokumentasi (meja UPNext dokumentasi; fisheye radio Izzul dalam frame)'
        },
        frames: [
          {
            id: 'dc-01',
            code: 'DC-01',
            src: '/media/ingested/proj-03b/01-01-hero-upnext.webp',
            width: 1400,
            height: 788,
            aspectLabel: '16:9 STUDIO',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Ultra-Wide Studio',
            en: {
              title: 'UPNext Live Band Set & Studio Camera',
              shoot: 'UPNext, ON AIR Studio & BBC News Visit',
              role: 'Documentation Photographer (Bukanofficial)',
              caption: 'Wide TV studio frame pairing live band blocking, overhead lighting grid, and pedestal camera foreground.',
              alt: 'Wide TV studio documentation photo of a live band set and Grass Valley pedestal camera during UPNext'
            },
            idText: {
              title: 'Set Band Live UPNext & Kamera Studio',
              shoot: 'UPNext, ON AIR Studio & BBC News Visit',
              role: 'Fotografer Dokumentasi (Bukanofficial)',
              caption: 'Tangkapan lebar studio TV memadukan blocking band live, grid lampu atas, dan kamera pedestal.',
              alt: 'Foto dokumentasi lebar studio TV menampilkan set band live dan kamera pedestal Grass Valley pada UPNext'
            }
          },
          {
            id: 'dc-02',
            code: 'DC-02',
            src: '/media/archive/arc-b06-upnext-control.webp',
            width: 1400,
            height: 788,
            aspectLabel: '16:9 DOC',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Documentation Credit',
            en: {
              title: 'UPNext On-Air: vMix & Stream Deck (Doc)',
              shoot: 'UPNext, ON AIR Studio & BBC News Visit',
              role: 'Documentation Photographer (not desk operator)',
              caption: 'Control-room switching desk pairing RGB Stream Deck macros with dual vMix multiview monitors.',
              alt: 'Documentation photograph by Izzulfata of the live broadcast control room desk running vMix and Stream Deck'
            },
            idText: {
              title: 'UPNext On-Air: vMix & Stream Deck (Dok.)',
              shoot: 'UPNext, ON AIR Studio & BBC News Visit',
              role: 'Fotografer Dokumentasi (bukan operator alat)',
              caption: 'Stasiun switching memadukan macro pad Stream Deck RGB dan dua monitor multiview vMix.',
              alt: 'Foto dokumentasi karya Izzulfata memperlihatkan meja kontrol siaran vMix dan Stream Deck'
            }
          },
          {
            id: 'dc-03',
            code: 'DC-03',
            src: '/media/archive/arc-b01-studio-floor.webp',
            width: 1400,
            height: 933,
            aspectLabel: '3:2 FISHEYE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Fisheye Floor',
            en: {
              title: 'Mateks x Manarita: 4-Cam Studio Floor',
              shoot: 'UPNext, ON AIR Studio & BBC News Visit',
              role: 'Documentation Photographer (Bukanofficial)',
              caption: 'Wide fisheye studio floor view capturing four broadcast pedestal cameras, lit set, and comms crew.',
              alt: 'Wide fisheye view of four pedestal broadcast cameras and crew inside a lit television studio'
            },
            idText: {
              title: 'Mateks x Manarita: Lantai Studio 4 Kamera',
              shoot: 'UPNext, ON AIR Studio & BBC News Visit',
              role: 'Fotografer Dokumentasi (Bukanofficial)',
              caption: 'Tangkapan fisheye lebar empat kamera pedestal broadcast, set utama, dan kru headset intercom.',
              alt: 'Foto fisheye lebar empat kamera pedestal broadcast dan kru di studio televisi'
            }
          },
          {
            id: 'dc-04',
            code: 'DC-04',
            src: '/media/archive/arc-b03-radio-fisheye.webp',
            width: 1400,
            height: 933,
            aspectLabel: 'FISHEYE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Circular Fisheye',
            en: {
              title: 'Radio Control Room Circular Fisheye',
              shoot: 'UPNext, ON AIR Studio & BBC News Visit',
              role: 'Crew Operator (In Frame)',
              caption: 'Circular fisheye frame inside the radio control room showing Izzul beside console and booth glass.',
              alt: 'Circular fisheye photo of Izzulfata and radio crew inside the control room overlooking the ON AIR booth'
            },
            idText: {
              title: 'Fisheye Ruang Kontrol Radio',
              shoot: 'UPNext, ON AIR Studio & BBC News Visit',
              role: 'Operator Kru (Dalam Frame)',
              caption: 'Lensa fisheye melingkar menampilkan Izzul bersama kru di dekat konsol audio dan jendela ruang siar.',
              alt: 'Foto fisheye melingkar Izzulfata dan kru radio di ruang kontrol menghadap bilik ON AIR'
            }
          },
          {
            id: 'dc-05',
            code: 'DC-05',
            src: '/media/photography/documentation/dc-15-bbc-guest-phone.webp',
            width: 1400,
            height: 788,
            objectPosition: 'center 20%',
            aspectLabel: '16:9 VISIT',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · BBC News Visit',
            en: {
              title: 'BBC News Guest Capturing Studio Floor',
              shoot: 'UPNext, ON AIR Studio & BBC News Visit',
              role: 'Broadcast Documentation',
              caption: 'Visiting BBC News guest in press lanyard filming campus studio operations beside Matekstosi crew.',
              alt: 'BBC News guest wearing press lanyard filming on smartphone next to a Matekstosi student crew member'
            },
            idText: {
              title: 'Tamu BBC News Merekam Lantai Studio',
              shoot: 'UPNext, ON AIR Studio & BBC News Visit',
              role: 'Dokumentasi Broadcast',
              caption: 'Tamu BBC News berkalung lanyard pers merekam operasional studio didampingi kru Matekstosi.',
              alt: 'Tamu BBC News berkalung lanyard pers merekam dengan ponsel di samping kru mahasiswa Matekstosi'
            }
          },
          {
            id: 'dc-06',
            code: 'DC-06',
            src: '/media/archive/arc-b02-bbc-newsroom.webp',
            width: 1400,
            height: 788,
            objectPosition: 'center 22%',
            aspectLabel: '16:9 DOC',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Campus Visit',
            en: {
              title: 'BBC News Guest Studio Brief',
              shoot: 'UPNext, ON AIR Studio & BBC News Visit',
              role: 'Broadcast Documentation',
              caption: 'Visiting BBC News guest wearing press credentials speaking beside pedestal cameras.',
              alt: 'BBC News guest speaking with a Matekstosi crew member inside the broadcast studio'
            },
            idText: {
              title: 'Diskusi Studio Tamu BBC News',
              shoot: 'UPNext, ON AIR Studio & BBC News Visit',
              role: 'Dokumentasi Broadcast',
              caption: 'Tamu BBC News berdiskusi dengan perwakilan Matekstosi di lantai studio di depan kamera pedestal.',
              alt: 'Tamu BBC News berbicara dengan kru Matekstosi di dalam studio broadcast'
            }
          },
          {
            id: 'dc-07',
            code: 'DC-07',
            src: '/media/archive/arc-b07-bbc-studio-walk.webp',
            width: 1400,
            height: 788,
            objectPosition: 'center 20%',
            aspectLabel: '16:9 DOC',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Campus Visit',
            en: {
              title: 'BBC News Guest Studio Walkthrough',
              shoot: 'UPNext, ON AIR Studio & BBC News Visit',
              role: 'Broadcast Documentation',
              caption: 'Alternate floor angle capturing the BBC News guest briefed beside the jib crane and crew.',
              alt: 'BBC News visiting guest walking through the STMM MMTC studio beside a Matekstosi crew member and camera crane'
            },
            idText: {
              title: 'Tur Studio Tamu BBC News',
              shoot: 'UPNext, ON AIR Studio & BBC News Visit',
              role: 'Dokumentasi Broadcast',
              caption: 'Sudut pandang tambahan di lantai studio saat tamu BBC News mendapat penjelasan dekat crane kamera.',
              alt: 'Tamu BBC News berjalan di lantai studio STMM MMTC didampingi kru Matekstosi di samping crane kamera'
            }
          },
          {
            id: 'dc-08',
            code: 'DC-08',
            src: '/media/ingested/proj-03b/03-03-a-cinema-dp.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 22%',
            aspectLabel: '3:2 RIG DOC',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Outdoor Rig Doc',
            en: {
              title: 'Cinema Rig & Wireless Monitor Prep',
              shoot: 'UPNext, ON AIR Studio & BBC News Visit',
              role: 'Documentation Photographer (Bukanofficial)',
              caption: 'Outdoor field documentation of Tilta-caged Sony cinema camera, follow focus, and wireless audio unit.',
              alt: 'Close BTS photograph of a camera operator adjusting a rigged Sony cinema camera with matte box and wireless transmitter'
            },
            idText: {
              title: 'Persiapan Rig Kamera Sinema & Monitor',
              shoot: 'UPNext, ON AIR Studio & BBC News Visit',
              role: 'Fotografer Dokumentasi (Bukanofficial)',
              caption: 'Dokumentasi lapangan operator menyetel kamera Sony dengan matte box, follow focus, dan pemancar audio.',
              alt: 'Foto BTS dekat operator menyetel kamera sinema Sony ber-rig dengan matte box dan transmitter nirkabel'
            }
          }
        ]
      },
      {
        id: 'showklik-inaugurasi-docs',
        name: 'Showklik FOH & Inaugurasi Ceremony Docs',
        year: '2025 - 2026',
        driveUrl: 'https://drive.google.com/drive/folders/1dVSxHOvVCdA2UJ0b8xv6gj03CjuxNcol',
        en: {
          subtitle: 'FOH switching desks, intercom rigs, lighting load-in, BEM ceremony & crowd flash',
          roleNote: 'Event Documentation Photographer (not FOH/switcher operator)'
        },
        idText: {
          subtitle: 'Meja switching FOH, intercom, rigging lampu, prosesi BEM & flash penonton',
          roleNote: 'Fotografer Dokumentasi Acara (bukan operator FOH/switcher)'
        },
        frames: [
          {
            id: 'dc-09',
            code: 'DC-09',
            src: '/media/archive/arc-b05-showklik-foh.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 35%',
            aspectLabel: '3:2 FOH DOC',
            year: '2025',
            cameraNote: 'Sony ILCE-6300 · Documentation Credit',
            en: {
              title: 'Showklik 2025: Live FOH Switching Desk (Doc)',
              shoot: 'Showklik FOH & Inaugurasi Ceremony Docs',
              role: 'Documentation Photographer (not FOH operator)',
              caption: 'Wide documentation behind dual multiviewer laptops and comms headsets facing the main stage.',
              alt: 'Wide documentation photo by Izzulfata of the live FOH broadcast technical desk at Showklik 2025'
            },
            idText: {
              title: 'Showklik 2025: Meja Switching FOH (Dok.)',
              shoot: 'Showklik FOH & Inaugurasi Ceremony Docs',
              role: 'Fotografer Dokumentasi (bukan operator FOH)',
              caption: 'Dokumentasi lebar dari belakang dua laptop multiviewer dan headset komunikasi menghadap panggung.',
              alt: 'Foto dokumentasi meja teknis FOH siaran langsung Showklik 2025 karya Izzulfata'
            }
          },
          {
            id: 'dc-10',
            code: 'DC-10',
            src: '/media/ingested/proj-03b/05-05-c-inaugurasi-flag.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 24%',
            aspectLabel: '3:2 DOC',
            year: '2025',
            cameraNote: 'Sony ILCE-6300 · Fisheye Documentation',
            en: {
              title: 'Live Hardware Switcher & Hollyland Desk (Doc)',
              shoot: 'Showklik FOH & Inaugurasi Ceremony Docs',
              role: 'Documentation Photographer (not desk operator)',
              caption: 'Close fisheye frame documenting the portable switcher operator, Hollyland intercom dock, and cue comms.',
              alt: 'Close documentation photo of a live broadcast switcher operator wearing headphones beside a Hollyland intercom dock'
            },
            idText: {
              title: 'Meja Switcher & Intercom Hollyland (Dok.)',
              shoot: 'Showklik FOH & Inaugurasi Ceremony Docs',
              role: 'Fotografer Dokumentasi (bukan operator alat)',
              caption: 'Bidikan fisheye dekat mendokumentasikan operator switcher portabel dan dock intercom Hollyland.',
              alt: 'Foto dokumentasi dekat operator switcher siaran langsung memakai headphone di samping dock Hollyland'
            }
          },
          {
            id: 'dc-11',
            code: 'DC-11',
            src: '/media/archive/arc-k08-showklik-lighting-rig.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 22%',
            aspectLabel: '3:2 RIGGING',
            year: '2025',
            cameraNote: 'Sony ILCE-6300 · Backstage Load-In',
            en: {
              title: 'Showklik 2025: Stage Lighting Rigging Crew',
              shoot: 'Showklik FOH & Inaugurasi Ceremony Docs',
              role: 'Documentation Photographer (Bukanofficial)',
              caption: 'Load-in moment documenting a lighting technician mounting PAR fixtures and DMX cables before showtime.',
              alt: 'Backstage photo of a lighting crew technician setting up stage PAR fixtures on a truss bar at Showklik 2025'
            },
            idText: {
              title: 'Showklik 2025: Kru Rigging Lampu Panggung',
              shoot: 'Showklik FOH & Inaugurasi Ceremony Docs',
              role: 'Fotografer Dokumentasi (Bukanofficial)',
              caption: 'Persiapan panggung saat teknisi tata cahaya memasang lampu PAR dan kabel sebelum acara dimulai.',
              alt: 'Foto backstage teknisi tata cahaya memasang lampu PAR di bar rigging panggung Showklik 2025'
            }
          },
          {
            id: 'dc-12',
            code: 'DC-12',
            src: '/media/archive/arc-c07-inaugurasi-bem-flag.webp',
            width: 1400,
            height: 788,
            objectPosition: 'center 20%',
            aspectLabel: '16:9 EVENT',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Ceremony Coverage',
            en: {
              title: 'Inaugurasi 2026: BEM STMM MMTC Flag Ceremony',
              shoot: 'Showklik FOH & Inaugurasi Ceremony Docs',
              role: 'Event Documentation Photographer',
              caption: 'Stage inauguration moment documenting student officers holding the official BEM STMM MMTC banner.',
              alt: 'Stage ceremony frame showing STMM MMTC Yogyakarta student representatives holding the BEM banner'
            },
            idText: {
              title: 'Inaugurasi 2026: Prosesi Bendera BEM STMM MMTC',
              shoot: 'Showklik FOH & Inaugurasi Ceremony Docs',
              role: 'Fotografer Dokumentasi Acara',
              caption: 'Momen pelantikan panggung menampilkan perwakilan mahasiswa memegang bendera resmi BEM STMM MMTC Yogyakarta.',
              alt: 'Foto prosesi panggung perwakilan mahasiswa STMM MMTC Yogyakarta memegang bendera resmi BEM'
            }
          },
          {
            id: 'dc-13',
            code: 'DC-13',
            src: '/media/ingested/proj-03b/04-04-b-inaugurasi-crowd.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 25%',
            aspectLabel: '3:2 FLASH DRAG',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Rear-Curtain Flash',
            en: {
              title: 'Inaugurasi 2026: Shutter-Drag Crowd Energy',
              shoot: 'Showklik FOH & Inaugurasi Ceremony Docs',
              role: 'Event Documentation Photographer',
              caption: 'Direct-flash burst layered over slow shutter drag trailing warm venue lights behind the crowd.',
              alt: 'Energetic event photo using flash and shutter drag to freeze a smiling audience member raising an arm at Inaugurasi 2026'
            },
            idText: {
              title: 'Inaugurasi 2026: Energi Penonton Shutter-Drag',
              shoot: 'Showklik FOH & Inaugurasi Ceremony Docs',
              role: 'Fotografer Dokumentasi Acara',
              caption: 'Kombinasi direct-flash dan shutter lambat menangkap jejak lampu panggung di balik ekspresi penonton.',
              alt: 'Foto acara energik memakai flash dan shutter lambat membekukan penonton yang tersenyum mengangkat tangan'
            }
          }
        ]
      }
    ]
  }
];

export function getAllPhotographyFrames(): PhotographyFrame[] {
  return PHOTOGRAPHY_COLLECTIONS.flatMap((c) => c.shoots.flatMap((s) => s.frames));
}

export function getCollectionFrames(collection: PhotographyCollection): PhotographyFrame[] {
  return collection.shoots.flatMap((s) => s.frames);
}

export function getTotalShootCount(): number {
  return PHOTOGRAPHY_COLLECTIONS.reduce((sum, c) => sum + c.shoots.length, 0);
}
