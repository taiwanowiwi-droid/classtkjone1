"use strict";
function Gallery({ items, onAddItem, onDeleteItem, isCreator }) {
    const [title, setTitle] = useState('');
    const [caption, setCaption] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const handleAdd = (e) => {
        e.preventDefault();
        if (!title.trim())
            return;
        onAddItem({
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            title: title.trim(),
            caption: caption.trim() || 'Dokumentasi kegiatan kelas',
            imageUrl: imageUrl.trim(),
            createdAt: new Date().toLocaleDateString('id-ID'),
        });
        setTitle('');
        setCaption('');
        setImageUrl('');
    };
    return (React.createElement("section", { className: "space-y-5" },
        React.createElement("div", null,
            React.createElement("h2", { className: "text-xl font-bold rainbow-text" }, "Galeri & Kenangan"),
            React.createElement("p", { className: "text-xs text-neutral-400" }, "Kumpulan momen kegiatan, tugas proyek, dan kebersamaan kelas.")),
        isCreator || !REMOTE_ENABLED ? (React.createElement("form", { onSubmit: handleAdd, className: "grid gap-3 rounded-2xl border border-white/10 bg-neutral-950/90 p-4 sm:grid-cols-3" },
            React.createElement("input", { type: "text", value: title, onChange: (e) => setTitle(e.target.value), placeholder: "Judul momen (wajib)", className: "rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400" }),
            React.createElement("input", { type: "text", value: caption, onChange: (e) => setCaption(e.target.value), placeholder: "Catatan singkat", className: "rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400" }),
            React.createElement("div", { className: "flex gap-2" },
                React.createElement("div", { className: "min-w-0 flex-1" },
                    React.createElement(LogoPicker, { value: imageUrl, onChange: setImageUrl, compact: true, photo: true, noun: "foto" })),
                React.createElement("button", { type: "submit", className: "rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-neutral-200 whitespace-nowrap" }, "Tambah")))) : (React.createElement("p", { className: "rounded-2xl border border-white/10 bg-neutral-950/90 p-4 text-xs text-neutral-400" }, "Galeri ini dikelola oleh Creator kelas.")),
        React.createElement("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" }, items.map((item) => (React.createElement("article", { key: item.id, className: "flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-neutral-950/90" },
            React.createElement("div", null,
                item.imageUrl ? (React.createElement("img", { src: item.imageUrl, alt: item.title, onError: (e) => {
                        e.currentTarget.style.display = 'none';
                    }, className: "h-40 w-full object-cover" })) : (React.createElement("div", { className: "flex h-32 w-full items-center justify-center bg-gradient-to-br from-neutral-900 via-black to-neutral-900 px-4 text-center" },
                    React.createElement("span", { className: "text-sm font-bold rainbow-text" }, item.title))),
                React.createElement("div", { className: "p-4" },
                    React.createElement("h3", { className: "text-sm font-bold rainbow-text" }, item.title),
                    React.createElement("p", { className: "mt-1 text-xs text-neutral-300" }, item.caption))),
            React.createElement("div", { className: "flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-[11px] text-neutral-400" },
                React.createElement("span", null, item.createdAt),
                isCreator && (React.createElement("button", { type: "button", onClick: () => onDeleteItem(item.id), className: "text-rose-400 hover:underline" }, "Hapus")))))))));
}
