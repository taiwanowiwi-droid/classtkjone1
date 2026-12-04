"use strict";
function PiketSection({ piketSchedule, isCreator, onSavePiketDay }) {
    const [selectedDay, setSelectedDay] = useState('Senin');
    const [editingItem, setEditingItem] = useState(null);
    const [groupInput, setGroupInput] = useState('');
    const [membersInput, setMembersInput] = useState('');
    const [tasksInput, setTasksInput] = useState('');
    const activeItem = piketSchedule.find((item) => item.day === selectedDay) || piketSchedule[0];
    const openEdit = (item) => {
        if (!isCreator)
            return;
        setEditingItem(item);
        setGroupInput(item.group);
        setMembersInput(item.members);
        setTasksInput(item.tasks);
    };
    const handleSave = (e) => {
        e.preventDefault();
        if (!isCreator || !editingItem)
            return;
        onSavePiketDay({
            ...editingItem,
            group: groupInput.trim() || editingItem.group,
            members: membersInput.trim() || editingItem.members,
            tasks: tasksInput.trim() || editingItem.tasks,
        });
        setEditingItem(null);
    };
    return (React.createElement("section", { className: "space-y-5" },
        React.createElement("div", { className: "flex flex-wrap items-center justify-between gap-3" },
            React.createElement("div", null,
                React.createElement("h2", { className: "text-xl font-bold rainbow-text" }, "Jadwal Piket Kelas (Senin \u2013 Jumat)"),
                React.createElement("p", { className: "text-xs text-neutral-400" }, "Pembagian regu piket kebersihan dan ketertiban kelas setiap hari.")),
            React.createElement("div", { className: "flex flex-wrap gap-1.5" }, piketSchedule.map((item) => {
                const active = selectedDay === item.day;
                return (React.createElement("button", { key: item.id, type: "button", onClick: () => setSelectedDay(item.day), className: `rounded-xl px-3 py-1.5 text-xs font-semibold transition ${active
                        ? 'bg-white text-black'
                        : 'border border-white/15 bg-neutral-950 text-neutral-300 hover:border-white/30'}` }, item.day));
            }))),
        activeItem && (React.createElement("div", { className: "rounded-3xl border border-white/15 bg-neutral-950/90 p-5 sm:p-6" },
            React.createElement("div", { className: "flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4" },
                React.createElement("div", null,
                    React.createElement("span", { className: "inline-block rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-300" },
                        "Hari ",
                        activeItem.day),
                    React.createElement("h3", { className: "mt-2 text-lg font-extrabold rainbow-text" }, activeItem.group)),
                isCreator && (React.createElement("button", { type: "button", onClick: () => openEdit(activeItem), className: "rounded-xl border border-sky-400/30 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-300 hover:bg-sky-500/20" },
                    "Edit Piket ",
                    activeItem.day))),
            React.createElement("div", { className: "mt-4 space-y-3" },
                React.createElement("div", { className: "rounded-2xl border border-white/10 bg-black/70 p-3.5" },
                    React.createElement("p", { className: "text-[11px] uppercase tracking-wider text-neutral-400" }, "Daftar Anggota Piket"),
                    React.createElement("p", { className: "mt-1 text-sm font-bold text-white" }, activeItem.members)),
                React.createElement("div", { className: "rounded-2xl border border-white/10 bg-black/70 p-3.5" },
                    React.createElement("p", { className: "text-[11px] uppercase tracking-wider text-neutral-400" }, "Tugas Kebersihan & Ketertiban"),
                    React.createElement("p", { className: "mt-1 text-xs leading-relaxed text-neutral-200" }, activeItem.tasks))))),
        React.createElement("div", { className: "overflow-x-auto rounded-2xl border border-white/10 bg-neutral-950/90" },
            React.createElement("table", { className: "w-full text-left" },
                React.createElement("thead", { className: "bg-white/[0.04] text-[11px] uppercase tracking-wider text-neutral-400" },
                    React.createElement("tr", null,
                        React.createElement("th", { className: "px-4 py-3" }, "Hari"),
                        React.createElement("th", { className: "px-4 py-3" }, "Regu"),
                        React.createElement("th", { className: "px-4 py-3" }, "Anggota Piket"),
                        React.createElement("th", { className: "px-4 py-3" }, "Tugas"),
                        isCreator && React.createElement("th", { className: "px-4 py-3 text-right" }, "Aksi"))),
                React.createElement("tbody", null, piketSchedule.map((row) => {
                    const isSelected = row.day === selectedDay;
                    return (React.createElement("tr", { key: row.id, onClick: () => setSelectedDay(row.day), className: `cursor-pointer border-t border-white/10 transition ${isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'}` },
                        React.createElement("td", { className: "px-4 py-3 text-xs font-bold rainbow-text whitespace-nowrap" }, row.day),
                        React.createElement("td", { className: "px-4 py-3 text-xs font-semibold text-neutral-200 whitespace-nowrap" }, row.group),
                        React.createElement("td", { className: "px-4 py-3 text-xs text-white" }, row.members),
                        React.createElement("td", { className: "px-4 py-3 text-xs text-neutral-400" }, row.tasks),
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
                            "Edit Jadwal Piket \u2014 ",
                            editingItem.day),
                        React.createElement("p", { className: "text-xs text-neutral-400" }, "Khusus Creator untuk memperbarui anggota & tugas piket harian.")),
                    React.createElement("button", { type: "button", onClick: () => setEditingItem(null), className: "rounded-lg bg-white/5 px-2.5 py-1 text-xs text-neutral-300 hover:bg-white/10" }, "Tutup")),
                React.createElement("form", { onSubmit: handleSave, className: "mt-4 space-y-3" },
                    React.createElement("div", null,
                        React.createElement("label", { className: "mb-1 block text-xs text-neutral-400" }, "Nama Regu Piket"),
                        React.createElement("input", { type: "text", value: groupInput, onChange: (e) => setGroupInput(e.target.value), className: "w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400" })),
                    React.createElement("div", null,
                        React.createElement("label", { className: "mb-1 block text-xs text-neutral-400" }, "Anggota Piket"),
                        React.createElement("textarea", { rows: 2, value: membersInput, onChange: (e) => setMembersInput(e.target.value), className: "w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400" })),
                    React.createElement("div", null,
                        React.createElement("label", { className: "mb-1 block text-xs text-neutral-400" }, "Tugas Piket"),
                        React.createElement("textarea", { rows: 3, value: tasksInput, onChange: (e) => setTasksInput(e.target.value), className: "w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400" })),
                    React.createElement("button", { type: "submit", className: "w-full rounded-xl bg-white py-2 text-xs font-semibold text-black hover:bg-neutral-200" }, "Simpan Jadwal Piket")))))));
}
