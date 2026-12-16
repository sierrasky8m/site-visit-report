# Laporan Site Visit (PWA)

## Tujuan
Borang laporan lawatan tapak untuk Faizal. Isi selepas balik site, tampal link Google Drive (video/gambar), hantar ke klien melalui WhatsApp (wa.me) atau salin teks. Boleh di-install di telefon sebagai PWA.

## Struktur sistem
- Satu halaman statik, tiada backend, tiada database server.
- `localStorage`:
  - `sv_set` – tetapan pengirim (nama, syarikat, telefon, ucapan pembuka/penutup)
  - `sv_cf` – senarai label ruangan tambahan (format sendiri)
  - `sv_hist`, `sv_draft` – LAMA (v1), hanya dibaca sekali untuk migrasi
- IndexedDB `sv`, store `kv` (gambar terlalu besar untuk localStorage):
  - `hist` – rekod/projek (array, terbaru di depan; `id`, `done` (bool), `doneAt`). Tab Progress = !done, tab Selesai = done.
  - `draft` – draf borang semasa
- Struktur laporan: medan `F` + `cf` + `links[{l,u}]` + `areas[{name, photos[{img(dataURL JPEG ≤1600px, hasil akhir), w, h, desc, orig?(gambar asal sebelum conteng), marks?[{k:pen|arrow|box|text, c, w, p|a,b, s}], prog?[{img,w,h,desc,date,orig?,marks?}] (gambar progress lawatan berikutnya)}]}]`
- PDF bergambar dijana dalam browser (jsPDF 2.5.1 dari cdnjs) → Web Share (WhatsApp) atau muat turun.
- Service worker (`sw.js`): network-first, cache untuk offline.

## Tech stack
HTML + CSS + vanilla JS, jsPDF 2.5.1 (cdnjs). Google Fonts (Barlow Condensed, Inter). Hosting: GitHub Pages.

## Folder
```
index.html              # UI + logik (semua dalam satu fail)
manifest.webmanifest    # PWA manifest
sw.js                   # service worker
drive-script.gs         # Google Apps Script (dipasang di akaun Drive Faizal) untuk buat folder klien
icons/                  # icon 192, 512, maskable, apple-touch
CLAUDE.md
```

## Peraturan dev
- DWIBAHASA (BM/EN) WAJIB: semua teks UI, toast, mesej WhatsApp & PDF ikut kamus `I.ms` / `I.en` dalam index.html. Teks statik guna `data-i` (teks), `data-ih` (HTML), `data-ip` (placeholder), `data-il` (optgroup label); teks dinamik guna `t('kunci')`. Tambah kunci di KEDUA-DUA bahasa. Jangan namakan pemboleh ubah tempatan `t` (bayangi fungsi terjemah).
- Nilai pilihan Tujuan/Status disimpan dalam BM (stabil); paparan & laporan diterjemah melalui `opt()`.
- Bahasa disimpan di localStorage `sv_lang` (ms/en). Ucapan pembuka/penutup kosong = ucapan asal ikut bahasa.
- Ubah `index.html` sahaja untuk perubahan borang/mesej. Ruangan borang: array `F` + HTML dalam `<form id="f">` + fungsi `build()` (teks WhatsApp) + `makePdf()` (PDF).
- Ruang & gambar: `renderAreas()`, `toImg()` (mampat gambar), state `areas`.
- Jangan tukar nama key localStorage/IndexedDB (rekod lama akan hilang). Kalau perlu, buat migrasi.
- Setiap kali update fail, naikkan `VERSION` dalam `sw.js` DAN label 'Versi N' dalam header index.html.

## Sambungan Google Drive
- App panggil Web app Apps Script (`drive-script.gs`) dengan `GET ?name=<nama folder>`; skrip buat/guna semula folder di bawah "Laporan Site Visit", set Anyone with link (view), pulang `{ok,url,id,name}`. `?name=` kosong = ping.
- URL Web app disimpan dalam Tetapan (`sv_set.sDrive`), BUKAN dalam repo (repo public; URL = rahsia).
- Akaun Drive: faizalgv22. Deploy: Execute as Me, Who has access: Anyone. Kemas kini skrip → Deploy > Manage deployments > Edit > New version (URL kekal).
- Nama folder: `Klien - Projek/Lokasi (YYYY-MM-DD)`.

## Deployment
Push ke branch `main` → GitHub Pages (Settings → Pages → Deploy from branch `main` / root).
URL: https://sierrasky8m.github.io/site-visit-report/
Telefon: buka URL di Chrome → menu ⋮ → Install app / Add to Home screen. iPhone: Safari → Share → Add to Home Screen.

