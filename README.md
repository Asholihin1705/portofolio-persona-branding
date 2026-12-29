# Portofolio Ahmad Sholihin

Website portofolio pribadi dua bahasa (Indonesia & Inggris) untuk posisi Foreman Equipment & Manpower System.

- Live: https://asholihin1705.github.io/portofolio-persona-branding/
- Tanpa framework dan tanpa dependensi: cukup Node.js 18+.

## Cara mengubah konten
Semua teks ada di `content/site.json` (bagian `id` dan `en`).
- Menambah proyek: tambahkan satu objek di `lang.id.projects` **dan** `lang.en.projects` dengan `cat` berisi satu atau lebih dari `mining`, `excel`, `apps`, `she` (pisahkan dengan spasi). `process` dan `result` boleh dikosongkan.
- Mengganti foto: timpa `static/assets/img/hero.jpg/.webp` dan `about.jpg/.webp`.
- Mengganti CV: timpa `static/files/cv-ahmad-sholihin.pdf`.

## Menjalankan di komputer
```
node build.mjs
cd dist && python3 -m http.server 8000   # buka http://localhost:8000
```

## Deploy
Setiap push ke branch `main` otomatis dibangun lalu hasilnya (`dist/`) dipublikasikan ke branch `gh-pages` lewat `.github/workflows/deploy.yml`. GitHub Pages menayangkan branch `gh-pages`. Jangan mengedit branch `gh-pages` secara manual.

## Membuat ulang CV
`node tools/make-cv.mjs` lalu cetak `tools/out/cv-id.html` dan `cv-en.html` ke PDF (Chrome: Print › Save as PDF, atau headless `--print-to-pdf`) ke `static/files/`.

## Struktur
```
content/site.json     ← semua teks & data (ID/EN)
src/template.mjs      ← template HTML
static/               ← CSS, JS, gambar, CV
build.mjs             ← menghasilkan dist/ (index.html, en/index.html, sitemap.xml, robots.txt)
```
