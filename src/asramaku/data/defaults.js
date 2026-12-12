export function getPastelAvatar(name) {
  const letter = (name || 'U').trim().charAt(0).toUpperCase();
  const colors = [
    ['%23f472b6', '%23c084fc'],
    ['%23fb7185', '%23f472b6'],
    ['%23a78bfa', '%2360a5fa'],
    ['%2334d399', '%232dd4bf'],
  ];
  const idx = letter.charCodeAt(0) % colors.length;
  const [c1, c2] = colors[idx];
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='${c1}'/%3E%3Cstop offset='100%25' stop-color='${c2}'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100' height='100' rx='24' fill='url(%23g)'/%3E%3Ctext x='50' y='64' font-family='sans-serif' font-size='46' font-weight='bold' fill='white' text-anchor='middle'%3E${encodeURIComponent(letter)}%3C/text%3E%3C/svg%3E`;
}

export const initialProfile = {
  nama: 'Ustadzah Dev',
  jabatan: 'Pengurus Utama Asrama',
  avatar: getPastelAvatar('Ustadzah'),
  kontak: '+62 812-3456-7890',
};

export const initialJadwal = [
  { id: 1, waktu: '04:00 - 05:00', nama: 'Bangun Tidur & Shalat Subuh Berjamaah', tempat: 'Mushola Utama', checked: true },
  { id: 2, waktu: '05:00 - 06:00', nama: "Setoran Hafalan & Muroja'ah Al-Qur'an", tempat: 'Halaman / Mushola', checked: true },
  { id: 3, waktu: '06:00 - 07:00', nama: 'Piket Kebersihan & Persiapan Sekolah', tempat: 'Area Kamar & Lingkungan', checked: false },
  { id: 4, waktu: '15:30 - 16:30', nama: 'Shalat Asar Berjamaah & Kajian Kitab', tempat: 'Mushola Utama', checked: false },
  { id: 5, waktu: '18:00 - 19:15', nama: 'Shalat Maghrib Berjamaah & Makan Malam', tempat: 'Mushola & Ruang Makan', checked: false },
  { id: 6, waktu: '19:15 - 20:30', nama: 'Shalat Isya Berjamaah & Belajar Mandiri', tempat: 'Ruang Belajar', checked: false },
  { id: 7, waktu: '21:30 - 04:00', nama: 'Istirahat Malam / Jam Malam', tempat: 'Kamar Masing-masing', checked: false },
];

export const initialSantri = [
  { id: 'S1', nama: 'Siti Aminah', kelas: 'Kelas 7', favorite: false },
  { id: 'S2', nama: 'Ruqayyah Mufidah', kelas: 'Kelas 8', favorite: false },
  { id: 'S3', nama: 'Aisyah Az-Zahra', kelas: 'Kelas 10', favorite: true },
  { id: 'S4', nama: 'Khadijah Maryam', kelas: 'Kelas 10', favorite: false },
  { id: 'S5', nama: 'Fatimah Az-Zahra', kelas: 'Kelas 11', favorite: true },
  { id: 'S6', nama: 'Nabila Putri', kelas: 'Kelas 11', favorite: false },
  { id: 'S7', nama: 'Siti Safiyah', kelas: 'Kelas 12', favorite: false },
  { id: 'S8', nama: 'Zahra Humaira', kelas: 'Kelas 12', favorite: false },
  { id: 'S9', nama: 'Suci Ramadhani', kelas: 'Pengabdian', favorite: true },
];

export const initialPiket = [
  { id: 1, area: 'Kamar Mandi Depan', petugas: 'Aisyah & Khadijah', detail: 'Sikat lantai, isi bak mandi, bersihkan cermin', status: 'Selesai' },
  { id: 2, area: 'Mushola Asrama', petugas: 'Fatimah & Nabila', detail: "Sapu, pel, rapikan sajadah dan al-qur'an", status: 'Selesai' },
  { id: 3, area: 'Dapur & Ruang Makan', petugas: 'Zahra & Safiyah', detail: 'Cuci piring, sapu dapur, buang sampah', status: 'Selesai' },
  { id: 4, area: 'Teras & Koridor', petugas: 'Aminah & Ruqayyah', detail: 'Sapu koridor utama dan rapikan rak sepatu', status: 'Belum' },
];

export const initialPengumuman = [
  {
    id: 1,
    judul: 'Kerja Bakti Akbar Persiapan Bulan Ramadhan',
    kategori: 'Kegiatan',
    tanggal: '18 Oktober 2026',
    isi: 'Diberitahukan kepada seluruh santriwati bahwa Hari Minggu pukul 07.30 WIB akan dilaksanakan kerja bakti pembersihan lingkungan asrama.',
  },
  {
    id: 2,
    judul: 'Pengingat Jam Buka & Tutup Gerbang Utama',
    kategori: 'Aturan',
    tanggal: '15 Oktober 2026',
    isi: 'Gerbang asrama akan dikunci tepat pukul 17.00 WIB. Bagi santriwati yang terlambat wajib melapor ke pengurus piket.',
  },
];

export const initialHukuman = [
  {
    id: 1,
    nama: 'Nabila Putri',
    pelanggaran: 'Terlambat shalat Subuh jamaah di Mushola (2x)',
    hukuman: 'Membaca Surat Yasin 1x setelah Maghrib & merapikan mukena mushola',
    status: 'Belum Selesai',
  },
  {
    id: 2,
    nama: 'Ruqayyah Mufidah',
    pelanggaran: 'Lupa melaksanakan piket teras koridor',
    hukuman: 'Membersihkan halaman depan dan koridor utama sore hari',
    status: 'Selesai',
  },
];

export const initialNotifikasi = [
  { id: 1, judul: 'Pengingat Piket Koridor', pesan: 'Waktu piket sore jam 16.30 WIB untuk area Koridor.', waktu: '10 min lalu' },
  { id: 2, judul: 'Waktu Shalat Maghrib', pesan: 'Bersiap menuju Mushola untuk Shalat Maghrib Berjamaah.', waktu: '1 jam lalu' },
];

export const RINGTONE_NAMES = {
  adzan: 'Adzan Suci (Klasik)',
  lonceng: 'Lonceng Asrama Pastel',
  murottal: 'Harmoni Murottal',
  alarm: 'Alarm Tegas & Jelas',
  custom: 'Audio Kustom (Upload)',
};

export function sortSantriData(list, sortMode = 'kelas_abjad') {
  const parseClassNum = (cls) => {
    if (!cls) return 99;
    const lower = cls.toLowerCase();
    if (lower.includes('pengabdian')) return 20;
    const m = cls.match(/\d+/);
    return m ? parseInt(m[0], 10) : 99;
  };

  return [...list].sort((a, b) => {
    const nameComp = (a.nama || '').localeCompare(b.nama || '', 'id', { sensitivity: 'base' });
    const classA = parseClassNum(a.kelas || a.kamar);
    const classB = parseClassNum(b.kelas || b.kamar);
    if (sortMode === 'abjad_kelas') {
      if (nameComp !== 0) return nameComp;
      return classA - classB;
    }
    if (classA !== classB) return classA - classB;
    return nameComp;
  });
}

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
}
