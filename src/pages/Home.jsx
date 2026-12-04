function Home({ profile, polaroids, isCreator, onNavigate, onSavePolaroid, kenangan, onSaveKenangan }) {
  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-neutral-950 via-black to-neutral-950 p-6 sm:p-8">
        <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] text-neutral-300">
          Portal Kelas
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight rainbow-text sm:text-4xl">
          Selamat Datang di {profile.name}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-neutral-300">
          {profile.tagline} — pusat informasi jadwal pelajaran, jadwal pengambilan MBG, struktur & piket kelas, galeri kegiatan, pesan anonim, dan rating interaktif dalam tampilan gelap beraksen warna-warni.
        </p>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('schedule')}
            className="rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-neutral-200"
          >
            Lihat Jadwal
          </button>
          <button
            type="button"
            onClick={() => onNavigate('mbg')}
            className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25"
          >
            Jadwal MBG
          </button>
          <button
            type="button"
            onClick={() => onNavigate('gallery')}
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
          >
            Buka Galeri
          </button>
          <button
            type="button"
            onClick={() => onNavigate('community')}
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
          >
            Pesan & Rating
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-neutral-950/90 p-4">
          <p className="text-xs text-neutral-400">Jadwal Mingguan & MBG</p>
          <p className="mt-1 text-lg font-bold rainbow-text">Senin – Jumat</p>
          <p className="mt-1 text-xs text-neutral-400">Akses jadwal pelajaran dan petugas pengambilan MBG per hari.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-neutral-950/90 p-4">
          <p className="text-xs text-neutral-400">Ruang Interaksi</p>
          <p className="mt-1 text-lg font-bold rainbow-text">Anonim & Rating</p>
          <p className="mt-1 text-xs text-neutral-400">Kirim catatan anonim dan beri penilaian halaman kelas.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-neutral-950/90 p-4">
          <p className="text-xs text-neutral-400">Akses Konfigurasi</p>
          <p className="mt-1 text-lg font-bold rainbow-text">Terbatas Creator</p>
          <p className="mt-1 text-xs text-neutral-400">Pengaturan profil, bagan, MBG & moderasi khusus Creator.</p>
        </div>
      </div>

      <PolaroidStrip
        polaroids={polaroids}
        isCreator={isCreator}
        onSavePolaroid={onSavePolaroid}
      />

      <PolaroidStrip
        heading="Lebih Banyak Kenangan"
        polaroids={kenangan}
        isCreator={isCreator}
        onSavePolaroid={onSaveKenangan}
      />
    </section>
  );
}
