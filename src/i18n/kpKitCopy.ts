import type { Locale } from './translations';

export interface KpKitRoleRow {
  code: string;
  track: string;
  roles: string;
  projects: string;
  tools: string;
}

export interface KpKitInquiryOption {
  id: 'kp' | 'crew' | 'photo' | 'web';
  label: string;
  subject: string;
  message: string;
  summary: string;
}

export interface KpKitCopy {
  folioLeft: string;
  folioRight: string;
  backLink: string;
  title: string;
  subtitle: string;
  factsAria: string;
  facts: Array<{ label: string; value: string }>;
  screeningHeading: string;
  screeningSub: string;
  playReel: string;
  pauseReel: string;
  reelSpec: string;
  downloadsHeading: string;
  downloadsSub: string;
  dlCvTitle: string;
  dlCvMeta: string;
  dlCvBtn: string;
  dlCvInteractiveBtn: string;
  dlDeckTitle: string;
  dlDeckMeta: string;
  dlDeckBtn: string;
  dlPrintTitle: string;
  dlPrintMeta: string;
  dlPrintBtn: string;
  dlPrintCleanLink: string;
  rolesHeading: string;
  rolesSub: string;
  colTrack: string;
  colRoles: string;
  colProjects: string;
  colTools: string;
  roles: KpKitRoleRow[];
  inquiryHeading: string;
  inquirySub: string;
  inquiryTabsAria: string;
  inquiryWaBtn: string;
  inquiryEmailBtn: string;
  copyEmailBtn: string;
  copiedEmailBtn: string;
  copiedAnnouncement: string;
  qrCaption: string;
  inquiries: KpKitInquiryOption[];
  footerNote: string;
  returnHome: string;
}

