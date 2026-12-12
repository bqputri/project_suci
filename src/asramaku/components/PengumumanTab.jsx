import React from 'react';

export default function PengumumanTab({ pengumumanList, onOpenPengumumanModal, onDeletePengumuman }) {
  return (
    <section className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <i className="fa-solid fa-bullhorn text-sky-500" /> Papan Pengumuman Asrama
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Informasi resmi dari pengurus &amp; pengasuh asrama.
          </p>
        </div>
        <button
          onClick={onOpenPengumumanModal}
          className="btn-bounce px-4 py-2.5 bg-gradient-to-r from-sky-400 to-blue-500 text-white rounded-2xl text-xs font-bold shadow-md flex items-center gap-2"
        >
          <i className="fa-solid fa-bullhorn" /> Buat Pengumuman
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {pengumumanList.length === 0 ? (
          <div className="col-span-2 glass-card p-8 text-center text-slate-400 font-medium rounded-3xl">
            Belum ada pengumuman yang diterbitkan.
          </div>
        ) : (
          pengumumanList.map((item) => {
            let catBadge = 'bg-pink-100 text-pink-800 dark:bg-pink-900/50 dark:text-pink-300 border-pink-300';
            if (item.kategori === 'Aturan') {
              catBadge = 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300 border-amber-300';
            } else if (item.kategori === 'Penting') {
              catBadge = 'bg-rose-100 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300 border-rose-300';
            }

            return (
              <div
                key={item.id}
                className="glass-card p-5 rounded-3xl border border-white/80 dark:border-slate-700 shadow-md space-y-3 relative group"
              >
                <div className="flex justify-between items-start gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${catBadge}`}>
                    {item.kategori}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-400 font-semibold">{item.tanggal}</span>
                    <button
                      onClick={() => onDeletePengumuman(item.id)}
                      className="text-slate-400 hover:text-rose-500 text-xs transition"
                      title="Hapus pengumuman"
                    >
                      <i className="fa-solid fa-trash-can" />
                    </button>
                  </div>
                </div>
                <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base">{item.judul}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.isi}</p>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
