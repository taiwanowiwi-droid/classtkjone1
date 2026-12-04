WEB KELAS V3 (FIREBASE) — STRUKTUR FILE
=======================================
index.html            -> kerangka HTML (memuat SDK Firebase dari gstatic.com)
css/style.css         -> semua CSS kustom
js/                   -> semua JavaScript (sudah jadi, dipakai browser)
  firebase-config.js  -> ISI nilai Firebase di sini
  remote.js           -> koneksi ke Firestore dan Authentication
src/                  -> kode sumber JSX (versi yang enak diedit)
assets/img/           -> foto bawaan
firebase/firestore.rules -> aturan keamanan Firestore (tempel di Console)
PANDUAN-FIREBASE.txt  -> langkah pasang Firebase (BACA INI)
build.js              -> kompilasi src/ -> js/ (npm i typescript@5 && node build.js)

Jika mengedit src/*.jsx, jalankan build.js agar js/ ikut terbarui.
Urutan pemuatan script ada di index.html (jangan diubah urutannya).
