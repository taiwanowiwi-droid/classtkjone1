WEB KELAS V3 — STRUKTUR FILE
============================
index.html      -> kerangka HTML saja
css/style.css   -> semua CSS kustom
js/             -> semua JavaScript (sudah jadi, dipakai browser)
  config.js, storage.js, App.js, main.js
  data/         -> data default (jadwal, piket, MBG, sosial, struktur, polaroid, state)
  components/   -> komponen (profil, navigasi, admin panel, footer, dll)
  pages/        -> halaman (Home, Jadwal, Struktur, Galeri, Chat)
src/            -> kode sumber JSX (versi yang enak diedit)
assets/img/   -> foto bawaan (grid & sorotan) untuk mockup HP
supabase/setup.sql  -> SQL untuk server (Supabase)
js/supabase-config.js -> isi URL & key Supabase di sini
PANDUAN-SUPABASE.txt  -> langkah pasang server (BACA INI)
build.js        -> kompilasi src/ -> js/ (opsional: npm i typescript && node build.js)

CARA PAKAI
Buka index.html langsung di browser (butuh internet untuk Tailwind, React, dan font dari CDN).
Tidak perlu server atau Babel. Untuk hosting: upload semua isi folder ini apa adanya.

Catatan: jika mengedit src/*.jsx, jalankan build.js agar js/ ikut terbarui.
Urutan pemuatan script ada di index.html (jangan diubah urutannya).

KODE CREATOR
- Mode server (disarankan, setelah mengisi js/supabase-config.js): kode dicek di server, lihat PANDUAN-SUPABASE.txt.
- Mode lokal (config kosong): kode dicek di browser lewat hash di js/config.js; hanya untuk uji coba.
  Ganti kode: F12 > Console > sha256Hex('kode-baru') > tempel ke CREATOR_PASSCODE_HASH (src/config.jsx & js/config.js).
