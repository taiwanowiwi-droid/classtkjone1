function PolaroidStrip({ polaroids, isCreator, onSavePolaroid, heading = 'Galeri Polaroid Gantung' }) {
  const [selected, setSelected] = useState(null);
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [date, setDate] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const openItem = (item) => {
    setSelected(item);
    setTitle(item.title);
    setCaption(item.caption);
    setDate(item.date);
    setImageUrl(item.imageUrl || '');
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!isCreator || !selected) return;
    onSavePolaroid({
      ...selected,
      title: title.trim() || 'Momen Kelas',
      caption: caption.trim() || 'Catatan kegiatan kelas',
      date: date.trim() || new Date().toLocaleDateString('id-ID'),
      imageUrl: imageUrl.trim(),
    });
    setSelected(null);
  };

  return (
    <>
      <div className="px-1 sm:px-2">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-extrabold tracking-tight rainbow-text sm:text-3xl">
            {heading}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs text-neutral-400 sm:text-sm">
            {isCreator
              ? 'Mode Creator aktif: klik foto mana pun untuk mengedit foto, judul, atau catatan.'
              : 'Klik foto untuk melihat detail (hanya Creator yang dapat mengedit).'}
          </p>
          {isCreator && (
            <span className="mt-3 inline-block rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
              Creator Bisa Edit
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {polaroids.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openItem(item)}
              className="group flex flex-col items-center text-center"
            >
              <div className="theme-keep w-full overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-sky-100 transition duration-300 group-hover:-translate-y-1">
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <div
                    className="flex aspect-[4/3] w-full items-center justify-center"
                    style={{ background: 'linear-gradient(to bottom, #ffffff 0%, #eef6fa 40%, #bcd9e8 75%, #7fb0c9 100%)' }}
                  >
                    <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-sky-900/80">Foto belum diunggah</span>
                  </div>
                )}
              </div>

              <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
                {item.title}
              </h3>
              <p className="mx-auto mt-2 max-w-xs text-sm text-neutral-400">
                {item.caption}
              </p>
              <p className="mt-1 text-xs text-neutral-500">{item.date}</p>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-white/15 bg-neutral-950 p-5 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <h3 className="text-base font-bold rainbow-text">
                  {isCreator ? 'Edit Bingkai Polaroid' : selected.title}
                </h3>
                <p className="text-xs text-neutral-400">{selected.date}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-neutral-300 hover:bg-white/10"
              >
                Tutup
              </button>
            </div>

            {isCreator ? (
              <form onSubmit={handleSave} className="mt-3 space-y-3">
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Judul Polaroid</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Catatan Singkat</label>
                  <input
                    type="text"
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Tanggal</label>
                  <input
                    type="text"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Foto Polaroid (Opsional)</label>
                  <LogoPicker value={imageUrl} onChange={setImageUrl} photo noun="foto" />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-white py-2 text-xs font-semibold text-black hover:bg-neutral-200"
                >
                  Simpan Polaroid
                </button>
              </form>
            ) : (
              <div className="mt-3 space-y-3">
                {selected.imageUrl ? (
                  <img
                    src={selected.imageUrl}
                    alt={selected.title}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="max-h-60 w-full rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-40 w-full items-center justify-center rounded-xl border border-white/10 bg-black p-4 text-center">
                    <span className="text-sm font-bold rainbow-text">{selected.title}</span>
                  </div>
                )}
                <p className="text-xs text-neutral-300">{selected.caption}</p>
                <p className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-[11px] text-neutral-400">
                  Hanya Creator yang dapat mengedit isi bingkai polaroid ini.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
