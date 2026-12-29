# Rencana Perapian Struktur Google Drive `PORTOFOLIO` (Panduan Saja)

Dokumen ini hanya berisi panduan terstruktur untuk merapikan folder Google Drive `https://drive.google.com/drive/folders/1vfRgVaAbx3yuVJFyAvk-vZociPPaIHBC` secara manual. Tidak ada file atau folder di Drive yang diubah atau dihapus selama proses penyusunan portofolio ini.

---

## 1. Struktur Folder Baru yang Disarankan

Buat struktur bersih berikut agar rekruter, produser broadcast, atau klien freelance langsung menemukan karya jadi dalam maksimal 2 klik:

```text
PORTOFOLIO/
├── 00_CV_&_SHOWREEL/
│   ├── CV_Izzul_Fata_2026.pdf
│   ├── Portfolio_Deck_2026.pdf
│   └── 00_INDEX_KARYA_&_PERAN.txt
├── 01_BROADCAST_LIVE/
│   ├── 2026_Evio_Multimedia_Batch4_vMix_Stream/
│   ├── 2026_Flow_Media_Camera_Person/
│   ├── 2026_Ace_One_Radio_Playback/
│   ├── 2026_Native_Radio_vMix/
│   └── 2025_STMM_On_Air_TV_Radio/
├── 02_FILM_DOC_VIDEO/
│   ├── 2026_Sebab_Akibat_DOP/              (satukan video + poster resmi)
│   ├── 2026_Hows_It_Going_To_End_AsstCam/  (satukan master + still terbaik)
│   ├── 2026_Garis_Tangan_Pengrajin_CamEdit/
│   ├── 2025_Kenapa_Wrap_Lagi_Vertikal_DOP/
│   └── 2026_Podcast_Ningkost_Eps1_&_Shorts/
├── 03_MOTION_GRAPHICS/
│   ├── 2026_ILM_Balik_Botolnya/
│   └── 2026_Algoritma_Scroll/
├── 04_PHOTOGRAPHY_BUKANOFFICIAL/
│   ├── M4HAKAL_Concert_Series/
│   ├── The_Lucy_Concert_&_Backstage/
│   ├── Numinous_Crew_Editorial_Selected/
│   ├── Showklik_2025_Selected/
│   └── Events_STMM_PetakUmpet_Inaugurasi_UPNext/
├── 05_BTS_PRODUCTION/
│   ├── Evio_Multimedia_BTS/
│   ├── Flow_Media_BTS/
│   ├── Ace_One_Radio_BTS/
│   └── Short_Film_Set_BTS/
├── 06_PROFILE_PHOTO/
│   └── Izzul_Fata_Portrait_Master.jpg
└── _ARCHIVE_RAW_DO_NOT_SHARE/              (folder privat, matikan link sharing)
    ├── RAW_ARW_Camera_Dumps/
    ├── Raw_MP4_Camera_Cards_C000x/
    ├── Editable_Project_Files_ecproj/
    └── Uncurated_Full_Event_Dumps/
```

---

## 2. Daftar Masalah Aktual yang Perlu Dibenahi (Berdasarkan Audit Read-Only)

### P0: Risiko Tautan Putus & Keamanan Akses
1. **Salin file berbasis Shortcut milik akun lain ke Drive pribadimu** supaya portofolio tidak rusak jika pemilik asli menghapus file atau mencabut izin berbagi:
   - `FILM VERTIKAL / SHORT FILM KENAPA WRAP LAGI.mp4` (owner `024231441867`)
   - `HOWS IT GOING TO END (720) / HOWS IT GOING TO END - FINALE (720).mp4` (owner `ahmadrifky293`)
   - `KARYA.../VIDEO / harga sebuah mimpi.mp4` (shortcut eksternal)
   - `NAMA STASIUN / ACE ONE RADIO / IMG_3210.PNG` (owner `tikarifff`)
   - `KARYA.../FOTO / YOGYAKARTA` (owner `nadanur`)
   - `KARYA.../FOTO / BBC NEWS` dan seluruh shortcut foto di `DIBALIK LAYAR` (`ACE ONE RADIO`, `FL0W MEDIA`, `HOW'S IT GOING TO END`).
