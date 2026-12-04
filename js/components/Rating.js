"use strict";
function Rating({ rating, onRate }) {
    const average = rating.count > 0 ? (rating.total / rating.count).toFixed(1) : '0.0';
    return (React.createElement("div", { className: "space-y-4 rounded-2xl border border-white/10 bg-neutral-950/90 p-4" },
        React.createElement("div", null,
            React.createElement("h3", { className: "text-base font-bold rainbow-text" }, "Rating Web Kelas"),
            React.createElement("p", { className: "text-xs text-neutral-400" }, "Beri penilaian singkat untuk tampilan dan fitur situs.")),
        React.createElement("div", { className: "flex items-baseline gap-3" },
            React.createElement("span", { className: "text-3xl font-extrabold rainbow-text" }, average),
            React.createElement("span", { className: "text-xs text-neutral-400" },
                "dari 5.0 (",
                rating.count,
                " suara)")),
        React.createElement("div", { className: "flex flex-wrap gap-2" }, [1, 2, 3, 4, 5].map((score) => (React.createElement("button", { key: score, type: "button", onClick: () => onRate(score), className: "rounded-xl border border-white/15 bg-black px-3.5 py-2 text-xs font-semibold text-white transition hover:border-amber-300 hover:text-amber-300" },
            score,
            " \u2605"))))));
}
