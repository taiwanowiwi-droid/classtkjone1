"use strict";
function MbgSection({ mbgSchedule, isCreator, onSaveMbgDay }) {
    const [selectedDay, setSelectedDay] = useState('Senin');
    const [editingItem, setEditingItem] = useState(null);
    const [timeInput, setTimeInput] = useState('');
    const [picInput, setPicInput] = useState('');
    const [locationInput, setLocationInput] = useState('');
    const [noteInput, setNoteInput] = useState('');
    const activeItem = mbgSchedule.find((item) => item.day === selectedDay) || mbgSchedule[0];
    const openEdit = (item) => {
        if (!isCreator)
            return;
        setEditingItem(item);
        setTimeInput(item.time);
        setPicInput(item.pic);
        setLocationInput(item.location);
        setNoteInput(item.note);
    };
    const handleSave = (e) => {
        e.preventDefault();
        if (!isCreator || !editingItem)
            return;
        onSaveMbgDay({
            ...editingItem,
            time: timeInput.trim() || editingItem.time,
            pic: picInput.trim() || editingItem.pic,
            location: locationInput.trim() || editingItem.location,
            note: noteInput.trim() || editingItem.note,
        });
        setEditingItem(null);
    };
    return (React.createElement("section", { className: "space-y-5" },
        React.createElement("div", { className: "flex flex-wrap items-center justify-between gap-3" },
            React.createElement("div", null,
                React.createElement("h2", { className: "text-xl font-bold rainbow-text" }, "Jadwal Pengambilan MBG (Makan Bergizi Gratis)"),
                React.createElement("p", { className: "text-xs text-neutral-400" }, "Petugas pengambil, jam distribusi, dan titik pengambilan MBG per hari (utama: Senin).")),
            React.createElement("div", { className: "flex flex-wrap gap-1.5" }, mbgSchedule.map((item) => {
                const active = selectedDay === item.day;
                return (React.createElement("button", { key: item.id, type: "button", onClick: () => setSelectedDay(item.day), className: `rounded-xl px-3 py-1.5 text-xs font-semibold transition ${active
                        ? 'bg-white text-black'
                        : 'border border-white/15 bg-neutral-950 text-neutral-300 hover:border-white/30'}` }, item.day));
            }))),
        activeItem && (React.createElement("div", { className: "rounded-3xl border border-white/15 bg-neutral-950/90 p-5 sm:p-6" },
            React.createElement("div", { className: "flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4" },
                React.createElement("div", null,
                    React.createElement("span", { className: "inline-block rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300" },
                        "Hari ",
                        activeItem.day),
                    React.createElement("h3", { className: "mt-2 text-lg font-extrabold rainbow-text" }, activeItem.pic)),
                isCreator && (React.createElement("button", { type: "button", onClick: () => openEdit(activeItem), className: "rounded-xl border border-sky-400/30 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-300 hover:bg-sky-500/20" },
                    "Edit Jadwal ",
                    activeItem.day))),
            React.createElement("div", { className: "mt-4 grid gap-3 sm:grid-cols-2" },
                React.createElement("div", { className: "rounded-2xl border border-white/10 bg-black/70 p-3.5" },
                    React.createElement("p", { className: "text-[11px] uppercase tracking-wider text-neutral-400" }, "Waktu Pengambilan"),
                    React.createElement("p", { className: "mt-1 text-sm font-bold text-white" }, activeItem.time)),
                React.createElement("div", { className: "rounded-2xl border border-white/10 bg-black/70 p-3.5" },
                    React.createElement("p", { className: "text-[11px] uppercase tracking-wider text-neutral-400" }, "Lokasi Pos / Pengambilan"),
                    React.createElement("p", { className: "mt-1 text-sm font-bold text-white" }, activeItem.location))),
            React.createElement("div", { className: "mt-3 rounded-2xl border border-white/10 bg-black/70 p-3.5" },
                React.createElement("p", { className: "text-[11px] uppercase tracking-wider text-neutral-400" }, "Catatan Tugas Petugas"),
                React.createElement("p", { className: "mt-1 text-xs leading-relaxed text-neutral-200" }, activeItem.note)))),
        React.createElement("div", { className: "overflow-x-auto rounded-2xl border border-white/10 bg-neutral-950/90" },
            React.createElement("table", { className: "w-full text-left" },
                React.createElement("thead", { className: "bg-white/[0.04] text-[11px] uppercase tracking-wider text-neutral-400" },
                    React.createElement("tr", null,
                        React.createElement("th", { className: "px-4 py-3" }, "Hari"),
                        React.createElement("th", { className: "px-4 py-3" }, "Jam Ambil"),
                        React.createElement("th", { className: "px-4 py-3" }, "Petugas Piket MBG"),
                        React.createElement("th", { className: "px-4 py-3" }, "Lokasi"),
                        isCreator && React.createElement("th", { className: "px-4 py-3 text-right" }, "Aksi"))),
                React.createElement("tbody", null, mbgSchedule.map((row) => {
                    const isSelected = row.day === selectedDay;
                    return (React.createElement("tr", { key: row.id, onClick: () => setSelectedDay(row.day), className: `cursor-pointer border-t border-white/10 transition ${isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'}` },
                        React.createElement("td", { className: "px-4 py-3 text-xs font-bold rainbow-text whitespace-nowrap" }, row.day),
                        React.createElement("td", { className: "px-4 py-3 text-xs text-neutral-300 whitespace-nowrap" }, row.time),
                        React.createElement("td", { className: "px-4 py-3 text-xs font-medium text-white" }, row.pic),
                        React.createElement("td", { className: "px-4 py-3 text-xs text-neutral-400" }, row.location),
                        isCreator && (React.createElement("td", { className: "px-4 py-3 text-right" },
                            React.createElement("button", { type: "button", onClick: (e) => {
                                    e.stopPropagation();
                                    openEdit(row);
                                }, className: "rounded-lg bg-white/10 px-2.5 py-1 text-[11px] text-sky-300 hover:bg-white/20" }, "Edit")))));
                })))),
        editingItem && (React.createElement("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs", onClick: () => setEditingItem(null) },
            React.createElement("div", { className: "w-full max-w-md rounded-2xl border border-white/15 bg-neutral-950 p-5 text-white shadow-2xl", onClick: (e) => e.stopPropagation() },
                React.createElement("div", { className: "flex items-center justify-between border-b border-white/10 pb-3" },
                    React.createElement("div", null,
                        React.createElement("h3", { className: "text-base font-bold rainbow-text" },
                            "Edit Jadwal MBG \u2014 ",
                            editingItem.day),
                        React.createElement("p", { className: "text-xs text-neutral-400" }, "Khusus Creator untuk memperbarui petugas & waktu ambil MBG.")),
                    React.createElement("button", { type: "button", onClick: () => setEditingItem(null), className: "rounded-lg bg-white/5 px-2.5 py-1 text-xs text-neutral-300 hover:bg-white/10" }, "Tutup")),
                React.createElement("form", { onSubmit: handleSave, className: "mt-4 space-y-3" },
                    React.createElement("div", null,
                        React.createElement("label", { className: "mb-1 block text-xs text-neutral-400" }, "Waktu Pengambilan"),
                        React.createElement("input", { type: "text", value: timeInput, onChange: (e) => setTimeInput(e.target.value), className: "w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400" })),
                    React.createElement("div", null,
                        React.createElement("label", { className: "mb-1 block text-xs text-neutral-400" }, "Petugas Piket Pengambil MBG"),
                        React.createElement("input", { type: "text", value: picInput, onChange: (e) => setPicInput(e.target.value), className: "w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400" })),
                    React.createElement("div", null,
                        React.createElement("label", { className: "mb-1 block text-xs text-neutral-400" }, "Lokasi Pengambilan"),
                        React.createElement("input", { type: "text", value: locationInput, onChange: (e) => setLocationInput(e.target.value), className: "w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400" })),
                    React.createElement("div", null,
                        React.createElement("label", { className: "mb-1 block text-xs text-neutral-400" }, "Catatan Tugas"),
                        React.createElement("textarea", { rows: 3, value: noteInput, onChange: (e) => setNoteInput(e.target.value), className: "w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400" })),
                    React.createElement("button", { type: "submit", className: "w-full rounded-xl bg-white py-2 text-xs font-semibold text-black hover:bg-neutral-200" }, "Simpan Jadwal MBG")))))));
}
