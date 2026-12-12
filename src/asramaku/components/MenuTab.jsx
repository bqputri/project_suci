import React, { useState } from 'react';

export default function MenuTab({
  onSwitchTab,
  onOpenProfileModal,
  onToggleDarkMode,
  onToggleNotif,
  onInstallPWA,
  onOpenSantriModal,
  onOpenPiketModal,
  onOpenPengumumanModal,
  onOpenHukumanModal,
}) {
  const [search, setSearch] = useState('');

  const groups = [
    {
      title: 'Aktivitas & Keagamaan',
      icon: 'fa-solid fa-star text-amber-400',
      items: [
        {
          title: 'Checklist Harian',
          badge: 'Di Rekap',
          badgeColor: 'bg-pink-50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-300',
          iconBg: 'bg-pink-100 dark:bg-pink-950/60 text-pink-600 dark:text-pink-400',
          hoverBorder: 'hover:border-pink-400 dark:hover:border-pink-500/50',
          icon: 'fa-regular fa-calendar-check',
          desc: 'Pantau & centang rutinitas harian dari shalat tahajjud, mengaji, hingga istirahat.',
          keywords: 'checklist rutinitas harian jadwal kegiatan ibadah santri mandiri rekap',
          onClick: () => onSwitchTab('rekap'),
        },
        {
          title: 'Presensi Mushola',
          badge: '5 Waktu',
          badgeColor: 'bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300',
          iconBg: 'bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400',
          hoverBorder: 'hover:border-purple-400 dark:hover:border-purple-500/50',
          icon: 'fa-solid fa-mosque',
          desc: "Absensi jamaah 5 waktu dengan status Hadir, Masbuq, Sakit, atau Udzur Syar'i (Haid).",
          keywords: 'presensi mushola shalat berjamaah subuh dzuhur ashar maghrib isya udzur haid masbuq',
          onClick: () => onSwitchTab('mushola'),
        },
      ],
    },
    {
      title: 'Manajemen Santri & Asrama',
      icon: 'fa-solid fa-users text-pink-500',
      items: [
        {
          title: 'Data Santriwati',
          badge: 'Database',
          badgeColor: 'bg-pink-50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-300',
          iconBg: 'bg-pink-100 dark:bg-pink-950/60 text-pink-600 dark:text-pink-400',
          hoverBorder: 'hover:border-pink-400 dark:hover:border-pink-500/50',
          icon: 'fa-solid fa-users',
          desc: 'Daftar santri, pembagian kelas, favorit, dan pengelolaan data santriwati.',
          keywords: 'data santriwati santri kamar kelas biodata',
          onClick: () => onSwitchTab('santri'),
        },
        {
          title: 'Piket Harian',
          badge: 'Kebersihan',
          badgeColor: 'bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-300',
          iconBg: 'bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400',
          hoverBorder: 'hover:border-amber-400 dark:hover:border-amber-500/50',
          icon: 'fa-solid fa-broom',
          desc: 'Jadwal pembagian tugas piket kebersihan area asrama & checklist pengerjaan.',
          keywords: 'piket harian kebersihan asrama kamar dapur koridor tugas',
          onClick: () => onSwitchTab('piket'),
        },
        {
          title: 'Kedisiplinan & Takzir',
          badge: 'Disiplin',
          badgeColor: 'bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-300',
          iconBg: 'bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400',
          hoverBorder: 'hover:border-rose-400 dark:hover:border-rose-500/50',
          icon: 'fa-solid fa-scale-balanced',
          desc: 'Pencatatan pelanggaran tata tertib dan status penyelesaian tugas edukatif/takzir.',
          keywords: 'pelanggaran kedisiplinan poin hukuman takzir konsekuensi santri tata tertib',
          onClick: () => onSwitchTab('kedisiplinan'),
        },
        {
          title: 'Papan Pengumuman',
          badge: 'Informasi',
          badgeColor: 'bg-sky-50 dark:bg-sky-900/30 text-sky-600 dark:text-sky-300',
          iconBg: 'bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400',
          hoverBorder: 'hover:border-sky-400 dark:hover:border-sky-500/50',
          icon: 'fa-solid fa-bullhorn',
          desc: 'Papan edaran digital untuk agenda asrama, kajian rutin & maklumat pengasuh.',
          keywords: 'pengumuman mading informasi berita agenda kegiatan edaran',
          onClick: () => onSwitchTab('pengumuman'),
        },
      ],
    },
    {
      title: 'Analisis & Pengaturan',
      icon: 'fa-solid fa-chart-simple text-emerald-500',
      items: [
        {
          title: 'Rekap & Checklist',
          badge: 'Statistik',
          badgeColor: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-300',
          iconBg: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400',
          hoverBorder: 'hover:border-emerald-400 dark:hover:border-emerald-500/50',
          icon: 'fa-solid fa-chart-pie',
          desc: 'Laporan statistik asrama lengkap beserta checklist rutinitas harian mandiri.',
          keywords: 'rekap evaluasi statistik laporan kehadiran grafik persentase checklist',
          onClick: () => onSwitchTab('rekap'),
        },
        {
          title: 'Profil & Upload Foto',
          badge: 'Foto 📸',
          badgeColor: 'bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300',
          iconBg: 'bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400',
          hoverBorder: 'hover:border-purple-400 dark:hover:border-purple-500/50',
          icon: 'fa-solid fa-user-gear',
          desc: 'Ubah nama, jabatan, kontak & upload foto profil dengan fitur drag & drop kompresi otomatis.',
          keywords: 'profil pengurus upload foto drag drop kompresi gambar avatar identitas whatsapp',
          onClick: onOpenProfileModal,
        },
        {
          title: 'Ganti Tema Tampilan',
          badge: 'Tema',
          badgeColor: 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300',
          iconBg: 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400',
          hoverBorder: 'hover:border-indigo-400 dark:hover:border-indigo-500/50',
          icon: 'fa-solid fa-moon',
          desc: 'Beralih antara tema Soft Pastel Light yang cerah atau Dark Glass yang nyaman di mata.',
          keywords: 'tema warna dark mode light mode mode gelap terang tampilan',
          onClick: onToggleDarkMode,
        },
        {
          title: 'Panel Notifikasi',
          badge: 'Alert',
          badgeColor: 'bg-pink-50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-300',
          iconBg: 'bg-pink-100 dark:bg-pink-950/60 text-pink-600 dark:text-pink-400',
          hoverBorder: 'hover:border-pink-400 dark:hover:border-pink-500/50',
          icon: 'fa-solid fa-bell',
          desc: 'Pantau peringatan langsung jadwal shalat, pengingat kustom & nada dering.',
          keywords: 'notifikasi pengingat bell pesan peringatan jadwal alarm',
          onClick: onToggleNotif,
        },
      ],
    },
    {
      title: 'Aplikasi & Offline',
      icon: 'fa-solid fa-link text-indigo-500',
      items: [
        {
          title: 'Install Aplikasi (PWA)',
          badge: 'Offline',
          badgeColor: 'bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-300',
          iconBg: 'bg-teal-100 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400',
          hoverBorder: 'hover:border-teal-400 dark:hover:border-teal-500/50',
          icon: 'fa-solid fa-mobile-screen-button',
          desc: 'Pasang di homescreen HP atau desktop, tetap dapat diakses saat internet offline.',
          keywords: 'install pwa aplikasi hp android ios offline unduh',
          onClick: onInstallPWA,
        },
      ],
    },
  ];

  const q = search.toLowerCase().trim();

  return (
    <section className="space-y-6">
      <div className="glass-card rounded-3xl w-full p-5 sm:p-7 shadow-md border border-white/80 dark:border-slate-700 flex flex-col">
        <div className="flex justify-between items-start mb-4 pb-3 border-b border-slate-200/60 dark:border-slate-700/80">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-500 via-pink-500 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-pink-500/20">
              <i className="fa-solid fa-table-cells-large text-lg" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 dark:text-slate-100 text-base sm:text-lg flex items-center gap-2">
                Semua Fitur AsramaKu
                <span className="text-[10px] bg-pink-100 dark:bg-pink-950/80 text-pink-600 dark:text-pink-400 font-bold px-2 py-0.5 rounded-full border border-pink-200 dark:border-pink-800">
                  Lengkap
                </span>
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                Navigasi lengkap &amp; akses cepat ke seluruh layanan dan modul sistem asrama.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <div className="relative">
            <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari fitur (misal: mushola, upload foto, piket, santri, pelanggaran)..."
              className="w-full glass-input pl-9 pr-3.5 py-2.5 rounded-2xl text-xs focus:outline-none placeholder:text-slate-400"
            />
          </div>
        </div>

        <div className="space-y-4">
          {groups.map((group) => {
            const visibleItems = group.items.filter(
              (item) =>
                !q ||
                item.title.toLowerCase().includes(q) ||
                item.desc.toLowerCase().includes(q) ||
                item.keywords.includes(q)
            );
            if (visibleItems.length === 0) return null;
            return (
              <div key={group.title}>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 flex items-center gap-1.5">
                  <i className={`${group.icon} text-[10px]`} /> {group.title}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {visibleItems.map((item) => (
                    <div
                      key={item.title}
                      onClick={item.onClick}
                      className={`glass-card p-3.5 rounded-2xl border border-white/70 dark:border-slate-800 ${item.hoverBorder} cursor-pointer transition-all hover:scale-[1.01] hover:shadow-md group flex items-start gap-3`}
                    >
                      <div className={`w-10 h-10 rounded-xl ${item.iconBg} flex items-center justify-center text-base shrink-0 group-hover:scale-110 transition-transform`}>
                        <i className={item.icon} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h5 className="text-xs font-bold text-slate-800 dark:text-slate-100 transition-colors">
                            {item.title}
                          </h5>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-bold shrink-0 ${item.badgeColor}`}>
                            {item.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-4 mt-4 border-t border-slate-200/60 dark:border-slate-700/80 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Aksi Cepat:</span>
          <div className="flex flex-wrap items-center gap-1.5">
            <button onClick={onOpenSantriModal} className="px-2.5 py-1 text-[11px] font-bold text-pink-600 dark:text-pink-300 glass-pill hover:bg-pink-50 dark:hover:bg-pink-950/50 rounded-xl border border-pink-200 dark:border-pink-800/60 transition">
              + Santri
            </button>
            <button onClick={onOpenPiketModal} className="px-2.5 py-1 text-[11px] font-bold text-amber-600 dark:text-amber-300 glass-pill hover:bg-amber-50 dark:hover:bg-amber-950/50 rounded-xl border border-amber-200 dark:border-amber-800/60 transition">
              + Piket
            </button>
            <button onClick={onOpenPengumumanModal} className="px-2.5 py-1 text-[11px] font-bold text-sky-600 dark:text-sky-300 glass-pill hover:bg-sky-50 dark:hover:bg-sky-950/50 rounded-xl border border-sky-200 dark:border-sky-800/60 transition">
              + Pengumuman
            </button>
            <button onClick={onOpenHukumanModal} className="px-2.5 py-1 text-[11px] font-bold text-rose-600 dark:text-rose-300 glass-pill hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-xl border border-rose-200 dark:border-rose-800/60 transition">
              + Pelanggaran
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