export const KP_KIT_COPY: Record<Locale, KpKitCopy> = {
  en: {
    folioLeft: 'Yogyakarta, ID \u00b7 STMM MMTC',
    folioRight: 'Dossier 02 / KP & Booking Kit',
    backLink: 'Back to Monograph',
    title: 'KP & Production Kit',
    subtitle: 'Direct screening room, downloadable email deck, ATS CV, broadcast signal architecture, and booking brief for National TV, PH, and live production teams.',
    factsAria: 'Verified candidate facts',
    facts: [
      { label: 'Education', value: 'STMM "MMTC" Yogyakarta \u00b7 Matekstosi (2024 - Present)' },
      { label: 'Base', value: 'Yogyakarta, Indonesia (SMA N 1 Wedung, Grad. 2024)' },
      { label: 'Core Roles', value: 'vMix \\ Stream \\ Camera \\ DOP \\ Photo \\ Web' },
      { label: 'Direct Line', value: '088233790806 \\ izzulfata052@gmail.com' }
    ],
    screeningHeading: 'Screening Room',
    screeningSub: '32-second beat-locked multi-discipline reel (broadcast, film, motion, Bukanofficial, and live Three.js stage rig).',
    playReel: 'Play Showreel (0:32)',
    pauseReel: 'Stop Reel',
    reelSpec: '0:32 \u00b7 1280x720 30fps \u00b7 120 BPM \u00b7 -16.4 LUFS Stereo',
    downloadsHeading: 'Recruiter & Client Pack',
    downloadsSub: 'Pre-built PDF files ready to attach to KP applications, WhatsApp chats, or production emails.',
    dlCvTitle: '1-Page ATS CV (Broadcast & TV KP)',
    dlCvMeta: 'Pure-white A4 PDF \u00b7 ~58 KB \u00b7 Scannable WhatsApp QR',
    dlCvBtn: 'Download KP CV (PDF)',
    dlCvInteractiveBtn: 'Switch 3 CV Tracks',
    dlDeckTitle: '11-Page Portfolio Deck (Email Edition)',
    dlDeckMeta: 'Compressed A4 PDF \u00b7 ~2.1 MB \u00b7 Paper print formatting',
    dlDeckBtn: 'Download Email Deck',
    dlPrintTitle: 'Full-Resolution Archival Print View',
    dlPrintMeta: 'Exact 11-page A4 stylesheet via Ctrl+P for print or Google Drive archive',
    dlPrintBtn: 'Print Archival Deck',
    dlPrintCleanLink: 'Open Clean View',
    rolesHeading: 'Role Readiness Matrix',
    rolesSub: 'Verified disciplines mapped directly to the roles, productions, and tools already executed.',
    colTrack: 'Track',
    colRoles: 'Verified Roles',
    colProjects: 'Stations & Productions',
    colTools: 'Core Tools',
    roles: [
      {
        code: '01',
        track: 'National TV & Broadcast House (KP)',
        roles: 'vMix Operator, Stream Operator, Playback Operator, Camera Person',
        projects: 'Evio Multimedia Batch #4, Flow Media, Ace One Radio, Native Radio, STMM On Air',
        tools: 'vMix, OBS, NDI / SDI, RTMP / SRT, VT Playback'
      },
      {
        code: '02',
        track: 'Production House & Narrative Film',
        roles: 'DOP, Assistant Camera, Camera Person, Online Editor, Colorist, Motion Designer',
        projects: 'Sebab Akibat, How\'s It Going to End, Garis Tangan Pengrajin, Kenapa Wrap Lagi, Ningkost Podcast, ILM Balik Botolnya',
        tools: 'Premiere Pro, DaVinci Resolve, After Effects, CapCut'
      },
      {
        code: '03',
        track: 'Concert & Editorial Photo (Bukanofficial)',
        roles: 'Stage Photographer, Backstage Documentation & Retoucher',
        projects: 'M4HAKAL, The Lucy, The Gardens, Showklik 2025, Numinous Crew, Inaugurasi 2026',
        tools: 'Sony ILCE-6300, Lightroom, Photoshop'
      },
      {
        code: '04',
        track: 'Full-Stack Web & 3D Broadcast Tools',
        roles: 'Solo Full-Stack / Lead Builder & Creative Technologist',
        projects: 'Dhanis Production (1,000+ DIY & Central Java events), Portfolio 2026, 3D Stage Rig',
        tools: 'React 19, TypeScript, PostgreSQL, Dhanis AI, Three.js r188, GSAP'
      }
    ],
    inquiryHeading: 'Direct KP & Booking Brief',
    inquirySub: 'Choose a brief type to launch a pre-filled WhatsApp or email message with zero back-and-forth.',
    inquiryTabsAria: 'Select inquiry type',
    inquiryWaBtn: 'Send via WhatsApp',
    inquiryEmailBtn: 'Open Email Draft',
    copyEmailBtn: 'Copy Email Address',
    copiedEmailBtn: 'Email Copied',
    copiedAnnouncement: 'Email address izzulfata052@gmail.com copied to clipboard.',
    qrCaption: 'Scan for WhatsApp',
    inquiries: [
      {
        id: 'kp',
        label: 'Broadcast / TV KP',
        summary: 'For HR teams, producers, or studio heads evaluating a Matekstosi STMM MMTC internship candidate.',
        subject: 'KP / Internship Inquiry - Izzul Fata (STMM MMTC)',
        message: 'Halo Izzul, kami dari tim produksi/HR melihat KP & Production Kit 2026 kamu dan ingin berdiskusi terkait jadwal KP/magang broadcast.'
      },
      {
        id: 'crew',
        label: 'Live Crew',
        summary: 'For event organizers, radio/TV crews, or campus shows needing a vMix, stream, playback, or camera operator.',
        subject: 'Live Crew Booking - vMix / Camera / Playback',
        message: 'Halo Izzul, kami butuh kru produksi live (vMix / stream / playback / camera) untuk acara kami. Boleh cek ketersediaan tanggal dan rate?'
      },
      {
        id: 'photo',
        label: 'Bukanofficial Photo',
        summary: 'For bands, festivals, editorial teams, or campus events needing Sony ILCE-6300 stage & documentary coverage.',
        subject: 'Bukanofficial Photography Booking',
        message: 'Halo Izzul / Bukanofficial, kami ingin booking dokumentasi foto panggung atau editorial. Boleh info ketersediaan jadwal?'
      },
      {
        id: 'web',
        label: 'Web / 3D Dev',
        summary: 'For production houses or businesses seeking a fast portfolio, catalog, internal ops portal, or Three.js scene.',
        subject: 'Web / Interactive 3D Project Inquiry',
        message: 'Halo Izzul, kami melihat Dhanis Production & 3D Stage Rig kamu dan ingin berdiskusi soal pengembangan web/sistem.'
      }
    ],
    footerNote: 'Verified KP & Production Kit',
    returnHome: 'Return to Monograph'
  },
  id: {
    folioLeft: 'Yogyakarta, ID \u00b7 STMM MMTC',
    folioRight: 'Dossier 02 / Paket KP & Booking',
    backLink: 'Kembali ke Monograf',
    title: 'Paket KP & Produksi',
    subtitle: 'Ruang putar showreel, deck PDF ringan siap email, CV ATS, skema sinyal broadcast, dan brief booking cepat untuk TV Nasional, PH, dan tim acara live.',
    factsAria: 'Fakta kandidat terverifikasi',
    facts: [
      { label: 'Pendidikan', value: 'STMM "MMTC" Yogyakarta \u00b7 Matekstosi (2024 - Sekarang)' },
      { label: 'Domisili', value: 'Yogyakarta, Indonesia (SMA N 1 Wedung, Lulus 2024)' },
      { label: 'Fokus Peran', value: 'vMix \\ Stream \\ Camera \\ DOP \\ Foto \\ Web' },
      { label: 'Kontak Langsung', value: '088233790806 \\ izzulfata052@gmail.com' }
    ],
    screeningHeading: 'Ruang Putar Showreel',
    screeningSub: 'Showreel 32 detik sinkron ketukan lintas disiplin (broadcast, film, motion, Bukanofficial, dan rig panggung 3D Three.js).',
    playReel: 'Putar Showreel (0:32)',
    pauseReel: 'Hentikan Reel',
    reelSpec: '0:32 \u00b7 1280x720 30fps \u00b7 120 BPM \u00b7 -16.4 LUFS Stereo',
    downloadsHeading: 'Paket Unduhan HR & Klien',
    downloadsSub: 'File PDF siap lampirkan ke lamaran KP, chat WhatsApp, atau email penawaran produksi.',
    dlCvTitle: 'CV ATS 1 Halaman (Jalur Broadcast & TV KP)',
    dlCvMeta: 'PDF A4 putih bersih \u00b7 ~58 KB \u00b7 QR WhatsApp aktif',
    dlCvBtn: 'Unduh CV KP (PDF)',
    dlCvInteractiveBtn: 'Pilih 3 Jalur CV',
    dlDeckTitle: 'Portfolio Deck 11 Halaman (Edisi Email)',
    dlDeckMeta: 'PDF A4 terkompresi \u00b7 ~2,1 MB \u00b7 Format cetak kertas terang',
    dlDeckBtn: 'Unduh Deck Email',
    dlPrintTitle: 'Tampilan Cetak Arsip Resolusi Penuh',
    dlPrintMeta: 'Layout A4 tepat 11 halaman lewat Ctrl+P untuk cetak atau arsip Google Drive',
    dlPrintBtn: 'Cetak Deck Arsip',
    dlPrintCleanLink: 'Buka Mode Bersih',
    rolesHeading: 'Matriks Kesiapan Peran',
    rolesSub: 'Pemetaan disiplin terverifikasi langsung ke peran, produksi, dan alat yang sudah dipakai.',
    colTrack: 'Jalur',
    colRoles: 'Peran Terverifikasi',
    colProjects: 'Stasiun & Produksi',
    colTools: 'Perangkat Inti',
    roles: [
      {
        code: '01',
        track: 'TV Nasional & Broadcast House (KP)',
        roles: 'Operator vMix, Operator Stream, Operator Playback, Camera Person',
        projects: 'Evio Multimedia Batch #4, Flow Media, Ace One Radio, Native Radio, STMM On Air',
        tools: 'vMix, OBS, NDI / SDI, RTMP / SRT, Playback VT'
      },
      {
        code: '02',
        track: 'Production House & Film Naratif',
        roles: 'DOP, Asisten Kamera, Camera Person, Editor Online, Colorist, Motion Designer',
        projects: 'Sebab Akibat, How\'s It Going to End, Garis Tangan Pengrajin, Kenapa Wrap Lagi, Ningkost Podcast, ILM Balik Botolnya',
        tools: 'Premiere Pro, DaVinci Resolve, After Effects, CapCut'
      },
      {
        code: '03',
        track: 'Foto Konser & Editorial (Bukanofficial)',
        roles: 'Fotografer Panggung, Dokumentasi Backstage & Retoucher',
        projects: 'M4HAKAL, The Lucy, The Gardens, Showklik 2025, Numinous Crew, Inaugurasi 2026',
        tools: 'Sony ILCE-6300, Lightroom, Photoshop'
      },
      {
        code: '04',
        track: 'Web Full-Stack & Alat Broadcast 3D',
        roles: 'Solo Full-Stack / Lead Builder & Creative Technologist',
        projects: 'Dhanis Production (1.000+ acara DIY & Jateng), Portfolio 2026, 3D Stage Rig',
        tools: 'React 19, TypeScript, PostgreSQL, Dhanis AI, Three.js r188, GSAP'
      }
    ],
    inquiryHeading: 'Brief Cepat KP & Booking',
    inquirySub: 'Pilih keperluan untuk membuka draf pesan WhatsApp atau email otomatis tanpa ribet.',
    inquiryTabsAria: 'Pilih jenis pesan',
    inquiryWaBtn: 'Kirim lewat WhatsApp',
    inquiryEmailBtn: 'Buka Draf Email',
    copyEmailBtn: 'Salin Alamat Email',
    copiedEmailBtn: 'Email Disalin',
    copiedAnnouncement: 'Alamat email izzulfata052@gmail.com disalin ke papan klip.',
    qrCaption: 'Pindai WhatsApp',
    inquiries: [
      {
        id: 'kp',
        label: 'KP Broadcast / TV',
        summary: 'Untuk HR, produser, atau kepala studio yang meninjau kandidat magang Matekstosi STMM MMTC.',
        subject: 'Pertanyaan KP / Magang - Izzul Fata (STMM MMTC)',
        message: 'Halo Izzul, kami dari tim produksi/HR melihat Paket KP & Produksi 2026 kamu dan ingin berdiskusi terkait jadwal KP/magang broadcast.'
      },
      {
        id: 'crew',
        label: 'Kru Live',
        summary: 'Untuk event organizer, tim radio/TV, atau acara kampus yang butuh operator vMix, stream, playback, atau kamera.',
        subject: 'Booking Kru Live - vMix / Camera / Playback',
        message: 'Halo Izzul, kami butuh kru produksi live (vMix / stream / playback / camera) untuk acara kami. Boleh cek ketersediaan tanggal dan rate?'
      },
      {
        id: 'photo',
        label: 'Foto Bukanofficial',
        summary: 'Untuk band, festival, editorial, atau acara kampus yang butuh dokumentasi Sony ILCE-6300.',
        subject: 'Booking Dokumentasi Foto Bukanofficial',
        message: 'Halo Izzul / Bukanofficial, kami ingin booking dokumentasi foto panggung atau editorial. Boleh info ketersediaan jadwal?'
      },
      {
        id: 'web',
        label: 'Web / 3D Dev',
        summary: 'Untuk PH atau usaha yang membutuhkan portofolio, katalog, portal internal, atau adegan Three.js.',
        subject: 'Diskusi Proyek Web / 3D Interaktif',
        message: 'Halo Izzul, kami melihat Dhanis Production & 3D Stage Rig kamu dan ingin berdiskusi soal pengembangan web/sistem.'
      }
    ],
    footerNote: 'Paket KP & Produksi Terverifikasi',
    returnHome: 'Kembali ke Monograf'
  }
};
