"use strict";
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
        if (!isCreator || !selected)
            return;
        onSavePolaroid({
            ...selected,
            title: title.trim() || 'Momen Kelas',
            caption: caption.trim() || 'Catatan kegiatan kelas',
            date: date.trim() || new Date().toLocaleDateString('id-ID'),
            imageUrl: imageUrl.trim(),
        });
        setSelected(null);
    };
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { className: "rounded-3xl border border-white/10 bg-neutral-950/90 p-5 sm:p-6" },
            React.createElement("div", { className: "mb-4 flex flex-wrap items-center justify-between gap-2" },
                React.createElement("div", null,
                    React.createElement("h2", { className: "text-lg font-bold rainbow-text" }, heading),
                    React.createElement("p", { className: "text-xs text-neutral-400" }, isCreator
                        ? 'Mode Creator aktif: klik bingkai polaroid mana pun untuk mengedit foto, judul, atau catatan.'
                        : 'Klik bingkai polaroid untuk melihat detail (hanya Creator yang dapat mengedit).')),
                isCreator && (React.createElement("span", { className: "rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300" }, "Creator Bisa Edit"))),
            React.createElement("div", { className: "relative pt-5 pb-2" },
                React.createElement("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-x-2 top-5 h-[2px] rounded-full bg-amber-200/45" }),
                React.createElement("div", { className: "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6" }, polaroids.map((item) => (React.createElement("button", { key: item.id, type: "button", onClick: () => openItem(item), className: `theme-keep group relative flex flex-col items-center rounded-xl bg-neutral-200 p-2.5 pb-4 text-left text-neutral-900 shadow-xl transition duration-200 hover:-translate-y-1 ${item.tilt || ''}` },
                    React.createElement("span", { "aria-hidden": "true", className: "mb-1.5 h-4 w-2.5 rounded-xs border border-amber-900/40 bg-amber-600 shadow-xs" }),
                    item.imageUrl ? (React.createElement("img", { src: item.imageUrl, alt: item.title, onError: (e) => {
                            e.currentTarget.style.display = 'none';
                        }, className: "aspect-square w-full rounded-xs bg-black object-cover" })) : (React.createElement("div", { className: "flex aspect-square w-full flex-col items-center justify-center rounded-xs bg-black px-2 text-center" },
                        React.createElement("span", { className: "text-xs font-extrabold rainbow-text" }, item.title),
                        React.createElement("span", { className: "mt-1 line-clamp-2 text-[10px] text-neutral-400" }, item.caption))),
                    React.createElement("div", { className: "mt-2.5 w-full px-0.5" },
                        React.createElement("p", { className: "truncate text-xs font-bold text-neutral-900" }, item.title),
                        React.createElement("p", { className: "truncate text-[10px] text-neutral-600" }, item.date)))))))),
        selected && (React.createElement("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs", onClick: () => setSelected(null) },
            React.createElement("div", { className: "w-full max-w-md rounded-2xl border border-white/15 bg-neutral-950 p-5 text-white shadow-2xl", onClick: (e) => e.stopPropagation() },
                React.createElement("div", { className: "flex items-start justify-between gap-2 border-b border-white/10 pb-3" },
                    React.createElement("div", null,
                        React.createElement("h3", { className: "text-base font-bold rainbow-text" }, isCreator ? 'Edit Bingkai Polaroid' : selected.title),
                        React.createElement("p", { className: "text-xs text-neutral-400" }, selected.date)),
                    React.createElement("button", { type: "button", onClick: () => setSelected(null), className: "rounded-lg bg-white/5 px-2.5 py-1 text-xs text-neutral-300 hover:bg-white/10" }, "Tutup")),
                isCreator ? (React.createElement("form", { onSubmit: handleSave, className: "mt-3 space-y-3" },
                    React.createElement("div", null,
                        React.createElement("label", { className: "mb-1 block text-xs text-neutral-400" }, "Judul Polaroid"),
                        React.createElement("input", { type: "text", value: title, onChange: (e) => setTitle(e.target.value), className: "w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400" })),
                    React.createElement("div", null,
                        React.createElement("label", { className: "mb-1 block text-xs text-neutral-400" }, "Catatan Singkat"),
                        React.createElement("input", { type: "text", value: caption, onChange: (e) => setCaption(e.target.value), className: "w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400" })),
                    React.createElement("div", null,
                        React.createElement("label", { className: "mb-1 block text-xs text-neutral-400" }, "Tanggal"),
                        React.createElement("input", { type: "text", value: date, onChange: (e) => setDate(e.target.value), className: "w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400" })),
                    React.createElement("div", null,
                        React.createElement("label", { className: "mb-1 block text-xs text-neutral-400" }, "Foto Polaroid (Opsional)"),
                        React.createElement(LogoPicker, { value: imageUrl, onChange: setImageUrl, photo: true, noun: "foto" })),
                    React.createElement("button", { type: "submit", className: "w-full rounded-xl bg-white py-2 text-xs font-semibold text-black hover:bg-neutral-200" }, "Simpan Polaroid"))) : (React.createElement("div", { className: "mt-3 space-y-3" },
                    selected.imageUrl ? (React.createElement("img", { src: selected.imageUrl, alt: selected.title, onError: (e) => {
                            e.currentTarget.style.display = 'none';
                        }, className: "max-h-60 w-full rounded-xl object-cover" })) : (React.createElement("div", { className: "flex h-40 w-full items-center justify-center rounded-xl border border-white/10 bg-black p-4 text-center" },
                        React.createElement("span", { className: "text-sm font-bold rainbow-text" }, selected.title))),
                    React.createElement("p", { className: "text-xs text-neutral-300" }, selected.caption),
                    React.createElement("p", { className: "rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-[11px] text-neutral-400" }, "Hanya Creator yang dapat mengedit isi bingkai polaroid ini."))))))));
}
