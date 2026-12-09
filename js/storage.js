// Jika data tersimpan punya slot foto kosong, isi dengan foto bawaan (id sama).
function fillDefaultImages(saved, defaults) {
    return saved.map((item) => {
        if (item && !item.imageUrl) {
            const d = defaults.find((x) => x.id === item.id);
            if (d && d.imageUrl)
                return { ...item, imageUrl: d.imageUrl };
        }
        return item;
    });
}
function normalizeState(parsed) {
    var _a, _b;
    try {
        if (!parsed || typeof parsed !== 'object')
            return DEFAULT_STATE;
        return {
            ...DEFAULT_STATE,
            ...parsed,
            profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) },
            chart: { ...DEFAULT_CHART, ...(parsed.chart || {}) },
            polaroids: Array.isArray(parsed.polaroids) && parsed.polaroids.length > 0
                ? [
                    ...parsed.polaroids,
                    // Data lama yang tersimpan: tambahkan polaroid bawaan yang belum ada (agar jadi 6)
                    ...DEFAULT_POLAROIDS.filter((d) => !parsed.polaroids.some((x) => x.id === d.id)),
                ]
                : DEFAULT_POLAROIDS,
            kenangan: Array.isArray(parsed.kenangan) && parsed.kenangan.length > 0
                ? parsed.kenangan
                : DEFAULT_KENANGAN,
            schedule: { ...DEFAULT_SCHEDULE, ...(parsed.schedule || {}) },
            materi: { ...(parsed.materi || {}) },
            fasilitas: parsed.fasilitas && Array.isArray(parsed.fasilitas.items) && parsed.fasilitas.items.length
                ? { ...DEFAULT_STATE.fasilitas, ...parsed.fasilitas }
                : DEFAULT_STATE.fasilitas,
            mbgSchedule: Array.isArray(parsed.mbgSchedule) && parsed.mbgSchedule.length > 0
                ? parsed.mbgSchedule
                : DEFAULT_MBG_SCHEDULE,
            piketSchedule: Array.isArray(parsed.piketSchedule) && parsed.piketSchedule.length > 0
                ? parsed.piketSchedule
                : DEFAULT_PIKET_SCHEDULE,
            usernames: Array.isArray(parsed.usernames) ? parsed.usernames : DEFAULT_STATE.usernames,
            rating: { ...DEFAULT_STATE.rating, ...(parsed.rating || {}) },
        };
    }
    catch {
        return DEFAULT_STATE;
    }
}
function loadInitialState() {
    try {
        if (REMOTE_ENABLED) {
            // Mode server: tampilkan salinan terakhir dari server (jika ada) sambil menunggu data terbaru.
            return loadRemoteCache() || DEFAULT_STATE;
        }
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw)
            return DEFAULT_STATE;
        return normalizeState(JSON.parse(raw));
    }
    catch {
        return DEFAULT_STATE;
    }
}
