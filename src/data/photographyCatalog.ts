import type { Locale } from '../i18n/translations';

export type PhotographyCollectionSlug =
  | 'stage-concerts'
  | 'sports-culture'
  | 'event-documentation'
  | 'editorial-portraits';

export const PHOTOGRAPHY_SLUGS: PhotographyCollectionSlug[] = [
  'stage-concerts',
  'sports-culture',
  'event-documentation',
  'editorial-portraits'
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
    backToAllPhotos: 'All Collections',
    folioLine: 'Bukanofficial Archive \u00b7 Sony ILCE-6300 \u00b7 2025 - 2026',
    heading: 'Bukanofficial Photograph',
    lead: 'Dedicated gallery uniting 35 verified photographs and event documentation stills across stage concerts, sports, Javanese cultural processions, studio broadcast floors, and editorial portraits, grouped cleanly by shoot with direct Google Drive folder links.',
    statFrames: 'Total Frames',
    statCollections: 'Collections',
    statShoots: 'Named Shoots',
    statBody: 'Primary Body',
    statYear: 'Year',
    switcherAria: 'Switch Bukanofficial Photograph collection',
    allCollectionsLabel: 'All Collections',
    openCollectionLabel: 'Open Dedicated Page',
    openDriveFolder: 'Open Drive Folder',
    prevCollectionLabel: 'Previous Collection',
    nextCollectionLabel: 'Next Collection',
    framesUnit: 'frames',
    shootsUnit: 'shoots',
    collectionCodeLabel: 'Collection',
    loadingLabel: 'Loading Bukanofficial Photograph...',
    closingHeading: 'Inspect the Rest of the Portfolio',
    closingBody: 'Jump to Vault of Creations on /archive for unseen video cuts and extra Drive folders, read 4 Production Studies, or return to the 9-board Monograph.',
    closingArchive: 'Open Vault of Creations (/archive)',
    closingStudies: 'Read 4 Production Studies',
    closingHome: 'Back to Monograph',
    closingCv: 'Open 3-Track CV',
    btsStripLabel: 'Dedicated Behind-the-Scenes Pages'
  },
  id: {
    backToMonograph: 'Kembali ke Monograf',
    backToAllPhotos: 'Semua Koleksi',
    folioLine: 'Arsip Bukanofficial \u00b7 Sony ILCE-6300 \u00b7 2025 - 2026',
    heading: 'Bukanofficial Photograph',
    lead: 'Halaman khusus yang menyatukan 35 karya fotografi dan dokumentasi terverifikasi meliputi konser panggung, olahraga, kirab budaya, lantai studio siaran, serta potret editorial, disusun rapi per sesi dengan tautan langsung ke folder Google Drive.',
    statFrames: 'Total Foto',
    statCollections: 'Koleksi',
    statShoots: 'Sesi Liputan',
    statBody: 'Kamera Utama',
    statYear: 'Tahun',
    switcherAria: 'Pindah koleksi Bukanofficial Photograph',
    allCollectionsLabel: 'Semua Koleksi',
    openCollectionLabel: 'Buka Halaman Khusus',
    openDriveFolder: 'Buka Folder Drive',
    prevCollectionLabel: 'Koleksi Sebelumnya',
    nextCollectionLabel: 'Koleksi Berikutnya',
    framesUnit: 'foto',
    shootsUnit: 'sesi',
    collectionCodeLabel: 'Koleksi',
    loadingLabel: 'Memuat Bukanofficial Photograph...',
    closingHeading: 'Telusuri Bagian Portofolio Lainnya',
    closingBody: 'Buka Vault of Creations di /archive untuk potongan video penuh dan indeks folder Drive, baca 4 Studi Produksi, atau kembali ke Monograf 9 board.',
    closingArchive: 'Buka Vault of Creations (/archive)',
    closingStudies: 'Baca 4 Studi Produksi',
    closingHome: 'Kembali ke Monograf',
    closingCv: 'Buka CV 3 Jalur',
    btsStripLabel: 'Halaman Khusus Di Balik Layar'
  }
};

