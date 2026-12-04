function AdminPanel({
  isOpen,
  onClose,
  isCreator,
  onVerifyCode,
  onLockCreator,
  profile,
  onSaveProfile,
  chart,
  onSaveChartNode,
  mbgSchedule,
  onSaveMbgDay,
  onResetDemoData,
}) {
  const [nickInput, setNickInput] = useState('');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [checking, setChecking] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [activeSection, setActiveSection] = useState('struktur');
  const [profName, setProfName] = useState(profile.name);
  const [profTagline, setProfTagline] = useState(profile.tagline);
  const [profAvatar, setProfAvatar] = useState(profile.avatar || '');
  const [previewError, setPreviewError] = useState(false);
  const [selectedKey, setSelectedKey] = useState('pembina');
  const [nodeRole, setNodeRole] = useState(chart.pembina.role);
  const [nodeName, setNodeName] = useState(chart.pembina.name);
  const [nodeNote, setNodeNote] = useState(chart.pembina.note);
  const [selectedMbgDay, setSelectedMbgDay] = useState('Senin');
  const [mbgTime, setMbgTime] = useState(mbgSchedule[0]?.time || '');
  const [mbgPic, setMbgPic] = useState(mbgSchedule[0]?.pic || '');
  const [mbgLoc, setMbgLoc] = useState(mbgSchedule[0]?.location || '');
  const [mbgNote, setMbgNote] = useState(mbgSchedule[0]?.note || '');
  const [savedBanner, setSavedBanner] = useState('');

  useEffect(() => {
    setProfName(profile.name);
    setProfTagline(profile.tagline);
    setProfAvatar(profile.avatar || '');
    setPreviewError(false);
  }, [profile]);

  useEffect(() => {
    const item = chart[selectedKey];
    if (item) {
      setNodeRole(item.role);
      setNodeName(item.name);
      setNodeNote(item.note);
    }
  }, [selectedKey, chart]);

  useEffect(() => {
    const found = mbgSchedule.find((m) => m.day === selectedMbgDay);
    if (found) {
      setMbgTime(found.time);
      setMbgPic(found.pic);
      setMbgLoc(found.location);
      setMbgNote(found.note);
    }
  }, [selectedMbgDay, mbgSchedule]);

  if (!isOpen) return null;

  const notifySaved = (msg) => {
    setSavedBanner(msg);
    setTimeout(() => setSavedBanner(''), 2200);
  };

  const handleUnlock = async (e) => {
    e.preventDefault();
    if (checking) return;
    setChecking(true);
    setErrorMsg('');
    try {
      const ok = await onVerifyCode(`${nickInput.trim()}|${passcodeInput}`);
      if (ok) {
        setPasscodeInput('');
      } else {
        setErrorMsg('Nick name atau sandi Creator tidak sesuai.');
      }
    } catch {
      setErrorMsg('Tidak bisa terhubung ke server. Periksa internet lalu coba lagi.');
    } finally {
      setChecking(false);
    }
  };

  const handleSaveProfileForm = (e) => {
    e.preventDefault();
    if (!isCreator) return;
    onSaveProfile({
      ...profile,
      name: profName.trim() || 'KELAS V3',
      tagline: profTagline.trim() || 'Portal Informasi & Dokumentasi Kelas',
      avatar: profAvatar.trim(),
    });
    notifySaved('Profil & logo kelas tersimpan.');
  };

  const handleSaveNodeForm = (e) => {
    e.preventDefault();
    if (!isCreator) return;
    onSaveChartNode(selectedKey, {
      role: nodeRole.trim() || chart[selectedKey].role,
      name: nodeName.trim() || chart[selectedKey].name,
      note: nodeNote.trim() || chart[selectedKey].note,
    });
    notifySaved('Kotak struktur & piket diperbarui.');
  };

  const handleSaveMbgForm = (e) => {
    e.preventDefault();
    if (!isCreator) return;
    const existing = mbgSchedule.find((m) => m.day === selectedMbgDay);
    if (!existing) return;
    onSaveMbgDay({
      ...existing,
      time: mbgTime.trim() || existing.time,
      pic: mbgPic.trim() || existing.pic,
      location: mbgLoc.trim() || existing.location,
      note: mbgNote.trim() || existing.note,
    });
    notifySaved(`Jadwal MBG hari ${selectedMbgDay} diperbarui.`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/15 bg-neutral-950 p-5 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div>
            <h3 className="text-base font-bold rainbow-text">Panel Kontrol Creator</h3>
            <p className="text-xs text-neutral-400">
              Lihat dan ubah struktur, nama wali kelas, jadwal MBG, serta profil.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-neutral-300 hover:bg-white/10"
          >
            Tutup
          </button>
        </div>

        {!isCreator ? (
          <form onSubmit={handleUnlock} className="mt-4 space-y-3">
            <p className="text-xs text-neutral-300">
              Masuk dengan nick name dan sandi Creator untuk membuka akses edit penuh:
            </p>
            <input
              type="text"
              value={nickInput}
              onChange={(e) => setNickInput(e.target.value)}
              placeholder="Nick name Creator"
              autoComplete="username"
              className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-fuchsia-400"
            />
            <input
              type="password"
              value={passcodeInput}
              onChange={(e) => setPasscodeInput(e.target.value)}
              placeholder="Sandi Creator"
              autoComplete="current-password"
              className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-fuchsia-400"
            />
            {errorMsg && <p className="text-xs text-rose-400">{errorMsg}</p>}
            <button
              type="submit"
              disabled={checking}
              className="w-full rounded-xl bg-white py-2 text-xs font-semibold text-black hover:bg-neutral-200 disabled:opacity-60"
            >
              {checking ? 'Memeriksa...' : 'Aktifkan Mode Creator'}
            </button>
          </form>
        ) : (
          <div className="mt-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveSection('struktur')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    activeSection === 'struktur'
                      ? 'bg-white text-black'
                      : 'bg-white/5 text-neutral-300 hover:bg-white/10'
                  }`}
                >
                  Struktur & Wali
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection('mbg')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    activeSection === 'mbg'
                      ? 'bg-white text-black'
                      : 'bg-white/5 text-neutral-300 hover:bg-white/10'
                  }`}
                >
                  Jadwal MBG
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection('profil')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    activeSection === 'profil'
                      ? 'bg-white text-black'
                      : 'bg-white/5 text-neutral-300 hover:bg-white/10'
                  }`}
                >
                  Profil & Kelas
                </button>
              </div>
              <button
                type="button"
                onClick={onLockCreator}
                className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs text-neutral-300 hover:bg-white/10"
              >
                Kunci Publik
              </button>
            </div>

            {savedBanner && (
              <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200">
                {savedBanner}
              </div>
            )}

            {activeSection === 'struktur' && (
              <form onSubmit={handleSaveNodeForm} className="space-y-3 rounded-2xl border border-white/10 bg-black/60 p-3.5">
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Pilih Kotak Bagan</label>
                  <select
                    value={selectedKey}
                    onChange={(e) => setSelectedKey(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  >
                    {Object.entries(chart).map(([key, item]) => (
                      <option key={key} value={key}>
                        {item.role} — {item.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Jabatan / Seksi</label>
                  <input
                    type="text"
                    value={nodeRole}
                    onChange={(e) => setNodeRole(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Nama Wali Kelas / Pengurus</label>
                  <input
                    type="text"
                    value={nodeName}
                    onChange={(e) => setNodeName(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Keterangan / Piket</label>
                  <input
                    type="text"
                    value={nodeNote}
                    onChange={(e) => setNodeNote(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-white py-2 text-xs font-semibold text-black hover:bg-neutral-200"
                >
                  Simpan Kotak Bagan
                </button>
              </form>
            )}

            {activeSection === 'mbg' && (
              <form onSubmit={handleSaveMbgForm} className="space-y-3 rounded-2xl border border-white/10 bg-black/60 p-3.5">
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Pilih Hari MBG</label>
                  <select
                    value={selectedMbgDay}
                    onChange={(e) => setSelectedMbgDay(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  >
                    {mbgSchedule.map((item) => (
                      <option key={item.id} value={item.day}>
                        {item.day} — {item.pic}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Waktu Pengambilan</label>
                  <input
                    type="text"
                    value={mbgTime}
                    onChange={(e) => setMbgTime(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Petugas Pengambil MBG</label>
                  <input
                    type="text"
                    value={mbgPic}
                    onChange={(e) => setMbgPic(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Lokasi Pengambilan</label>
                  <input
                    type="text"
                    value={mbgLoc}
                    onChange={(e) => setMbgLoc(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Catatan Petugas</label>
                  <input
                    type="text"
                    value={mbgNote}
                    onChange={(e) => setMbgNote(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-white py-2 text-xs font-semibold text-black hover:bg-neutral-200"
                >
                  Simpan Jadwal MBG
                </button>
              </form>
            )}

            {activeSection === 'profil' && (
              <form onSubmit={handleSaveProfileForm} className="space-y-3 rounded-2xl border border-white/10 bg-black/60 p-3.5">
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-neutral-950 p-3">
                  {profAvatar.trim() && !previewError ? (
                    <img
                      src={profAvatar.trim()}
                      alt={profName || 'Logo Kelas'}
                      onError={() => setPreviewError(true)}
                      className="h-14 w-14 shrink-0 rounded-2xl object-cover ring-1 ring-white/25"
                    />
                  ) : (
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-base font-extrabold rainbow-text">
                      {(profName || 'K').slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-wider text-neutral-400">
                      Pratinjau Logo & Identitas Kelas
                    </p>
                    <p className="truncate text-sm font-bold rainbow-text">
                      {profName.trim() || 'KELAS V3'}
                    </p>
                    <p className="truncate text-[11px] text-neutral-400">
                      {profTagline.trim() || 'Portal Informasi & Dokumentasi Kelas'}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Nama Kelas</label>
                  <input
                    type="text"
                    value={profName}
                    onChange={(e) => setProfName(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Deskripsi Singkat</label>
                  <input
                    type="text"
                    value={profTagline}
                    onChange={(e) => setProfTagline(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Logo / Foto Kelas</label>
                  <LogoPicker
                    value={profAvatar}
                    onChange={(v) => {
                      setProfAvatar(v);
                      setPreviewError(false);
                    }}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-white py-2 text-xs font-semibold text-black hover:bg-neutral-200"
                >
                  Simpan Profil & Logo Kelas
                </button>
              </form>
            )}

            <div className="flex items-center justify-between border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={() => {
                  onResetDemoData();
                  notifySaved('Data dikembalikan ke default.');
                }}
                className="rounded-xl border border-amber-400/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-200 hover:bg-amber-500/20"
              >
                Reset Default
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/15"
              >
                Selesai
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
