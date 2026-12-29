# Panduan Drop Aset Portofolio (`my-assets/`)

Taruh foto/file karya ke subfolder board yang sesuai di bawah ini, lalu jalankan:

```bash
npm run ingest
```

Script `scripts/auto_ingest.py` akan langsung mengonversi gambar ke **WebP** tajam di `public/media/ingested/` dan **menempelkannya langsung ke 9 board asli** tanpa membuat board duplikat.

## Daftar Folder Langsung ke Board Asli (Tahap 2: ~16 Foto Pilihan)

| Folder | Board Target | Urutan File yang Disarankan | Rasio Optimal | Rekomendasi dari Google Drive |
| :--- | :--- | :--- | :--- | :--- |
| `profile/` | Lanyard ID (`Behind the Visuals`) | 1 foto potret diri | 1:1 / 3:4 | Foto profil terbaik Izzul |
| `proj-01a/` | `01A` Live Broadcast & Studio Ops | `01-hero.jpg`, `02-cam.jpg`, `03-vmix.jpg`, `04-playback.jpg` | 16:9 | `SIMPRO EVIO Batch #4`, `Flow Media`, `Ace One`, `Native Radio` |
| `proj-01b/` | `01B` Ningkost Podcast & Reels | `01-hero.jpg`, `02-reel.jpg` (vertikal), `03-still1.jpg`, `04-still2.jpg`, `05-still3.jpg` | 4:3 (hero) + 9:16 (reel) + 3:4 | Frame `Podcast Ningkost Eps 1 "Gacoan"` + 3 klip Shorts + `Kenapa Wrap Lagi` |
| `proj-01c/` | `01C` Short Films & Documentary | `01-hero.jpg`, `02-still-main.jpg`, `03-strip1.jpg`, `04-strip2.jpg`, `05-strip3.jpg` | 4:3 / 16:9 | Frame `SEBAB AKIBAT`, `HOW'S IT GOING TO END`, `Dokumenter Garis Tangan Pengrajin` |
| `proj-02a/` | `02A` Motion Graphics & ILM | `01-hero.jpg`, `02-scene.jpg`, `03-still1.jpg`, `04-still2.jpg`, `05-still3.jpg` | 16:9 / 16:10 | Screenshot `ILM Balik Botolnya` & `Algoritma Scroll` |
| `proj-03a/` | `03A` Bukanofficial: Stage & Editorial | `01-stage.jpg` (4:3), `02-portrait.jpg` (3:4 vertikal), `03-doc.jpg` (16:10), `04-backstage.jpg` (16:10) | Campuran | `M4HAKAL`, `The Lucy`, `Numinous Crew`, `Showklik 2025` (EXIF dibaca otomatis) |
| `proj-03b/` | `03B` Event Coverage & Visual Posters | `01-hero.jpg`, `02-mockup.jpg`, `03-a.jpg`, `04-b.jpg`, `05-c.jpg`, `06-banner.jpg` | 16:10 / 4:3 | `STMM On Air`, `Petak Umpet`, `UPNext`, `Inaugurasi 2026`, `Kirab 2026`, Poster `Sebab Akibat` |
| `proj-04a/` | `04A` Dhanis Pro & Interactive Web | `01-dhanis-desktop.png` (16:10), `02-dhanis-mobile.png` (9:18) | 16:10 + 9:18 | Sudah terisi otomatis dari `dhanisproduction.vercel.app` |

> **Catatan `proj-02b/` dan `proj-02c/`:** Folder opsional juga tersedia bila suatu saat ingin mengganti render Three.js Watch (`proj-02b`, slot `render1..3`, `wireS5/S4/S3`, `clay1..3`, `var1..3`) atau tahap proses `proj-02c` (`p1a..p2c`). Jika file tidak bernama `hero`, model 3D Three.js interaktif tetap dipertahankan sebagai visual utama.

## Tambahan Proyek Baru (Di Luar 9 Board Utama)

Folder kategori lama tetap berfungsi untuk menambah board baru terpisah (`01-broadcast-video/`, `02-motion-3d/`, `03-photography/`, `04-web-dev/`). Bila nama subfolder di dalamnya bukan `proj-01a`..`proj-04a`, script akan otomatis membuat board baru dengan klasifikasi layout.

## File Opsional `notes.txt` (Khusus Tahap 3 Video Embed / Override Teks)

Saat tautan **YouTube Unlisted** sudah siap, tambahkan `notes.txt` di dalam `proj-01a/`, `proj-01b/`, `proj-01c/`, atau `proj-02a/`:

```txt
Video: https://www.youtube-nocookie.com/embed/VIDEO_ID
```

Key opsional lain yang didukung: `Title:`, `Subtitle:`, `Client:`, `Role:`, `Summary:`, `Demo:`, `GitHub:`, `Stack:`, `Chapters:`.

## Yang Terjadi Otomatis saat `npm run ingest`
1. Gambar dikompresi ke **WebP** (`<= 1400px` lebar, `<= 1800px` tinggi) di `public/media/ingested/`.
2. Nama folder `proj-01a`..`proj-04a` langsung diikat ke board asli via `ingestedBoardPatches` (tanpa duplikasi).
3. EXIF kamera (`focal length`, `aperture`, `shutter`, `ISO`) diekstrak otomatis dari JPG asli.
4. Video pendek `<= 25 MB` ikut disalin; untuk video panjang/showreel, gunakan URL `YouTube Unlisted` (`youtube-nocookie.com/embed/...`).
5. File mentah di `my-assets/` diabaikan oleh `.gitignore`, sedangkan hasil ringan WebP di `public/media/ingested/` ikut ter-commit agar build Vercel selalu lengkap.
