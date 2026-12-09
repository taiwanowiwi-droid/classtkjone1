function Home({ profile, polaroids, isCreator, onNavigate, onSavePolaroid, kenangan, onSaveKenangan, fasilitas, onSaveFasilitas }) {
  return /* @__PURE__ */ React.createElement("section", { className: "space-y-6" }, /* @__PURE__ */ React.createElement("div", { className: "theme-keep grid items-center gap-8 rounded-3xl bg-white p-6 sm:p-10 lg:grid-cols-2" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h1", { className: "text-3xl font-extrabold tracking-tight text-black sm:text-5xl" }, profile.name), /* @__PURE__ */ React.createElement("p", { className: "mt-3 text-base text-neutral-800 sm:text-lg" }, profile.tagline), /* @__PURE__ */ React.createElement("div", { className: "mt-6 flex flex-wrap gap-3" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      onClick: () => onNavigate("gallery"),
      className: "rounded-xl border-2 border-blue-600 bg-white px-5 py-2.5 text-xs font-semibold text-blue-600 hover:bg-blue-50"
    },
    "Buka Galeri"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      onClick: () => onNavigate("schedule"),
      className: "rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-700"
    },
    "Lihat Jadwal"
  ))), /* @__PURE__ */ React.createElement("div", { className: "flex justify-center" }, /* @__PURE__ */ React.createElement(
    "img",
    {
      src: "assets/img/hero-illustration.png",
      alt: "Ilustrasi lab komputer",
      className: "w-full max-w-sm"
    }
  ))), /* @__PURE__ */ React.createElement("div", { className: "rounded-3xl border border-white/10 bg-gradient-to-br from-neutral-950 via-black to-neutral-950 p-6 sm:p-8" }, /* @__PURE__ */ React.createElement("span", { className: "inline-block rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] text-neutral-300" }, "Portal Kelas"), /* @__PURE__ */ React.createElement("h1", { className: "mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl" }, "Selamat Datang di ", profile.name), /* @__PURE__ */ React.createElement("p", { className: "mt-2 max-w-2xl text-sm text-neutral-300" }, profile.tagline, " \u2014 pusat informasi jadwal pelajaran, jadwal pengambilan MBG, struktur & piket kelas, galeri kegiatan, pesan anonim, dan rating interaktif dalam tampilan gelap beraksen warna-warni."), /* @__PURE__ */ React.createElement("div", { className: "mt-6 flex flex-wrap gap-2.5" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      onClick: () => onNavigate("schedule"),
      className: "theme-keep rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
    },
    "Lihat Jadwal"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      onClick: () => onNavigate("mbg"),
      className: "rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25"
    },
    "Jadwal MBG"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      onClick: () => onNavigate("gallery"),
      className: "rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
    },
    "Buka Galeri"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      onClick: () => onNavigate("community"),
      className: "rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
    },
    "Pesan & Rating"
  ))), /* @__PURE__ */ React.createElement(
    PolaroidStrip,
    {
      polaroids,
      isCreator,
      onSavePolaroid
    }
  ), /* @__PURE__ */ React.createElement(
    PolaroidStrip,
    {
      heading: "Lebih Banyak Kenangan",
      polaroids: kenangan,
      isCreator,
      onSavePolaroid: onSaveKenangan
    }
  ), /* @__PURE__ */ React.createElement("div", { className: "grid gap-4 sm:grid-cols-3" }, /* @__PURE__ */ React.createElement("div", { className: "rounded-2xl border border-white/10 bg-neutral-950/90 p-4" }, /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-400" }, "Jadwal Mingguan & MBG"), /* @__PURE__ */ React.createElement("p", { className: "mt-1 text-lg font-bold rainbow-text" }, "Senin \u2013 Jumat"), /* @__PURE__ */ React.createElement("p", { className: "mt-1 text-xs text-neutral-400" }, "Akses jadwal pelajaran dan petugas pengambilan MBG per hari.")), /* @__PURE__ */ React.createElement("div", { className: "rounded-2xl border border-white/10 bg-neutral-950/90 p-4" }, /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-400" }, "Ruang Interaksi"), /* @__PURE__ */ React.createElement("p", { className: "mt-1 text-lg font-bold rainbow-text" }, "Anonim & Rating"), /* @__PURE__ */ React.createElement("p", { className: "mt-1 text-xs text-neutral-400" }, "Kirim catatan anonim dan beri penilaian halaman kelas.")), /* @__PURE__ */ React.createElement("div", { className: "rounded-2xl border border-white/10 bg-neutral-950/90 p-4" }, /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-400" }, "Akses Konfigurasi"), /* @__PURE__ */ React.createElement("p", { className: "mt-1 text-lg font-bold rainbow-text" }, "Terbatas Creator"), /* @__PURE__ */ React.createElement("p", { className: "mt-1 text-xs text-neutral-400" }, "Pengaturan profil, bagan, MBG & moderasi khusus Creator."))));
}
