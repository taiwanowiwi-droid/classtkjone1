"use strict";
function NodeEditorModal({ nodeKey, node, onClose, onSave }) {
    const [role, setRole] = useState((node === null || node === void 0 ? void 0 : node.role) || '');
    const [name, setName] = useState((node === null || node === void 0 ? void 0 : node.name) || '');
    const [note, setNote] = useState((node === null || node === void 0 ? void 0 : node.note) || '');
    useEffect(() => {
        if (node) {
            setRole(node.role || '');
            setName(node.name || '');
            setNote(node.note || '');
        }
    }, [node]);
    if (!nodeKey || !node)
        return null;
    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(nodeKey, {
            role: role.trim() || node.role,
            name: name.trim() || node.name,
            note: note.trim() || node.note,
        });
        onClose();
    };
    return (React.createElement("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs", onClick: onClose },
        React.createElement("div", { className: "w-full max-w-md rounded-2xl border border-white/15 bg-neutral-950 p-5 text-white shadow-2xl", onClick: (e) => e.stopPropagation() },
            React.createElement("div", { className: "flex items-center justify-between border-b border-white/10 pb-3" },
                React.createElement("div", null,
                    React.createElement("h3", { className: "text-base font-bold rainbow-text" }, "Edit Kotak Struktur & Piket"),
                    React.createElement("p", { className: "text-xs text-neutral-400" }, "Perubahan langsung diterapkan ke bagan.")),
                React.createElement("button", { type: "button", onClick: onClose, className: "rounded-lg bg-white/5 px-2.5 py-1 text-xs text-neutral-300 hover:bg-white/10" }, "Tutup")),
            React.createElement("form", { onSubmit: handleSubmit, className: "mt-4 space-y-3" },
                React.createElement("div", null,
                    React.createElement("label", { className: "mb-1 block text-xs text-neutral-400" }, "Judul Jabatan / Seksi"),
                    React.createElement("input", { type: "text", value: role, onChange: (e) => setRole(e.target.value), className: "w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400" })),
                React.createElement("div", null,
                    React.createElement("label", { className: "mb-1 block text-xs text-neutral-400" }, "Nama Wali Kelas / Pengurus"),
                    React.createElement("input", { type: "text", value: name, onChange: (e) => setName(e.target.value), className: "w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400" })),
                React.createElement("div", null,
                    React.createElement("label", { className: "mb-1 block text-xs text-neutral-400" }, "Keterangan / Tugas Piket"),
                    React.createElement("input", { type: "text", value: note, onChange: (e) => setNote(e.target.value), className: "w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400" })),
                React.createElement("button", { type: "submit", className: "w-full rounded-xl bg-white py-2 text-xs font-semibold text-black hover:bg-neutral-200" }, "Simpan Perubahan")))));
}
