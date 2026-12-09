// Halaman daftar nama dan username Instagram anggota kelas, tampilan bagan organisasi gelap:
// banner judul, lalu kartu anggota berbentuk lingkaran inisial dengan label pill biru.
// Creator bisa menambah, mengubah, dan menghapus baris. Pengunjung hanya melihat, dan username bisa diklik.
function UsernameList({ items, isCreator, onSave }) {
    const daftar = Array.isArray(items) ? items : [];
    const [draft, setDraft] = useState(null);
    const bersihUser = (u) => String(u || '').trim().replace(/^@+/, '').replace(/[^A-Za-z0-9._]/g, '');
    const mulaiEdit = () => setDraft(daftar.length ? daftar.map((x) => ({ ...x })) : [{ nama: '', username: '' }]);
    const ubah = (i, field, val) => setDraft((d) => d.map((x, idx) => (idx === i ? { ...x, [field]: val } : x)));
    const tambah = () => setDraft((d) => [...d, { nama: '', username: '' }]);
    const hapus = (i) => setDraft((d) => d.filter((_, idx) => idx !== i));
    const simpan = () => {
        const bersih = draft
            .map((x) => ({ nama: String(x.nama || '').trim(), username: bersihUser(x.username) }))
            .filter((x) => x.nama || x.username);
        onSave(bersih);
        setDraft(null);
    };
    const inputClass = 'rounded-lg border border-cyan-500/30 bg-black/60 px-2.5 py-1.5 text-xs text-white outline-none focus:border-cyan-300';
    const kartu = (x, i) => {
        const inisial = (x.nama || x.username || '?').trim().charAt(0).toUpperCase();
        const isi = [
            React.createElement('div', { key: 'av', className: 'flex h-[68px] w-[68px] items-center justify-center rounded-full border-2 border-cyan-200/70 bg-gradient-to-b from-[#1d4e5f] to-[#0b2530] text-xl font-extrabold text-cyan-100 shadow-lg' }, inisial),
            React.createElement('div', { key: 'pill', className: 'mt-[-10px] w-full rounded-md border border-cyan-200/40 bg-gradient-to-b from-[#22b4d0] to-[#0e7490] px-2 py-1.5 text-center shadow-md' },
                React.createElement('p', { className: 'truncate text-[11px] font-extrabold uppercase tracking-wide text-white' }, x.nama || '-'),
                x.username && React.createElement('p', { className: 'truncate text-[10px] font-semibold text-cyan-50' }, '@' + x.username))
        ];
        const wadah = 'flex w-36 flex-col items-center transition hover:-translate-y-0.5';
        return x.username
            ? React.createElement('a', { key: i, href: `https://www.instagram.com/${encodeURIComponent(x.username)}/`, target: '_blank', rel: 'noopener noreferrer', className: wadah, title: `Buka @${x.username} di Instagram` }, isi)
            : React.createElement('div', { key: i, className: wadah }, isi);
    };
    return React.createElement('section', { className: 'theme-keep space-y-5' },
        React.createElement('div', { className: 'theme-keep rounded-3xl border border-cyan-900/50 bg-gradient-to-b from-[#0b1820] via-[#071118] to-[#050b10] p-5 sm:p-8' },
            React.createElement('div', { className: 'mx-auto mb-7 max-w-xl rounded-2xl border border-cyan-300/30 bg-gradient-to-r from-[#0e7490] via-[#0ea5c0] to-[#0e7490] px-4 py-3 text-center shadow-lg' },
                React.createElement('h2', { className: 'text-base font-extrabold uppercase tracking-[0.25em] text-white sm:text-xl' }, 'Username Kelas'),
                React.createElement('p', { className: 'mt-0.5 text-[11px] uppercase tracking-widest text-cyan-50/90' }, 'Akun Instagram anggota kelas')),
            isCreator && !draft && React.createElement('div', { className: 'mb-6 flex justify-center' },
                React.createElement('button', { type: 'button', onClick: mulaiEdit, className: 'rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-neutral-200' }, 'Edit Daftar')),
            draft && React.createElement('div', { className: 'mx-auto max-w-2xl space-y-2 rounded-2xl border border-cyan-500/30 bg-black/50 p-3.5' },
                draft.map((x, i) => React.createElement('div', { key: i, className: 'grid grid-cols-[1fr_1fr_auto] gap-2' },
                    React.createElement('input', { value: x.nama, placeholder: 'Nama', onChange: (e) => ubah(i, 'nama', e.target.value), className: inputClass }),
                    React.createElement('input', { value: x.username, placeholder: 'username', onChange: (e) => ubah(i, 'username', e.target.value), className: inputClass }),
                    React.createElement('button', { type: 'button', onClick: () => hapus(i), className: 'rounded-lg bg-white/5 px-2.5 text-xs text-rose-300 hover:bg-white/10' }, 'Hapus'))),
                React.createElement('div', { className: 'flex gap-2 pt-1' },
                    React.createElement('button', { type: 'button', onClick: tambah, className: 'rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-neutral-200 hover:bg-white/10' }, '+ Tambah'),
                    React.createElement('button', { type: 'button', onClick: () => setDraft(null), className: 'rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-neutral-300 hover:bg-white/10' }, 'Batal'),
                    React.createElement('button', { type: 'button', onClick: simpan, className: 'flex-1 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-black hover:bg-neutral-200' }, 'Simpan Daftar'))),
            !draft && (daftar.length === 0
                ? React.createElement('p', { className: 'text-center text-xs text-cyan-200/60' }, 'Belum ada username.')
                : React.createElement('div', { className: 'flex flex-wrap justify-center gap-x-6 gap-y-8' }, daftar.map(kartu))))
    );
}