## Rekod tugasan
- 2026-12-09: Versi pertama. Fail: index.html, manifest.webmanifest, sw.js, icons/*, CLAUDE.md. Belum: susun borang ikut format sebenar Faizal.
- 2026-12-16: PDF: tajuk ruang tak lagi tertinggal di hujung muka — need(16+70) sebelum tajuk supaya tajuk + gambar pertama satu muka (Versi 24, sw sv-v24).
- 2026-12-16: Conteng: kanvas dipadankan saiz penuh gambar ikut nisbah asal (mkFit + ResizeObserver) — betulkan gambar terherot/terpotong di iPhone; 6 alat satu baris (Pen/Panah/Kotak/Teks/Alih/Padam) (Versi 23, sw sv-v23).
- 2026-12-16: Conteng: alat Alih (seret pen/kotak/anak panah/teks). Fungsi: pick, shiftShape (Versi 22, sw sv-v22).
- 2026-12-16: Conteng: alat Pemadam (sentuh/sapu untuk padam satu bentuk: pen, anak panah, kotak, teks). Fungsi: dSeg, hit, eraseAt (Versi 21, sw sv-v21).
- 2026-12-16: Conteng: pilihan Saiz tulisan (Kecil .5 / Sedang .75 / Besar 1, simpan `z` dalam shape teks); teks dialih masuk supaya tak terpotong di tepi gambar (Versi 20, sw sv-v20).
- 2026-12-10: Progress projek: tab Progress/Selesai (ganti Rekod), Kemas kini → tambah gambar progress di bawah gambar asal (bertarikh, boleh Cakap/Conteng), butang Selesai ✓ / Buka semula; PDF tunjuk progress bawah setiap gambar; mesej tambah baris kemas kini kemajuan. Baris butang gambar jadi 4 lajur sama lebar, tanpa ikon. Fungsi: ph(), renderAreas, renderHist(hMode), saveRec kekalkan done (Versi 19, sw sv-v19).
- 2026-12-10: Conteng atas gambar (butang Conteng/Mark up): Pen, Anak panah, Kotak, Teks; 5 warna; Undo/Padam semua; boleh edit semula (marks atas orig). Fungsi: mkOpen, drawShape, mkDraw, mkSave (Versi 18, sw sv-v18).
- 2026-12-09: Buang input link manual & butang Tambah link; link hanya dari butang Buat folder Drive (#links tersembunyi, data `links` kekal) (Versi 17, sw sv-v17).
- 2026-12-09: Buang butang Salin teks (Versi 16, sw sv-v16).
- 2026-12-09: Mesej WhatsApp: senarai nama ruang sahaja (Ruang terlibat), butiran kekal dalam PDF (Versi 15, sw sv-v15).
- 2026-12-09: Dwibahasa BM/EN (suis kanan atas), laporan/PDF/mic ikut bahasa; ayat BM guna 'anda' (Versi 14, sw sv-v14).
- 2026-12-09: Batal aliran PDF-terus-ke-nombor (revert 8501d10) atas permintaan Faizal; PDF kembali guna Web Share (pilih kontak). Skrip Drive kekal v1 (Versi 13, sw sv-v13).
- 2026-12-09: Label 'Versi N' di header (selaraskan dengan VERSION sw.js setiap update) (sw sv-v11).
- 2026-12-09: Toast jadi notis terapung (nampak di semua tab); butang uji tunjuk 'Sedang uji…' (sw sv-v10).
- 2026-12-09: Butang buat folder Google Drive per klien (Apps Script, link auto masuk) + Tetapan sDrive + Uji sambungan (sw sv-v9). Skrip dah dipasang & deploy oleh Faizal (2026-12-09).
- 2026-12-09: PDF: gambar mengecil untuk muat baki ruang muka (elak gambar terlompat ke muka seterusnya) (sw sv-v8).
- 2026-12-09: Butang Cakap (suara ke teks, Web Speech API ms-MY) untuk penerangan gambar; fallback mic keyboard (sw sv-v7).
- 2026-12-09: Lepas PDF/WhatsApp/Salin/Simpan: rekod disimpan dan borang dikosongkan (`done()`); edit semula melalui tab Rekod (sw sv-v6).
- 2026-12-09: Label & contoh ruangan Dapatan ikut mod (MODES: awal/biasa, ikut Status); SW fetch no-cache supaya update terus sampai (sw sv-v5).
- 2026-12-09: Pilihan Status ikut peringkat (sebelum/semasa/selepas kerja), boleh kosong; betulkan lebar input tarikh/masa di iPhone (sw sv-v4).
- 2026-12-09: Susun atur gambar: gambar penuh lebar di atas, penerangan di bawah (sw sv-v3).
- 2026-12-09: Tambah Ruang & gambar (banyak gambar setiap ruang, penerangan setiap gambar) + PDF bergambar (Web Share). Rekod/draf pindah ke IndexedDB (migrasi dari localStorage). Simpan rekod kini kemas kini rekod sama (`saveRec`, `curId`). Fail: index.html, sw.js (sv-v2), CLAUDE.md. Belum: susun borang ikut format sebenar Faizal.
