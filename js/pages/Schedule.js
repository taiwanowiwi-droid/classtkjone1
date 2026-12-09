function Schedule({ schedule, isCreator = false, onSaveSchedule, materi = {}, onSaveMateri }) {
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
    const ubahBaris = (idx, field, value) => setDraft((d) => d.map((r, i) => (i === idx ? { ...r, [field]: value } : r)));
    const tambahBaris = () => setDraft((d) => [...d, { time: '', subject: '', teacher: 'Guru Mapel' }]);
    const hapusBaris = (idx) => setDraft((d) => d.filter((_, i) => i !== idx));
    const simpanJadwal = () => {
        const bersih = draft
            .filter((r) => r.time.trim() || r.subject.trim())
            .map((r) => ({
            time: r.time.trim(),
            subject: r.subject.trim(),
            teacher: r.teacher.trim(),
        }));
        if (onSaveSchedule)
            onSaveSchedule(selectedDay, bersih);
        setDraft(null);
    };
    const inputClass = 'w-full rounded-lg border border-white/15 bg-black px-2 py-1.5 text-xs text-white outline-none focus:border-fuchsia-400';
    return (React.createElement("section", { className: "space-y-4" },
        React.createElement("div", { className: "flex flex-wrap items-center justify-between gap-3" },
            React.createElement("div", null,
                React.createElement("h2", { className: "text-xl font-bold rainbow-text" }, "Jadwal Pelajaran"),
                React.createElement("p", { className: "text-xs text-neutral-400" }, "Pilih hari untuk melihat susunan mata pelajaran kelas.")),
            React.createElement("div", { className: "flex flex-wrap gap-1.5" }, days.map((day) => {
                const active = selectedDay === day;
                return (React.createElement("button", { key: day, type: "button", onClick: () => pilihHari(day), className: `rounded-xl px-3 py-1.5 text-xs font-semibold transition ${active
                        ? 'bg-white text-black'
                        : 'border border-white/15 bg-neutral-950 text-neutral-300 hover:border-white/30'}` }, day));
            }))),
        isCreator && (React.createElement("div", { className: "flex flex-wrap items-center justify-end gap-2" }, !editing ? (React.createElement("button", { type: "button", onClick: mulaiEdit, className: "rounded-xl border border-sky-400/30 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-300 hover:bg-sky-500/20" },
            "Edit Jadwal ",
            selectedDay)) : (React.createElement(React.Fragment, null,
            React.createElement("button", { type: "button", onClick: () => setDraft(null), className: "rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-neutral-200 hover:bg-white/10" }, "Batal"),
            React.createElement("button", { type: "button", onClick: simpanJadwal, className: "rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-black hover:bg-neutral-200" },
                "Simpan Jadwal ",
                selectedDay))))),
        React.createElement("div", { className: "overflow-x-auto rounded-2xl border border-white/10 bg-neutral-950/90" },
            React.createElement("table", { className: "w-full text-left" },
                React.createElement("thead", { className: "bg-white/[0.04] text-[11px] uppercase tracking-wider text-neutral-400" },
                    React.createElement("tr", null,
                        React.createElement("th", { className: "px-4 py-3" }, "Waktu"),
                        React.createElement("th", { className: "px-4 py-3" }, "Mata Pelajaran"),
                        React.createElement("th", { className: "px-4 py-3" }, "Pengajar"),
                        editing && React.createElement("th", { className: "px-4 py-3 text-right" }, "Aksi"))),
                React.createElement("tbody", null,
                    !editing &&
                        slots.map((row, idx) => (React.createElement("tr", { key: `${selectedDay}-${idx}`, className: "border-t border-white/10 hover:bg-white/[0.03]" },
                            React.createElement("td", { className: "px-4 py-3 text-xs font-medium text-neutral-300 whitespace-nowrap" }, row.time),
                            React.createElement("td", { className: "px-4 py-3 text-xs font-semibold rainbow-text" }, row.subject),
                            React.createElement("td", { className: "px-4 py-3 text-xs text-neutral-400" }, row.teacher)))),
                    !editing && slots.length === 0 && (React.createElement("tr", { className: "border-t border-white/10" },
                        React.createElement("td", { colSpan: 3, className: "px-4 py-6 text-center text-xs text-neutral-500" },
                            "Belum ada jadwal untuk hari ",
                            selectedDay,
                            "."))),
                    editing &&
                        draft.map((row, idx) => (React.createElement("tr", { key: `edit-${selectedDay}-${idx}`, className: "border-t border-white/10" },
                            React.createElement("td", { className: "px-3 py-2 align-top" },
                                React.createElement("input", { type: "text", value: row.time, onChange: (e) => ubahBaris(idx, 'time', e.target.value), placeholder: "07:00 - 07:45", className: inputClass })),
                            React.createElement("td", { className: "px-3 py-2 align-top" },
                                React.createElement("input", { type: "text", value: row.subject, onChange: (e) => ubahBaris(idx, 'subject', e.target.value), placeholder: "Mata pelajaran", className: inputClass })),
                            React.createElement("td", { className: "px-3 py-2 align-top" },
                                React.createElement("input", { type: "text", value: row.teacher, onChange: (e) => ubahBaris(idx, 'teacher', e.target.value), placeholder: "Pengajar", className: inputClass })),
                            React.createElement("td", { className: "px-3 py-2 text-right align-top" },
                                React.createElement("button", { type: "button", onClick: () => hapusBaris(idx), className: "rounded-lg border border-rose-400/30 bg-rose-500/10 px-2.5 py-1.5 text-xs text-rose-300 hover:bg-rose-500/20" }, "Hapus"))))))),
            editing && (React.createElement("div", { className: "border-t border-white/10 p-3" },
                React.createElement("button", { type: "button", onClick: tambahBaris, className: "rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-neutral-200 hover:bg-white/10" }, "+ Tambah Baris")))),
        React.createElement(MateriPanel, { day: selectedDay, materi: materi[selectedDay] || {}, isCreator: isCreator, onSave: (val) => onSaveMateri && onSaveMateri(selectedDay, val) })));
}