2. **Kunci folder arsip mentah (`_ARCHIVE_RAW_DO_NOT_SHARE/`):** Pindahkan semua file `.ARW` (`INAUGURASI 2026/RAW`, `PHOTOSHOOT NUMINOUS CREW/RAW`, `SHOWKLIK/ARW`), klip mentah kamera (`C0001.MP4` sampai `C0005.MP4`), dan project mentah (`.ecproj`) ke folder privat terpisah dari folder yang dibagikan ke rekruter.

### P1: Salah Lokasi Folder & Duplikasi
3. **Pindahkan file video dan `.ecproj` keluar dari folder `KARYA.../FOTO`:**
   - `Motion Bu marway` berisi `Algoritma_Scroll_StickFigure_Master_16x9_Studio.mp4` (`125.8 MB`), `ILM_Balik_Botolnya_Subtitled_1080p25.mp4` (`70.1 MB`), dan 2 file `.ecproj`. Pindahkan MP4 ke `03_MOTION_GRAPHICS/` dan `.ecproj` ke `_ARCHIVE_RAW_DO_NOT_SHARE/`.
   - `APKRIND/MP4` (8 file video termasuk `BERBAHAGIALAH 2.mp4` yang terduplikasi dengan ukuran `325.3 MB` dan `498.2 MB`) pindahkan ke `02_FILM_DOC_VIDEO/` atau arsip.
   - `BBC NEWS/Video` (3 klip `C000x.MP4`) pindahkan ke `_ARCHIVE_RAW_DO_NOT_SHARE/Raw_MP4_Camera_Cards_C000x/`.
   - `MAHAKAL AT LOTM 2026/video` pindahkan ke subfolder video terkait atau `05_BTS_PRODUCTION/`.
   - `DIBALIK LAYAR.../VIDEO/EVIO MULTIMEDIA TRAINING/IMG_2589.HEIC` (gambar di dalam folder video) pindahkan ke `05_BTS_PRODUCTION/Evio_Multimedia_BTS/`.
4. **Satukan folder proyek yang terpecah:**
   - Satukan `JUDUL FILM PENDEK (HORIZONTAL)/SEBAB AKIBAT POSTER.jpg` dengan video `SEBAB AKIBAT` (tambahkan ekstensi `.mp4` pada file video `SEBAB AKIBAT`).
   - Gabungkan folder `M4HAKAL`, `M4HAKAL AXPO 2026`, `mahakal at chroma 2026`, dan `MAHAKAL AT LOTM 2026` di bawah satu induk `M4HAKAL_Concert_Series/`.
   - Gabungkan `THE LUCY`, `THE LUCY AT 25AM`, dan `The lucy at chroma 2026` di bawah `The_Lucy_Concert_&_Backstage/`.
   - Gabungkan `SHOWKLIK` (`ARW` saja) ke arsip mentah dan simpan ekspor JPG terpilih di `Showklik_2025_Selected/`.
   - Rapikan tumpang tindih `ON AIR RADIO & TV` vs `ON AIR TV & RADIO`.
5. **Hapus nesting ganda:**
   - `INAUGURASI 2026 / JPG / JPG` -> ratakan 1 tingkat.
   - `ON AIR 2 TV / Photo` dan `ON AIR 4&6 BY KELOMPOK 5 / PHOTO` -> langsung letakkan foto di folder induk acara.

### P2: Penamaan Profesional & Performa Preview
6. **Perbaiki typo dan nama generik:**
   - `PEBUATANNYA` -> ganti struktur memakai nama baru di Bagian 1.
   - Ganti nama ekspor Canva `Desain tanpa judul_20261019_...png` dan hapus ID unduhan YouTube `[U8pvE7tuGSk]`, `[bJXU8xUPo4E]`, `[8wmu4MbHMLg]`.
   - Ganti `SEBAB AKIBAT` menjadi `2026_Sebab_Akibat_DOP.mp4`.
7. **Kurasi maksimal 15 sampai 25 JPG terbaik per event (ukuran 2 sampai 6 MB)** untuk folder yang dilihat rekruter, bukan 150 file sekaligus (`THE LUCY AT 25AM` `9-33.7 MB`, `Futsal 09102026` hingga `51.1 MB` per file).
8. **Sinkronkan jam kamera sebelum pemotretan berikutnya** karena file `BBC NEWS` dan `INAUGURASI 2026` tercatat bertanggal `Jan 2016`.
