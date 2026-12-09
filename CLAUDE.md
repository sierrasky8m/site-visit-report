# Laporan Site Visit (PWA)

## Tujuan
Borang laporan lawatan tapak untuk Faizal. Isi selepas balik site, tampal link Google Drive (video/gambar), hantar ke klien melalui WhatsApp (wa.me) atau salin teks. Boleh di-install di telefon sebagai PWA.

## Struktur sistem
- Satu halaman statik, tiada backend, tiada database server.
- Data disimpan dalam `localStorage` browser telefon:
  - `sv_set` – tetapan pengirim (nama, syarikat, telefon, ucapan pembuka/penutup)
  - `sv_cf` – senarai label ruangan tambahan (format sendiri)
  - `sv_hist` – rekod laporan (array, terbaru di depan)
  - `sv_draft` – draf borang semasa
- Service worker (`sw.js`): network-first, cache untuk offline.

## Tech stack
HTML + CSS + vanilla JS. Google Fonts (Barlow Condensed, Inter). Hosting: GitHub Pages.

## Folder
```
index.html              # UI + logik (semua dalam satu fail)
manifest.webmanifest    # PWA manifest
sw.js                   # service worker
icons/                  # icon 192, 512, maskable, apple-touch
CLAUDE.md
```

## Peraturan dev
- Ubah `index.html` sahaja untuk perubahan borang/mesej. Ruangan borang: array `F` + HTML dalam `<form id="f">` + fungsi `build()`.
- Jangan tukar nama key localStorage (rekod lama akan hilang). Kalau perlu, buat migrasi.
- Setiap kali update fail, naikkan `VERSION` dalam `sw.js`.

## Deployment
Push ke branch `main` → GitHub Pages (Settings → Pages → Deploy from branch `main` / root).
URL: https://sierrasky8m.github.io/site-visit-report/
Telefon: buka URL di Chrome → menu ⋮ → Install app / Add to Home screen. iPhone: Safari → Share → Add to Home Screen.

## Rekod tugasan
- 2026-12-09: Versi pertama. Fail: index.html, manifest.webmanifest, sw.js, icons/*, CLAUDE.md. Belum: susun borang ikut format sebenar Faizal.
