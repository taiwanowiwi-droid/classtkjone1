const POSTER_ROWS = [
  ["pembina"],
  ["ketua", "wakil"],
  ["sekretaris1", "sekretaris2"],
  ["bendahara1", "bendahara2"],
  ["seksiKesehatan", "seksiKerohanian"],
  ["seksiOlahraga", "seksiPendidikan"]
];
const TORN_CLIP = "polygon(0% 3%, 6% 0%, 14% 3%, 26% 0%, 40% 2%, 55% 0%, 70% 3%, 84% 0%, 93% 2%, 100% 0%, 99% 30%, 100% 62%, 98% 100%, 88% 97%, 74% 100%, 60% 97%, 46% 100%, 32% 97%, 18% 100%, 7% 97%, 0% 100%, 2% 66%, 0% 34%)";
function PosterNode({ node, nodeKey, isCreator, onEditNode }) {
  if (!node) return null;
  return /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      onClick: () => isCreator && onEditNode(nodeKey),
      title: isCreator ? "Klik untuk mengedit kotak ini" : node.role,
      className: `group relative w-full pt-4 text-left ${isCreator ? "cursor-pointer" : "cursor-default"}`
    },
    /* @__PURE__ */ React.createElement("span", { className: "absolute left-3 top-0 z-10 max-w-[85%] truncate bg-stone-100 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#2b6b76] shadow-md" }, node.role),
    /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "relative bg-gradient-to-b from-[#4f9fab] to-[#2e7c88] px-4 pb-5 pt-8 text-center shadow-xl transition duration-200 group-hover:-translate-y-0.5",
        style: { clipPath: TORN_CLIP }
      },
      /* @__PURE__ */ React.createElement(
        "p",
        {
          className: "break-words text-base font-extrabold leading-snug text-white sm:text-lg",
          style: { textShadow: "0 1px 2px rgba(0,0,0,0.35)" }
        },
        node.name
      ),
      /* @__PURE__ */ React.createElement("p", { className: "mt-1 break-words text-xs text-white/85" }, node.note),
      isCreator && /* @__PURE__ */ React.createElement("span", { className: "mt-2 inline-block rounded bg-white/25 px-2 py-0.5 text-[10px] font-semibold text-white" }, "Edit")
    )
  );
}
function StrukturPosterChart({ chart, isCreator, onEditNode }) {
  const [pembinaRow, ...restRows] = POSTER_ROWS;
  return /* @__PURE__ */ React.createElement("div", { className: "mx-auto flex w-full max-w-3xl flex-col items-center gap-10" }, /* @__PURE__ */ React.createElement("div", { className: "w-56 sm:w-64" }, /* @__PURE__ */ React.createElement(PosterNode, { node: chart.pembina, nodeKey: "pembina", isCreator, onEditNode })), /* @__PURE__ */ React.createElement("div", { className: "relative flex w-full flex-col gap-12" }, /* @__PURE__ */ React.createElement(
    "div",
    {
      "aria-hidden": "true",
      className: "pointer-events-none absolute -top-10 bottom-0 left-1/2 w-0 -translate-x-1/2 border-l-2 border-dashed border-[#5aa5b0]"
    }
  ), restRows.map((row, i) => /* @__PURE__ */ React.createElement("div", { key: `row-${i}`, className: "relative grid grid-cols-2 gap-x-6 sm:gap-x-12" }, /* @__PURE__ */ React.createElement(
    "div",
    {
      "aria-hidden": "true",
      className: "pointer-events-none absolute left-1/4 right-1/4 top-1/2 border-t-2 border-dashed border-[#5aa5b0]"
    }
  ), row.map((key) => /* @__PURE__ */ React.createElement("div", { key, className: "relative z-10" }, /* @__PURE__ */ React.createElement(PosterNode, { node: chart[key], nodeKey: key, isCreator, onEditNode })))))));
}
function StrukturKelasPoster({ chart, isCreator, onEditNode }) {
  return /* @__PURE__ */ React.createElement("section", { className: "theme-keep space-y-8 py-2" }, /* @__PURE__ */ React.createElement("div", { className: "text-center" }, /* @__PURE__ */ React.createElement(
    "h2",
    {
      className: "text-2xl font-extrabold tracking-tight text-[#2b6b76] sm:text-3xl",
      style: { textShadow: "0 2px 0 #ffffff, 0 0 3px rgba(255,255,255,0.8)" }
    },
    "Struktur Organisasi Kelas"
  ), /* @__PURE__ */ React.createElement(
    "p",
    {
      className: "mt-2 text-xs text-white sm:text-sm",
      style: { textShadow: "0 1px 2px rgba(0,0,0,0.5)" }
    },
    isCreator ? "Mode Creator aktif: klik kotak mana pun untuk mengubah jabatan, nama, atau keterangan." : "Susunan pengurus dan pembagian seksi piket kelas."
  )), /* @__PURE__ */ React.createElement(StrukturPosterChart, { chart, isCreator, onEditNode }));
}
