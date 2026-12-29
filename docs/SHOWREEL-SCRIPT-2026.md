# Naskah & Rundown Showreel 2026: Izzul Fata

Dokumen ini menjadi panduan editing Showreel utama (80 detik) menggunakan footage terverifikasi dari arsip Google Drive `PORTOFOLIO` (STMM "MMTC" Yogyakarta). Hasil akhir dipasang ke board **01A (Live Broadcast & Studio Ops)** sebagai tautan YouTube Unlisted.

---

## 1. Spesifikasi Teknis Output

| Parameter | Rekomendasi Utama | Alternatif | Catatan |
| :--- | :--- | :--- | :--- |
| **Durasi** | `01:20` (80 detik) | `01:05` - `01:30` | Sweet spot recruiter & klien (fokus di 5 detik pertama) |
| **Resolusi** | `1920 x 1080` (16:9) | `2560 x 1440` (jika upload YouTube) | 1440p memicu codec VP9/AV1 lebih tajam di YouTube |
| **Frame Rate** | `30 fps` (campuran film/web) atau `25 fps` (broadcast PAL STMM) | `60 fps` (jika dominan layar vMix & web recording) | Pilih satu timeline rate yang cocok dengan mayoritas klip; aktifkan Optical Flow hanya pada slow-mo singkat |
| **Codec & Bitrate** | `H.264 High Profile`, `12-16 Mbps` VBR 2-pass | `H.265` untuk arsip lokal | Target ukuran file `< 120 MB` agar cepat upload |
| **Audio** | Stereo `48 kHz`, `320 kbps AAC`, `-14 LUFS`, True Peak `-1.0 dBTP` | - | Standar loudness YouTube & mobile speaker |
| **Warna & Title Safe** | Rec.709, margin aman 8% dari tepi frame | - | Lower-third kredit konsisten di kiri bawah |

---

## 2. Musik, Tempo & Transisi

- **BPM:** `118 - 128 BPM` (instrumental electronic/percussive yang bersih, tanpa vokal dominan).
- **Struktur Beat:**
  - `00:00 - 00:05`: Build-up singkat + riser ke hit drop tepat di `00:05`.
  - `00:05 - 00:25`: Beat stabil untuk ritme live switching & multi-cam.
  - `00:25 - 00:44`: Half-time / bagian atmosferik lebih lega agar sinematografi film & dokumenter bernapas.
  - `00:44 - 01:00`: Groove kembali naik untuk Podcast Shorts + motion graphics.
  - `01:00 - 01:12`: Strobe cut cepat sesuai snare/hi-hat untuk foto panggung & web recording.
  - `01:12 - 01:20`: Tail reverb / hit penutup bersih pada end card.
- **Aturan Lower-Third:** Gunakan satu gaya tipografi monospaced atau sans bersih di sudut kiri bawah (ukuran kecil, opasitas latar 65%), format: `NAMA PROYEK | PERAN`.

---

## 3. Rundown Detik-per-Detik (`00:00` - `01:20`)

