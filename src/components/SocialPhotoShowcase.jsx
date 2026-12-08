function SocialPhotoShowcase({ showcase, profile, isCreator, onSaveShowcase, onOpenAdmin }) {
  const aboutRef = useRef(null);
  const newPhotoFileRef = useRef(null);
  const editPhotoFileRef = useRef(null);
  const highlightFileRefs = useRef({});

  const [activeFeedTab, setActiveFeedTab] = useState('grid');
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [editPhotoTitle, setEditPhotoTitle] = useState('');
  const [editPhotoCaption, setEditPhotoCaption] = useState('');
  const [editPhotoUrl, setEditPhotoUrl] = useState('');
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [highlightModalOpen, setHighlightModalOpen] = useState(false);
  const [taggedEditor, setTaggedEditor] = useState(null);
  const taggedPosts = showcase.taggedPosts || [];

  const [heroTitle, setHeroTitle] = useState(showcase.heroTitle);
  const [heroSubtitle, setHeroSubtitle] = useState(showcase.heroSubtitle);
  const [heroDesc, setHeroDesc] = useState(showcase.heroDesc);
  const [username, setUsername] = useState(showcase.username);
  const [displayName, setDisplayName] = useState(showcase.displayName);
  const [bioLine1, setBioLine1] = useState(showcase.bioLines?.[0] || '');
  const [bioLine2, setBioLine2] = useState(showcase.bioLines?.[1] || '');
  const [bioLink, setBioLink] = useState(showcase.bioLink || '');
  const [postsCount, setPostsCount] = useState(showcase.postsCount);
  const [followersCount, setFollowersCount] = useState(showcase.followersCount);
  const [followingCount, setFollowingCount] = useState(showcase.followingCount);
  const [aboutTitle, setAboutTitle] = useState(showcase.aboutTitle);
  const [aboutText, setAboutText] = useState(showcase.aboutText);

  const [newPhotoTitle, setNewPhotoTitle] = useState('');
  const [newPhotoCaption, setNewPhotoCaption] = useState('');
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [uploadNotice, setUploadNotice] = useState('');

  useEffect(() => {
    setHeroTitle(showcase.heroTitle);
    setHeroSubtitle(showcase.heroSubtitle);
    setHeroDesc(showcase.heroDesc);
    setUsername(showcase.username);
    setDisplayName(showcase.displayName);
    setBioLine1(showcase.bioLines?.[0] || '');
    setBioLine2(showcase.bioLines?.[1] || '');
    setBioLink(showcase.bioLink || '');
    setPostsCount(showcase.postsCount);
    setFollowersCount(showcase.followersCount);
    setFollowingCount(showcase.followingCount);
    setAboutTitle(showcase.aboutTitle);
    setAboutText(showcase.aboutText);
  }, [showcase]);

  const readImageFileAsCompressedDataUrl = (file, maxWidth = 800, quality = 0.78) =>
    new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('Pilih file gambar yang valid (JPG, PNG, WEBP).'));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Gagal memproses gambar.'));
            return;
          }
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = () => reject(new Error('Gagal memuat file gambar.'));
        img.src = String(reader.result || '');
      };
      reader.onerror = () => reject(new Error('Gagal membaca file dari perangkat.'));
      reader.readAsDataURL(file);
    });

  const handlePickNewPhotoFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !isCreator) return;
    try {
      const compressedUrl = await readImageFileAsCompressedDataUrl(file);
      setNewPhotoUrl(compressedUrl);
      if (!newPhotoTitle.trim()) {
        setNewPhotoTitle(file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' '));
      }
      setUploadNotice(`Foto "${file.name}" siap disimpan.`);
    } catch (err) {
      setUploadNotice(err.message || 'Gagal mengambil foto dari file.');
    } finally {
      e.target.value = '';
    }
  };

  const handlePickEditPhotoFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !isCreator) return;
    try {
      const compressedUrl = await readImageFileAsCompressedDataUrl(file);
      setEditPhotoUrl(compressedUrl);
      setUploadNotice(`Foto baru "${file.name}" siap disimpan.`);
    } catch (err) {
      setUploadNotice(err.message || 'Gagal mengambil foto dari file.');
    } finally {
      e.target.value = '';
    }
  };

  const handlePickHighlightFile = async (highlightId, e) => {
    const file = e.target.files?.[0];
    if (!file || !isCreator) return;
    try {
      const compressedUrl = await readImageFileAsCompressedDataUrl(file, 400, 0.75);
      onSaveShowcase({
        ...showcase,
        highlights: showcase.highlights.map((hl) =>
          hl.id === highlightId ? { ...hl, imageUrl: compressedUrl } : hl
        ),
      });
      setUploadNotice('Foto sorotan di dalam HP berhasil disimpan.');
    } catch (err) {
      setUploadNotice(err.message || 'Gagal mengganti foto sorotan.');
    } finally {
      e.target.value = '';
    }
  };

  const handleAddFeedPhoto = (e) => {
    e.preventDefault();
    if (!isCreator) return;
    const fallbackTitle = `Momen Kelas #${showcase.feedPhotos.length + 1}`;
    const nextPhoto = {
      id: `fp-${Date.now()}`,
      title: newPhotoTitle.trim() || fallbackTitle,
      caption: newPhotoCaption.trim() || 'Momen dokumentasi kelas',
      overlayText: '',
      imageUrl: newPhotoUrl.trim(),
    };
    onSaveShowcase({
      ...showcase,
      feedPhotos: [nextPhoto, ...showcase.feedPhotos],
    });
    setNewPhotoTitle('');
    setNewPhotoCaption('');
    setNewPhotoUrl('');
    setUploadNotice('Foto baru berhasil disimpan ke galeri HP.');
  };

  const handleOpenPhotoDetail = (photo) => {
    setSelectedPhoto(photo);
    setEditPhotoTitle(photo.title || '');
    setEditPhotoCaption(photo.caption || '');
    setEditPhotoUrl(photo.imageUrl || '');
    setUploadNotice('');
  };

  const handleSaveEditedPhoto = (e) => {
    e.preventDefault();
    if (!isCreator || !selectedPhoto) return;
    const updatedPhoto = {
      ...selectedPhoto,
      title: editPhotoTitle.trim() || selectedPhoto.title,
      caption: editPhotoCaption.trim() || selectedPhoto.caption,
      imageUrl: editPhotoUrl,
    };
    onSaveShowcase({
      ...showcase,
      feedPhotos: showcase.feedPhotos.map((p) =>
        p.id === selectedPhoto.id ? updatedPhoto : p
      ),
    });
    setSelectedPhoto(updatedPhoto);
    setUploadNotice('Perubahan foto di dalam HP berhasil disimpan.');
  };

  const handleDeleteFeedPhoto = (id) => {
    if (!isCreator) return;
    onSaveShowcase({
      ...showcase,
      feedPhotos: showcase.feedPhotos.filter((p) => p.id !== id),
    });
    if (selectedPhoto?.id === id) {
      setSelectedPhoto(null);
    }
  };

  const parseTags = (text) => {
    const hasil = [];
    String(text).split(/[\s,]+/).forEach((t) => {
      const bersih = t.trim().replace(/^@+/, '').replace(/[^a-zA-Z0-9._]/g, '');
      if (!bersih) return;
      const handle = '@' + bersih;
      if (!hasil.includes(handle)) hasil.push(handle);
    });
    return hasil.slice(0, 20);
  };

  const openTaggedEditor = (post) => {
    if (!isCreator) return;
    setTaggedEditor(
      post
        ? { id: post.id, imageUrl: post.imageUrl || '', caption: post.caption || '', tagsText: (post.tags || []).join(' ') }
        : { id: null, imageUrl: '', caption: '', tagsText: '' }
    );
  };

  const handleSaveTaggedPost = (e) => {
    e.preventDefault();
    if (!isCreator || !taggedEditor) return;
    const post = {
      id: taggedEditor.id || `tg-${Date.now()}`,
      imageUrl: taggedEditor.imageUrl,
      caption: taggedEditor.caption.trim() || 'Foto bersama teman kelas',
      tags: parseTags(taggedEditor.tagsText),
    };
    const list = taggedEditor.id
      ? taggedPosts.map((p) => (p.id === post.id ? post : p))
      : [post, ...taggedPosts];
    onSaveShowcase({ ...showcase, taggedPosts: list });
    setTaggedEditor(null);
    setUploadNotice('Foto ditandai berhasil disimpan.');
  };

  const handleDeleteTaggedPost = () => {
    if (!isCreator || !taggedEditor?.id) return;
    onSaveShowcase({
      ...showcase,
      taggedPosts: taggedPosts.filter((p) => p.id !== taggedEditor.id),
    });
    setTaggedEditor(null);
  };

  const handleSaveProfileCard = (e) => {
    e.preventDefault();
    if (!isCreator) return;
    onSaveShowcase({
      ...showcase,
      heroTitle: heroTitle.trim() || showcase.heroTitle,
      heroSubtitle: heroSubtitle.trim() || showcase.heroSubtitle,
      heroDesc: heroDesc.trim() || showcase.heroDesc,
      username: username.trim() || showcase.username,
      displayName: displayName.trim() || showcase.displayName,
      bioLines: [bioLine1.trim(), bioLine2.trim()].filter(Boolean),
      bioLink: bioLink.trim(),
      postsCount: postsCount.trim() || showcase.postsCount,
      followersCount: followersCount.trim() || showcase.followersCount,
      followingCount: followingCount.trim() || showcase.followingCount,
      aboutTitle: aboutTitle.trim() || showcase.aboutTitle,
      aboutText: aboutText.trim() || showcase.aboutText,
    });
    setEditModalOpen(false);
  };

  const handleQuickEditClick = () => {
    if (isCreator) {
      setEditModalOpen(true);
    } else if (onOpenAdmin) {
      onOpenAdmin();
    }
  };

  return (
    <section className="theme-keep space-y-0 overflow-hidden rounded-3xl border border-neutral-300 bg-neutral-200 shadow-xl">
      {/* Bagian Atas: Sambutan + Bingkai HP Galeri Foto */}
      <div className="p-6 sm:p-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-3.5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-block rounded-full border border-neutral-300 bg-neutral-100 px-3 py-1 text-[11px] text-neutral-700">
                Galeri & Profil Sosial Kelas
              </span>
              {isCreator && (
                <>
                  <button
                    type="button"
                    onClick={() => setEditModalOpen(true)}
                    className="rounded-full border border-sky-400/35 bg-sky-500/15 px-3 py-1 text-[11px] font-semibold text-sky-300 hover:bg-sky-500/25"
                  >
                    Edit Tampilan Foto & Bio
                  </button>
                  <button
                    type="button"
                    onClick={() => setHighlightModalOpen(true)}
                    className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/25"
                  >
                    Edit Foto Sorotan
                  </button>
                </>
              )}
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight rainbow-text sm:text-4xl">
              {showcase.heroTitle}
            </h1>
            <p className="text-sm font-semibold text-neutral-900">
              {showcase.heroSubtitle}
            </p>
            <p className="max-w-xl text-xs leading-relaxed text-neutral-700 sm:text-sm">
              {showcase.heroDesc}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`https://www.instagram.com/${encodeURIComponent(
                  String(showcase.username || 'eleven_tkjone1').replace(/^@+/, '').trim()
                )}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-xl border-2 border-neutral-900 bg-transparent px-6 py-2.5 text-xs font-bold tracking-wide text-neutral-900 transition hover:bg-neutral-900 hover:text-white"
              >
                {showcase.ctaText}
              </a>
              <button
                type="button"
                onClick={handleQuickEditClick}
                className="rounded-xl border-2 border-sky-500/80 bg-sky-100 px-6 py-2.5 text-xs font-bold tracking-wide text-sky-700 transition hover:bg-sky-400 hover:text-black"
              >
                Edit
              </button>
            </div>
          </div>

          {/* Kolom Kanan: Bingkai Ponsel Galeri Foto Kelas */}
          <div className="flex justify-center lg:col-span-5">
            <div className="w-full max-w-[318px] overflow-hidden rounded-[2.2rem] border-[4px] border-neutral-800 bg-black text-white shadow-2xl ring-1 ring-white/20">
              {/* Status Bar Ponsel (12.15, 4,16 KB/S, Sinyal, Wi-Fi, Baterai 91) */}
              <div className="flex items-center justify-between bg-black px-5 pt-2.5 pb-1 text-[10px] font-bold text-white">
                <span>12.15</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[7px] font-extrabold leading-[1.05] text-right text-neutral-200">
                    4,16
                    <br />
                    KB/S
                  </span>
                  <svg className="h-2.5 w-3 text-white" viewBox="0 0 16 12" fill="currentColor">
                    <rect x="0.5" y="8" width="2" height="3.5" rx="0.5" />
                    <rect x="4" y="6" width="2" height="5.5" rx="0.5" />
                    <rect x="7.5" y="3.5" width="2" height="8" rx="0.5" />
                    <rect x="11" y="1" width="2" height="10.5" rx="0.5" />
                  </svg>
                  <svg className="h-2.5 w-3 text-white" viewBox="0 0 16 12" fill="currentColor">
                    <path d="M8 9.6a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm-3.6-2a5.2 5.2 0 0 1 7.2 0l1.1-1.2a6.8 6.8 0 0 0-9.4 0l1.1 1.2zm-2.5-2.6a8.8 8.8 0 0 1 12.2 0l1.1-1.2a10.4 10.4 0 0 0-14.4 0l1.1 1.2z" />
                  </svg>
                  <span className="inline-flex items-center rounded-[4px] bg-white px-1.5 py-[1px] text-[8.5px] font-extrabold text-black">
                    91
                  </span>
                </div>
              </div>

              {/* Header Username */}
              <div className="flex items-center justify-between bg-black px-3.5 pt-2 pb-2">
                <div className="flex items-center gap-3">
                  <svg className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m6-6-6 6 6 6" />
                  </svg>
                  <span className="text-[13px] font-bold tracking-tight text-white">
                    {showcase.username}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5m6 0a3 3 0 1 1-6 0" />
                  </svg>
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="12" cy="5" r="1.7" />
                    <circle cx="12" cy="12" r="1.7" />
                    <circle cx="12" cy="19" r="1.7" />
                  </svg>
                </div>
              </div>

              {/* Avatar Emblem XI TKJ ONE, Nama XI TKJ1 & Statistik */}
              <div className="bg-black px-3.5 pt-1 pb-2.5">
                <div className="flex items-center gap-4">
                  {profile.avatar ? (
                    <img
                      src={profile.avatar}
                      alt={showcase.displayName || profile.name}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                      className="h-[66px] w-[66px] shrink-0 rounded-full border border-white/20 object-cover"
                    />
                  ) : (
                    <div className="flex h-[66px] w-[66px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#090b10] shadow-xs">
                      <svg viewBox="0 0 100 100" className="theme-keep h-full w-full">
                        <defs>
                          <linearGradient id="tkjGold" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#fbbf24" />
                            <stop offset="50%" stopColor="#f97316" />
                            <stop offset="100%" stopColor="#ea580c" />
                          </linearGradient>
                          <linearGradient id="tkjBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#38bdf8" />
                            <stop offset="100%" stopColor="#1d4ed8" />
                          </linearGradient>
                        </defs>
                        <circle cx="50" cy="50" r="46" fill="#07090e" stroke="url(#tkjGold)" strokeWidth="2.5" />
                        <polygon points="50,12 56,21 66,16 62,26 38,26 34,16 44,21" fill="url(#tkjGold)" />
                        <path d="M18 35 L82 35 L75 68 L25 68 Z" fill="none" stroke="url(#tkjBlue)" strokeWidth="2.5" />
                        <text x="50" y="49" textAnchor="middle" fill="url(#tkjGold)" fontSize="22" fontWeight="900" fontFamily="Inter, sans-serif">XI</text>
                        <text x="50" y="66" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="900" fontFamily="Inter, sans-serif">TKJ</text>
                        <rect x="33" y="71" width="34" height="12" rx="3" fill="url(#tkjGold)" />
                        <text x="50" y="80" textAnchor="middle" fill="#090b10" fontSize="9" fontWeight="900" fontFamily="Inter, sans-serif">ONE</text>
                      </svg>
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] font-bold text-white">
                      {showcase.displayName || 'XI TKJ1'}
                    </p>
                    <div className="mt-1 grid grid-cols-3 text-left">
                      <div>
                        <p className="text-[12px] font-bold leading-tight text-white">{showcase.postsCount}</p>
                        <p className="text-[10px] text-neutral-400">postingan</p>
                      </div>
                      <div>
                        <p className="text-[12px] font-bold leading-tight text-white">{showcase.followersCount}</p>
                        <p className="text-[10px] text-neutral-400">pengikut</p>
                      </div>
                      <div>
                        <p className="text-[12px] font-bold leading-tight text-white">{showcase.followingCount}</p>
                        <p className="text-[10px] text-neutral-400">mengikuti</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bio Singkat dengan Mention Biru */}
                <div className="mt-2.5 space-y-0.5 text-[11px] leading-snug">
                  {showcase.bioLines.map((line, i) => {
                    const parts = line.split(/(@[a-zA-Z0-9._]+)/g);
                    return (
                      <p key={i} className="font-semibold text-neutral-100">
                        {parts.map((part, idx) =>
                          part.startsWith('@') ? (
                            <span key={idx} className="font-semibold text-sky-400">
                              {part}
                            </span>
                          ) : (
                            <span key={idx}>{part}</span>
                          )
                        )}
                      </p>
                    );
                  })}
                  {showcase.bioLink && (
                    <p className="font-semibold text-sky-400">{showcase.bioLink}</p>
                  )}
                </div>

                {/* Baris Diikuti Oleh */}
                {showcase.followedByText && (
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex -space-x-1.5 shrink-0">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full border border-black bg-neutral-700 text-[8px] text-neutral-200">
                        👤
                      </span>
                      <span className="h-4 w-4 rounded-full border border-black bg-sky-600" />
                      <span className="h-4 w-4 rounded-full border border-black bg-amber-500" />
                    </div>
                    <p className="line-clamp-2 text-[10px] leading-tight text-neutral-400">
                      Diikuti oleh <span className="font-bold text-white">ril.rips09</span>,{' '}
                      <span className="font-bold text-white">adnnn_dann</span>, dan{' '}
                      <span className="font-bold text-white">10 lainnya</span>
                    </p>
                  </div>
                )}

                {/* Tombol Mengikuti & Kirim Pesan */}
                <div className="mt-2.5 flex items-center gap-1.5">
                  <span className="flex-1 rounded-lg bg-neutral-900 border border-white/10 py-1.5 text-center text-[10.5px] font-bold text-emerald-400">
                    Mengikuti ⌄
                  </span>
                  <span className="flex-1 rounded-lg bg-neutral-900 border border-white/10 py-1.5 text-center text-[10.5px] font-bold text-white">
                    Kirim Pesan
                  </span>
                  <span className="flex items-center justify-center rounded-lg bg-neutral-900 border border-white/10 px-2.5 py-1.5 text-[10.5px] font-bold text-white">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 8v6m3-3h-6" />
                    </svg>
                  </span>
                </div>

                {/* Sorotan Cerita (Story Highlights) */}
                <div className="mt-3 grid grid-cols-4 gap-2 text-center">
                  {showcase.highlights.map((hl) => (
                    <div key={hl.id} className="flex flex-col items-center">
                      <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-white/25 bg-neutral-950 p-[2px]">
                        {hl.imageUrl ? (
                          <img
                            src={hl.imageUrl}
                            alt={hl.label}
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                            className="h-full w-full rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center rounded-full bg-neutral-900">
                            <span className="text-[8px] font-medium text-neutral-400">
                              {hl.title || '+'}
                            </span>
                          </div>
                        )}
                      </div>
                      <span className="mt-1 w-full truncate text-[9.5px] font-medium text-neutral-300">
                        {hl.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tab Grid Foto Instagram */}
              <div className="mt-0.5 grid grid-cols-4 border-t border-white/15 bg-black">
                <button
                  type="button"
                  onClick={() => setActiveFeedTab('grid')}
                  className={`flex items-center justify-center py-2 transition ${
                    activeFeedTab === 'grid'
                      ? 'border-b-2 border-white text-white'
                      : 'text-neutral-500 hover:text-neutral-300'
                  }`}
                  aria-label="Grid postingan"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 3h5v5H3V3zm6.5 0h5v5h-5V3zM16 3h5v5h-5V3zM3 9.5h5v5H3v-5zm6.5 0h5v5h-5v-5zm6.5 0h5v5h-5v-5zM3 16h5v5H3v-5zm6.5 0h5v5h-5v-5zm6.5 0h5v5h-5v-5z" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFeedTab('reels')}
                  className={`flex items-center justify-center py-2 transition ${
                    activeFeedTab === 'reels'
                      ? 'border-b-2 border-white text-white'
                      : 'text-neutral-500 hover:text-neutral-300'
                  }`}
                  aria-label="Video reels"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <rect x="3" y="3" width="18" height="18" rx="4" />
                    <polygon points="10,8.5 16,12 10,15.5" fill="currentColor" stroke="none" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFeedTab('repost')}
                  className={`flex items-center justify-center py-2 transition ${
                    activeFeedTab === 'repost'
                      ? 'border-b-2 border-white text-white'
                      : 'text-neutral-500 hover:text-neutral-300'
                  }`}
                  aria-label="Repost"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 2l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFeedTab('tagged')}
                  className={`flex items-center justify-center py-2 transition ${
                    activeFeedTab === 'tagged'
                      ? 'border-b-2 border-white text-white'
                      : 'text-neutral-500 hover:text-neutral-300'
                  }`}
                  aria-label="Ditandai"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <rect x="3" y="4" width="18" height="17" rx="3" />
                    <circle cx="12" cy="11" r="2.6" />
                    <path strokeLinecap="round" d="M7.5 18c1-2 2.7-3 4.5-3s3.5 1 4.5 3" />
                  </svg>
                </button>
              </div>

              {/* Grid Galeri Foto 3 Kolom Rapat Tanpa Foto Contoh */}
              <div className="grid grid-cols-3 gap-[2px] bg-black pt-[2px]">
                {(activeFeedTab === 'grid'
                  ? showcase.feedPhotos
                  : showcase.feedPhotos.slice(0, 3)
                ).map((photo, index) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => handleOpenPhotoDetail(photo)}
                    className="group relative aspect-[3/4] overflow-hidden border border-white/10 bg-neutral-950 focus:outline-none"
                    title={photo.title}
                  >
                    {photo.imageUrl ? (
                      <img
                        src={photo.imageUrl}
                        alt={photo.title}
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                        className="h-full w-full object-cover transition duration-200 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-neutral-950 p-2 text-center">
                        <span className="text-[10px] font-bold text-neutral-300">
                          {photo.title}
                        </span>
                        <span className="mt-0.5 text-[8px] text-neutral-500">
                          {isCreator ? 'Klik untuk isi' : 'Kosong'}
                        </span>
                      </div>
                    )}

                    {/* Ikon Pojok Kanan Atas */}
                    {index === 0 && (
                      <span className="pointer-events-none absolute top-1.5 right-1.5 drop-shadow">
                        <svg className="h-3.5 w-3.5 text-white/80" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M16 3a1 1 0 0 1 .7.29l4 4a1 1 0 0 1 0 1.42l-2.12 2.12-1.41-1.41-3.54 3.54 2.12 2.12-1.41 1.41-2.12-2.12-5.66 5.66a1 1 0 0 1-1.42 0 1 1 0 0 1 0-1.42l5.66-5.66-2.12-2.12 1.41-1.41 2.12 2.12 3.54-3.54-1.41-1.41L15.29 3A1 1 0 0 1 16 3z" />
                        </svg>
                      </span>
                    )}
                    {(index === 1 || index === 3 || index === 5) && (
                      <span className="pointer-events-none absolute top-1.5 right-1.5 drop-shadow">
                        <svg className="h-3.5 w-3.5 text-white/80" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zm11 2H8a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1z" />
                        </svg>
                      </span>
                    )}
                    {(index === 2 || index === 4) && (
                      <span className="pointer-events-none absolute top-1.5 right-1.5 drop-shadow">
                        <svg className="h-3.5 w-3.5 text-white/80" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 6.82v10.36a1 1 0 0 0 1.52.85l8.14-5.18a1 1 0 0 0 0-1.7L9.52 5.97A1 1 0 0 0 8 6.82z" />
                        </svg>
                      </span>
                    )}

                    {photo.overlayText && (
                      <span className="pointer-events-none absolute inset-x-1 top-1/2 -translate-y-1/2 text-center text-[6px] font-bold leading-tight text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
                        {photo.overlayText}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* Potongan Baris ke-3 Grid Foto */}
              <div className="grid h-2.5 grid-cols-3 gap-[2px] overflow-hidden bg-black pt-[2px]">
                {showcase.feedPhotos.slice(0, 3).map((photo) => (
                  <div key={`peek-${photo.id}`} className="h-full w-full overflow-hidden border-x border-t border-white/10 bg-neutral-950">
                    {photo.imageUrl && (
                      <img
                        src={photo.imageUrl}
                        alt=""
                        aria-hidden="true"
                        className="h-8 w-full object-cover object-top"
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Indikator Bar Bawah HP */}
              <div className="flex justify-center bg-black py-2">
                <span className="h-1 w-24 rounded-full bg-white/80" />
              </div>
            </div>
          </div>
        </div>

        {/* Pengganti About: Foto Ditandai & akun Instagram teman */}
      <div ref={aboutRef} className="mt-8 border-t border-neutral-200 pt-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold rainbow-text">Foto Ditandai &amp; Akun Teman</h2>
            <p className="text-xs text-neutral-400">Momen bersama teman kelas beserta akun Instagram mereka.</p>
          </div>
          {isCreator && (
            <button
              type="button"
              onClick={() => openTaggedEditor(null)}
              className="rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-neutral-200"
            >
              + Tambah Foto Ditandai
            </button>
          )}
        </div>

        {taggedPosts.length > 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {taggedPosts.map((post) => (
              <article key={post.id} className="theme-keep overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-md">
                <button
                  type="button"
                  onClick={() => openTaggedEditor(post)}
                  disabled={!isCreator}
                  className="block aspect-[4/3] w-full bg-[linear-gradient(to_bottom,#ffffff_0%,#eef6fa_40%,#bcd9e8_75%,#7fb0c9_100%)] focus:outline-none"
                >
                  {post.imageUrl ? (
                    <img src={post.imageUrl} alt={post.caption} className="h-full w-full object-cover" />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center text-xs text-neutral-500">
                      Foto menyusul
                    </span>
                  )}
                </button>
                <div className="space-y-2.5 p-4">
                  <p className="text-sm text-neutral-200">{post.caption}</p>
                  {post.tags && post.tags.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.map((t) => (
                        <a
                          key={t}
                          href={`https://www.instagram.com/${t.replace(/^@+/, '')}/`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 hover:bg-sky-500/25 hover:text-sky-900"
                        >
                          {t}
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-neutral-500">Belum ada akun ditandai</p>
                  )}
                  {isCreator && (
                    <button
                      type="button"
                      onClick={() => openTaggedEditor(post)}
                      className="text-[11px] font-semibold text-sky-700 hover:text-sky-900"
                    >
                      Edit
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-6 py-8 text-center text-xs text-neutral-500">
            Belum ada foto yang ditandai.
          </p>
        )}
      </div>

        {/* Form Tambah Foto Feed Khusus Creator */}
        {isCreator && (
          <form
            onSubmit={handleAddFeedPhoto}
            className="mx-auto mt-7 space-y-2.5 rounded-2xl border border-white/10 bg-black/70 p-4 text-left max-w-3xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-white">
                Tambah Foto ke Grid HP (Pilih File)
              </p>
              {uploadNotice && (
                <span className="text-[11px] text-emerald-300">{uploadNotice}</span>
              )}
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <input
                type="text"
                value={newPhotoTitle}
                onChange={(e) => setNewPhotoTitle(e.target.value)}
                placeholder="Judul foto grid (opsional, otomatis diisi)"
                className="rounded-xl border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
              />
              <input
                type="text"
                value={newPhotoCaption}
                onChange={(e) => setNewPhotoCaption(e.target.value)}
                placeholder="Keterangan singkat"
                className="rounded-xl border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <input
                ref={newPhotoFileRef}
                type="file"
                accept="image/*"
                onChange={handlePickNewPhotoFile}
                className="sr-only"
              />
              <button
                type="button"
                onClick={() => newPhotoFileRef.current?.click()}
                className="cursor-pointer rounded-xl border border-sky-400/35 bg-sky-500/15 px-3.5 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/25 whitespace-nowrap"
              >
                Pilih Foto dari File
              </button>
              <span className="min-w-0 flex-1 self-center truncate text-[11px] text-neutral-400">
                {newPhotoUrl ? 'Foto sudah dipilih, klik "Simpan Foto".' : 'Belum ada foto dipilih.'}
              </span>
              <button
                type="submit"
                className="rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-neutral-200 whitespace-nowrap"
              >
                Simpan Foto
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Modal Edit Foto Ditandai (khusus Creator) */}
      {taggedEditor && isCreator && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setTaggedEditor(null)}
        >
          <form
            onSubmit={handleSaveTaggedPost}
            className="max-h-[88vh] w-full max-w-md overflow-y-auto rounded-2xl border border-white/15 bg-neutral-950 p-5 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold rainbow-text">
              {taggedEditor.id ? 'Edit Foto Ditandai' : 'Tambah Foto Ditandai'}
            </h3>
            <div className="mt-4 space-y-3">
              <div>
                <p className="mb-1 text-xs text-neutral-300">Foto</p>
                <LogoPicker
                  value={taggedEditor.imageUrl}
                  onChange={(v) => setTaggedEditor((d) => ({ ...d, imageUrl: v }))}
                  photo
                  noun="foto"
                />
              </div>
              <label className="block text-xs text-neutral-300">
                Keterangan
                <input
                  type="text"
                  value={taggedEditor.caption}
                  onChange={(e) => setTaggedEditor((d) => ({ ...d, caption: e.target.value }))}
                  placeholder="Keterangan foto"
                  className="mt-1 w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-fuchsia-400"
                />
              </label>
              <label className="block text-xs text-neutral-300">
                Akun Instagram teman yang ditandai
                <textarea
                  rows={3}
                  value={taggedEditor.tagsText}
                  onChange={(e) => setTaggedEditor((d) => ({ ...d, tagsText: e.target.value }))}
                  placeholder="contoh: akun1 akun2, akun3"
                  className="mt-1 w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-fuchsia-400"
                />
                <span className="mt-1 block text-[10px] text-neutral-500">
                  Pisahkan dengan spasi atau koma. Tanda @ akan ditambahkan otomatis.
                </span>
              </label>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              {taggedEditor.id ? (
                <button
                  type="button"
                  onClick={handleDeleteTaggedPost}
                  className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300 hover:bg-rose-500/20"
                >
                  Hapus
                </button>
              ) : (
                <span />
              )}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setTaggedEditor(null)}
                  className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-neutral-200 hover:bg-white/10"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-neutral-200"
                >
                  Simpan
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Modal Pratinjau & Edit Foto Grid di Dalam HP */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-md overflow-y-auto rounded-2xl border border-white/15 bg-neutral-950 p-5 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <h3 className="text-base font-bold rainbow-text">
                  {isCreator ? 'Edit Foto di Dalam HP' : selectedPhoto.title}
                </h3>
                <p className="text-xs text-neutral-400">@{showcase.username}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-neutral-300 hover:bg-white/10"
              >
                Tutup
              </button>
            </div>

            {isCreator ? (
              <form onSubmit={handleSaveEditedPhoto} className="mt-3 space-y-3">
                {editPhotoUrl ? (
                  <img
                    src={editPhotoUrl}
                    alt={editPhotoTitle || selectedPhoto.title}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="max-h-56 w-full rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-36 w-full items-center justify-center rounded-xl border border-white/10 bg-black p-4 text-center">
                    <span className="text-sm font-bold rainbow-text">
                      {editPhotoTitle || selectedPhoto.title}
                    </span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <input
                    ref={editPhotoFileRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePickEditPhotoFile}
                    className="sr-only"
                  />
                  <button
                    type="button"
                    onClick={() => editPhotoFileRef.current?.click()}
                    className="cursor-pointer rounded-xl border border-sky-400/35 bg-sky-500/15 px-3.5 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/25"
                  >
                    Ambil Foto dari File
                  </button>
                  {editPhotoUrl && (
                    <button
                      type="button"
                      onClick={() => setEditPhotoUrl('')}
                      className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-neutral-300 hover:bg-white/10"
                    >
                      Kosongkan Foto
                    </button>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Judul Foto</label>
                  <input
                    type="text"
                    value={editPhotoTitle}
                    onChange={(e) => setEditPhotoTitle(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Keterangan Foto</label>
                  <input
                    type="text"
                    value={editPhotoCaption}
                    onChange={(e) => setEditPhotoCaption(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-white py-2 text-xs font-semibold text-black hover:bg-neutral-200"
                >
                  Simpan Foto ke HP
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteFeedPhoto(selectedPhoto.id)}
                  className="w-full rounded-xl border border-rose-500/30 bg-rose-500/10 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
                >
                  Hapus Foto Ini
                </button>
              </form>
            ) : (
              <div className="mt-3 space-y-3">
                {selectedPhoto.imageUrl ? (
                  <img
                    src={selectedPhoto.imageUrl}
                    alt={selectedPhoto.title}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="max-h-64 w-full rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-44 w-full items-center justify-center rounded-xl border border-white/10 bg-black p-4 text-center">
                    <span className="text-base font-extrabold rainbow-text">
                      {selectedPhoto.title}
                    </span>
                  </div>
                )}
                <p className="text-xs text-neutral-300">{selectedPhoto.caption}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal Edit Foto Sorotan di Dalam HP (Khusus Creator) */}
      {highlightModalOpen && isCreator && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setHighlightModalOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-md overflow-y-auto rounded-2xl border border-white/15 bg-neutral-950 p-5 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="text-base font-bold rainbow-text">Edit Foto Sorotan HP</h3>
                <p className="text-xs text-neutral-400">
                  Pilih file foto dari perangkat untuk disimpan ke lingkaran sorotan.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setHighlightModalOpen(false)}
                className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-neutral-300 hover:bg-white/10"
              >
                Tutup
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {showcase.highlights.map((hl) => (
                <div
                  key={hl.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/70 p-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {hl.imageUrl ? (
                      <img
                        src={hl.imageUrl}
                        alt={hl.label}
                        className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-white/25"
                      />
                    ) : (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-neutral-900 text-[9px] font-bold text-neutral-400">
                        {hl.label.slice(0, 5)}
                      </div>
                    )}
                    <p className="truncate text-xs font-semibold text-white">{hl.label}</p>
                  </div>
                  <input
                    ref={(el) => {
                      highlightFileRefs.current[hl.id] = el;
                    }}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePickHighlightFile(hl.id, e)}
                    className="sr-only"
                  />
                  <button
                    type="button"
                    onClick={() => highlightFileRefs.current[hl.id]?.click()}
                    className="cursor-pointer rounded-lg border border-sky-400/35 bg-sky-500/15 px-3 py-1.5 text-[11px] font-semibold text-sky-300 hover:bg-sky-500/25 whitespace-nowrap"
                  >
                    Pilih File
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal Edit Halaman Foto & About (Khusus Creator) */}
      {editModalOpen && isCreator && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setEditModalOpen(false)}
        >
          <div
            className="max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/15 bg-neutral-950 p-5 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="text-base font-bold rainbow-text">Edit Tampilan Foto & About</h3>
                <p className="text-xs text-neutral-400">
                  Sesuaikan teks sambutan, bio akun kelas, dan bagian About.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-neutral-300 hover:bg-white/10"
              >
                Tutup
              </button>
            </div>

            <form onSubmit={handleSaveProfileCard} className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs text-neutral-400">Judul Utama</label>
                <input
                  type="text"
                  value={heroTitle}
                  onChange={(e) => setHeroTitle(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-neutral-400">Subjudul</label>
                <input
                  type="text"
                  value={heroSubtitle}
                  onChange={(e) => setHeroSubtitle(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-neutral-400">Deskripsi Sambutan</label>
                <textarea
                  rows={2}
                  value={heroDesc}
                  onChange={(e) => setHeroDesc(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Username Profil</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Nama Tampilan</label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Bio Baris 1</label>
                  <input
                    type="text"
                    value={bioLine1}
                    onChange={(e) => setBioLine1(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Bio Baris 2</label>
                  <input
                    type="text"
                    value={bioLine2}
                    onChange={(e) => setBioLine2(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs text-neutral-400">Mention / Tautan Bio</label>
                <input
                  type="text"
                  value={bioLink}
                  onChange={(e) => setBioLink(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Postingan</label>
                  <input
                    type="text"
                    value={postsCount}
                    onChange={(e) => setPostsCount(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Pengikut</label>
                  <input
                    type="text"
                    value={followersCount}
                    onChange={(e) => setFollowersCount(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">Mengikuti</label>
                  <input
                    type="text"
                    value={followingCount}
                    onChange={(e) => setFollowingCount(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs text-neutral-400">Judul Bagian Bawah</label>
                <input
                  type="text"
                  value={aboutTitle}
                  onChange={(e) => setAboutTitle(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-neutral-400">Deskripsi About</label>
                <textarea
                  rows={3}
                  value={aboutText}
                  onChange={(e) => setAboutText(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-white py-2 text-xs font-semibold text-black hover:bg-neutral-200"
              >
                Simpan Perubahan
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
