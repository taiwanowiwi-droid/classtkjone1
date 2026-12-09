// Bagan struktur kelas gaya "organigram": kotak pill tersusun berjenjang,
// dihubungkan garis siku tipis dengan bayangan lembut di tiap kotak.
// Warna mengikuti tema kelas: biru langit (#0369a1 - #0ea5e9) dan putih.
// Tanpa latar belakang, sehingga bagan melayang di atas latar halaman.
// Koordinat dalam ruang 1000 x 600 (lebar x tinggi).

// Palet warna kelas: lapisan atas biru langit paling terang, lapisan tengah biru muda,
// lapisan bawah putih kebiruan. Garis dan tepi memakai biru tua kelas.
const ORG_GAYA = {
  0: { isi: "#e0f2fe", tepi: "#0369a1", peran: "#0369a1", nama: "#0c4a6e" },
  1: { isi: "#bae6fd", tepi: "#0369a1", peran: "#0369a1", nama: "#0c4a6e" },
  2: { isi: "#f0f9ff", tepi: "#0ea5e9", peran: "#0369a1", nama: "#0c4a6e" },
  3: { isi: "#f0f9ff", tepi: "#0ea5e9", peran: "#0369a1", nama: "#0c4a6e" }
};
const ORG_GARIS = "#7dd3fc";
const ORG_NODES = {
  pembina: { x: 500, y: 75, w: 260, lv: 0 },
  ketua: { x: 285, y: 200, w: 220, lv: 1 },
  wakil: { x: 716, y: 200, w: 220, lv: 1 },
  sekretaris1: { x: 157, y: 340, w: 160, lv: 2 },
  bendahara1: { x: 410, y: 340, w: 160, lv: 2 },
  sekretaris2: { x: 590, y: 340, w: 160, lv: 2 },
  bendahara2: { x: 842, y: 340, w: 160, lv: 2 },
  seksiKesehatan: { x: 75, y: 500, w: 150, lv: 3 },
  seksiKerohanian: { x: 240, y: 500, w: 150, lv: 3 },
  seksiOlahraga: { x: 410, y: 500, w: 150, lv: 3 },
  seksiPendidikan: { x: 590, y: 500, w: 150, lv: 3 },
  seksiHumas: { x: 760, y: 500, w: 150, lv: 3 },
  seksiPerlengkapan: { x: 925, y: 500, w: 150, lv: 3 }
};
// Hubungan induk -> anak
const ORG_HUBUNG = [
  ["pembina", ["ketua", "wakil"]],
  ["ketua", ["sekretaris1", "bendahara1"]],
  ["wakil", ["sekretaris2", "bendahara2"]],
  ["sekretaris1", ["seksiKesehatan", "seksiKerohanian"]],
  ["bendahara1", ["seksiOlahraga"]],
  ["sekretaris2", ["seksiPendidikan"]],
  ["bendahara2", ["seksiHumas", "seksiPerlengkapan"]]
];
const ORG_TINGGI = 80; // tinggi kotak dalam ruang 1000 x 600

function posterNodeData(chart, key) {
  return (chart && chart[key]) || (typeof DEFAULT_CHART !== "undefined" ? DEFAULT_CHART[key] : null);
}

// Garis siku dari induk ke semua anak: turun, mendatar di tengah, lalu turun ke tiap anak
function orgGaris(induk, anak) {
  const p = ORG_NODES[induk];
  const atas = (n) => n.y - ORG_TINGGI / 2;
  const bawahInduk = p.y + ORG_TINGGI / 2;
  const busY = (bawahInduk + atas(ORG_NODES[anak[0]])) / 2;
  const xs = anak.map((k) => ORG_NODES[k].x).concat([p.x]);
  let d = `M${p.x} ${bawahInduk} V${busY}`;
  d += ` M${Math.min(...xs)} ${busY} H${Math.max(...xs)}`;
  anak.forEach((k) => { d += ` M${ORG_NODES[k].x} ${busY} V${atas(ORG_NODES[k])}`; });
  return d;
}

