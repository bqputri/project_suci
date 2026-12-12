import React from 'react';
import { RINGTONE_NAMES } from '../data/defaults';

export default function Header({
  activeTab,
  onSwitchTab,
  isDarkMode,
  onToggleDarkMode,
  adminProfile,
  onOpenProfileModal,
  canInstallPWA,
  onInstallPWA,
  isNotifOpen,
  onToggleNotif,
  notifikasiList,
  onOpenAddPengingat,
  onOpenEditPengingat,
  onDeleteNotif,
  onClearAllNotifs,
  onNotifClick,
  soundEnabled,
  onToggleSound,
  onOpenRingtoneModal,
  currentRingtone,
  clock,
  onLogout,
}) {
  const tabs = [
    { id: 'menu', label: 'Semua Fitur ✨', icon: 'fa-solid fa-table-cells-large', color: 'text-purple-500' },
    { id: 'santri', label: 'Data Santriwati', icon: 'fa-solid fa-users', color: 'text-pink-500' },
    { id: 'mushola', label: 'Presensi Mushola', icon: 'fa-solid fa-mosque', color: 'text-purple-500' },
    { id: 'piket', label: 'Piket Harian', icon: 'fa-solid fa-broom', color: 'text-amber-500' },
    { id: 'pengumuman', label: 'Pengumuman', icon: 'fa-solid fa-bullhorn', color: 'text-sky-500' },
    { id: 'kedisiplinan', label: 'Pelanggaran', icon: 'fa-solid fa-scale-balanced', color: 'text-rose-500' },
    { id: 'rekap', label: 'Rekap & Checklist', icon: 'fa-solid fa-chart-pie', color: 'text-emerald-500' },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 transition-all duration-300 backdrop-blur-xl border-b border-white/40 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo & Brand Name */}
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onSwitchTab('menu')}>
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-400 via-purple-300 to-indigo-300 flex items-center justify-center text-white shadow-lg shadow-pink-300/30 border border-white/60 transform rotate-3 hover:rotate-0 transition-transform">
                <span className="text-xl">🌸</span>
              </div>
              <div>
                <span className="text-xl font-cute font-bold bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 bg-clip-text text-transparent tracking-tight">
                  AsramaKu
                </span>
                <span className="text-[10px] block text-slate-500 dark:text-slate-400 font-medium tracking-wide">
                  Soft, Pastel &amp; Orderly 🌷
                </span>
              </div>
            </div>

            {/* Right Action Bar */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => onSwitchTab('menu')}
                title="Katalog Semua Fitur"
                className="btn-bounce px-3 py-2 rounded-2xl glass-pill hover:bg-white/80 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 shadow-sm border border-white/60 dark:border-slate-700 flex items-center gap-1.5 text-xs font-bold bg-white/40 dark:bg-slate-800/40"
              >
                <i className="fa-solid fa-table-cells-large text-pink-500" />
                <span className="hidden sm:inline">Semua Fitur</span>
              </button>

              {canInstallPWA && (
                <button
                  onClick={onInstallPWA}
                  title="Install Aplikasi AsramaKu"
                  className="btn-bounce px-3 py-2 rounded-2xl glass-pill bg-gradient-to-r from-pink-500/90 to-purple-500/90 text-white shadow-sm border border-pink-300 text-xs font-bold flex items-center gap-1.5 transition-all"
                >
                  <i className="fa-solid fa-cloud-arrow-down text-xs" />
                  <span className="hidden sm:inline">Install App</span>
                </button>
              )}

              <button
                onClick={onToggleDarkMode}
                title="Ganti Tema"
                className="btn-bounce p-2.5 rounded-2xl glass-pill hover:bg-white/80 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 shadow-sm border border-white/60 dark:border-slate-700"
              >
                <i className={`fa-solid ${isDarkMode ? 'fa-sun text-amber-400' : 'fa-moon text-purple-500'} text-base`} />
              </button>

              <div
                onClick={onToggleNotif}
                className="relative cursor-pointer p-2.5 rounded-2xl glass-pill hover:bg-white/80 dark:hover:bg-slate-700 transition text-slate-700 dark:text-slate-200 shadow-sm border border-white/60 dark:border-slate-700"
              >
                <i className="fa-regular fa-bell text-base text-pink-500" />
                {notifikasiList.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full animate-pulse ring-2 ring-white dark:ring-slate-900" />
                )}
              </div>

              <div
                onClick={onOpenProfileModal}
                className="glass-pill p-1.5 pr-3 rounded-2xl flex items-center gap-2.5 cursor-pointer hover:bg-white/90 dark:hover:bg-slate-700 transition shadow-sm border border-white/80 dark:border-slate-700"
              >
                <img
                  src={adminProfile.avatar}
                  alt="Avatar Pengurus"
                  className="w-8 h-8 rounded-xl object-cover ring-2 ring-pink-400/50"
                />
                <div className="text-left hidden sm:block">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block leading-tight">
                    {adminProfile.nama}
                  </span>
                  <span className="text-[10px] text-pink-600 dark:text-pink-400 font-semibold block leading-tight">
                    {adminProfile.jabatan}
                  </span>
                </div>
                <i className="fa-solid fa-chevron-down text-[10px] text-slate-400 ml-1" />
              </div>

              <button
                onClick={onLogout}
                title="Keluar / Ganti Nama"
                className="btn-bounce p-2.5 rounded-2xl glass-pill hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-500 hover:text-rose-500 shadow-sm border border-white/60 dark:border-slate-700"
              >
                <i className="fa-solid fa-right-from-bracket text-sm" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Notification Panel Dropdown */}
      {isNotifOpen && (
        <div className="fixed top-20 right-4 sm:right-8 w-80 sm:w-96 glass-card rounded-3xl shadow-2xl border border-white/80 dark:border-slate-700 z-50 p-5 transition-all duration-300">
          <div className="flex justify-between items-center mb-3 pb-2.5 border-b border-slate-200/50 dark:border-slate-700">
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm flex items-center gap-2">
              <i className="fa-solid fa-bell text-pink-500" /> Pengingat &amp; Notifikasi
            </h3>
            <div className="flex items-center gap-1.5">
              <button
                onClick={onOpenAddPengingat}
                className="text-[10px] font-bold px-2.5 py-1 rounded-xl bg-pink-500 text-white hover:bg-pink-600 transition"
              >
                + Pengingat
              </button>
              <button
                onClick={onToggleNotif}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 w-7 h-7 rounded-full flex items-center justify-center"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 mb-3 p-2.5 rounded-2xl glass-pill border border-white/70 dark:border-slate-700">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={soundEnabled}
                onChange={(e) => onToggleSound(e.target.checked)}
                className="rounded text-pink-500"
              />
              Suara Alarm
            </label>
            <button
              onClick={onOpenRingtoneModal}
              className="text-[11px] font-bold text-purple-600 dark:text-purple-300 hover:underline flex items-center gap-1"
            >
              <i className="fa-solid fa-music text-[10px]" />
              {RINGTONE_NAMES[currentRingtone] || 'Adzan Suci'}
            </button>
          </div>

          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {notifikasiList.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-6">Tidak ada pengingat aktif.</p>
            ) : (
              notifikasiList.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => onNotifClick(notif)}
                  className="p-3 rounded-2xl glass-pill hover:bg-white/90 dark:hover:bg-slate-700 transition border border-white/80 dark:border-slate-700 shadow-sm flex items-start gap-2.5 cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl bg-pink-100 dark:bg-pink-900/40 text-pink-500 flex items-center justify-center shrink-0 mt-0.5">
                    <i className="fa-solid fa-bell text-xs" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center gap-2">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">{notif.judul}</h4>
                      <span className="text-[9px] text-slate-400 font-medium shrink-0">{notif.waktu}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5 leading-snug">{notif.pesan}</p>
                  </div>
                  <div className="flex flex-col gap-1 shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenEditPengingat(notif);
                      }}
                      className="text-slate-400 hover:text-purple-500 text-[11px] p-1"
                      title="Edit"
                    >
                      <i className="fa-solid fa-pen" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteNotif(notif.id);
                      }}
                      className="text-slate-400 hover:text-rose-500 text-[11px] p-1"
                      title="Hapus"
                    >
                      <i className="fa-solid fa-trash-can" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {notifikasiList.length > 0 && (
            <button
              onClick={onClearAllNotifs}
              className="w-full mt-3 py-2 text-[11px] font-bold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition"
            >
              Bersihkan Semua Notifikasi
            </button>
          )}
        </div>
      )}

      {/* Welcome Banner + Desktop Tabs Wrapper rendered in Main */}
      <div className="asramaku-container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="glass-card rounded-3xl p-6 sm:p-7 mb-6 relative overflow-hidden border border-white/80 dark:border-slate-700/80 shadow-md">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-semibold text-pink-600 dark:text-pink-300 mb-2 border border-pink-200/50 dark:border-pink-800/50">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Mode Pengurus Asrama • React &amp; Cloud Sync
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
                Assalamu’alaikum, <span>{adminProfile.nama}</span>! 🌷
              </h1>
              <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-1.5 font-medium">
                Monitoring presensi, kebersihan, dan kedisiplinan santriwati hari ini.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="glass-pill px-5 py-3 rounded-2xl border border-white/80 dark:border-slate-700 text-center shadow-sm min-w-[150px]">
                <div className="text-2xl font-black tracking-wider text-slate-800 dark:text-slate-100 font-mono">
                  {clock.time}
                </div>
                <div className="text-[11px] text-purple-600 dark:text-purple-300 font-semibold mt-0.5">
                  {clock.date}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto space-x-2.5 pb-3 mb-6 no-scrollbar">
          {tabs.map((t) => {
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => onSwitchTab(t.id)}
                className={`tab-btn btn-bounce px-4 py-2.5 rounded-2xl text-xs sm:text-sm flex items-center gap-2 whitespace-nowrap transition-all ${
                  isActive
                    ? 'font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-md shadow-pink-500/20'
                    : 'font-semibold glass-pill text-slate-700 dark:text-slate-300 hover:bg-white/80'
                }`}
              >
                <i className={`${t.icon} ${isActive ? 'text-white' : t.color}`} />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
