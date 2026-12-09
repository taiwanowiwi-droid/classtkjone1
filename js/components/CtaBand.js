const WHATSAPP_URL = "https://wa.me/6285922231984";
function CtaBand({ profile }) {
  return /* @__PURE__ */ React.createElement("section", { className: "theme-keep mt-14 bg-blue-600 px-4 py-14 text-center" }, /* @__PURE__ */ React.createElement("div", { className: "mx-auto max-w-3xl" }, /* @__PURE__ */ React.createElement("h2", { className: "text-2xl font-extrabold tracking-tight text-white sm:text-3xl" }, "Siap Bergabung dengan ", profile.name, "?"), /* @__PURE__ */ React.createElement("p", { className: "mx-auto mt-3 max-w-2xl text-sm text-blue-100 sm:text-base" }, "Lihat jadwal, galeri, dan kegiatan kelas. Kirim pesan anonim, beri rating, atau hubungi kami langsung lewat WhatsApp."), /* @__PURE__ */ React.createElement("div", { className: "mt-8 flex flex-wrap justify-center gap-3" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      className: "rounded-xl bg-white px-6 py-3 text-sm font-semibold text-blue-600 hover:bg-blue-50"
    },
    "Daftar Sekarang"
  ), /* @__PURE__ */ React.createElement(
    "a",
    {
      href: WHATSAPP_URL,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "rounded-xl bg-blue-800 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-900"
    },
    "Tanya Informasi"
  ))));
}