| Timecode | Durasi | Segmen | Sumber Footage Drive / Aset | Lower-Third / Teks Layar | Editing, Cut & SFX |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `00:00 - 00:02.5` | 2.5s | Cold Open Montage | 5 potongan cepat (0.5s masing-masing): (1) multiview tally `SIMPRO EVIO Batch #4`, (2) camera move `SEBAB AKIBAT`, (3) lampu panggung `M4HAKAL` (`Bukanofficial`), (4) kinetic pop `Algoritma Scroll`, (5) scroll/3D `Dhanis Pro` | Tanpa lower-third panjang | Hard cut tepat di ketukan 1/4 beat + whoosh/shutter SFX tipis |
| `00:02.5 - 00:05` | 2.5s | Opening Title Card | Latar gelap `#0E1118` atau freeze frame studio sedikit redup | `IZZUL FATA` / `BROADCAST, MULTIMEDIA & CREATIVE DEV 2026` | Scale-in cepat + bass riser masuk ke drop `00:05` |
| `00:05 - 00:11` | 6s | 01A Live Broadcast (1) | `SIMPRO EVIO MULTIMEDIA Batch #4` (switching vMix, preview/program, stream dashboard) | `EVIO MULTIMEDIA BATCH #4 | vMix & Stream Operator` | Split-screen singkat multiview vs output PGM, tally merah halus |
| `00:11 - 00:16` | 5s | 01A Live Broadcast (2) | `Flow Media` (operasional kamera studio/event) | `FLOW MEDIA | Camera Person` | 2 shot berurutan (wide setup + close-up framing/movement) |
| `00:16 - 00:21` | 5s | 01A Radio & Playback | `Ace One Radio` (playback operator) & `Native Radio` (vMix operator) | `ACE ONE RADIO | Playback Operator` lalu `NATIVE RADIO | vMix Operator` | Wipe diagonal mengikuti arah perpindahan layar |
| `00:21 - 00:25` | 4s | 01A STMM On Air | Dokumentasi `ON AIR TV/Radio STMM` (crew/control room) | `STMM ON AIR TV/RADIO | Documentation` | Match cut ke framing kamera film pendek |
| `00:25 - 00:31` | 6s | 01C Short Film (1) | `SEBAB AKIBAT` (pilih 2-3 shot pencahayaan & komposisi terbaik) | `SEBAB AKIBAT | Director of Photography` | Tempo melambat (2-3s per shot), biarkan warna Rec.709 utama tampil bersih |
| `00:31 - 00:35` | 4s | 01C Short Film (2) | `HOW'S IT GOING TO END` (shot paling rapi dari set kamera) | `HOW'S IT GOING TO END | Assistant Camera` | L-cut ambient tipis di transisi masuk |
| `00:35 - 00:40` | 5s | 01C Dokumenter | `Dokumenter Garis Tangan Pengrajin` (close-up tangan pengrajin + wide workshop) | `GARIS TANGAN PENGRAJIN | Camera Person & Online Editor` | Speed ramp halus di detail tekstur tangan ke shot akhir |
| `00:40 - 00:44` | 4s | 01C Vertical Film | `SHORT FILM KENAPA WRAP LAGI` (9:16) | `KENAPA WRAP LAGI | DOP` | Tampilkan frame 9:16 tajam di tengah dengan latar blur/matte gelap `#12151C` agar tidak crop subjek |
| `00:44 - 00:50` | 6s | 01B Podcast & Shorts | `Podcast Ningkost Eps 1 "Gacoan"` (1 shot full horizontal color graded -> transisi ke 3 klip Shorts `Fomo Bikin Gelisah`, `Remaja Ikut Klitih`, `Fomo Bukan Salah Zul` berdampingan) | `NINGKOST PODCAST EPS 1 | Video Editor, Colorist & Shorts Editor` | Animasi slide-in 3 kolom vertikal (9:16) tepat di ketukan beat |
| `00:50 - 00:55` | 5s | 02A Motion Graphics (1) | `ILM Balik Botolnya` (bagian animasi teks/subtitle & aksi utama paling jelas) | `ILM BALIK BOTOLNYA | Motion Designer / Animator` | Hard cut di transisi asli animasi |
| `00:55 - 01:00` | 5s | 02A Motion Graphics (2) | `Algoritma Scroll` (bagian kinetik/visual paling kuat) | `ALGORITMA SCROLL | Motion Designer / Animator` | Match zoom ke panel foto konser berikutnya |
| `01:00 - 01:06` | 6s | 03A/03B Photography | Flash cut foto pilihan `Bukanofficial`: `M4HAKAL`, `The Lucy`, `Showklik 2025`, `Numinous Crew`, `Petak Umpet`, `Inaugurasi 2026` (0.75s - 1s per foto) | `BUKANOFFICIAL | Stage & Editorial Photographer` | Efek shutter/flash tipis 2 frame di 1-2 titik aksen, hindari zoom berlebihan |
| `01:06 - 01:12` | 6s | 04A Web Dev & 3D | Screen recording halus `dhanisproduction.vercel.app` (desktop & mobile) lalu `3D Watch Studio` di website portofolio | `DHANIS PRO & PORTFOLIO 2026 | Web Developer` | Rekam pada 60fps tanpa kursor patah, pakai ease-in-out zoom 105% |
| `01:12 - 01:20` | 8s | End Card | Latar `#0E1118` bersih + teks kontras tinggi | `IZZUL FATA` / `STMM "MMTC" Yogyakarta | Matekstosi` / `izzulfata052@gmail.com` / `WA 088233790806` / `IG @izzulft` / `GitHub izzulfata052-ui` | Tahan statis minimal 6 detik agar viewer sempat membaca atau screenshot |

---

## 4. Checklist Upload YouTube Unlisted (Tahap 3)

1. Upload file master `.mp4` ke YouTube dengan visibilitas **Unlisted (Tidak Publik)** agar tidak muncul di feed publik tapi bisa diputar di portofolio.
2. Judul disarankan: `Izzul Fata | Broadcast, Multimedia & Creative Dev Showreel 2026`.
3. Nonaktifkan "Made for Kids" dan matikan end-screen YouTube yang menutupi kontak di detik `01:12 - 01:20`.
4. Ambil `VIDEO_ID` dari tautan YouTube (misal `https://youtu.be/ABC123xyz` -> ID adalah `ABC123xyz`).
5. Bentuk URL embed aman (sesuai allowlist CSP portofolio):
   `https://www.youtube-nocookie.com/embed/VIDEO_ID`
6. Simpan di `my-assets/proj-01a/notes.txt` dengan baris:
   ```txt
   Video: https://www.youtube-nocookie.com/embed/VIDEO_ID
   ```
   Lalu jalankan `npm run ingest` (atau tempel langsung lewat tombol **+ Studio** di website).
7. Lakukan langkah sama untuk video terpisah bila ingin memasang embed pada `proj-01b` (Podcast Ningkost / Shorts), `proj-01c` (Film/Dokumenter), atau `proj-02a` (ILM / Algoritma Scroll).
