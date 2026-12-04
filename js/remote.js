"use strict";
// Koneksi ke server (Supabase). Hanya aktif jika js/supabase-config.js sudah diisi.
const REMOTE_CONFIG = window.WEB_KELAS_CONFIG || {};
const REMOTE_URL = String(REMOTE_CONFIG.supabaseUrl || '').trim().replace(/\/+$/, '');
const REMOTE_KEY = String(REMOTE_CONFIG.supabaseAnonKey || '').trim();
const REMOTE_ENABLED = Boolean(REMOTE_URL && REMOTE_KEY);
const REMOTE_CACHE_KEY = STORAGE_KEY + '_remote_cache';
// Memanggil fungsi database lewat REST. Melempar error jika gagal / timeout.
async function rpc(fn, args, timeoutMs = 12000) {
    if (!REMOTE_ENABLED)
        throw new Error('REMOTE_OFF');
    const headers = { 'Content-Type': 'application/json', apikey: REMOTE_KEY };
    // Key lama (JWT) wajib juga dikirim sebagai Bearer; key baru (sb_publishable_) cukup apikey.
    if (REMOTE_KEY.startsWith('eyJ'))
        headers.Authorization = 'Bearer ' + REMOTE_KEY;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
        const res = await fetch(REMOTE_URL + '/rest/v1/rpc/' + fn, {
            method: 'POST',
            headers,
            body: JSON.stringify(args || {}),
            signal: ctrl.signal,
        });
        if (!res.ok) {
            let detail = '';
            try {
                detail = (await res.json()).message || '';
            }
            catch { /* abaikan */ }
            throw new Error('HTTP ' + res.status + (detail ? ': ' + detail : ''));
        }
        const text = await res.text();
        return text ? JSON.parse(text) : null;
    }
    finally {
        clearTimeout(timer);
    }
}
// Bagian data yang HANYA boleh diubah Creator (disimpan di server sebagai satu paket).
function siteSubset(state) {
    return {
        profile: state.profile,
        chart: state.chart,
        polaroids: state.polaroids,
        kenangan: state.kenangan,
        schedule: state.schedule,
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
