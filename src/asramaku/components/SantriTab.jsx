import React, { useState } from 'react';
import { sortSantriData } from '../data/defaults';

export default function SantriTab({
  santriList,
  onToggleFavorite,
  onDeleteSantri,
  onOpenSantriModal,
}) {
  const [sortMode, setSortMode] = useState('kelas_abjad');
  const sortedList = sortSantriData(santriList, sortMode);

  return (
    <section className="space-y-6">
      <div className="glass-card p-6 rounded-3xl border border-white/80 dark:border-slate-700 shadow-md">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <i className="fa-solid fa-users text-pink-500" /> Data Santriwati &amp; Kamar
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Kelola data santriwati yang dapat diurutkan berdasarkan kelas &amp; abjad.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value)}
              className="glass-input px-3 py-2.5 rounded-2xl text-xs font-bold focus:outline-none cursor-pointer"
            >
              <option value="kelas_abjad">📚 Urut: Kelas → Abjad</option>
              <option value="abjad_kelas">🔤 Urut: Abjad (A-Z)</option>
            </select>
            <button
              onClick={onOpenSantriModal}
              className="btn-bounce px-4 py-2.5 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-2xl text-xs font-bold shadow-md shadow-pink-500/20 flex items-center gap-2"
            >
              <i className="fa-solid fa-user-plus" /> Tambah Santriwati Baru
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/80 dark:border-slate-700 bg-white/40 dark:bg-slate-800/40">
          <table className="w-full text-left text-sm">
            <thead className="bg-pink-50/60 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 text-xs uppercase tracking-wider border-b border-white/80 dark:border-slate-700">
              <tr>
                <th className="p-4 font-bold">ID</th>
                <th className="p-4 font-bold">Nama Santriwati</th>
                <th className="p-4 font-bold">Kelas</th>
                <th className="p-4 text-right font-bold">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/60 dark:divide-slate-700/60">
              {sortedList.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-400 font-medium">
                    Belum ada data santriwati. Klik &quot;+ Tambah Santriwati Baru&quot; untuk memasukkan data.
                  </td>
                </tr>
              ) : (
                sortedList.map((santri) => (
                  <tr
                    key={santri.id}
                    className="hover:bg-pink-50/30 dark:hover:bg-slate-700/30 transition border-b border-white/40 dark:border-slate-700/40"
                  >
                    <td className="p-4 font-bold text-xs text-pink-600 dark:text-pink-400">{santri.id}</td>
                    <td className="p-4 font-bold text-xs text-slate-800 dark:text-slate-100 flex items-center gap-2">
                      <button
                        onClick={() => onToggleFavorite(santri.id)}
                        className="text-amber-400 text-sm hover:scale-125 transition-transform"
                      >
                        <i className={`${santri.favorite ? 'fa-solid' : 'fa-regular'} fa-star`} />
                      </button>
                      <span>{santri.nama}</span>
                    </td>
                    <td className="p-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {santri.kelas || santri.kamar || '-'}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => onDeleteSantri(santri.id)}
                        className="btn-bounce px-2.5 py-1.5 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                      >
                        <i className="fa-solid fa-trash-can mr-1" /> Hapus
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
