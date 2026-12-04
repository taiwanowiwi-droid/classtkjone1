function MbgSection({ mbgSchedule, isCreator, onSaveMbgDay }) {
  const [selectedDay, setSelectedDay] = useState('Senin');
  const [editingItem, setEditingItem] = useState(null);
  const [timeInput, setTimeInput] = useState('');
  const [picInput, setPicInput] = useState('');
  const [locationInput, setLocationInput] = useState('');
  const [noteInput, setNoteInput] = useState('');

  const activeItem =
    mbgSchedule.find((item) => item.day === selectedDay) || mbgSchedule[0];

  const openEdit = (item) => {
    if (!isCreator) return;
    setEditingItem(item);
    setTimeInput(item.time);
    setPicInput(item.pic);
    setLocationInput(item.location);
    setNoteInput(item.note);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!isCreator || !editingItem) return;
    onSaveMbgDay({
      ...editingItem,
      time: timeInput.trim() || editingItem.time,
      pic: picInput.trim() || editingItem.pic,
      location: locationInput.trim() || editingItem.location,
      note: noteInput.trim() || editingItem.note,
    });
    setEditingItem(null);
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold rainbow-text">
            Jadwal Pengambilan MBG (Makan Bergizi Gratis)
          </h2>
          <p className="text-xs text-neutral-400">
            Petugas pengambil, jam distribusi, dan titik pengambilan MBG per hari (utama: Senin).
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {mbgSchedule.map((item) => {
            const active = selectedDay === item.day;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedDay(item.day)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-white text-black'
                    : 'border border-white/15 bg-neutral-950 text-neutral-300 hover:border-white/30'
                }`}
              >
                {item.day}
              </button>
            );
          })}
        </div>
      </div>

      {activeItem && (
        <div className="rounded-3xl border border-white/15 bg-neutral-950/90 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                Hari {activeItem.day}
              </span>
              <h3 className="mt-2 text-lg font-extrabold rainbow-text">
                {activeItem.pic}
              </h3>
            </div>
            {isCreator && (
              <button
                type="button"
                onClick={() => openEdit(activeItem)}
                className="rounded-xl border border-sky-400/30 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-300 hover:bg-sky-500/20"
              >
                Edit Jadwal {activeItem.day}
              </button>
            )}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/70 p-3.5">
              <p className="text-[11px] uppercase tracking-wider text-neutral-400">
                Waktu Pengambilan
              </p>
              <p className="mt-1 text-sm font-bold text-white">{activeItem.time}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/70 p-3.5">
              <p className="text-[11px] uppercase tracking-wider text-neutral-400">
                Lokasi Pos / Pengambilan
              </p>
              <p className="mt-1 text-sm font-bold text-white">{activeItem.location}</p>
            </div>
          </div>

          <div className="mt-3 rounded-2xl border border-white/10 bg-black/70 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-neutral-400">
              Catatan Tugas Petugas
            </p>
            <p className="mt-1 text-xs leading-relaxed text-neutral-200">
              {activeItem.note}
            </p>
          </div>
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-neutral-950/90">
        <table className="w-full text-left">
          <thead className="bg-white/[0.04] text-[11px] uppercase tracking-wider text-neutral-400">
            <tr>
              <th className="px-4 py-3">Hari</th>
              <th className="px-4 py-3">Jam Ambil</th>
              <th className="px-4 py-3">Petugas Piket MBG</th>
              <th className="px-4 py-3">Lokasi</th>
              {isCreator && <th className="px-4 py-3 text-right">Aksi</th>}
            </tr>
          </thead>
          <tbody>
            {mbgSchedule.map((row) => {
              const isSelected = row.day === selectedDay;
              return (
                <tr
                  key={row.id}
                  onClick={() => setSelectedDay(row.day)}
                  className={`cursor-pointer border-t border-white/10 transition ${
                    isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <td className="px-4 py-3 text-xs font-bold rainbow-text whitespace-nowrap">
                    {row.day}
                  </td>
                  <td className="px-4 py-3 text-xs text-neutral-300 whitespace-nowrap">
                    {row.time}
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-white">
                    {row.pic}
                  </td>
                  <td className="px-4 py-3 text-xs text-neutral-400">
                    {row.location}
                  </td>
                  {isCreator && (
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openEdit(row);
                        }}
                        className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] text-sky-300 hover:bg-white/20"
                      >
                        Edit
                      </button>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {editingItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setEditingItem(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-white/15 bg-neutral-950 p-5 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="text-base font-bold rainbow-text">
                  Edit Jadwal MBG — {editingItem.day}
                </h3>
                <p className="text-xs text-neutral-400">
                  Khusus Creator untuk memperbarui petugas & waktu ambil MBG.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-neutral-300 hover:bg-white/10"
              >
                Tutup
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs text-neutral-400">
                  Waktu Pengambilan
                </label>
                <input
                  type="text"
                  value={timeInput}
                  onChange={(e) => setTimeInput(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-neutral-400">
                  Petugas Piket Pengambil MBG
                </label>
                <input
                  type="text"
                  value={picInput}
                  onChange={(e) => setPicInput(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-neutral-400">
                  Lokasi Pengambilan
                </label>
                <input
                  type="text"
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-neutral-400">
                  Catatan Tugas
                </label>
                <textarea
                  rows={3}
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-white py-2 text-xs font-semibold text-black hover:bg-neutral-200"
              >
                Simpan Jadwal MBG
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
