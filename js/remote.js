// Koneksi ke Firebase (Firestore + Authentication). Aktif hanya jika js/firebase-config.js sudah diisi.
const REMOTE_CONFIG = window.WEB_KELAS_CONFIG || {};
const REMOTE_ENABLED = Boolean(REMOTE_CONFIG.apiKey && REMOTE_CONFIG.projectId);
const REMOTE_CACHE_KEY = STORAGE_KEY + '_remote_cache';
// Login Creator: nick name diubah jadi email palsu di belakang layar (nick@kelas.local)
const CREATOR_EMAIL_DOMAIN = 'kelas.local';
// Setiap bagian data disimpan sebagai satu dokumen di koleksi "site"
const SITE_KEYS = ['profile', 'chart', 'polaroids', 'kenangan', 'schedule', 'materi', 'fasilitas', 'mbgSchedule', 'piketSchedule', 'socialShowcase', 'gallery'];
// Batas dokumen Firestore 1 MB; sisakan ruang agar tidak gagal saat simpan
const MAX_DOC_BYTES = 900000;
let fbDb = null;
let fbAuth = null;
if (REMOTE_ENABLED && typeof firebase !== 'undefined') {
    try {
        if (!firebase.apps.length)
            firebase.initializeApp(REMOTE_CONFIG);
        fbDb = firebase.firestore();
        fbAuth = firebase.auth();
        fbAuth.setPersistence(firebase.auth.Auth.Persistence.SESSION).catch(() => { });
    }
    catch (err) {
        console.error('Firebase gagal diinisialisasi', err);
    }
}
// Menjalankan fungsi server. Nama fungsi dan bentuk hasilnya dibuat sama dengan versi Supabase.
async function rpc(fn, args) {
    if (!REMOTE_ENABLED || !fbDb)
        throw new Error('REMOTE_OFF');
    const a = args || {};
    switch (fn) {
        case 'get_site':
            return fbGetSite();
        case 'verify_creator':
            return fbVerifyCreator(a.p_code);
        case 'save_site':
            return fbSaveSite(a.p_data);
        case 'add_message':
            return fbAddMessage(a.p_text);
        case 'delete_message':
            return fbDeleteMessage(a.p_id);
        case 'rate_site':
            return fbRateSite(a.p_score);
        default:
            throw new Error('Fungsi tidak dikenal: ' + fn);
    }
}
async function fbGetSite() {
    const [siteSnap, msgSnap, ratingSnap] = await Promise.all([
        fbDb.collection('site').get(),
        fbDb.collection('messages').orderBy('createdAt', 'desc').limit(200).get(),
        fbDb.collection('stats').doc('rating').get(),
    ]);
    const site = {};
    siteSnap.forEach((d) => {
        if (SITE_KEYS.includes(d.id))
            site[d.id] = d.data().value;
    });
    const messages = msgSnap.docs.map((d) => {
        const v = d.data();
        const created = v.createdAt && v.createdAt.toDate ? v.createdAt.toDate() : new Date();
        return { id: d.id, text: v.text, created_at: created.toISOString() };
    });
    const r = ratingSnap.exists ? ratingSnap.data() : { total: 5, votes: 1 };
    return { site, messages, rating: { total: r.total, count: r.votes }, updated_at: null };
}
async function fbVerifyCreator(code) {
    const text = String(code || '').trim();
    const cut = text.indexOf('|');
    if (cut < 1)
        return false;
    const nick = text.slice(0, cut).trim();
    const sandi = text.slice(cut + 1);
    if (!nick || !sandi)
        return false;
    try {
        await fbAuth.signInWithEmailAndPassword(nick + '@' + CREATOR_EMAIL_DOMAIN, sandi);
        return true;
    }
    catch (err) {
        return false;
    }
}
async function fbSaveSite(data) {
    if (!fbAuth.currentUser)
        return false;
    if (!data || typeof data !== 'object')
        throw new Error('DATA_TIDAK_VALID');
    const batch = fbDb.batch();
    for (const key of SITE_KEYS) {
        const value = data[key] === undefined ? null : data[key];
        if (JSON.stringify(value).length > MAX_DOC_BYTES) {
            throw new Error('DATA_TERLALU_BESAR: ' + key);
        }
        batch.set(fbDb.collection('site').doc(key), { value });
    }
    await batch.commit();
    return true;
}
async function fbAddMessage(text) {
    const t = String(text || '').trim().slice(0, 300);
    if (!t)
        return null;
    await fbDb.collection('messages').add({
        text: t,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    });
    return { id: 'local-' + Date.now(), text: t, created_at: new Date().toISOString() };
}
async function fbDeleteMessage(id) {
    if (!fbAuth.currentUser)
        return false;
    await fbDb.collection('messages').doc(String(id)).delete();
    return true;
}
async function fbRateSite(score) {
    const s = Number(score);
    if (!(s >= 1 && s <= 5))
        throw new Error('NILAI_TIDAK_VALID');
    const ref = fbDb.collection('stats').doc('rating');
    const next = await fbDb.runTransaction(async (tx) => {
        const snap = await tx.get(ref);
        const cur = snap.data();
        const data = { total: cur.total + s, votes: cur.votes + 1 };
        tx.update(ref, data);
        return data;
    });
    return { total: next.total, count: next.votes };
}
// Bagian data yang HANYA boleh diubah Creator (disimpan di server, dibagi per bagian).
function siteSubset(state) {
    return {
        profile: state.profile,
        chart: state.chart,
        polaroids: state.polaroids,
        kenangan: state.kenangan,
        schedule: state.schedule,
        materi: state.materi,
        fasilitas: state.fasilitas,
        mbgSchedule: state.mbgSchedule,
        piketSchedule: state.piketSchedule,
        socialShowcase: state.socialShowcase,
        gallery: state.gallery,
    };
}
function formatChatTime(iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime()))
        return '';
    const day = d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' });
    const hm = d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    return day + ' ' + hm;
}
function mapServerMessages(list) {
    return (Array.isArray(list) ? list : []).map((m) => ({
        id: m.id,
        text: m.text,
        time: formatChatTime(m.created_at),
    }));
}
function loadRemoteCache() {
    try {
        const raw = localStorage.getItem(REMOTE_CACHE_KEY);
        return raw ? normalizeState(JSON.parse(raw)) : null;
    }
    catch {
        return null;
    }
}
