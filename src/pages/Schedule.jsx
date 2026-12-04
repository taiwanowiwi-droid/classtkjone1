function Schedule({ schedule, isCreator = false, onSaveSchedule }) {
  const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
  const [selectedDay, setSelectedDay] = useState('Senin');
  const [draft, setDraft] = useState(null); // null = tidak sedang mengedit
  const slots = schedule[selectedDay] || [];
  const editing = draft !== null;

  const pilihHari = (day) => {
    setSelectedDay(day);
    setDraft(null);
  };

  const mulaiEdit = () => setDraft(slots.map((r) => ({ ...r })));

  const ubahBaris = (idx, field, value) =>
    setDraft((d) => d.map((r, i) => (i === idx ? { ...r, [field]: value } : r)));

  const tambahBaris = () =>
    setDraft((d) => [...d, { time: '', subject: '', teacher: 'Guru Mapel' }]);

  const hapusBaris = (idx) => setDraft((d) => d.filter((_, i) => i !== idx));

  const simpanJadwal = () => {
    const bersih = draft
      .filter((r) => r.time.trim() || r.subject.trim())
      .map((r) => ({
        time: r.time.trim(),
        subject: r.subject.trim(),
        teacher: r.teacher.trim(),
      }));
    if (onSaveSchedule) onSaveSchedule(selectedDay, bersih);
    setDraft(null);
  };

  const inputClass =
    'w-full rounded-lg border border-white/15 bg-black px-2 py-1.5 text-xs text-white outline-none focus:border-fuchsia-400';

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold rainbow-text">Jadwal Pelajaran</h2>
          <p className="text-xs text-neutral-400">Pilih hari untuk melihat susunan mata pelajaran kelas.</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {days.map((day) => {
            const active = selectedDay === day;
            return (
              <button
                key={day}
                type="button"
                onClick={() => pilihHari(day)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-white text-black'
                    : 'border border-white/15 bg-neutral-950 text-neutral-300 hover:border-white/30'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      {isCreator && (
        <div className="flex flex-wrap items-center justify-end gap-2">
          {!editing ? (
            <button
              type="button"
              onClick={mulaiEdit}
              className="rounded-xl border border-sky-400/30 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-300 hover:bg-sky-500/20"
            >
              Edit Jadwal {selectedDay}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setDraft(null)}
                className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-neutral-200 hover:bg-white/10"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={simpanJadwal}
                className="rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-black hover:bg-neutral-200"
              >
                Simpan Jadwal {selectedDay}
              </button>
            </>
          )}
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-neutral-950/90">
        <table className="w-full text-left">
          <thead className="bg-white/[0.04] text-[11px] uppercase tracking-wider text-neutral-400">
            <tr>
              <th className="px-4 py-3">Waktu</th>
              <th className="px-4 py-3">Mata Pelajaran</th>
              <th className="px-4 py-3">Pengajar</th>
              {editing && <th className="px-4 py-3 text-right">Aksi</th>}
            </tr>
          </thead>
          <tbody>
            {!editing &&
              slots.map((row, idx) => (
                <tr key={`${selectedDay}-${idx}`} className="border-t border-white/10 hover:bg-white/[0.03]">
                  <td className="px-4 py-3 text-xs font-medium text-neutral-300 whitespace-nowrap">
                    {row.time}
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold rainbow-text">
                    {row.subject}
                  </td>
                  <td className="px-4 py-3 text-xs text-neutral-400">
                    {row.teacher}
                  </td>
                </tr>
              ))}

            {!editing && slots.length === 0 && (
              <tr className="border-t border-white/10">
                <td colSpan={3} className="px-4 py-6 text-center text-xs text-neutral-500">
                  Belum ada jadwal untuk hari {selectedDay}.
                </td>
              </tr>
            )}

            {editing &&
              draft.map((row, idx) => (
                <tr key={`edit-${selectedDay}-${idx}`} className="border-t border-white/10">
                  <td className="px-3 py-2 align-top">
                    <input
                      type="text"
                      value={row.time}
                      onChange={(e) => ubahBaris(idx, 'time', e.target.value)}
                      placeholder="07:00 - 07:45"
                      className={inputClass}
                    />
                  </td>
                  <td className="px-3 py-2 align-top">
                    <input
                      type="text"
                      value={row.subject}
                      onChange={(e) => ubahBaris(idx, 'subject', e.target.value)}
                      placeholder="Mata pelajaran"
                      className={inputClass}
                    />
                  </td>
                  <td className="px-3 py-2 align-top">
                    <input
                      type="text"
                      value={row.teacher}
                      onChange={(e) => ubahBaris(idx, 'teacher', e.target.value)}
                      placeholder="Pengajar"
                      className={inputClass}
                    />
                  </td>
                  <td className="px-3 py-2 text-right align-top">
                    <button
                      type="button"
                      onClick={() => hapusBaris(idx)}
                      className="rounded-lg border border-rose-400/30 bg-rose-500/10 px-2.5 py-1.5 text-xs text-rose-300 hover:bg-rose-500/20"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>

        {editing && (
          <div className="border-t border-white/10 p-3">
            <button
              type="button"
              onClick={tambahBaris}
              className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-neutral-200 hover:bg-white/10"
            >
              + Tambah Baris
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
