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

  return (
    <footer className="theme-keep mt-14 border-t border-white/10 bg-transparent py-10 text-xs text-neutral-400">
      <div className="mx-auto max-w-5xl px-4">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
          {kolom.map((k) => (
            <div key={k.judul}>
              <h4 className="mb-3 text-sm font-semibold text-white">{k.judul}</h4>
              <ul className="space-y-2.5">
                {k.links.map((l) => (
                  <li key={l.label}>
                    <button type="button" onClick={() => onNavigate && onNavigate(l.tab)} className={linkClass}>
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">Creator</h4>
            <ul className="space-y-2.5">
              <li>
                <button type="button" onClick={onOpenAdmin} className={linkClass}>
                  {isCreator ? 'Panel Creator (Aktif)' : 'Akses Creator'}
                </button>
              </li>
              {isCreator && (
                <li>
                  <button type="button" onClick={onOpenAdmin} className={linkClass}>
                    Ubah Logo & Profil
                  </button>
                </li>
              )}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-4 sm:col-start-auto sm:row-start-1 sm:col-start-auto">
            <div className="flex items-start gap-3">
              {profile.avatar && !logoBroken ? (
                <img
                  src={profile.avatar}
                  alt={`Logo ${profile.name}`}
                  onError={() => setLogoBroken(true)}
                  className="h-12 w-12 shrink-0 rounded-xl object-cover ring-1 ring-white/25"
                />
              ) : (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sm font-extrabold rainbow-text">
                  {(profile.name || 'K').slice(0, 2).toUpperCase()}
                </div>
              )}
              <div>
                <p className="text-base font-extrabold rainbow-text">{profile.name}</p>
                <p className="mt-0.5 text-xs text-neutral-300">{profile.tagline}</p>
              </div>
            </div>
            <p className="mt-4 max-w-xs leading-relaxed text-neutral-400">
              Portal informasi dan dokumentasi kelas: jadwal, piket, struktur, galeri kegiatan, dan ruang pesan anonim dalam satu tempat.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-center sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} <span className="font-bold rainbow-text">{profile.name}</span> • Portal Kelas
          </p>
          <p className="text-[11px] text-neutral-500">Logo & identitas kelas tersinkronisasi otomatis</p>
        </div>
      </div>
    </footer>
  );
}