function OrgKotak({ node, nodeKey, isCreator, onEditNode, posisi, gaya }) {
  if (!node) return null;
  return React.createElement(
    "button",
    {
      type: "button",
      onClick: () => isCreator && onEditNode && onEditNode(nodeKey),
      title: isCreator ? "Klik untuk mengedit kotak ini" : node.role,
      className: `absolute flex flex-col items-center justify-center overflow-hidden rounded-full border px-3 text-center transition duration-200 hover:-translate-y-0.5 ${isCreator ? "cursor-pointer" : "cursor-default"}`,
      style: {
        ...posisi,
        background: gaya.isi,
        borderColor: gaya.tepi,
        boxShadow: "3px 3px 0 rgba(14, 165, 233, 0.45), 0 0 14px rgba(56, 189, 248, 0.35)"
      }
    },
    React.createElement("span", { className: "text-[9px] font-bold uppercase tracking-wide sm:text-[10px]", style: { color: gaya.peran } }, node.role),
    React.createElement("span", { className: "break-words text-[11px] font-extrabold leading-tight sm:text-sm", style: { color: gaya.nama } }, node.name),
    isCreator && React.createElement("span", { className: "mt-0.5 rounded bg-black px-1.5 text-[9px] font-semibold text-white" }, "Edit")
  );
}

function StrukturOrganigram({ chart, isCreator, onEditNode }) {
  const kunci = Object.keys(ORG_NODES);
  return React.createElement(
    "div",
    { className: "mx-auto w-full max-w-4xl" },
    React.createElement(
      "div",
      { className: "relative w-full", style: { paddingBottom: "60%" } },
      React.createElement(
        "div",
        { className: "absolute inset-0" },
        React.createElement(
          "svg",
          { viewBox: "0 0 1000 600", className: "pointer-events-none absolute inset-0 h-full w-full", "aria-hidden": "true" },
          ORG_HUBUNG.map(([induk, anak], i) => React.createElement("path", { key: `garis-${i}`, d: orgGaris(induk, anak), fill: "none", stroke: ORG_GARIS, strokeWidth: 1.8, strokeLinecap: "round" }))
        ),
        kunci.map((k) => {
          const n = ORG_NODES[k];
          return React.createElement(OrgKotak, {
            key: k,
            node: posterNodeData(chart, k),
            nodeKey: k,
            isCreator,
            onEditNode,
            gaya: ORG_GAYA[n.lv],
            posisi: {
              left: `${(n.x - n.w / 2) / 10}%`,
              top: `${(n.y - ORG_TINGGI / 2) / 6}%`,
              width: `${n.w / 10}%`,
              height: `${ORG_TINGGI / 6}%`
            }
          });
        })
      )
    )
  );
}

function StrukturKelasPoster({ chart, isCreator, onEditNode }) {
  return React.createElement(
    "section",
    { className: "theme-keep space-y-8 py-2" },
    React.createElement(
      "div",
      { className: "text-center" },
      React.createElement(
        "h2",
        { className: "text-2xl sm:text-3xl", style: { fontFamily: "'Rye', serif", color: "#f0f9ff", WebkitTextStroke: "1px #0c4a6e", paintOrder: "stroke fill", textShadow: "0 3px 0 #0c4a6e, 0 0 12px rgba(56, 189, 248, 0.6)", letterSpacing: "0.01em" } },
        "Struktur Organisasi Kelas"
      ),
      React.createElement(
        "p",
        { className: "mt-2 text-xs text-white sm:text-sm", style: { textShadow: "0 1px 2px rgba(0,0,0,0.5)" } },
        isCreator ? "Mode Creator aktif: klik kotak mana pun untuk mengubah jabatan, nama, atau keterangan." : "Susunan pengurus dan pembagian seksi piket kelas."
      )
    ),
    React.createElement(StrukturOrganigram, { chart, isCreator, onEditNode })
  );
}
