# Portofolio & Biodata Web

Website portofolio dan biodata pribadi statis yang terinspirasi dari gaya visual SGE FILKOM UB 2026 (palet *teal* bertekstur, krem hangat, kartu bernuansa emas & *teal*, pola pembatas *diamond*, dan *floating pill navbar*).

## Struktur File
- `index.html` — Konten utama portofolio & biodata
- `styles.css` — Tema warna, tata letak responsif, dan animasi
- `script.js` — Interaksi navigasi, *scroll reveal*, salin email, dan form kontak
- `assets/profile.jpg` — Foto profil
- `.github/workflows/deploy.yml` — Workflow otomatis deploy ke GitHub Pages

## Cara Mengubah Data Biodata
Buka `index.html` dan ganti teks dummy (nama, tempat/tanggal lahir, domisili, pendidikan, keahlian, pengalaman, proyek, dan akun sosial media) sesuai datamu sendiri.

## Hosting di GitHub Pages
1. Buka repositori di GitHub > **Settings** > **Pages**.
2. Pada **Build and deployment > Source**, pilih **GitHub Actions** (atau **Deploy from a branch** `main`/`master` folder `/ (root)`).
3. Setelah selesai diproses, website dapat diakses di `https://zulgit-45.github.io/web-contoh/`.
