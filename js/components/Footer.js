"use strict";
function Footer({ profile, isCreator, onOpenAdmin, onNavigate }) {
    const [logoBroken, setLogoBroken] = useState(false);
    useEffect(() => {
        setLogoBroken(false);
    }, [profile.avatar]);
    const kolom = [
        {
            judul: 'Halaman',
            links: [
                { label: 'Beranda', tab: 'home' },
                { label: 'Jadwal Pelajaran', tab: 'schedule' },
                { label: 'Jadwal MBG', tab: 'mbg' },
                { label: 'Piket Kelas', tab: 'piket' },
                { label: 'Struktur Kelas', tab: 'structure' },
            ],
        },
        {
            judul: 'Kegiatan',
            links: [
                { label: 'Galeri Kelas', tab: 'gallery' },
                { label: 'Foto Sorotan', tab: 'showcase' },
                { label: 'Pesan Anonim', tab: 'community' },
                { label: 'Rating Kelas', tab: 'community' },
            ],
        },
    ];
    const linkClass = 'text-left text-xs text-neutral-400 hover:text-white';
    return (React.createElement("footer", { className: "mt-14 border-t border-white/10 bg-neutral-950/95 py-10 text-xs text-neutral-400" },
        React.createElement("div", { className: "mx-auto max-w-5xl px-4" },
            React.createElement("div", { className: "grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4" },
                kolom.map((k) => (React.createElement("div", { key: k.judul },
                    React.createElement("h4", { className: "mb-3 text-sm font-semibold text-white" }, k.judul),
                    React.createElement("ul", { className: "space-y-2.5" }, k.links.map((l) => (React.createElement("li", { key: l.label },
                        React.createElement("button", { type: "button", onClick: () => onNavigate && onNavigate(l.tab), className: linkClass }, l.label)))))))),
                React.createElement("div", null,
                    React.createElement("h4", { className: "mb-3 text-sm font-semibold text-white" }, "Creator"),
                    React.createElement("ul", { className: "space-y-2.5" },
                        React.createElement("li", null,
                            React.createElement("button", { type: "button", onClick: onOpenAdmin, className: linkClass }, isCreator ? 'Panel Creator (Aktif)' : 'Akses Creator')),
                        isCreator && (React.createElement("li", null,
                            React.createElement("button", { type: "button", onClick: onOpenAdmin, className: linkClass }, "Ubah Logo & Profil"))))),
                React.createElement("div", { className: "col-span-2 sm:col-span-4 sm:col-start-auto sm:row-start-1 sm:col-start-auto" },
                    React.createElement("div", { className: "flex items-start gap-3" },
                        profile.avatar && !logoBroken ? (React.createElement("img", { src: profile.avatar, alt: `Logo ${profile.name}`, onError: () => setLogoBroken(true), className: "h-12 w-12 shrink-0 rounded-xl object-cover ring-1 ring-white/25" })) : (React.createElement("div", { className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sm font-extrabold rainbow-text" }, (profile.name || 'K').slice(0, 2).toUpperCase())),
                        React.createElement("div", null,
                            React.createElement("p", { className: "text-base font-extrabold rainbow-text" }, profile.name),
                            React.createElement("p", { className: "mt-0.5 text-xs text-neutral-300" }, profile.tagline))),
                    React.createElement("p", { className: "mt-4 max-w-xs leading-relaxed text-neutral-400" }, "Portal informasi dan dokumentasi kelas: jadwal, piket, struktur, galeri kegiatan, dan ruang pesan anonim dalam satu tempat."))),
            React.createElement("div", { className: "mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-center sm:flex-row sm:text-left" },
                React.createElement("p", null,
                    "\u00A9 ",
                    new Date().getFullYear(),
                    " ",
                    React.createElement("span", { className: "font-bold rainbow-text" }, profile.name),
                    " \u2022 Portal Kelas"),
                React.createElement("p", { className: "text-[11px] text-neutral-500" }, "Logo & identitas kelas tersinkronisasi otomatis")))));
}
