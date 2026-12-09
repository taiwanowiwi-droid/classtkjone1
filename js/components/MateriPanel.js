// Panel "Materi & Pembahasan" di bawah jadwal. Semua orang bisa melihat;
// hanya Creator yang bisa menulis/mengedit (sama seperti bagian lain).
function MateriPanel({ day, materi, isCreator = false, onSave }) {
    const [draft, setDraft] = React.useState(null); // null = tidak sedang mengedit
    const data = materi || {};
    const editing = draft !== null;
    const isiKosong = !data.materi && !data.bahasan;
    const mulaiEdit = () => setDraft({ materi: data.materi || '', bahasan: data.bahasan || '' });
    const simpan = () => {
        if (onSave)
            onSave({ materi: draft.materi.trim(), bahasan: draft.bahasan.trim() });
        setDraft(null);
    };
    const areaClass = 'w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-sm text-white outline-none focus:border-fuchsia-400';
    const field = (label, key, placeholder) => React.createElement('div', { className: 'space-y-1.5' },
        React.createElement('label', { className: 'block text-xs text-neutral-400' }, label),
        React.createElement('textarea', {
            rows: 6,
            value: draft[key],
            placeholder: placeholder,
            onChange: (e) => { const v = e.target.value; setDraft((d) => ({ ...d, [key]: v })); },
            className: areaClass,
        }));
    const blok = (judul, isi) => React.createElement('div', { className: 'space-y-2' },
        React.createElement('h3', { className: 'text-sm font-bold rainbow-text' }, judul),
        React.createElement('p', { className: 'whitespace-pre-line text-sm leading-relaxed text-neutral-200' }, isi || '-'));
    return React.createElement('section', { className: 'mt-6 rounded-2xl border border-white/10 bg-neutral-950/90 p-5 sm:p-6' },
        React.createElement('div', { className: 'mb-4 flex flex-wrap items-center justify-between gap-3' },
            React.createElement('div', null,
                React.createElement('h2', { className: 'text-lg font-bold rainbow-text' }, 'Materi & Pembahasan ' + day),
                React.createElement('p', { className: 'text-xs text-neutral-400' }, 'Catatan materi pelajaran dan pokok permasalahan untuk hari ini.')),
            isCreator && !editing && React.createElement('button', { type: 'button', onClick: mulaiEdit, className: 'rounded-xl border border-sky-400/30 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-300 hover:bg-sky-500/20' }, 'Edit Materi'),
            isCreator && editing && React.createElement('div', { className: 'flex gap-2' },
                React.createElement('button', { type: 'button', onClick: () => setDraft(null), className: 'rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-neutral-200 hover:bg-white/10' }, 'Batal'),
                React.createElement('button', { type: 'button', onClick: simpan, className: 'rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-black hover:bg-neutral-200' }, 'Simpan Materi'))),
        editing
            ? React.createElement('div', { className: 'grid gap-4' },
                field('Materi Pelajaran', 'materi', 'Tulis materi pelajaran hari ini...'),
                field('Pokok Permasalahan / Bahasan', 'bahasan', 'Tulis pokok bahasan atau permasalahan...'))
            : isiKosong
                ? React.createElement('p', { className: 'text-xs text-neutral-500' }, 'Belum ada materi untuk hari ' + day + '.')
                : React.createElement('div', { className: 'grid gap-6 sm:grid-cols-2' },
                    blok('Materi Pelajaran', data.materi),
                    blok('Pokok Permasalahan / Bahasan', data.bahasan)));
}
