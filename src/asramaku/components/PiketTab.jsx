import React from 'react';

export default function PiketTab({
  piketList,
  onOpenPiketModal,
  onOpenEditPiketModal,
  onTogglePiketStatus,
  onDeletePiket,
  onHukumPiket,
}) {
  return (
    <section className="space-y-6">
      <div className="glass-card p-6 rounded-3xl border border-white/80 dark:border-slate-700 shadow-md">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <i className="fa-solid fa-broom text-amber-500" /> Pembagian Tugas Piket Harian
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Monitoring pengerjaan piket harian santriwati.
            </p>
          </div>
          <button
            onClick={onOpenPiketModal}
            className="btn-bounce px-4 py-2.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-2xl text-xs font-bold shadow-md flex items-center gap-2"
          >
            <i className="fa-solid fa-plus" /> Tambah Tugas Piket
          </button>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/80 dark:border-slate-700 bg-white/40 dark:bg-slate-800/40">
          <table className="w-full text-left text-sm">
            <thead className="bg-amber-50/60 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 text-xs uppercase tracking-wider border-b border-white/80 dark:border-slate-700">
              <tr>
                <th className="p-4 font-bold">Area Piket</th>
                <th className="p-4 font-bold">Petugas (Santriwati)</th>
                <th className="p-4 font-bold">Detail Tugas</th>
                <th className="p-4 font-bold">Status</th>
                <th className="p-4 text-right font-bold">Aksi / Sanksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/60 dark:divide-slate-700/60">
              {piketList.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-400 font-medium">
                    Belum ada tugas piket. Klik &quot;+ Tambah Tugas Piket&quot;.
                  </td>
                </tr>
              ) : (
                piketList.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-pink-50/30 dark:hover:bg-slate-700/30 transition border-b border-white/40 dark:border-slate-700/40"
                  >
                    <td className="p-4 font-bold text-xs text-slate-800 dark:text-slate-100">{item.area}</td>
                    <td className="p-4 text-xs text-slate-700 dark:text-slate-300 font-semibold">{item.petugas}</td>
                    <td className="p-4 text-xs text-slate-600 dark:text-slate-400">{item.detail}</td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          item.status === 'Selesai'
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-300'
                            : 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300 border border-amber-300'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="p-4 text-right flex items-center justify-end gap-1.5 flex-wrap">
                      <button
                        onClick={() => onTogglePiketStatus(item.id)}
                        className={`btn-bounce px-2.5 py-1.5 rounded-xl text-xs font-bold text-white transition ${
                          item.status === 'Selesai'
                            ? 'bg-slate-400 hover:bg-slate-500'
                            : 'bg-gradient-to-r from-pink-500 to-purple-500'
                        }`}
                      >
                        {item.status === 'Selesai' ? 'Batalkan' : 'Selesai'}
                      </button>
                      <button
                        onClick={() => onOpenEditPiketModal(item)}
                        title="Edit Tugas Piket"
                        className="btn-bounce px-2.5 py-1.5 glass-pill hover:bg-white text-purple-600 dark:text-purple-300 rounded-xl text-xs font-bold border border-purple-200 dark:border-purple-800 transition"
                      >
                        <i className="fa-solid fa-pen" />
                      </button>
                      <button
                        onClick={() => onDeletePiket(item.id)}
                        title="Hapus Tugas Piket"
                        className="btn-bounce px-2.5 py-1.5 glass-pill hover:bg-rose-50 text-rose-500 rounded-xl text-xs font-bold border border-rose-200 dark:border-rose-800 transition"
                      >
                        <i className="fa-solid fa-trash-can" />
                      </button>
                      {item.status !== 'Selesai' && (
                        <button
                          onClick={() => onHukumPiket(item.petugas, item.area)}
                          title="Catat Pelanggaran Piket"
                          className="btn-bounce px-2.5 py-1.5 bg-rose-500 hover:bg-rose-600 text-white rounded-xl text-xs font-bold transition shadow-sm"
                        >
                          <i className="fa-solid fa-gavel mr-1" /> Sanksi
                        </button>
                      )}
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
