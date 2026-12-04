function TopLeftProfile({ profile, isCreator, onSaveProfile, onOpenAdmin }) {
  const [open, setOpen] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name);
  const [taglineInput, setTaglineInput] = useState(profile.tagline);
  const [avatarInput, setAvatarInput] = useState(profile.avatar);

  useEffect(() => {
    setNameInput(profile.name);
    setTaglineInput(profile.tagline);
    setAvatarInput(profile.avatar);
  }, [profile]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isCreator) return;
    onSaveProfile({
      name: nameInput.trim() || 'KELAS V3',
      tagline: taglineInput.trim() || 'Portal Informasi & Dokumentasi Kelas',
      avatar: avatarInput.trim() || '',
    });
    setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="fixed top-3 left-3 z-40 flex items-center gap-2.5 rounded-full border border-white/15 bg-neutral-950/95 px-2.5 py-1.5 text-left shadow-lg backdrop-blur-md transition hover:border-white/35"
        aria-label="Buka profil pojok kiri atas"
      >
        {profile.avatar ? (
          <img
            src={profile.avatar}
            alt={profile.name}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
            className="h-8 w-8 rounded-full object-cover ring-1 ring-white/25"
          />
        ) : (
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-bold rainbow-text ring-1 ring-white/20">
            {(profile.name || 'K').slice(0, 2).toUpperCase()}
          </span>
        )}
        <div className="pr-1 leading-tight">
          <p className="max-w-[115px] truncate text-xs font-bold rainbow-text">
            {profile.name}
          </p>
          <p className="max-w-[115px] truncate text-[10px] text-neutral-400">
            {isCreator ? 'Creator • Akses Penuh' : profile.tagline}
          </p>
        </div>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-start bg-black/75 p-4 pt-16 backdrop-blur-xs"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-white/15 bg-neutral-950 p-4 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <h3 className="text-sm font-bold rainbow-text">{profile.name}</h3>
                <p className="text-xs text-neutral-400">{profile.tagline}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-neutral-300 hover:bg-white/10"
              >
                Tutup
              </button>
            </div>

            {isCreator ? (
              <form onSubmit={handleSubmit} className="mt-3 space-y-3">
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">
                    Nama Profil / Kelas
                  </label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full rounded-lg border border-white/15 bg-black px-3 py-1.5 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">
                    Keterangan Singkat
                  </label>
                  <input
                    type="text"
                    value={taglineInput}
                    onChange={(e) => setTaglineInput(e.target.value)}
                    className="w-full rounded-lg border border-white/15 bg-black px-3 py-1.5 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">
                    Foto Avatar (Opsional)
                  </label>
                  <LogoPicker value={avatarInput} onChange={setAvatarInput} compact />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onOpenAdmin();
                    }}
                    className="rounded-lg border border-fuchsia-400/30 bg-fuchsia-500/10 px-3 py-1.5 text-xs font-medium text-fuchsia-300 hover:bg-fuchsia-500/20"
                  >
                    Panel Creator
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-black hover:bg-neutral-200"
                  >
                    Simpan Profil
                  </button>
                </div>
              </form>
            ) : (
              <div className="mt-3 space-y-2.5 text-xs text-neutral-300">
                <p className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-neutral-400">
                  Mode Publik aktif: kamu dapat menelusuri beranda, jadwal pelajaran, jadwal MBG, struktur & piket, galeri, pesan anonim, dan rating. Pengaturan profil, jadwal MBG & bagan dikunci khusus untuk Creator.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenAdmin();
                  }}
                  className="w-full rounded-lg border border-white/15 bg-white/5 py-2 text-xs font-medium text-neutral-200 hover:bg-white/10"
                >
                  Masuk sebagai Creator
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
