# Panduan Deploy GitHub + Vercel + Why Won't AI

Repositori Git lokal di folder ini sudah diinisialisasi pada branch `main` dengan `.gitignore` bersih (tanpa `node_modules/`, `dist/`, atau file mentah `my-assets/`). Hasil WebP ringan di `public/media/ingested/` tetap ikut ter-commit agar build Vercel langsung memuat seluruh aset portofolio.

---

## Langkah 1: Selesaikan Aset Foto Asli (Tahap 2)

1. Taruh ~16 foto pilihan dari Google Drive ke folder `my-assets/proj-01a/` sampai `my-assets/proj-03b/` serta `my-assets/profile/` (lihat panduan di [README-DROP-HERE.md](../my-assets/README-DROP-HERE.md)).
2. Jalankan:
   ```powershell
   npm run ingest
   npm run typecheck
   npm run test:security
   npm run build
   npm run test:e2e
   ```
3. Cek tampilan lokal, lalu simpan perubahan ke Git:
   ```powershell
   git add -A
   git status
   git commit -m "feat: add authentic Drive photos across portfolio boards"
   ```

---

## Langkah 2: Push ke GitHub (`izzulfata052-ui`)

1. Buat repositori baru kosong di GitHub (misalnya `https://github.com/izzulfata052-ui/portfolio-2026`, tanpa README/license tambahan).
2. Hubungkan remote dan push dari folder proyek:
   ```powershell
   git remote add origin https://github.com/izzulfata052-ui/portfolio-2026.git
   git push -u origin main
   ```

---

## Langkah 3: Deploy ke Vercel (Gratis `.vercel.app`)

1. Masuk ke Vercel (`https://vercel.com`) dengan akun GitHub `izzulfata052-ui`.
2. Klik **Add New -> Project**, pilih repo `portfolio-2026`.
3. Pengaturan otomatis terdeteksi:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Klik **Deploy**. File `vercel.json` (berisi header keamanan CSP, `Permissions-Policy`, dan MIME `ard.json`) langsung diterapkan otomatis.
5. Catat URL live yang diberikan (misalnya `https://izzulfata-portfolio.vercel.app`).

---

## Langkah 4: Perbarui URL Domain Canonical

Setelah URL live Vercel aktif, ganti placeholder `https://izzulfata.portfolio` di 3 file berikut menjadi URL Vercel asli:

- `index.html` (`canonical`, `og:url`, `og:image`, dan JSON-LD `@id`/`url`)
- `public/llms.txt`
- `public/.well-known/ard.json`

Lalu commit dan push agar Vercel melakukan redeploy otomatis:

```powershell
git add index.html public/llms.txt public/.well-known/ard.json
git commit -m "chore: update canonical URLs to live Vercel domain"
git push
```

---

## Langkah 5: Jalankan Scan Gratis Why Won't AI

Akun Why Won't AI memiliki **3/3 kuota scan gratis**. Setelah URL live Vercel aktif dan canonical sudah diperbarui, jalankan 1 scan terhadap URL `https://<nama-proyek>.vercel.app` untuk memverifikasi keterbacaan AI crawler (GPTBot, ClaudeBot, PerplexityBot, Google-Extended), Schema.org JSON-LD, dan skor SEO/AEO/GEO pada produksi nyata.

---

## Catatan Proyek GitHub Lain (`Unit-Studio-M4hakal`)

Pemeriksaan API GitHub untuk `https://github.com/izzulfata052-ui/Unit-Studio-M4hakal` menunjukkan:
- `has_pages: false`
- `homepage: null`
- Dokumentasi repo hanya merujuk ke `http://localhost:3000` (prototipe Node.js + HTML/JS dengan file `vercel.json` dan `netlify.toml`, belum ter-deploy ke URL publik).

Karena belum ada URL publik, board `04A` saat ini menampilkan screenshot live dari **`https://dhanisproduction.vercel.app`** dan tautan GitHub ke `dhanisproduction`. Jika nanti `Unit-Studio-M4hakal` sudah di-deploy ke Vercel/Render, URL-nya dapat langsung ditambahkan.
