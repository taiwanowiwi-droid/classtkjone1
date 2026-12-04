"use strict";
// Pilih logo/foto dari file perangkat (otomatis diperkecil agar ringan).
function compressLogoFile(file, maxSize = 360, photo = false) {
    return new Promise((resolve, reject) => {
        if (!file || !String(file.type).startsWith('image/')) {
            reject(new Error('Pilih file gambar yang valid (PNG, JPG, WEBP).'));
            return;
        }
        if (file.size > 15 * 1024 * 1024) {
            reject(new Error('Ukuran file terlalu besar (maksimal 15 MB).'));
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            const img = new Image();
            img.onload = () => {
                const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
                const canvas = document.createElement('canvas');
                canvas.width = Math.max(1, Math.round(img.width * scale));
                canvas.height = Math.max(1, Math.round(img.height * scale));
                const ctx = canvas.getContext('2d');
                if (!ctx) {
                    reject(new Error('Gagal memproses gambar.'));
                    return;
                }
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                // PNG/WEBP/GIF dipertahankan sebagai PNG agar bagian transparan logo tidak jadi hitam.
                const keepAlpha = !photo && /png|webp|gif|svg/i.test(file.type);
                resolve(keepAlpha ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', photo ? 0.8 : 0.88));
            };
            img.onerror = () => reject(new Error('Gagal memuat file gambar.'));
            img.src = String(reader.result || '');
        };
        reader.onerror = () => reject(new Error('Gagal membaca file dari perangkat.'));
        reader.readAsDataURL(file);
    });
}
function LogoPicker({ value, onChange, compact = false, photo = false, maxSize, noun = 'logo' }) {
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const inputRef = useRef(null);
    const handleFile = async (e) => {
        const file = e.target.files && e.target.files[0];
        e.target.value = '';
        if (!file)
            return;
        setError('');
        setLoading(true);
        try {
            onChange(await compressLogoFile(file, maxSize || (photo ? 900 : 360), photo));
        }
        catch (err) {
            setError(err && err.message ? err.message : 'Gagal memuat gambar.');
        }
        finally {
            setLoading(false);
        }
    };
    const pad = compact ? 'px-3 py-1.5' : 'px-3 py-2';
    return (React.createElement("div", null,
        React.createElement("input", { ref: inputRef, type: "file", accept: "image/*", onChange: handleFile, className: "hidden", "aria-label": `Pilih ${noun} dari file`, "data-testid": "logo-file-input" }),
        React.createElement("div", { className: "flex gap-2" },
            React.createElement("button", { type: "button", onClick: () => inputRef.current && inputRef.current.click(), disabled: loading, className: `min-w-0 flex-1 rounded-xl border border-dashed border-white/25 bg-neutral-950 ${pad} text-left text-xs text-neutral-200 transition hover:border-sky-400 hover:text-white disabled:opacity-60` }, loading ? 'Memproses gambar...' : value ? `Ganti ${noun} dari file...` : `Pilih ${noun} dari file...`),
            value && (React.createElement("button", { type: "button", onClick: () => {
                    setError('');
                    onChange('');
                }, className: `rounded-xl border border-white/15 bg-white/5 ${pad} text-xs text-neutral-300 hover:bg-white/10` }, "Hapus"))),
        error && React.createElement("p", { className: "mt-1 text-[11px] text-rose-400" }, error)));
}
