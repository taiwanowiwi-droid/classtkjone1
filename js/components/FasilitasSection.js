// Bagian "Fasilitas Unggulan" di bawah kartu sambutan beranda.
// Tampilan kartu dibuat seperti contoh (ikon biru, judul tebal, keterangan abu-abu).
// Semua orang bisa melihat; hanya Creator yang bisa mengedit judul, keterangan, dan keempat kartu.
// Kolom "ikon" berisi nama ikon: globe, network, book, trophy (atau teks/emoji biasa).
const FASILITAS_DEFAULT = {
  judul: 'Fasilitas Unggulan Kami',
  subjudul: 'Berbagai fasilitas untuk mendukung pembelajaran dan pengembangan skill siswa kelas ini.',
  items: [
    { ikon: 'globe', judul: 'Akses Materi Online', teks: 'Materi dan tugas dapat dibuka kapan saja melalui portal kelas.' },
    { ikon: 'network', judul: 'Dokumentasi Kegiatan', teks: 'Setiap kegiatan kelas terdokumentasi rapi dalam galeri foto.' },
    { ikon: 'book', judul: 'Bahan Belajar', teks: 'Ringkasan materi dan pembahasan soal disusun agar mudah dipahami.' },
    { ikon: 'trophy', judul: 'Kegiatan Kompetensi', teks: 'Lomba dan kegiatan rutin untuk mengasah kemampuan dan kerja sama siswa.' }
  ]
};

// Ikon garis (stroke) biru, digambar sebagai SVG sederhana.
const FASILITAS_IKON = {
  globe: [{ c: [12, 12, 10] }, { d: 'M2 12h20' }, { d: 'M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20' }],
  network: [{ c: [18, 5, 3] }, { c: [6, 12, 3] }, { c: [18, 19, 3] }, { d: 'M8.6 13.5l6.8 4' }, { d: 'M15.4 6.5l-6.8 4' }],
  book: [{ d: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20' }, { d: 'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z' }],
  trophy: [{ d: 'M8 21h8' }, { d: 'M12 17v4' }, { d: 'M7 4h10v5a5 5 0 0 1-10 0V4z' }, { d: 'M17 5h3v2a3 3 0 0 1-3 3' }, { d: 'M7 5H4v2a3 3 0 0 0 3 3' }]
};

function FasilitasIkon({ nama }) {
  const bagian = FASILITAS_IKON[nama];
  if (!bagian)
    return React.createElement('span', { className: 'text-2xl leading-none' }, nama || '•');
  return React.createElement('svg', {
    width: 28, height: 28, viewBox: '0 0 24 24', fill: 'none', stroke: '#2563eb', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true'
  }, bagian.map((el, i) => el.c
    ? React.createElement('circle', { key: i, cx: el.c[0], cy: el.c[1], r: el.c[2] })
    : React.createElement('path', { key: i, d: el.d })));
}

function FasilitasSection({ data, isCreator = false, onSave }) {
  const base = data && Array.isArray(data.items) && data.items.length ? data : FASILITAS_DEFAULT;
  const [draft, setDraft] = React.useState(null); // null = tidak sedang mengedit
  const editing = draft !== null;
  const mulaiEdit = () => setDraft({
    judul: base.judul || '',
    subjudul: base.subjudul || '',
    items: base.items.map((it) => ({ ...it }))
  });
  const ubahItem = (i, key, value) => setDraft((d) => ({ ...d, items: d.items.map((it, idx) => (idx === i ? { ...it, [key]: value } : it)) }));
  const simpan = () => {
    if (onSave)
      onSave({
        judul: draft.judul.trim(),
        subjudul: draft.subjudul.trim(),
        items: draft.items.map((it) => ({ ikon: it.ikon.trim(), judul: it.judul.trim(), teks: it.teks.trim() }))
      });
    setDraft(null);
  };
  const inputClass = 'w-full rounded-lg border border-neutral-300 bg-white px-2.5 py-1.5 text-sm text-neutral-900 outline-none focus:border-blue-500';

  if (editing) {
    return React.createElement('section', { className: 'fasilitas-sec theme-keep rounded-3xl bg-white p-6 shadow-xl sm:p-10' },
      React.createElement('div', { className: 'space-y-4' },
        React.createElement('input', { type: 'text', value: draft.judul, placeholder: 'Judul bagian', onChange: (e) => { const v = e.target.value; setDraft((d) => ({ ...d, judul: v })); }, className: inputClass + ' text-base font-bold' }),
        React.createElement('textarea', { rows: 2, value: draft.subjudul, placeholder: 'Keterangan singkat', onChange: (e) => { const v = e.target.value; setDraft((d) => ({ ...d, subjudul: v })); }, className: inputClass }),
        React.createElement('div', { className: 'grid gap-4 sm:grid-cols-2' },
          draft.items.map((it, i) => React.createElement('div', { key: `fas-${i}`, className: 'space-y-2 rounded-2xl border border-neutral-200 p-4' },
            React.createElement('input', { type: 'text', value: it.ikon, placeholder: 'Ikon: globe / network / book / trophy', onChange: (e) => ubahItem(i, 'ikon', e.target.value), className: inputClass }),
            React.createElement('input', { type: 'text', value: it.judul, placeholder: 'Judul kartu', onChange: (e) => ubahItem(i, 'judul', e.target.value), className: inputClass }),
            React.createElement('textarea', { rows: 3, value: it.teks, placeholder: 'Keterangan kartu', onChange: (e) => ubahItem(i, 'teks', e.target.value), className: inputClass })))),
        React.createElement('div', { className: 'flex justify-end gap-2' },
          React.createElement('button', { type: 'button', onClick: () => setDraft(null), className: 'rounded-xl border border-neutral-300 bg-white px-4 py-2 text-xs text-neutral-700 hover:bg-neutral-100' }, 'Batal'),
          React.createElement('button', { type: 'button', onClick: simpan, className: 'rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700' }, 'Simpan Fasilitas'))));
  }

  return React.createElement('section', { className: 'fasilitas-sec theme-keep rounded-3xl bg-white px-6 py-12 shadow-xl sm:px-10' },
    React.createElement('div', { className: 'mb-12 text-center' },
      React.createElement('h2', { className: 'text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl' }, base.judul),
      React.createElement('p', { className: 'mx-auto mt-3 max-w-xl text-base text-neutral-600 sm:text-lg' }, base.subjudul),
      isCreator && React.createElement('button', { type: 'button', onClick: mulaiEdit, className: 'mt-4 rounded-xl border border-blue-600 bg-white px-4 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-50' }, 'Edit Fasilitas')),
    React.createElement('div', { className: 'grid gap-6 sm:grid-cols-2 lg:grid-cols-4' },
      base.items.map((it, i) => React.createElement('div', { key: `fas-view-${i}`, className: 'rounded-2xl border border-neutral-100 bg-white p-6 shadow-md transition duration-200 hover:-translate-y-1 hover:shadow-xl' },
        React.createElement('div', { className: 'mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100' }, React.createElement(FasilitasIkon, { nama: it.ikon })),
        React.createElement('h3', { className: 'mb-2 text-lg font-semibold leading-snug text-neutral-900' }, it.judul),
        React.createElement('p', { className: 'text-[15px] leading-relaxed text-neutral-600' }, it.teks)))));
}
