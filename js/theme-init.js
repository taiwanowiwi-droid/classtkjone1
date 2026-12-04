/* Terapkan tema tersimpan sebelum halaman digambar (mencegah kedip). Default: gelap. */
(function () {
  try {
    if (localStorage.getItem('web_kelas_theme') === 'light') {
      document.documentElement.classList.add('light');
    }
  } catch (e) {
    /* abaikan */
  }
})();
