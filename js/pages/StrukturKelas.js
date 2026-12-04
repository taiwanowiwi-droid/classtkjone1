"use strict";
function StrukturKelas({ chart, isCreator, onEditNode }) {
    return (React.createElement("section", { className: "space-y-4" },
        React.createElement("div", { className: "text-center" },
            React.createElement("h2", { className: "text-xl font-bold rainbow-text" }, "Struktur & Piket Kelas"),
            React.createElement("p", { className: "text-xs text-neutral-400" }, isCreator
                ? 'Mode Creator aktif: klik kotak mana pun untuk mengubah jabatan, nama, atau keterangan piket.'
                : 'Susunan pengurus dan pembagian seksi piket kelas.')),
        React.createElement("div", { className: "rounded-3xl border border-white/10 bg-neutral-950/90 p-5 sm:p-7" },
            React.createElement(StrukturPiketChart, { chart: chart, isCreator: isCreator, onEditNode: onEditNode }))));
}
