function PiketSection({ piketSchedule, isCreator, onSavePiketDay }) {
  const [selectedDay, setSelectedDay] = useState('Senin');
  const [editingItem, setEditingItem] = useState(null);
  const [groupInput, setGroupInput] = useState('');
  const [membersInput, setMembersInput] = useState('');
  const [tasksInput, setTasksInput] = useState('');

  const activeItem =
    piketSchedule.find((item) => item.day === selectedDay) || piketSchedule[0];

  const openEdit = (item) => {
    if (!isCreator) return;
    setEditingItem(item);
    setGroupInput(item.group);
    setMembersInput(item.members);
    setTasksInput(item.tasks);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!isCreator || !editingItem) return;
    onSavePiketDay({
      ...editingItem,
      group: groupInput.trim() || editingItem.group,
      members: membersInput.trim() || editingItem.members,
      tasks: tasksInput.trim() || editingItem.tasks,
    });
    setEditingItem(null);
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold rainbow-text">
            Jadwal Piket Kelas (Senin – Jumat)
          </h2>
          <p className="text-xs text-neutral-400">
            Pembagian regu piket kebersihan dan ketertiban kelas setiap hari.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {piketSchedule.map((item) => {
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
              <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-300">
                Hari {activeItem.day}
              </span>
              <h3 className="mt-2 text-lg font-extrabold rainbow-text">
                {activeItem.group}
              </h3>
            </div>
            {isCreator && (
              <button
                type="button"
                onClick={() => openEdit(activeItem)}
                className="rounded-xl border border-sky-400/30 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-300 hover:bg-sky-500/20"
              >
                Edit Piket {activeItem.day}
              </button>
            )}
          </div>

          <div className="mt-4 space-y-3">
            <div className="rounded-2xl border border-white/10 bg-black/70 p-3.5">
              <p className="text-[11px] uppercase tracking-wider text-neutral-400">
                Daftar Anggota Piket
              </p>
              <p className="mt-1 text-sm font-bold text-white">{activeItem.members}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/70 p-3.5">
              <p className="text-[11px] uppercase tracking-wider text-neutral-400">
                Tugas Kebersihan & Ketertiban
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-200">
                {activeItem.tasks}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-neutral-950/90">
        <table className="w-full text-left">
          <thead className="bg-white/[0.04] text-[11px] uppercase tracking-wider text-neutral-400">
            <tr>
              <th className="px-4 py-3">Hari</th>
              <th className="px-4 py-3">Regu</th>
              <th className="px-4 py-3">Anggota Piket</th>
              <th className="px-4 py-3">Tugas</th>
              {isCreator && <th className="px-4 py-3 text-right">Aksi</th>}
            </tr>
          </thead>
          <tbody>
            {piketSchedule.map((row) => {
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
                  <td className="px-4 py-3 text-xs font-semibold text-neutral-200 whitespace-nowrap">
                    {row.group}
                  </td>
                  <td className="px-4 py-3 text-xs text-white">
                    {row.members}
                  </td>
                  <td className="px-4 py-3 text-xs text-neutral-400">
                    {row.tasks}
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
                  Edit Jadwal Piket — {editingItem.day}
                </h3>
                <p className="text-xs text-neutral-400">
                  Khusus Creator untuk memperbarui anggota & tugas piket harian.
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
                  Nama Regu Piket
                </label>
                <input
                  type="text"
                  value={groupInput}
                  onChange={(e) => setGroupInput(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-neutral-400">
                  Anggota Piket
                </label>
                <textarea
                  rows={2}
                  value={membersInput}
                  onChange={(e) => setMembersInput(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-neutral-400">
                  Tugas Piket
                </label>
                <textarea
                  rows={3}
                  value={tasksInput}
                  onChange={(e) => setTasksInput(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-white py-2 text-xs font-semibold text-black hover:bg-neutral-200"
              >
                Simpan Jadwal Piket
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
