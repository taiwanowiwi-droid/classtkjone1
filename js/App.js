function App() {
    const [state, setState] = useState(loadInitialState);
    const [activeTab, setActiveTab] = useState('home');
    const [isCreator, setIsCreator] = useState(false);
    const [adminOpen, setAdminOpen] = useState(false);
    const [editingNodeKey, setEditingNodeKey] = useState(null);
    // --- Status server ---
    // remoteStatus: 'off' (mode lokal) | 'loading' | 'ok' | 'error'
    const [remoteStatus, setRemoteStatus] = useState(() => {
        if (!REMOTE_ENABLED)
            return 'off';
        return localStorage.getItem(REMOTE_CACHE_KEY) ? 'cached' : 'loading';
    });
    const [saveStatus, setSaveStatus] = useState('idle'); // idle | saving | saved | error | denied
    const [saveTick, setSaveTick] = useState(0);
    const [notice, setNotice] = useState('');
    const creatorCodeRef = useRef('');
    const isCreatorRef = useRef(false);
    const syncedRef = useRef('');
    const sinceRef = useRef(null);
    const remoteReadyRef = useRef(false);
    useEffect(() => {
        isCreatorRef.current = isCreator;
    }, [isCreator]);
    // Judul tab browser mengikuti nama kelas
    useEffect(() => {
        document.title = `${state.profile.name || 'Kelas'} — Portal Kelas`;
    }, [state.profile.name]);
    const showNotice = (msg) => {
        setNotice(msg);
        setTimeout(() => setNotice(''), 3500);
    };
    // Simpan salinan di browser (mode lokal = data utama, mode server = hanya cache)
    useEffect(() => {
        try {
            localStorage.setItem(REMOTE_ENABLED ? REMOTE_CACHE_KEY : STORAGE_KEY, JSON.stringify(state));
        }
        catch {
            // Abaikan error penyimpanan browser
        }
    }, [state]);
    // Ambil data terbaru dari server (saat dibuka, lalu tiap 60 detik)
    useEffect(() => {
        if (!REMOTE_ENABLED)
            return undefined;
        let cancelled = false;
        const pull = async () => {
            try {
                const res = await rpc('get_site', sinceRef.current ? { p_since: sinceRef.current } : {});
                if (cancelled || !res)
                    return;
                const messages = mapServerMessages(res.messages);
                const rating = res.rating || undefined;
                const firstLoad = !remoteReadyRef.current;
                if (res.site && (firstLoad || !isCreatorRef.current)) {
                    // Data web baru dari server: pakai versi server.
                    const next = normalizeState({ ...res.site, messages, rating });
                    syncedRef.current = JSON.stringify(siteSubset(next));
                    setState(next);
                    if (res.updated_at)
                        sinceRef.current = res.updated_at;
                }
                else {
                    // Data web tidak berubah / Creator sedang mengedit: perbarui pesan & rating saja.
                    setState((prev) => ({ ...prev, messages, rating: rating || prev.rating }));
                }
                remoteReadyRef.current = true;
                setRemoteStatus('ok');
            }
            catch (err) {
                if (!cancelled)
                    setRemoteStatus((s) => (s === 'ok' ? 'ok' : 'error'));
            }
        };
        pull();
        const timer = setInterval(() => {
            if (document.visibilityState === 'visible')
                pull();
        }, 60000);
        return () => {
            cancelled = true;
            clearInterval(timer);
        };
    }, []);
    // Simpan otomatis ke server — hanya Creator, dan hanya jika isi web berubah
    useEffect(() => {
        if (!REMOTE_ENABLED || !isCreator || !remoteReadyRef.current)
            return undefined;
        const json = JSON.stringify(siteSubset(state));
        if (json === syncedRef.current)
            return undefined;
        setSaveStatus('saving');
        const timer = setTimeout(async () => {
            try {
                const ok = await rpc('save_site', {
                    p_code: creatorCodeRef.current,
                    p_data: JSON.parse(json),
                }, 30000);
                if (ok === true) {
                    syncedRef.current = json;
                    setSaveStatus('saved');
                }
                else {
                    setSaveStatus('denied');
                }
            }
            catch {
                setSaveStatus('error');
            }
        }, 900);
        return () => clearTimeout(timer);
    }, [state, isCreator, saveTick]);
    // Cek kode Creator (di server jika mode server aktif)
    const handleVerifyCode = async (code) => {
        if (!REMOTE_ENABLED) {
            const ok = sha256Hex(String(code).trim().toLowerCase()) === CREATOR_PASSCODE_HASH;
            if (ok)
                setIsCreator(true);
            return ok;
        }
        const ok = await rpc('verify_creator', { p_code: String(code).trim() });
        if (ok === true) {
            creatorCodeRef.current = String(code).trim();
            setSaveStatus('idle');
            setIsCreator(true);
            return true;
        }
        return false;
    };
    const handleLockCreator = () => {
        creatorCodeRef.current = '';
        setIsCreator(false);
        setSaveStatus('idle');
    };
    const handleSaveProfile = (nextProfile) => {
        if (!isCreator)
            return;
        setState((prev) => ({ ...prev, profile: nextProfile }));
    };
    const handleSaveChartNode = (key, nextNode) => {
        if (!isCreator)
            return;
        setState((prev) => ({
            ...prev,
            chart: {
                ...prev.chart,
                [key]: nextNode,
            },
        }));
    };
    const handleSaveMbgDay = (nextMbgItem) => {
        if (!isCreator)
            return;
        setState((prev) => ({
            ...prev,
            mbgSchedule: prev.mbgSchedule.map((item) => item.id === nextMbgItem.id ? nextMbgItem : item),
        }));
    };
    const handleSavePiketDay = (nextPiketItem) => {
        if (!isCreator)
            return;
        setState((prev) => ({
            ...prev,
            piketSchedule: prev.piketSchedule.map((item) => item.id === nextPiketItem.id ? nextPiketItem : item),
        }));
    };
    const handleSaveShowcase = (nextShowcase) => {
        if (!isCreator)
            return;
        setState((prev) => ({
            ...prev,
            socialShowcase: nextShowcase,
        }));
    };
    const handleSavePolaroid = (nextItem) => {
        if (!isCreator)
            return;
        setState((prev) => ({
            ...prev,
            polaroids: prev.polaroids.map((item) => item.id === nextItem.id ? nextItem : item),
        }));
    };
    const handleSaveKenangan = (nextItem) => {
        if (!isCreator)
            return;
        setState((prev) => ({
            ...prev,
            kenangan: prev.kenangan.map((item) => item.id === nextItem.id ? nextItem : item),
        }));
    };
    const handleSaveSchedule = (day, rows) => {
        if (!isCreator)
            return;
        setState((prev) => ({
            ...prev,
            schedule: { ...prev.schedule, [day]: rows },
        }));
    };
    const handleSaveFasilitas = (next) => {
        if (!isCreator)
            return;
        setState((prev) => ({ ...prev, fasilitas: next }));
    };
    const handleSaveMateri = (day, value) => {
        if (!isCreator)
            return;
        setState((prev) => ({
            ...prev,
            materi: { ...(prev.materi || {}), [day]: value },
        }));
    };
    const handleAddGallery = (item) => {
        if (REMOTE_ENABLED && !isCreator)
            return; // mode server: galeri hanya diubah Creator
        setState((prev) => ({ ...prev, gallery: [item, ...prev.gallery] }));
    };
    const handleDeleteGallery = (id) => {
        if (!isCreator)
            return;
        setState((prev) => ({
            ...prev,
            gallery: prev.gallery.filter((item) => item.id !== id),
        }));
    };
    const handleSendMessage = async (msg) => {
        if (!REMOTE_ENABLED) {
            setState((prev) => ({ ...prev, messages: [msg, ...prev.messages] }));
            return;
        }
        try {
            const row = await rpc('add_message', { p_text: msg.text });
            if (row) {
                const mapped = mapServerMessages([row])[0];
                setState((prev) => ({ ...prev, messages: [mapped, ...prev.messages] }));
            }
        }
        catch {
            showNotice('Pesan gagal dikirim. Coba lagi sebentar.');
        }
    };
    const handleDeleteMessage = async (id) => {
        if (!isCreator)
            return;
        if (REMOTE_ENABLED) {
            try {
                const ok = await rpc('delete_message', { p_code: creatorCodeRef.current, p_id: id });
                if (ok !== true) {
                    showNotice('Ditolak server: kode Creator tidak valid.');
                    return;
                }
            }
            catch {
                showNotice('Gagal menghapus pesan. Coba lagi.');
                return;
            }
        }
        setState((prev) => ({
            ...prev,
            messages: prev.messages.filter((m) => m.id !== id),
        }));
    };
    const handleRate = async (score) => {
        if (!REMOTE_ENABLED) {
            setState((prev) => ({
                ...prev,
                rating: {
                    total: prev.rating.total + score,
                    count: prev.rating.count + 1,
                },
            }));
            return;
        }
        try {
            const r = await rpc('rate_site', { p_score: score });
            if (r)
                setState((prev) => ({ ...prev, rating: { total: r.total, count: r.count } }));
        }
        catch {
            showNotice('Rating gagal dikirim. Coba lagi.');
        }
    };
    const handleResetDemoData = () => {
        if (!isCreator)
            return;
        if (REMOTE_ENABLED) {
            setState((prev) => ({ ...prev, ...siteSubset(DEFAULT_STATE) }));
            return;
        }
        setState(DEFAULT_STATE);
    };
    return (React.createElement("div", { className: "relative min-h-screen text-white pb-16 md:pb-0" },
        remoteStatus === 'loading' && (React.createElement("div", { className: "fixed inset-0 z-[100] flex items-center justify-center bg-black" },
            React.createElement("p", { className: "text-sm font-semibold rainbow-text" }, "Memuat data kelas..."))),
        REMOTE_ENABLED && (isCreator || remoteStatus === 'error' || notice) && (React.createElement("div", { className: "fixed bottom-20 left-3 z-50 flex max-w-[85vw] flex-col gap-2 md:bottom-4" },
            notice && (React.createElement("div", { className: "rounded-xl border border-amber-400/40 bg-black/90 px-3 py-2 text-[11px] text-amber-300" }, notice)),
            remoteStatus === 'error' && !isCreator && (React.createElement("div", { className: "rounded-xl border border-rose-400/40 bg-black/90 px-3 py-2 text-[11px] text-rose-300" }, "Tidak bisa terhubung ke server. Menampilkan data terakhir yang tersimpan.")),
            isCreator && (React.createElement("div", { className: "flex items-center gap-2 rounded-xl border border-white/15 bg-black/90 px-3 py-2 text-[11px] text-neutral-200" },
                React.createElement("span", null,
                    saveStatus === 'saving' && 'Menyimpan ke server...',
                    saveStatus === 'saved' && 'Tersimpan di server ✓',
                    saveStatus === 'idle' && 'Mode Creator aktif (terhubung ke server)',
                    saveStatus === 'error' && 'Gagal menyimpan ke server.',
                    saveStatus === 'denied' && 'Ditolak server: kode Creator tidak valid.'),
                saveStatus === 'error' && (React.createElement("button", { type: "button", onClick: () => setSaveTick((n) => n + 1), className: "rounded-lg bg-white/10 px-2 py-0.5 font-semibold text-sky-300 hover:bg-white/20" }, "Coba lagi")))))),
        React.createElement(RainbowParticles, null),
        React.createElement(TopLeftProfile, { profile: state.profile, isCreator: isCreator, onSaveProfile: handleSaveProfile, onOpenAdmin: () => setAdminOpen(true) }),
        React.createElement(Navbar, { activeTab: activeTab, onSelectTab: setActiveTab, profile: state.profile }),
        React.createElement("main", { className: "relative z-10 mx-auto max-w-5xl px-4 pt-6" },
            activeTab === 'home' && (React.createElement(Home, { profile: state.profile, polaroids: state.polaroids, isCreator: isCreator, onNavigate: setActiveTab, onSavePolaroid: handleSavePolaroid, kenangan: state.kenangan, onSaveKenangan: handleSaveKenangan, fasilitas: state.fasilitas, onSaveFasilitas: handleSaveFasilitas })),
            activeTab === 'schedule' && (React.createElement(Schedule, { schedule: state.schedule, isCreator: isCreator, onSaveSchedule: handleSaveSchedule, materi: state.materi || {}, onSaveMateri: handleSaveMateri })),
            activeTab === 'structure' && (React.createElement(StrukturKelasPoster, { chart: state.chart, isCreator: isCreator, onEditNode: (key) => setEditingNodeKey(key) })),
            activeTab === 'gallery' && (React.createElement(Gallery, { items: state.gallery, onAddItem: handleAddGallery, onDeleteItem: handleDeleteGallery, isCreator: isCreator })),
            activeTab === 'community' && (React.createElement("section", { className: "space-y-4" },
                React.createElement("div", null,
                    React.createElement("h2", { className: "text-xl font-bold rainbow-text" }, "Interaksi Kelas"),
                    React.createElement("p", { className: "text-xs text-neutral-400" }, "Pesan anonim dan penilaian situs kelas.")),
                React.createElement("div", { className: "grid gap-4 md:grid-cols-2" },
                    React.createElement(ChatAnonim, { messages: state.messages, onSendMessage: handleSendMessage, isCreator: isCreator, onDeleteMessage: handleDeleteMessage }),
                    React.createElement(Rating, { rating: state.rating, onRate: handleRate })))),
            activeTab === 'mbg' && (React.createElement(MbgSection, { mbgSchedule: state.mbgSchedule, isCreator: isCreator, onSaveMbgDay: handleSaveMbgDay })),
            activeTab === 'piket' && (React.createElement(PiketSection, { piketSchedule: state.piketSchedule, isCreator: isCreator, onSavePiketDay: handleSavePiketDay })),
            activeTab === 'showcase' && (React.createElement(SocialPhotoShowcase, { showcase: state.socialShowcase, profile: state.profile, isCreator: isCreator, onSaveShowcase: handleSaveShowcase, onOpenAdmin: () => setAdminOpen(true) }))),
        activeTab === 'home' ? React.createElement(CtaBand, { profile: state.profile }) : React.createElement("div", { className: "h-14" }),
        React.createElement(Footer, { onNavigate: setActiveTab, profile: state.profile, isCreator: isCreator, onOpenAdmin: () => setAdminOpen(true) }),
        React.createElement(BottomNav, { activeTab: activeTab, onSelectTab: setActiveTab }),
        React.createElement(AdminPanel, { isOpen: adminOpen, onClose: () => setAdminOpen(false), isCreator: isCreator, onVerifyCode: handleVerifyCode, onLockCreator: handleLockCreator, profile: state.profile, onSaveProfile: handleSaveProfile, chart: state.chart, onSaveChartNode: handleSaveChartNode, mbgSchedule: state.mbgSchedule, onSaveMbgDay: handleSaveMbgDay, onResetDemoData: handleResetDemoData }),
        React.createElement(NodeEditorModal, { nodeKey: editingNodeKey, node: editingNodeKey ? state.chart[editingNodeKey] : null, onClose: () => setEditingNodeKey(null), onSave: handleSaveChartNode })));
}
