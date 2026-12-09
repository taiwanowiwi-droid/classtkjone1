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
                // Foto disimpan sebagai JPEG yang tidak punya transparansi: area transparan
                // (PNG) akan jadi hitam, jadi latarnya diisi putih dulu. Kualitas penskalaan dinaikkan.
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = 'high';
                if (photo || !/png|webp|gif|svg/i.test(file.type)) {
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                }
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                // PNG/WEBP/GIF dipertahankan sebagai PNG agar bagian transparan logo tidak jadi hitam.
                const keepAlpha = !photo && /png|webp|gif|svg/i.test(file.type);
                resolve(keepAlpha ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', photo ? 0.9 : 0.88));
            };
            img.onerror = () => reject(new Error('Gagal memuat file gambar.'));
            img.src = String(reader.result || '');
        };
        reader.onerror = () => reject(new Error('Gagal membaca file dari perangkat.'));
        reader.readAsDataURL(file);
    });
}
function bacaFileSebagaiUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Gagal membaca file dari perangkat.'));
        reader.readAsDataURL(file);
    });
}
function muatGambar(src) {
    return new Promise((resolve, reject) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = () => reject(new Error('Gagal memuat file gambar.'));
        im.src = src;
    });
}
// Memotong foto sesuai rasio kartu, dengan zoom (1 = seluas mungkin) dan posisi (0..1 kiri-kanan, atas-bawah).
// Latar diisi putih agar bagian transparan tidak jadi hitam saat disimpan sebagai JPEG.
function potongFoto(im, rasio, zoom, ox, oy, lebarKeluar) {
    const w = im.naturalWidth || im.width;
    const h = im.naturalHeight || im.height;
    let cw, ch;
    if (w / h > rasio) { ch = h; cw = h * rasio; } else { cw = w; ch = w / rasio; }
    cw /= zoom;
    ch /= zoom;
    const sx = (w - cw) * ox;
    const sy = (h - ch) * oy;
    const outW = Math.max(1, Math.round(lebarKeluar));
    const outH = Math.max(1, Math.round(outW / rasio));
    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Gagal memproses gambar.');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, outW, outH);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(im, sx, sy, cw, ch, 0, 0, outW, outH);
    return canvas.toDataURL('image/jpeg', 0.9);
}
function LogoPicker({ value, onChange, compact = false, photo = false, maxSize, noun = 'logo', aspect = 4 / 3 }) {
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const inputRef = useRef(null);
    // Mode atur foto (hanya untuk foto): gambar asli dimuat dulu, lalu bisa diatur zoom dan posisinya.
    const [gambarAsli, setGambarAsli] = useState(null);
    const [zoom, setZoom] = useState(1);
    const [ox, setOx] = useState(0.5);
    const [oy, setOy] = useState(0.5);
    const [pratinjau, setPratinjau] = useState('');
    useEffect(() => {
        if (!gambarAsli) return;
        try {
            setPratinjau(potongFoto(gambarAsli, aspect, zoom, ox, oy, 360));
        }
        catch (err) {
            setError('Gagal memproses gambar.');
        }
    }, [gambarAsli, zoom, ox, oy, aspect]);
    const mulaiAturFoto = async (file) => {
        if (!String(file.type).startsWith('image/'))
            throw new Error('Pilih file gambar yang valid (PNG, JPG, WEBP).');
        if (file.size > 15 * 1024 * 1024)
            throw new Error('Ukuran file terlalu besar (maksimal 15 MB).');
        const url = await bacaFileSebagaiUrl(file);
        const im = await muatGambar(url);
        setZoom(1);
        setOx(0.5);
        setOy(0.5);
        setGambarAsli(im);
    };
    const handleFile = async (e) => {
        const file = e.target.files && e.target.files[0];
        e.target.value = '';
        if (!file)
            return;
        setError('');
        setLoading(true);
        try {
            if (photo) {
                await mulaiAturFoto(file);
            }
            else {
                onChange(await compressLogoFile(file, maxSize || 360, false));
            }
        }
        catch (err) {
            setError(err && err.message ? err.message : 'Gagal memuat gambar.');
        }
        finally {
            setLoading(false);
        }
    };
    const simpanFoto = () => {
        if (!gambarAsli) return;
        try {
            const w = gambarAsli.naturalWidth || gambarAsli.width;
            onChange(potongFoto(gambarAsli, aspect, zoom, ox, oy, Math.min(maxSize || 1200, w)));
            setGambarAsli(null);
            setPratinjau('');
            setError('');
        }
        catch (err) {
            setError('Gagal menyimpan foto.');
        }
    };
    const batalAturFoto = () => {
        setGambarAsli(null);
        setPratinjau('');
        setError('');
    };
    const pad = compact ? 'px-3 py-1.5' : 'px-3 py-2';
    const inputFile = React.createElement("input", { ref: inputRef, type: "file", accept: "image/*", onChange: handleFile, className: "hidden", "aria-label": `Pilih ${noun} dari file`, "data-testid": "logo-file-input" });
    if (photo && gambarAsli) {
        return React.createElement("div", { className: "space-y-3 rounded-xl border border-white/15 bg-neutral-950 p-3" },
            React.createElement("p", { className: "text-xs font-semibold text-neutral-200" }, "Atur foto sebelum disimpan"),
            React.createElement("div", { className: "mx-auto w-full max-w-xs overflow-hidden rounded-xl border border-white/15 bg-black", style: { aspectRatio: String(aspect) } },
                pratinjau && React.createElement("img", { src: pratinjau, alt: "Pratinjau foto", className: "h-full w-full object-cover" })),
            React.createElement("label", { className: "block text-[11px] text-neutral-300" }, "Zoom",
                React.createElement("input", { type: "range", min: 1, max: 3, step: 0.01, value: zoom, onChange: (e) => setZoom(Number(e.target.value)), className: "mt-1 w-full" })),
            React.createElement("label", { className: "block text-[11px] text-neutral-300" }, "Geser kiri-kanan",
                React.createElement("input", { type: "range", min: 0, max: 1, step: 0.01, value: ox, onChange: (e) => setOx(Number(e.target.value)), className: "mt-1 w-full" })),
            React.createElement("label", { className: "block text-[11px] text-neutral-300" }, "Geser atas-bawah",
                React.createElement("input", { type: "range", min: 0, max: 1, step: 0.01, value: oy, onChange: (e) => setOy(Number(e.target.value)), className: "mt-1 w-full" })),
            React.createElement("div", { className: "flex gap-2" },
                React.createElement("button", { type: "button", onClick: batalAturFoto, className: `flex-1 rounded-xl border border-white/15 bg-white/5 ${pad} text-xs text-neutral-300 hover:bg-white/10` }, "Batal"),
                React.createElement("button", { type: "button", onClick: simpanFoto, className: `flex-1 rounded-xl bg-white ${pad} text-xs font-semibold text-black hover:bg-neutral-200` }, "Pakai foto ini")),
            error && React.createElement("p", { className: "text-[11px] text-rose-400" }, error));
    }
    return React.createElement("div", null,
        inputFile,
        React.createElement("div", { className: "flex gap-2" },
            React.createElement("button", { type: "button", onClick: () => inputRef.current && inputRef.current.click(), disabled: loading, className: `min-w-0 flex-1 rounded-xl border border-dashed border-white/25 bg-neutral-950 ${pad} text-left text-xs text-neutral-200 transition hover:border-sky-400 hover:text-white disabled:opacity-60` }, loading ? 'Memproses gambar...' : value ? `Ganti ${noun} dari file...` : `Pilih ${noun} dari file...`),
            value && (React.createElement("button", { type: "button", onClick: () => {
                    setError('');
                    onChange('');
                }, className: `rounded-xl border border-white/15 bg-white/5 ${pad} text-xs text-neutral-300 hover:bg-white/10` }, "Hapus"))),
        error && React.createElement("p", { className: "mt-1 text-[11px] text-rose-400" }, error));
}