export const PHOTOGRAPHY_COLLECTIONS: PhotographyCollection[] = [
  // ==========================================================
  // 01. STAGE & CONCERTS (12 frames)
  // ==========================================================
  {
    slug: 'stage-concerts',
    code: '01',
    surface: 'dark',
    coverSrc: '/media/ingested/proj-03c/03-mahakal-lotm-guitar.webp',
    coverWidth: 1400,
    coverHeight: 933,
    coverPosition: 'center 28%',
    gear: ['Sony ILCE-6300', 'Direct-Flash', 'Fisheye Ultra-Wide', 'High-ISO Metering', 'Lightroom'],
    driveLinks: [
      {
        label: 'MAHAKAL AT LOTM 2026',
        url: 'https://drive.google.com/drive/folders/18O9dtc4Ex93CtmdtatlXpYrJRBZDai-D'
      },
      {
        label: 'THE LUCY AT 25AM',
        url: 'https://drive.google.com/drive/folders/1qqe7pKf2z93qqpnBkbcoMiTTDnCcf3UG'
      },
      {
        label: 'The lucy at chroma 2026',
        url: 'https://drive.google.com/drive/folders/1QQovZNAL2ETzBLkZMjv-dDRdYcJsJwWv'
      },
      {
        label: 'THE GARDENS',
        url: 'https://drive.google.com/drive/folders/19gP12JeSSyMQvuGJLVsQ4GkXRg18qfJt'
      }
    ],
    en: {
      title: 'Stage & Live Concerts',
      shortTitle: 'Stage & Concerts',
      subtitle: 'M4HAKAL, The Lucy, Gigs Symphonima, The Gardens & APKRIND',
      role: 'Photographer & Retoucher (Bukanofficial)',
      summary: 'Live music frames shot under harsh colored LED washes, stage haze, and late-night direct-flash floors. Spot metering preserves skin tones and instrument texture without washing out stage highlights.'
    },
    idText: {
      title: 'Panggung & Konser Live',
      shortTitle: 'Panggung & Konser',
      subtitle: 'M4HAKAL, The Lucy, Gigs Symphonima, The Gardens & APKRIND',
      role: 'Fotografer & Retoucher (Bukanofficial)',
      summary: 'Dokumentasi musik live di bawah sorotan LED warna pekat, kabut panggung, dan direct-flash lantai. Spot metering menjaga warna kulit serta tekstur instrumen tetap utuh tanpa highlight pecah.'
    },
    shoots: [
      {
        id: 'mahakal-sets',
        name: 'M4HAKAL Live Sets',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/18O9dtc4Ex93CtmdtatlXpYrJRBZDai-D',
        en: {
          subtitle: 'LOTM 2026, AXPO & Chroma 2026 monochrome series',
          roleNote: 'Photographer & Colorist (Bukanofficial)'
        },
        idText: {
          subtitle: 'Seri panggung LOTM 2026, AXPO & monokrom Chroma 2026',
          roleNote: 'Fotografer & Colorist (Bukanofficial)'
        },
        frames: [
          {
            id: 'pht-01',
            code: 'SC-01',
            src: '/media/ingested/proj-03a/01-01-stage-mahakal.webp',
            width: 1400,
            height: 933,
            aspectLabel: '3:2 LIVE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Warm Stage Wash',
            en: {
              title: 'M4HAKAL Stage Guitar Duo',
              shoot: 'M4HAKAL Live Sets',
              role: 'Photographer (Bukanofficial)',
              caption: 'Warm amber stage light framing bass and guitar interaction across the neck silhouette.',
              alt: 'Warm orange-lit concert photo of M4HAKAL guitarists performing side by side on stage'
            },
            idText: {
              title: 'Duet Gitar Panggung M4HAKAL',
              shoot: 'M4HAKAL Live Sets',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Cahaya panggung jingga hangat membingkai interaksi gitar dan bass di atas panggung.',
              alt: 'Foto konser bernuansa jingga hangat menampilkan duet gitaris M4HAKAL di atas panggung'
            }
          },
          {
            id: 'pht-02',
            code: 'SC-02',
            src: '/media/ingested/proj-03c/03-mahakal-lotm-guitar.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 28%',
            aspectLabel: '3:2 LED',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Teal Backlight',
            en: {
              title: 'M4HAKAL LOTM: Teal Backlit Guitarist',
              shoot: 'M4HAKAL Live Sets',
              role: 'Photographer (Bukanofficial)',
              caption: 'Blue LED bars cutting through venue haze across denim fabric and guitar headstock.',
              alt: 'Concert photo of a guitarist wearing a denim jacket lit from behind by blue LED stage bars at LOTM 2026'
            },
            idText: {
              title: 'M4HAKAL LOTM: Gitaris Backlight Teal',
              shoot: 'M4HAKAL Live Sets',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Sorotan bar LED biru menembus kabut panggung menonjolkan tekstur jaket denim dan headstock gitar.',
              alt: 'Foto konser gitaris berjaket denim dengan cahaya balik lampu LED biru di LOTM 2026'
            }
          },
          {
            id: 'pht-03',
            code: 'SC-03',
            src: '/media/ingested/proj-03a/02-02-portrait-bassist.webp',
            width: 1200,
            height: 1800,
            fit: 'contain',
            aspectLabel: '2:3 STAGE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Split Blue/Red Wash',
            en: {
              title: 'Bassist Stage Portrait (Blue Wash)',
              shoot: 'M4HAKAL Live Sets',
              role: 'Photographer (Bukanofficial)',
              caption: 'Low-angle vertical frame catching split cyan and warm wash on natural wood bass grain.',
              alt: 'Vertical concert portrait of a bassist playing a natural wood bass guitar under blue and red stage lighting'
            },
            idText: {
              title: 'Potret Panggung Bassist (Blue Wash)',
              shoot: 'M4HAKAL Live Sets',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Bingkai vertikal sudut rendah menangkap gradasi cahaya biru dan merah di bodi kayu bass.',
              alt: 'Potret konser vertikal seorang bassist memainkan bass kayu di bawah cahaya biru dan merah'
            }
          },
          {
            id: 'pht-04',
            code: 'SC-04',
            src: '/media/archive/arc-s01-mahakal-chroma-bw.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 25%',
            aspectLabel: '3:2 B&W',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Monochrome Grain',
            en: {
              title: 'M4HAKAL at Chroma 2026 (Monochrome)',
              shoot: 'M4HAKAL Live Sets',
              role: 'Photographer (Bukanofficial)',
              caption: 'High-contrast monochrome concert frame illuminated by stage backlight flare and natural grain.',
              alt: 'High-contrast black and white photo of a guitarist performing on stage at Chroma 2026'
            },
            idText: {
              title: 'M4HAKAL di Chroma 2026 (Monokrom)',
              shoot: 'M4HAKAL Live Sets',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Potret konser hitam putih berkontras tinggi dengan flare cahaya balik dan tekstur grain alami.',
              alt: 'Foto konser hitam putih gitaris bermain di panggung Chroma 2026'
            }
          }
        ]
      },
      {
        id: 'the-lucy-sets',
        name: 'The Lucy Live & Backstage',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/1qqe7pKf2z93qqpnBkbcoMiTTDnCcf3UG',
        en: {
          subtitle: 'Full-band stage wides, 25AM direct-flash floor solo, drum fisheye & green room',
          roleNote: 'Photographer & Retoucher (Bukanofficial)'
        },
        idText: {
          subtitle: 'Panggung penuh, solo lantai direct-flash 25AM, fisheye drum & backstage',
          roleNote: 'Fotografer & Retoucher (Bukanofficial)'
        },
        frames: [
          {
            id: 'pht-05',
            code: 'SC-05',
            src: '/media/ingested/proj-03c/01-hero-thelucy-wide.webp',
            width: 1400,
            height: 933,
            aspectLabel: '3:2 WIDE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Cyan Stage Wash',
            en: {
              title: 'The Lucy Full-Band Stage Wide',
              shoot: 'The Lucy Live & Backstage',
              role: 'Photographer (Bukanofficial)',
              caption: 'Symmetric full-band framing anchored by the LED moon backdrop and teal floor beams.',
              alt: 'Wide concert photograph of The Lucy performing on a cyan-lit stage beneath a glowing circular backdrop'
            },
            idText: {
              title: 'Panggung Lebar Full-Band The Lucy',
              shoot: 'The Lucy Live & Backstage',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Komposisi simetris full-band dengan latar lingkaran LED dan sorotan lampu teal dari lantai.',
              alt: 'Foto konser lebar The Lucy tampil di panggung bercahaya biru cyan di bawah layar lingkaran'
            }
          },
          {
            id: 'pht-06',
            code: 'SC-06',
            src: '/media/ingested/proj-03c/02-thelucy-25am-flash.webp',
            width: 1400,
            height: 933,
            aspectLabel: '3:2 FLASH',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Direct Flash',
            en: {
              title: 'The Lucy 25AM: Direct-Flash Floor Solo',
              shoot: 'The Lucy Live & Backstage',
              role: 'Photographer (Bukanofficial)',
              caption: 'Overhead direct-flash floor frame capturing raw guitar energy outside stage trusses.',
              alt: 'Overhead direct-flash concert photo of a guitarist leaning back on concrete playing a red guitar'
            },
            idText: {
              title: 'The Lucy 25AM: Solo Lantai Direct-Flash',
              shoot: 'The Lucy Live & Backstage',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Bidikan direct-flash dari atas lantai yang menangkap energi solo gitar secara mentah dan dekat.',
              alt: 'Foto konser direct-flash dari atas memperlihatkan gitaris bermain gitar listrik merah sambil bersandar di lantai'
            }
          },
          {
            id: 'pht-07',
            code: 'SC-07',
            src: '/media/ingested/proj-03a/03-03-stage-drum-fisheye.webp',
            width: 1400,
            height: 933,
            aspectLabel: '3:2 FISHEYE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Ultra-Wide Fisheye',
            en: {
              title: 'Overhead Drum-Kit Fisheye to Crowd',
              shoot: 'The Lucy Live & Backstage',
              role: 'Photographer (Bukanofficial)',
              caption: 'Behind-the-kit fisheye perspective looking past cymbals across the wood stage and packed hall.',
              alt: 'Wide fisheye concert shot from behind the drum kit looking out over the band and auditorium crowd'
            },
            idText: {
              title: 'Fisheye Atas Drum Menghadap Penonton',
              shoot: 'The Lucy Live & Backstage',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Perspektif fisheye dari belakang set drum menyorot lantai kayu panggung hingga deretan penonton.',
              alt: 'Foto konser fisheye lebar dari belakang drum menghadap seluruh panggung dan penonton auditorium'
            }
          },
          {
            id: 'pht-08',
            code: 'SC-08',
            src: '/media/ingested/proj-03c/06-thelucy-backstage.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 24%',
            aspectLabel: '3:2 CAND',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Backstage Grain',
            en: {
              title: 'Green Room Setlist Review',
              shoot: 'The Lucy Live & Backstage',
              role: 'Photographer (Bukanofficial)',
              caption: 'Quiet candid moment backstage as vocalists check printed setlists and song order before showtime.',
              alt: 'Candid backstage photo of two band members seated on black sofas reading printed setlists before going on stage'
            },
            idText: {
              title: 'Cek Setlist di Ruang Tunggu Backstage',
              shoot: 'The Lucy Live & Backstage',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Momen tenang di balik panggung saat personel meninjau urutan lagu cetak sebelum tampil.',
              alt: 'Foto candid backstage dua personel band duduk di sofa hitam membaca lembaran setlist'
            }
          }
        ]
      },
      {
        id: 'symphonima-gardens-apkrind',
        name: 'Gigs Symphonima, The Gardens & APKRIND',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/19gP12JeSSyMQvuGJLVsQ4GkXRg18qfJt',
        en: {
          subtitle: 'Overhead gig flash, backlit silhouettes, intimate club sets & warm film grade',
          roleNote: 'Photographer & Colorist (Bukanofficial)'
        },
        idText: {
          subtitle: 'Flash gigs sudut atas, siluet panggung, klub intim & tone film hangat',
          roleNote: 'Fotografer & Colorist (Bukanofficial)'
        },
        frames: [
          {
            id: 'pht-09',
            code: 'SC-09',
            src: '/media/ingested/proj-03c/04-symphonima-cymbal.webp',
            width: 1400,
            height: 788,
            aspectLabel: '16:9 FLASH',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Overhead Flash',
            en: {
              title: 'Gigs Symphonima: Bass & Cymbal Overhead',
              shoot: 'Gigs Symphonima, The Gardens & APKRIND',
              role: 'Photographer (Bukanofficial)',
              caption: 'High-angle direct flash pairing red bass fretboard lines with worn Zildjian bronze texture.',
              alt: 'Overhead concert photo capturing a bassist playing beside a bright Zildjian drum cymbal at Gigs Symphonima'
            },
            idText: {
              title: 'Gigs Symphonima: Sudut Atas Bass & Simbal',
              shoot: 'Gigs Symphonima, The Gardens & APKRIND',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Direct flash sudut atas memadukan garis fretboard bass merah dengan tekstur perunggu simbal Zildjian.',
              alt: 'Foto konser sudut atas memperlihatkan bassist bermain di samping simbal Zildjian di Gigs Symphonima'
            }
          },
          {
            id: 'pht-10',
            code: 'SC-10',
            src: '/media/ingested/proj-03c/05-symphonima-silhouette.webp',
            width: 787,
            height: 1400,
            fit: 'contain',
            aspectLabel: '9:16 STAGE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Backlit Grain',
            en: {
              title: 'Gigs Symphonima: Blue Backdrop Guitarist',
              shoot: 'Gigs Symphonima, The Gardens & APKRIND',
              role: 'Photographer (Bukanofficial)',
              caption: 'Vertical silhouette against blue projection haze with warm overhead rim light on hair and neck.',
              alt: 'Vertical concert photo of a guitarist silhouetted against a blue projection backdrop'
            },
            idText: {
              title: 'Gigs Symphonima: Siluet Gitaris Latar Biru',
              shoot: 'Gigs Symphonima, The Gardens & APKRIND',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Siluet vertikal di depan proyeksi biru dengan cahaya tepi hangat pada bahu dan gitar.',
              alt: 'Foto konser vertikal gitaris berbentuk siluet di depan layar proyeksi biru'
            }
          },
          {
            id: 'pht-11',
            code: 'SC-11',
            src: '/media/ingested/proj-03a/06-06-stage-gardens.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 24%',
            aspectLabel: '3:2 LIVE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Neon Tube Bars',
            en: {
              title: 'The Gardens Live Acoustic Set',
              shoot: 'Gigs Symphonima, The Gardens & APKRIND',
              role: 'Photographer (Bukanofficial)',
              caption: 'Intimate club performance balancing cyan LED wall tubes against crisp vocalist metering.',
              alt: 'Intimate concert photo of a vocalist and band performing beneath glowing blue vertical tube lights at The Gardens'
            },
            idText: {
              title: 'Set Akustik Live The Gardens',
              shoot: 'Gigs Symphonima, The Gardens & APKRIND',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Pertunjukan klub intim menyeimbangkan lampu tabung LED biru dengan eksposur vokalis yang bersih.',
              alt: 'Foto konser intim vokalis dan band tampil di bawah lampu tabung vertikal biru di The Gardens'
            }
          },
          {
            id: 'pht-12',
            code: 'SC-12',
            src: '/media/archive/arc-s02-apkrind-film.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 22%',
            aspectLabel: '3:2 FILM',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Warm Film Grade',
            en: {
              title: 'APKRIND Tone Film: Night in 2000',
              shoot: 'Gigs Symphonima, The Gardens & APKRIND',
              role: 'Photographer (Bukanofficial)',
              caption: 'Warm film-toned live frame capturing the frontman gesturing skyward under a disco ball.',
              alt: 'Film-toned live concert frame of a vocalist pointing upward beneath a disco ball and band backdrop'
            },
            idText: {
              title: 'APKRIND Tone Film: Night in 2000',
              shoot: 'Gigs Symphonima, The Gardens & APKRIND',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Pengolahan warna film hangat menangkap vokalis menunjuk ke atas di bawah bola disko.',
              alt: 'Foto konser bernuansa film menampilkan vokalis menunjuk ke atas di bawah bola disko'
            }
          }
        ]
      }
    ]
  },

  // ==========================================================
  // 02. SPORTS & CULTURE (4 frames)
  // ==========================================================
  {
    slug: 'sports-culture',
    code: '02',
    surface: 'paper',
    coverSrc: '/media/ingested/proj-03d/01-hero-futsal-finish.webp',
    coverWidth: 1400,
    coverHeight: 933,
    gear: ['Sony ILCE-6300', 'High-Shutter Burst', 'Natural Daylight', 'Lightroom Color'],
    driveLinks: [
      {
        label: 'Futsal 09102026 (50 Frames)',
        url: 'https://drive.google.com/drive/folders/1yfBDhVlVhWfPK6n_k_-Ed15dNvwnahno'
      },
      {
        label: 'PORTOFOLIO (ROOT DRIVE)',
        url: 'https://drive.google.com/drive/folders/1vfRgVaAbx3yuVJFyAvk-vZociPPaIHBC'
      }
    ],
    en: {
      title: 'Sports & Cultural Documentary',
      shortTitle: 'Sports & Culture',
      subtitle: 'Futsal 2026 Indoor Action & Kirab Budaya 2026 Procession',
      role: 'Sports & Documentary Photographer (Bukanofficial)',
      summary: 'High-shutter burst coverage freezing fast 1v1 futsal duels indoors alongside natural-light Javanese cultural storytelling during Kirab Budaya 2026.'
    },
    idText: {
      title: 'Olahraga & Dokumenter Budaya',
      shortTitle: 'Olahraga & Budaya',
      subtitle: 'Aksi Futsal Indoor 2026 & Prosesi Kirab Budaya 2026',
      role: 'Fotografer Olahraga & Dokumenter (Bukanofficial)',
      summary: 'Mode burst shutter tinggi membekukan duel futsal 1v1 di lapangan indoor berdampingan dengan liputan dokumenter tradisi Jawa saat Kirab Budaya 2026.'
    },
    shoots: [
      {
        id: 'futsal-2026',
        name: 'Futsal 2026 (vs UNY & STMM)',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/1yfBDhVlVhWfPK6n_k_-Ed15dNvwnahno',
        en: {
          subtitle: 'High-shutter indoor court bursts from the 50-frame match set',
          roleNote: 'Sports Photographer (Bukanofficial)'
        },
        idText: {
          subtitle: 'Seleksi aksi shutter cepat dari set 50 foto pertandingan indoor',
          roleNote: 'Fotografer Olahraga (Bukanofficial)'
        },
        frames: [
          {
            id: 'pht-13',
            code: 'SP-01',
            src: '/media/ingested/proj-03d/01-hero-futsal-finish.webp',
            width: 1400,
            height: 933,
            aspectLabel: '3:2 ACTION',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · High-Shutter Burst',
            en: {
              title: 'Futsal 2026: 1v1 Penalty-Box Finish',
              shoot: 'Futsal 2026 (vs UNY & STMM)',
              role: 'Photographer (Bukanofficial)',
              caption: 'Dutch-angle action frame freezing striker stride and UNY goalkeeper lunge inside the box.',
              alt: 'Action sports photo of a red-and-black futsal striker shooting 1v1 against the goalkeeper'
            },
            idText: {
              title: 'Futsal 2026: Duel 1v1 Depan Gawang',
              shoot: 'Futsal 2026 (vs UNY & STMM)',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Sudut miring dinamis membekukan langkah penyerang dan kesiapan kiper UNY di kotak penalti.',
              alt: 'Foto aksi olahraga penyerang futsal berjersey merah-hitam berhadapan satu lawan satu dengan kiper'
            }
          },
          {
            id: 'pht-14',
            code: 'SP-02',
            src: '/media/ingested/proj-03d/02-futsal-aerial.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 20%',
            aspectLabel: '3:2 ACTION',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · High-Shutter Burst',
            en: {
              title: 'Futsal 2026: Mid-Air Challenge Duel',
              shoot: 'Futsal 2026 (vs UNY & STMM)',
              role: 'Photographer (Bukanofficial)',
              caption: 'Sharp mid-air collision capturing jersey motion, tape wrap, and player focus under indoor LEDs.',
              alt: 'Action photo of two futsal players jumping into an intense mid-air challenge on an indoor blue court'
            },
            idText: {
              title: 'Futsal 2026: Duel Udara Perebutan Bola',
              shoot: 'Futsal 2026 (vs UNY & STMM)',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Momen lompatan udara membekukan gerak jersey dan ekspresi fokus kedua pemain di bawah lampu lapangan.',
              alt: 'Foto aksi dua pemain futsal berduel di udara di atas lapangan indoor biru'
            }
          }
        ]
      },
      {
        id: 'kirab-budaya-2026',
        name: 'Kirab Budaya 2026',
        year: '2026',
        en: {
          subtitle: 'Javanese street procession, rebana ensembles & opening prayer',
          roleNote: 'Documentary Photographer (Bukanofficial)'
        },
        idText: {
          subtitle: 'Arak-arakan kirab budaya Jawa, penabuh rebana & doa pembukaan',
          roleNote: 'Fotografer Dokumenter (Bukanofficial)'
        },
        frames: [
          {
            id: 'pht-15',
            code: 'SP-03',
            src: '/media/ingested/proj-03d/03-kirab-rebana.webp',
            width: 1400,
            height: 788,
            objectPosition: 'center 28%',
            aspectLabel: '16:9 DOC',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Hard Daylight',
            en: {
              title: 'Kirab Budaya: Lurik Rebana Ensemble',
              shoot: 'Kirab Budaya 2026',
              role: 'Photographer (Bukanofficial)',
              caption: 'Hard-daylight documentary frame tracking striped lurik musicians marching with rebana drums.',
              alt: 'Cultural procession photo of Javanese musicians wearing striped lurik shirts playing rebana drums outdoors'
            },
            idText: {
              title: 'Kirab Budaya: Barisan Penabuh Rebana',
              shoot: 'Kirab Budaya 2026',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Dokumentasi cahaya siang tajam menampilkan barisan musisi lurik Jawa menabuh rebana di jalan desa.',
              alt: 'Foto kirab budaya barisan musisi Jawa berbaju lurik garis-garis menabuh rebana di jalan desa'
            }
          },
          {
            id: 'pht-16',
            code: 'SP-04',
            src: '/media/ingested/proj-03d/04-kirab-prayer.webp',
            width: 1400,
            height: 788,
            objectPosition: 'center 22%',
            aspectLabel: '16:9 DOC',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Diffused Window Light',
            en: {
              title: 'Kirab Budaya: Opening Prayer Chamber',
              shoot: 'Kirab Budaya 2026',
              role: 'Photographer (Bukanofficial)',
              caption: 'Quiet indoor prayer sequence in traditional beskap and batik framed against backlit lace curtains.',
              alt: 'Traditional Javanese community elders praying indoors in batik and beskap attire during Kirab Budaya 2026'
            },
            idText: {
              title: 'Kirab Budaya: Doa Pembukaan Tradisional',
              shoot: 'Kirab Budaya 2026',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Momen hening doa bersama berbusana beskap dan batik berlatar cahaya tirai putih lembut.',
              alt: 'Tokoh adat Jawa berdoa bersama mengenakan batik dan beskap saat Kirab Budaya 2026'
            }
          }
        ]
      }
    ]
  },

  // ==========================================================
  // 03. EVENT & BROADCAST DOCUMENTATION (14 frames)
  // ==========================================================
  {
    slug: 'event-documentation',
    code: '03',
    surface: 'dark',
    coverSrc: '/media/ingested/proj-03b/01-01-hero-upnext.webp',
    coverWidth: 1400,
    coverHeight: 788,
    gear: ['Sony ILCE-6300', 'Fisheye Lens', 'Natural & Mixed Light', 'Event Documentation'],
    driveLinks: [
      {
        label: 'UPNext',
        url: 'https://drive.google.com/drive/folders/1BCp5QjfCqPLiiJsUrv-yLYFGNHqsYT6j'
      },
      {
        label: 'ON AIR RADIO & TV',
        url: 'https://drive.google.com/drive/folders/18zLt9er2wGFUkNgwTXR2R0qm3mWqH2-v'
      },
      {
        label: 'INAUGURASI 2026 / JPG',
        url: 'https://drive.google.com/drive/folders/1dVSxHOvVCdA2UJ0b8xv6gj03CjuxNcol'
      },
      {
        label: 'INAUGURASI 2026 / RAW',
        url: 'https://drive.google.com/drive/folders/1X8Vu0pDEak-E9YUJfHmgtXsTXceQEby7'
      }
    ],
    en: {
      title: 'Event & Broadcast Documentation',
      shortTitle: 'Event Docs',
      subtitle: 'Showklik 2025, UPNext, BBC News Visit & Inaugurasi 2026',
      role: 'Documentation Photographer (Bukanofficial)',
      summary: 'Complete event and studio documentation captured behind FOH desks, lighting trusses, multi-cam floors, BBC News campus visits, and Inaugurasi STMM MMTC 2026. FOH/switcher photos are strictly credited as Izzul documentation photography.'
    },
    idText: {
      title: 'Dokumentasi Acara & Broadcast',
      shortTitle: 'Dokumentasi',
      subtitle: 'Showklik 2025, UPNext, Kunjungan BBC News & Inaugurasi 2026',
      role: 'Fotografer Dokumentasi (Bukanofficial)',
      summary: 'Kumpulan foto dokumentasi di belakang meja FOH, truss lampu, lantai studio multi-kamera, kunjungan BBC News, serta Inaugurasi STMM MMTC 2026. Foto operator meja FOH/switcher dikreditkan secara jujur sebagai hasil dokumentasi foto Izzul.'
    },
    shoots: [
      {
        id: 'showklik-2025',
        name: 'Showklik 2025 Production Doc',
        year: '2025',
        en: {
          subtitle: 'Stage finale, live FOH switching desk, switcher intercom & lighting load-in',
          roleNote: 'Documentation Photographer (Bukanofficial, not FOH operator)'
        },
        idText: {
          subtitle: 'Panggung utama, meja switching FOH, switcher intercom & rigging lampu',
          roleNote: 'Fotografer Dokumentasi (Bukanofficial, bukan operator FOH)'
        },
        frames: [
          {
            id: 'pht-17',
            code: 'ED-01',
            src: '/media/ingested/proj-03a/04-04-stage-showklik.webp',
            width: 1400,
            height: 933,
            aspectLabel: '3:2 STAGE',
            year: '2025',
            cameraNote: 'Sony ILCE-6300 · Red LED Stage',
            en: {
              title: 'Showklik 2025: Crimson Stage Finale',
              shoot: 'Showklik 2025 Production Doc',
              role: 'Documentation Photographer',
              caption: 'Crowd perspective framing vocalist arms wide beneath crimson projection visuals.',
              alt: 'Stage finale photo at Showklik 2025 showing a vocalist raising both arms before a red projection backdrop'
            },
            idText: {
              title: 'Showklik 2025: Puncak Panggung Merah',
              shoot: 'Showklik 2025 Production Doc',
              role: 'Fotografer Dokumentasi',
              caption: 'Sudut penonton membingkai vokalis merentangkan tangan di depan visual proyeksi merah.',
              alt: 'Foto puncak acara Showklik 2025 memperlihatkan vokalis merentangkan tangan di depan layar merah'
            }
          },
          {
            id: 'pht-18',
            code: 'ED-02',
            src: '/media/archive/arc-b05-showklik-foh.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 35%',
            aspectLabel: '3:2 FOH DOC',
            year: '2025',
            cameraNote: 'Sony ILCE-6300 · Documentation Credit',
            en: {
              title: 'Showklik 2025: Live FOH Switching Desk (Doc)',
              shoot: 'Showklik 2025 Production Doc',
              role: 'Event Documentation Photographer (not FOH operator)',
              caption: 'Wide documentation behind dual multiviewer laptops and comms headsets facing the main stage.',
              alt: 'Wide documentation photo by Izzul Fata of the live FOH broadcast technical desk at Showklik 2025'
            },
            idText: {
              title: 'Showklik 2025: Meja Switching FOH (Dok.)',
              shoot: 'Showklik 2025 Production Doc',
              role: 'Fotografer Dokumentasi (bukan operator FOH)',
              caption: 'Dokumentasi lebar dari belakang dua laptop multiviewer dan headset komunikasi menghadap panggung.',
              alt: 'Foto dokumentasi meja teknis FOH siaran langsung Showklik 2025 karya Izzul Fata'
            }
          },
          {
            id: 'pht-19',
            code: 'ED-03',
            src: '/media/ingested/proj-03b/05-05-c-inaugurasi-flag.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 24%',
            aspectLabel: '3:2 DOC',
            year: '2025',
            cameraNote: 'Sony ILCE-6300 · Fisheye Documentation',
            en: {
              title: 'Live Hardware Switcher & Hollyland Desk (Doc)',
              shoot: 'Showklik 2025 Production Doc',
              role: 'Event Documentation Photographer (not desk operator)',
              caption: 'Close fisheye frame documenting the portable switcher operator, Hollyland intercom dock, and cue comms.',
              alt: 'Close documentation photo of a live broadcast switcher operator wearing headphones beside a Hollyland intercom dock'
            },
            idText: {
              title: 'Meja Switcher & Intercom Hollyland (Dok.)',
              shoot: 'Showklik 2025 Production Doc',
              role: 'Fotografer Dokumentasi (bukan operator alat)',
              caption: 'Bidikan fisheye dekat mendokumentasikan operator switcher portabel dan dock intercom Hollyland.',
              alt: 'Foto dokumentasi dekat operator switcher siaran langsung memakai headphone di samping dock Hollyland'
            }
          },
          {
            id: 'pht-20',
            code: 'ED-04',
            src: '/media/archive/arc-k08-showklik-lighting-rig.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 22%',
            aspectLabel: '3:2 RIGGING',
            year: '2025',
            cameraNote: 'Sony ILCE-6300 · Backstage Load-In',
            en: {
              title: 'Showklik 2025: Stage Lighting Rigging Crew',
              shoot: 'Showklik 2025 Production Doc',
              role: 'Bukanofficial Backstage Doc',
              caption: 'Load-in moment documenting a lighting technician mounting PAR fixtures and DMX cables before showtime.',
              alt: 'Backstage photo of a lighting crew technician setting up stage PAR fixtures on a truss bar at Showklik 2025'
            },
            idText: {
              title: 'Showklik 2025: Kru Rigging Lampu Panggung',
              shoot: 'Showklik 2025 Production Doc',
              role: 'Dokumentasi Backstage Bukanofficial',
              caption: 'Persiapan panggung saat teknisi tata cahaya memasang lampu PAR dan kabel sebelum acara dimulai.',
              alt: 'Foto backstage teknisi tata cahaya memasang lampu PAR di bar rigging panggung Showklik 2025'
            }
          }
        ]
      },
      {
        id: 'broadcast-studio-bbc',
        name: 'UPNext, Studio Broadcast & BBC News Visit',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/1BCp5QjfCqPLiiJsUrv-yLYFGNHqsYT6j',
        en: {
          subtitle: 'Live TV/radio studio documentation, BBC News campus visit & cinema camera prep',
          roleNote: 'Documentation Photographer (UPNext desk doc, not operator; Radio fisheye in frame)'
        },
        idText: {
          subtitle: 'Dokumentasi studio TV/radio, kunjungan BBC News & persiapan rig kamera',
          roleNote: 'Fotografer Dokumentasi (meja UPNext dokumentasi; fisheye radio Izzul dalam frame)'
        },
        frames: [
          {
            id: 'pht-21',
            code: 'ED-05',
            src: '/media/ingested/proj-03b/01-01-hero-upnext.webp',
            width: 1400,
            height: 788,
            aspectLabel: '16:9 STUDIO',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Ultra-Wide Studio',
            en: {
              title: 'UPNext Live Band Set & Studio Camera',
              shoot: 'UPNext, Studio Broadcast & BBC News Visit',
              role: 'Documentation Photographer (Bukanofficial)',
              caption: 'Wide TV studio frame pairing live band blocking, overhead lighting grid, and pedestal camera foreground.',
              alt: 'Wide TV studio documentation photo of a live band set and Grass Valley pedestal camera during UPNext'
            },
            idText: {
              title: 'Set Band Live UPNext & Kamera Studio',
              shoot: 'UPNext, Studio Broadcast & BBC News Visit',
              role: 'Fotografer Dokumentasi (Bukanofficial)',
              caption: 'Tangkapan lebar studio TV memadukan blocking band live, grid lampu atas, dan kamera pedestal.',
              alt: 'Foto dokumentasi lebar studio TV menampilkan set band live dan kamera pedestal Grass Valley pada UPNext'
            }
          },
          {
            id: 'pht-22',
            code: 'ED-06',
            src: '/media/archive/arc-b06-upnext-control.webp',
            width: 1400,
            height: 788,
            aspectLabel: '16:9 DOC',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Documentation Credit',
            en: {
              title: 'UPNext On-Air: vMix & Stream Deck (Doc)',
              shoot: 'UPNext, Studio Broadcast & BBC News Visit',
              role: 'Event Documentation Photographer (not desk operator)',
              caption: 'Control-room switching desk pairing RGB Stream Deck macros with dual vMix multiview monitors.',
              alt: 'Documentation photograph by Izzul Fata of the live broadcast control room desk running vMix and Stream Deck'
            },
            idText: {
              title: 'UPNext On-Air: vMix & Stream Deck (Dok.)',
              shoot: 'UPNext, Studio Broadcast & BBC News Visit',
              role: 'Fotografer Dokumentasi (bukan operator alat)',
              caption: 'Stasiun switching memadukan macro pad Stream Deck RGB dan dua monitor multiview vMix.',
              alt: 'Foto dokumentasi karya Izzul Fata memperlihatkan meja kontrol siaran vMix dan Stream Deck'
            }
          },
          {
            id: 'pht-23',
            code: 'ED-07',
            src: '/media/archive/arc-b01-studio-floor.webp',
            width: 1400,
            height: 933,
            aspectLabel: '3:2 FISHEYE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Fisheye Floor',
            en: {
              title: 'Mateks x Manarita: 4-Cam Studio Floor',
              shoot: 'UPNext, Studio Broadcast & BBC News Visit',
              role: 'Bukanofficial Documentation',
              caption: 'Wide fisheye studio floor view capturing four broadcast pedestal cameras, lit set, and comms crew.',
              alt: 'Wide fisheye view of four pedestal broadcast cameras and crew inside a lit television studio'
            },
            idText: {
              title: 'Mateks x Manarita: Lantai Studio 4 Kamera',
              shoot: 'UPNext, Studio Broadcast & BBC News Visit',
              role: 'Dokumentasi Bukanofficial',
              caption: 'Tangkapan fisheye lebar empat kamera pedestal broadcast, set utama, dan kru headset intercom.',
              alt: 'Foto fisheye lebar empat kamera pedestal broadcast dan kru di studio televisi'
            }
          },
          {
            id: 'pht-24',
            code: 'ED-08',
            src: '/media/archive/arc-b03-radio-fisheye.webp',
            width: 1400,
            height: 933,
            aspectLabel: 'FISHEYE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Circular Fisheye',
            en: {
              title: 'Radio Control Room Circular Fisheye',
              shoot: 'UPNext, Studio Broadcast & BBC News Visit',
              role: 'Crew Operator (In Frame)',
              caption: 'Circular fisheye frame inside the radio control room showing Izzul beside console and booth glass.',
              alt: 'Circular fisheye photo of Izzul Fata and radio crew inside the control room overlooking the ON AIR booth'
            },
            idText: {
              title: 'Fisheye Ruang Kontrol Radio',
              shoot: 'UPNext, Studio Broadcast & BBC News Visit',
              role: 'Operator Kru (Dalam Frame)',
              caption: 'Lensa fisheye melingkar menampilkan Izzul bersama kru di dekat konsol audio dan jendela ruang siar.',
              alt: 'Foto fisheye melingkar Izzul Fata dan kru radio di ruang kontrol menghadap bilik ON AIR'
            }
          },
          {
            id: 'pht-25',
            code: 'ED-09',
            src: '/media/archive/arc-b02-bbc-newsroom.webp',
            width: 1400,
            height: 788,
            objectPosition: 'center 22%',
            aspectLabel: '16:9 DOC',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Campus Visit',
            en: {
              title: 'BBC News Guest Studio Brief',
              shoot: 'UPNext, Studio Broadcast & BBC News Visit',
              role: 'Broadcast Documentation',
              caption: 'Visiting BBC News guest wearing press credentials speaking beside pedestal cameras.',
              alt: 'BBC News guest speaking with a Matekstosi crew member inside the broadcast studio'
            },
            idText: {
              title: 'Diskusi Studio Tamu BBC News',
              shoot: 'UPNext, Studio Broadcast & BBC News Visit',
              role: 'Dokumentasi Broadcast',
              caption: 'Tamu BBC News berdiskusi dengan perwakilan Matekstosi di lantai studio di depan kamera pedestal.',
              alt: 'Tamu BBC News berbicara dengan kru Matekstosi di dalam studio broadcast'
            }
          },
          {
            id: 'pht-26',
            code: 'ED-10',
            src: '/media/archive/arc-b07-bbc-studio-walk.webp',
            width: 1400,
            height: 788,
            objectPosition: 'center 20%',
            aspectLabel: '16:9 DOC',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Campus Visit',
            en: {
              title: 'BBC News Guest Studio Walkthrough',
              shoot: 'UPNext, Studio Broadcast & BBC News Visit',
              role: 'Broadcast Documentation',
              caption: 'Alternate floor angle capturing the BBC News guest briefed beside the jib crane and crew.',
              alt: 'BBC News visiting guest walking through the STMM MMTC studio beside a Matekstosi crew member and camera crane'
            },
            idText: {
              title: 'Tur Studio Tamu BBC News',
              shoot: 'UPNext, Studio Broadcast & BBC News Visit',
              role: 'Dokumentasi Broadcast',
              caption: 'Sudut pandang tambahan di lantai studio saat tamu BBC News mendapat penjelasan dekat crane kamera.',
              alt: 'Tamu BBC News berjalan di lantai studio STMM MMTC didampingi kru Matekstosi di samping crane kamera'
            }
          },
          {
            id: 'pht-27',
            code: 'ED-11',
            src: '/media/ingested/proj-03b/03-03-a-cinema-dp.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 22%',
            aspectLabel: '3:2 BTS',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Outdoor Rig Doc',
            en: {
              title: 'Cinema Rig & Wireless Monitor Prep',
              shoot: 'UPNext, Studio Broadcast & BBC News Visit',
              role: 'Documentation Photographer (Bukanofficial)',
              caption: 'Outdoor field documentation of Tilta-caged Sony cinema camera, follow focus, and wireless audio unit.',
              alt: 'Close BTS photograph of a camera operator adjusting a rigged Sony cinema camera with matte box and wireless transmitter'
            },
            idText: {
              title: 'Persiapan Rig Kamera Sinema & Monitor',
              shoot: 'UPNext, Studio Broadcast & BBC News Visit',
              role: 'Fotografer Dokumentasi (Bukanofficial)',
              caption: 'Dokumentasi lapangan operator menyetel kamera Sony dengan matte box, follow focus, dan pemancar audio.',
              alt: 'Foto BTS dekat operator menyetel kamera sinema Sony ber-rig dengan matte box dan transmitter nirkabel'
            }
          }
        ]
      },
      {
        id: 'inaugurasi-2026',
        name: 'Inaugurasi STMM MMTC 2026',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/1dVSxHOvVCdA2UJ0b8xv6gj03CjuxNcol',
        en: {
          subtitle: 'Stage LED halftone speakers, BEM flag ceremony & shutter-drag crowd energy',
          roleNote: 'Event Photographer (Bukanofficial)'
        },
        idText: {
          subtitle: 'Panggung LED halftone, prosesi bendera BEM & energi penonton shutter lambat',
          roleNote: 'Fotografer Acara (Bukanofficial)'
        },
        frames: [
          {
            id: 'pht-28',
            code: 'ED-12',
            src: '/media/archive/arc-c05-inaugurasi-led.webp',
            width: 1400,
            height: 788,
            aspectLabel: '16:9 STAGE',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · LED Wall Balance',
            en: {
              title: 'Inaugurasi 2026: Halftone LED Stage',
              shoot: 'Inaugurasi STMM MMTC 2026',
              role: 'Event Photographer',
              caption: 'Wide stage frame contrasting speakers on podiums against a large monochrome halftone LED wall.',
              alt: 'Wide event photo of presenters standing before a giant monochrome halftone LED wall during Inaugurasi 2026'
            },
            idText: {
              title: 'Inaugurasi 2026: Panggung LED Halftone',
              shoot: 'Inaugurasi STMM MMTC 2026',
              role: 'Fotografer Acara',
              caption: 'Komposisi lebar memadukan pembawa acara di panggung dengan visual LED monokrom halftone.',
              alt: 'Foto lebar panggung Inaugurasi 2026 dengan pembawa acara di depan layar LED halftone besar'
            }
          },
          {
            id: 'pht-29',
            code: 'ED-13',
            src: '/media/archive/arc-c07-inaugurasi-bem-flag.webp',
            width: 1400,
            height: 788,
            objectPosition: 'center 20%',
            aspectLabel: '16:9 EVENT',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Ceremony Coverage',
            en: {
              title: 'Inaugurasi 2026: BEM STMM MMTC Flag Ceremony',
              shoot: 'Inaugurasi STMM MMTC 2026',
              role: 'Event Photographer',
              caption: 'Stage inauguration moment documenting student officers holding the official BEM STMM MMTC banner.',
              alt: 'Stage ceremony frame showing STMM MMTC Yogyakarta student representatives holding the BEM banner'
            },
            idText: {
              title: 'Inaugurasi 2026: Prosesi Bendera BEM STMM MMTC',
              shoot: 'Inaugurasi STMM MMTC 2026',
              role: 'Fotografer Acara',
              caption: 'Momen pelantikan panggung menampilkan perwakilan mahasiswa memegang bendera resmi BEM STMM MMTC Yogyakarta.',
              alt: 'Foto prosesi panggung perwakilan mahasiswa STMM MMTC Yogyakarta memegang bendera resmi BEM'
            }
          },
          {
            id: 'pht-30',
            code: 'ED-14',
            src: '/media/ingested/proj-03b/04-04-b-inaugurasi-crowd.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 25%',
            aspectLabel: '3:2 FLASH DRAG',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Rear-Curtain Flash',
            en: {
              title: 'Inaugurasi 2026: Shutter-Drag Crowd Energy',
              shoot: 'Inaugurasi STMM MMTC 2026',
              role: 'Event Photographer',
              caption: 'Direct-flash burst layered over slow shutter drag trailing warm venue lights behind the crowd.',
              alt: 'Energetic event photo using flash and shutter drag to freeze a smiling audience member raising an arm at Inaugurasi 2026'
            },
            idText: {
              title: 'Inaugurasi 2026: Energi Penonton Shutter-Drag',
              shoot: 'Inaugurasi STMM MMTC 2026',
              role: 'Fotografer Acara',
              caption: 'Kombinasi direct-flash dan shutter lambat menangkap jejak lampu panggung di balik ekspresi penonton.',
              alt: 'Foto acara energik memakai flash dan shutter lambat membekukan penonton yang tersenyum mengangkat tangan'
            }
          }
        ]
      }
    ]
  },

  // ==========================================================
  // 04. EDITORIAL & PORTRAITS (5 frames)
  // ==========================================================
  {
    slug: 'editorial-portraits',
    code: '04',
    surface: 'paper',
    coverSrc: '/media/ingested/proj-03b/02-02-mockup-petakumpet.webp',
    coverWidth: 1400,
    coverHeight: 933,
    coverPosition: 'center 25%',
    gear: ['Sony ILCE-6300', 'Hard-Key Studio Light', 'Architectural Framing', 'Lightroom Monochrome'],
    driveLinks: [
      {
        label: 'PHOTOSHOOT NUMINOUS CREW',
        url: 'https://drive.google.com/drive/folders/1HQFt8Np8ODFh64tiyJs1tJ8CLlKA7-oY'
      },
      {
        label: 'PETAK UMPET',
        url: 'https://drive.google.com/drive/folders/108oXQ25LpDFS6Jm7vqBQNKVyEW51tM1R'
      }
    ],
    en: {
      title: 'Editorial & Crew Portraits',
      shortTitle: 'Editorial',
      subtitle: 'Numinous Crew Studio Series & Petak Umpet Visual Session',
      role: 'Portrait & Editorial Photographer (Bukanofficial)',
      summary: 'Directed studio portraits, monochrome campus texture studies, and symmetrical heritage-doorway ensemble compositions graded in restrained editorial palettes.'
    },
    idText: {
      title: 'Editorial & Potret Kru',
      shortTitle: 'Editorial',
      subtitle: 'Seri Studio Numinous Crew & Sesi Visual Petak Umpet',
      role: 'Fotografer Potret & Editorial (Bukanofficial)',
      summary: 'Potret studio terarah, studi tekstur monokrom di area kampus, dan komposisi kelompok simetris di bingkai pintu klasik dengan pewarnaan editorial yang tenang.'
    },
    shoots: [
      {
        id: 'numinous-crew',
        name: 'Photoshoot Numinous Crew',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/1HQFt8Np8ODFh64tiyJs1tJ8CLlKA7-oY',
        en: {
          subtitle: 'Hard-key chiaroscuro, monochrome wall portrait & campus editorial',
          roleNote: 'Photographer & Retoucher (Bukanofficial)'
        },
        idText: {
          subtitle: 'Cahaya hard-key chiaroscuro, potret dinding monokrom & editorial kampus',
          roleNote: 'Fotografer & Retoucher (Bukanofficial)'
        },
        frames: [
          {
            id: 'pht-31',
            code: 'EP-01',
            src: '/media/ingested/proj-03a/05-05-portrait-numinous.webp',
            width: 1200,
            height: 1800,
            fit: 'contain',
            aspectLabel: '2:3 STUDIO',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Hard-Key Light',
            en: {
              title: 'Numinous Crew: Hard-Key Chiaroscuro',
              shoot: 'Photoshoot Numinous Crew',
              role: 'Photographer (Bukanofficial)',
              caption: 'Single directional hard key casting crisp wall shadow behind matte black hoodie embroidery.',
              alt: 'Editorial studio portrait lit with hard directional side light against a white wall'
            },
            idText: {
              title: 'Numinous Crew: Potret Hard-Key Chiaroscuro',
              shoot: 'Photoshoot Numinous Crew',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Lampu kunci tunggal keras membentuk bayangan tajam di dinding putih di belakang subjek.',
              alt: 'Potret editorial studio dengan cahaya samping keras di depan dinding putih'
            }
          },
          {
            id: 'pht-32',
            code: 'EP-02',
            src: '/media/ingested/proj-03d/05-numinous-hydrant-bw.webp',
            width: 933,
            height: 1400,
            fit: 'contain',
            aspectLabel: '2:3 B&W',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Monochrome Grade',
            en: {
              title: 'Numinous Crew: Hydrant Wall Monochrome',
              shoot: 'Photoshoot Numinous Crew',
              role: 'Photographer (Bukanofficial)',
              caption: 'Black and white outdoor portrait pairing relaxed stance with weathered concrete wall texture.',
              alt: 'Black and white portrait of a crew member leaning beside a metal hydrant cabinet against a cracked wall'
            },
            idText: {
              title: 'Numinous Crew: Monokrom Dinding Hydrant',
              shoot: 'Photoshoot Numinous Crew',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Potret hitam putih luar ruang memadukan pose santai dengan tekstur dinding retak.',
              alt: 'Potret hitam putih anggota kru bersandar di kotak hydrant berlatar dinding retak'
            }
          },
          {
            id: 'pht-33',
            code: 'EP-03',
            src: '/media/archive/arc-k09-numinous-cone.webp',
            width: 933,
            height: 1400,
            fit: 'contain',
            aspectLabel: '2:3 EDITORIAL',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Candid Stride',
            en: {
              title: 'Numinous Crew: Campus Steps & Orange Cone',
              shoot: 'Photoshoot Numinous Crew',
              role: 'Photographer (Bukanofficial)',
              caption: 'Full-length candid editorial frame of a Matekstosi crew member carrying a traffic cone up outdoor stairs.',
              alt: 'Editorial vertical portrait of a Matekstosi crew member carrying an orange traffic cone up outdoor steps'
            },
            idText: {
              title: 'Numinous Crew: Tangga Kampus & Cone Oranye',
              shoot: 'Photoshoot Numinous Crew',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Potret editorial utuh anggota kru Matekstosi berjalan membawa traffic cone oranye di tangga kampus.',
              alt: 'Potret vertikal editorial anggota kru Matekstosi membawa traffic cone oranye menaiki tangga luar ruangan'
            }
          }
        ]
      },
      {
        id: 'petak-umpet',
        name: 'Petak Umpet Visual Session',
        year: '2026',
        driveUrl: 'https://drive.google.com/drive/folders/108oXQ25LpDFS6Jm7vqBQNKVyEW51tM1R',
        en: {
          subtitle: 'Symmetrical heritage wooden doorway ensemble series',
          roleNote: 'Photographer (Bukanofficial)'
        },
        idText: {
          subtitle: 'Seri potret kelompok simetris berbingkai pintu kayu klasik',
          roleNote: 'Fotografer (Bukanofficial)'
        },
        frames: [
          {
            id: 'pht-34',
            code: 'EP-04',
            src: '/media/ingested/proj-03b/02-02-mockup-petakumpet.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 25%',
            aspectLabel: '3:2 EDITORIAL',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Natural Shade',
            en: {
              title: 'Petak Umpet: Doorway Ensemble Frame A',
              shoot: 'Petak Umpet Visual Session',
              role: 'Photographer (Bukanofficial)',
              caption: 'Playful peeking pose framed symmetrically between tall carved wooden shutters and brick walls.',
              alt: 'Editorial group photo of four kids peeking around tall wooden heritage doors framed by brick walls'
            },
            idText: {
              title: 'Petak Umpet: Bingkai Pintu Frame A',
              shoot: 'Petak Umpet Visual Session',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Pose mengintip ceria terbingkai simetris di antara daun pintu kayu tinggi dan dinding bata.',
              alt: 'Foto kelompok editorial empat anak mengintip di balik pintu kayu klasik berdinding bata'
            }
          },
          {
            id: 'pht-35',
            code: 'EP-05',
            src: '/media/archive/arc-c06-petakumpet-doorway.webp',
            width: 1400,
            height: 933,
            objectPosition: 'center 25%',
            aspectLabel: '3:2 EDITORIAL',
            year: '2026',
            cameraNote: 'Sony ILCE-6300 · Natural Shade',
            en: {
              title: 'Petak Umpet: Doorway Ensemble Frame B',
              shoot: 'Petak Umpet Visual Session',
              role: 'Photographer (Bukanofficial)',
              caption: 'Alternate symmetrical doorway grouping balancing brick courtyard columns and open louvered doors.',
              alt: 'Editorial group portrait of four subjects standing inside wide wooden heritage doors'
            },
            idText: {
              title: 'Petak Umpet: Bingkai Pintu Frame B',
              shoot: 'Petak Umpet Visual Session',
              role: 'Fotografer (Bukanofficial)',
              caption: 'Variasi komposisi simetris memanfaatkan pilar bata halaman dan daun pintu kayu terbuka.',
              alt: 'Potret editorial empat orang berdiri di bingkai pintu kayu klasik lebar'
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
