"use strict";
const DEFAULT_SCHEDULE = {
    Senin: [
        { time: '07:00 - 07:45', subject: 'Upacara & Pembiasaan Kelas', teacher: 'Wali Kelas' },
        { time: '07:45 - 10:00', subject: 'Administrasi Sistem Jaringan', teacher: 'Guru Mapel' },
        { time: '10:15 - 12:00', subject: 'Keamanan Jaringan', teacher: 'Guru Mapel' },
        { time: '12:30 - 14:30', subject: 'Pemrograman Web & Perangkat Bergerak', teacher: 'Guru Mapel' },
    ],
    Selasa: [
        { time: '07:15 - 09:30', subject: 'Teknologi Layanan Jaringan', teacher: 'Guru Mapel' },
        { time: '09:45 - 12:00', subject: 'Administrasi Infrastruktur Jaringan', teacher: 'Guru Mapel' },
        { time: '12:30 - 14:30', subject: 'Produk Kreatif & Kewirausahaan', teacher: 'Guru Mapel' },
    ],
    Rabu: [
        { time: '07:15 - 09:30', subject: 'Keamanan Jaringan (Praktik)', teacher: 'Guru Mapel' },
        { time: '09:45 - 12:00', subject: 'Administrasi Sistem Jaringan (Praktik)', teacher: 'Guru Mapel' },
        { time: '12:30 - 14:15', subject: 'Bahasa Inggris', teacher: 'Guru Mapel' },
    ],
    Kamis: [
        { time: '07:15 - 09:30', subject: 'Administrasi Infrastruktur Jaringan (Praktik)', teacher: 'Guru Mapel' },
        { time: '09:45 - 12:00', subject: 'Teknologi Layanan Jaringan (Praktik)', teacher: 'Guru Mapel' },
        { time: '12:30 - 14:15', subject: 'Matematika', teacher: 'Guru Mapel' },
    ],
    Jumat: [
        { time: '07:00 - 08:00', subject: 'Jumat Bersih / Literasi Kelas', teacher: 'Wali Kelas' },
        { time: '08:00 - 10:00', subject: 'Projek Penguatan Profil Pelajar (P5)', teacher: 'Tim Fasilitator' },
        { time: '10:15 - 11:30', subject: 'Bahasa Indonesia & Evaluasi Mingguan', teacher: 'Guru Mapel' },
    ],
};
const DEFAULT_MBG_SCHEDULE = [
    {
        id: 'mbg-senin',
        day: 'Senin',
        time: '09:45 - 10:15 (Istirahat 1)',
        pic: 'Kelompok 1 (Seksi Kesehatan & Piket Senin)',
        location: 'Pos Distribusi MBG / Depan Ruang Kelas',
        note: 'Ambil box MBG sesuai jumlah siswa hadir, bagikan tertib & kumpulkan kembali wadah kosong setelah selesai.',
    },
    {
        id: 'mbg-selasa',
        day: 'Selasa',
        time: '09:30 - 09:45 (Istirahat 1)',
        pic: 'Kelompok 2 (Piket Selasa)',
        location: 'Pos Distribusi MBG / Depan Ruang Kelas',
        note: 'Cek kelengkapan paket MBG sebelum dibagikan ke teman sekelas.',
    },
    {
        id: 'mbg-rabu',
        day: 'Rabu',
        time: '09:30 - 09:45 (Istirahat 1)',
        pic: 'Kelompok 3 (Piket Rabu)',
        location: 'Pos Distribusi MBG / Depan Ruang Kelas',
        note: 'Pastikan wadah & sisa makanan dikembalikan rapi tepat waktu.',
    },
    {
        id: 'mbg-kamis',
        day: 'Kamis',
        time: '09:30 - 09:45 (Istirahat 1)',
        pic: 'Kelompok 4 (Piket Kamis)',
        location: 'Pos Distribusi MBG / Depan Ruang Kelas',
        note: 'Koordinasi dengan Sekretaris jika ada siswa izin/sakit.',
    },
    {
        id: 'mbg-jumat',
        day: 'Jumat',
        time: '10:00 - 10:15 (Istirahat)',
        pic: 'Kelompok 5 (Piket Jumat)',
        location: 'Pos Distribusi MBG / Depan Ruang Kelas',
        note: 'Ambil dan kembalikan kotak MBG sebelum jam pelajaran terakhir selesai.',
    },
];
