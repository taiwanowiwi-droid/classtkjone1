"use strict";
const DEFAULT_POLAROIDS = [
    {
        id: 'pol-1',
        title: 'Momen Kelas #1',
        caption: 'Kegiatan belajar & diskusi bersama',
        date: '30/11/2026',
        imageUrl: '',
        tilt: '-rotate-2',
    },
    {
        id: 'pol-2',
        title: 'Praktik Lab',
        caption: 'Kolaborasi praktik & proyek kelas',
        date: '30/11/2026',
        imageUrl: '',
        tilt: 'rotate-2',
    },
    {
        id: 'pol-3',
        title: 'Kebersamaan',
        caption: 'Dokumentasi kekompakan anggota kelas',
        date: '30/11/2026',
        imageUrl: '',
        tilt: '-rotate-1',
    },
    {
        id: 'pol-4',
        title: 'Projek Kelas',
        caption: 'Hasil karya & presentasi kelompok',
        date: '30/11/2026',
        imageUrl: '',
        tilt: 'rotate-2',
    },
    {
        id: 'pol-5',
        title: 'Kenangan V3',
        caption: 'Catatan singkat perjalanan kelas',
        date: '30/11/2026',
        imageUrl: '',
        tilt: '-rotate-2',
    },
    {
        id: 'pol-6',
        title: 'Hari Spesial',
        caption: 'Momen seru yang selalu dikenang bersama',
        date: '30/11/2026',
        imageUrl: '',
        tilt: 'rotate-1',
    },
];
// Bingkai "Lebih Banyak Kenangan" (12 bingkai, bisa diedit Creator)
const KENANGAN_TILTS = ['-rotate-2', 'rotate-2', '-rotate-1', 'rotate-2', '-rotate-2', 'rotate-1'];
const DEFAULT_KENANGAN = Array.from({ length: 12 }, (_, i) => ({
    id: `kenangan-${i + 1}`,
    title: `Kenangan #${i + 1}`,
    caption: 'Foto perjalanan kelas, 3–7 Juni',
    date: '3–7 Juni',
    imageUrl: '',
    tilt: KENANGAN_TILTS[i % KENANGAN_TILTS.length],
}));
