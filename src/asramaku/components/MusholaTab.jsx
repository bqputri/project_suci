import React, { useState } from 'react';
import { sortSantriData } from '../data/defaults';

export default function MusholaTab({
  santriList,
  selectedDate,
  onDateChange,
  musholaRecords,
  masbuqLogs,
  onCycleStatus,
  onMarkAllPresent,
  onToggleFavorite,
  onOpenSantriModal,
  onOpenMasbuqModal,
  onOpenMasbuqListModal,
}) {
  const [search, setSearch] = useState('');
  const [roomFilter, setRoomFilter] = useState('ALL');
  const [onlyFav, setOnlyFav] = useState(false);

  const sortedSantri = sortSantriData(santriList, 'kelas_abjad');
  const filteredSantri = sortedSantri.filter((s) => {
    const matchName = s.nama.toLowerCase().includes(search.toLowerCase());
    const santriKelas = s.kelas || s.kamar || '';
    const matchRoom = roomFilter === 'ALL' || santriKelas === roomFilter;
    const matchFav = !onlyFav || s.favorite;
    return matchName && matchRoom && matchFav;
  });

  const masbuqTodayCount = masbuqLogs.filter((l) => l.date === selectedDate).length;
  const prayers = ['subuh', 'maghrib', 'isya'];

  const renderStatusButton = (santriId, prayer, record) => {
    const status = record[prayer] || 'belum';
    let btnStyle = 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300';
    let label = 'Belum';

    if (status === 'hadir') {
      btnStyle = 'bg-emerald-500 text-white shadow-sm';
      label = 'Hadir';
    } else if (status === 'terlambat' || status.startsWith('telat_')) {
      btnStyle = 'bg-amber-500 text-white shadow-sm';
      const rak = record.telatRakaat?.[prayer] || (status.startsWith('telat_') ? status.split('_')[1] : '');
      label = rak ? `Telat ${rak}R` : 'Telat';
    } else if (status === 'uzur') {
      btnStyle = 'bg-sky-500 text-white shadow-sm';
      label = 'Uzur';
    } else if (status === 'alpha') {
      btnStyle = 'bg-rose-500 text-white shadow-sm';
      label = 'Alpha';
    }

    return (
      <td key={prayer} className="p-3 text-center">
        <button
          onClick={() => onCycleStatus(santriId, prayer)}
          className={`btn-bounce px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all ${btnStyle}`}
        >
          {label}
        </button>
      </td>
    );
  };

  return (
    <section className="space-y-6">
      <div className="glass-card p-6 rounded-3xl border border-white/80 dark:border-slate-700 shadow-md">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <i className="fa-solid fa-mosque text-purple-500" /> Presensi Kehadiran Mushola Per Santriwati
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Monitoring kehadiran shalat berjamaah (Subuh, Maghrib, Isya).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 glass-pill border border-white/80 dark:border-slate-700 px-3.5 py-2 rounded-2xl shadow-sm">
              <i className="fa-regular fa-calendar text-pink-500 text-xs" />
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Tanggal:</span>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => e.target.value && onDateChange(e.target.value)}
                className="bg-transparent text-xs font-bold text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer"
              />
            </div>
            <button
              onClick={onOpenSantriModal}
              className="btn-bounce px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-2xl text-xs font-bold shadow-md transition flex items-center gap-1.5"
            >
              <i className="fa-solid fa-user-plus text-xs" /> + Santri
            </button>
            <button
              onClick={onOpenMasbuqModal}
              className="btn-bounce px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-2xl text-xs font-bold shadow-md transition flex items-center gap-1.5"
            >
              <i className="fa-solid fa-clock-rotate-left" /> + Catat Telat Raka&apos;at
            </button>
            <button
              onClick={onMarkAllPresent}
              className="btn-bounce px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-2xl text-xs font-bold shadow-md transition flex items-center gap-1.5"
            >
              <i className="fa-solid fa-check-double" /> Tandai Subuh Hadir Semua
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 mb-4">
          <div className="relative w-full sm:w-64">
            <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-3 text-slate-400 text-xs" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari santriwati..."
              className="glass-input pl-9 pr-4 py-2 rounded-2xl text-xs w-full focus:outline-none"
            />
          </div>
          <select
            value={roomFilter}
            onChange={(e) => setRoomFilter(e.target.value)}
            className="glass-input px-4 py-2 rounded-2xl text-xs w-full sm:w-48 focus:outline-none"
          >
            <option value="ALL">🌸 Semua Kelas</option>
            <option value="Kelas 7">Kelas 7</option>
            <option value="Kelas 8">Kelas 8</option>
            <option value="Kelas 9">Kelas 9</option>
            <option value="Kelas 10">Kelas 10</option>
            <option value="Kelas 11">Kelas 11</option>
            <option value="Kelas 12">Kelas 12</option>
            <option value="Pengabdian">Pengabdian</option>
          </select>
          <button
            onClick={() => setOnlyFav((v) => !v)}
            className={`btn-bounce w-full sm:w-auto px-4 py-2 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 ${
              onlyFav
                ? 'bg-pink-500 text-white shadow-md'
                : 'glass-pill border border-pink-300 text-pink-600 dark:text-pink-300'
            }`}
          >
            <i className="fa-solid fa-star text-amber-400" /> Hanya Favorit
          </button>
        </div>

        <div className="mb-5 p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/50 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-amber-800 dark:text-amber-200 font-semibold">
            <i className="fa-solid fa-clock-rotate-left text-amber-500 text-sm" />
            <span>Santriwati Masbuq / Telat Raka&apos;at Tanggal Ini:</span>
            <span className="font-bold bg-amber-200 dark:bg-amber-900/80 px-2.5 py-0.5 rounded-full text-amber-900 dark:text-amber-100">
              {masbuqTodayCount} Santriwati
            </span>
          </div>
          <button
            onClick={onOpenMasbuqListModal}
            className="btn-bounce text-xs font-bold text-amber-700 dark:text-amber-300 hover:text-amber-800 flex items-center gap-1.5 glass-pill px-3 py-1 border border-amber-300/80"
          >
            <i className="fa-solid fa-clipboard-list" /> Lihat Catatan Masbuq →
          </button>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/80 dark:border-slate-700 bg-white/40 dark:bg-slate-800/40">
          <table className="w-full text-left text-sm">
            <thead className="bg-pink-50/60 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 text-xs uppercase tracking-wider border-b border-white/80 dark:border-slate-700">
              <tr>
                <th className="p-4 font-bold text-center">Favorit</th>
                <th className="p-4 font-bold">Nama Santriwati</th>
                <th className="p-3 text-center font-bold">Subuh</th>
                <th className="p-3 text-center font-bold">Maghrib</th>
                <th className="p-3 text-center font-bold">Isya</th>
                <th className="p-4 text-center font-bold">Kehadiran &amp; Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/60 dark:divide-slate-700/60">
              {filteredSantri.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400 font-medium">
                    Tidak ada data santriwati yang cocok dengan pencarian / filter.
                  </td>
                </tr>
              ) : (
                filteredSantri.map((santri) => {
                  const key = `${selectedDate}_${santri.id}`;
                  const record = musholaRecords[key] || { subuh: 'belum', maghrib: 'belum', isya: 'belum' };
                  const hadirCount = prayers.filter((p) => record[p] === 'hadir').length;
                  const percentage = Math.round((hadirCount / prayers.length) * 100);

                  return (
                    <tr
                      key={santri.id}
                      className="hover:bg-pink-50/30 dark:hover:bg-slate-700/30 transition border-b border-white/40 dark:border-slate-700/40"
                    >
                      <td className="p-4 text-center">
                        <button
                          onClick={() => onToggleFavorite(santri.id)}
                          className="text-amber-400 text-sm hover:scale-125 transition-transform"
                        >
                          <i className={`${santri.favorite ? 'fa-solid' : 'fa-regular'} fa-star`} />
                        </button>
                      </td>
                      <td className="p-4">
                        <span className="font-bold text-xs text-slate-800 dark:text-slate-100 block">{santri.nama}</span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold">
                          {santri.kelas || santri.kamar || '-'}
                        </span>
                      </td>
                      {prayers.map((p) => renderStatusButton(santri.id, p, record))}
                      <td className="p-4 text-center">
                        <span className="text-xs font-black text-purple-600 dark:text-purple-300 glass-pill px-2.5 py-1 rounded-full border border-purple-200 dark:border-purple-800">
                          {percentage}%
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
