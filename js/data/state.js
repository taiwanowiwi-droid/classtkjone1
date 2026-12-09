const DEFAULT_STATE = {
    profile: {
        name: 'KELAS V3',
        tagline: 'Portal Informasi & Dokumentasi Kelas',
        avatar: 'assets/img/logo-kelas.png',
    },
    chart: DEFAULT_CHART,
    polaroids: DEFAULT_POLAROIDS,
    kenangan: DEFAULT_KENANGAN,
    schedule: DEFAULT_SCHEDULE,
    materi: {},
    fasilitas: {
        judul: 'Fasilitas Unggulan Kami',
        subjudul: 'Berbagai fasilitas untuk mendukung pembelajaran dan pengembangan skill siswa kelas ini.',
        items: [
            { ikon: 'globe', judul: 'Akses Materi Online', teks: 'Materi dan tugas dapat dibuka kapan saja melalui portal kelas.' },
            { ikon: 'network', judul: 'Dokumentasi Kegiatan', teks: 'Setiap kegiatan kelas terdokumentasi rapi dalam galeri foto.' },
            { ikon: 'book', judul: 'Bahan Belajar', teks: 'Ringkasan materi dan pembahasan soal disusun agar mudah dipahami.' },
            { ikon: 'trophy', judul: 'Kegiatan Kompetensi', teks: 'Lomba dan kegiatan rutin untuk mengasah kemampuan dan kerja sama siswa.' },
        ],
    },
    mbgSchedule: DEFAULT_MBG_SCHEDULE,
    piketSchedule: DEFAULT_PIKET_SCHEDULE,
    socialShowcase: DEFAULT_SOCIAL_SHOWCASE,
    gallery: [
        {
            id: 'gal-1',
            title: 'Peluncuran Web Kelas V3',
            caption: 'Tampilan gelap pekat, tipografi warna-warni, jadwal MBG, struktur & piket, serta galeri polaroid.',
            imageUrl: '',
            createdAt: '01/12/2026',
        },
    ],
    messages: [
        {
            id: 'msg-1',
            text: 'Semangat terus untuk seluruh anggota kelas!',
            time: '08:00',
        },
    ],
    rating: {
        total: 5,
        count: 1,
    },
};
