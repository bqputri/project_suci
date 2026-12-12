import React from 'react';

export default function RekapChecklistTab({
  santriList,
  musholaRecords,
  selectedDate,
  piketList,
  hukumanList,
  checklistUsers,
  activeChecklistUserId,
  onSelectChecklistUser,
  onOpenAddChecklistUser,
  onOpenEditChecklistUser,
  jadwalList,
  onToggleJadwalCheck,
  onOpenAddJadwalModal,
  onOpenEditJadwalModal,
  onDeleteJadwal,
}) {
  // Compute Rekap Stats
  let totalChecks = 0;
  let totalHadir = 0;
  santriList.forEach((s) => {
    const rec = musholaRecords[`${selectedDate}_${s.id}`];
    if (rec) {
      ['subuh', 'maghrib', 'isya'].forEach((p) => {
        totalChecks++;
        if (rec[p] === 'hadir' || rec[p] === 'uzur') totalHadir++;
      });
    }
  });
  const musholaRate = totalChecks > 0 ? Math.round((totalHadir / totalChecks) * 100) : 100;
  const completedPiket = piketList.filter((p) => p.status === 'Selesai').length;
  const pendingPunishment = hukumanList.filter((h) => h.status === 'Belum Selesai').length;

  const activeUser = checklistUsers.find((u) => u.id === activeChecklistUserId) || checklistUsers[0] || { nama: 'Aku' };
  const completedJadwal = jadwalList.filter((j) => j.checked).length;
  const jadwalPercent = jadwalList.length > 0 ? Math.round((completedJadwal / jadwalList.length) * 100) : 0;

  return (
    <section className="space-y-6">
      {/* Rekap Evaluasi */}
      <div className="glass-card p-6 rounded-3xl border border-white/80 dark:border-slate-700 shadow-md space-y-6">
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <i className="fa-solid fa-chart-pie text-emerald-500" /> Rekap Kedisiplinan &amp; Evaluasi
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Panel pemantauan statistik menyeluruh untuk Pengurus Asrama.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-pill p-4 rounded-2xl border border-white/80 dark:border-slate-700 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-pink-100 dark:bg-pink-900/40 text-pink-500 flex items-center justify-center text-xl shrink-0">
              <i className="fa-solid fa-users" />
            </div>
            <div>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold block">Total Santriwati</span>
              <span className="text-lg font-extrabold text-slate-800 dark:text-slate-100">
                {santriList.length} Santriwati
              </span>
            </div>
          </div>

          <div className="glass-pill p-4 rounded-2xl border border-white/80 dark:border-slate-700 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-500 flex items-center justify-center text-xl shrink-0">
              <i className="fa-solid fa-mosque" />
            </div>
            <div>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold block">Presensi Mushola</span>
              <span className="text-lg font-extrabold text-slate-800 dark:text-slate-100">{musholaRate}%</span>
            </div>
          </div>

          <div className="glass-pill p-4 rounded-2xl border border-white/80 dark:border-slate-700 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-amber-500 flex items-center justify-center text-xl shrink-0">
              <i className="fa-solid fa-broom" />
            </div>
            <div>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold block">Piket Selesai</span>
              <span className="text-lg font-extrabold text-slate-800 dark:text-slate-100">
                {completedPiket} / {piketList.length}
              </span>
            </div>
          </div>

          <div className="glass-pill p-4 rounded-2xl border border-white/80 dark:border-slate-700 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-900/40 text-rose-500 flex items-center justify-center text-xl shrink-0">
              <i className="fa-solid fa-triangle-exclamation" />
            </div>
            <div>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold block">Pelanggaran Active</span>
              <span className="text-lg font-extrabold text-slate-800 dark:text-slate-100">
                {pendingPunishment} Santri
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Checklist Rutinitas Mandiri (Digabung ke Rekap) */}
      <div className="space-y-5">
        <div className="glass-card p-4 rounded-3xl border border-pink-200 dark:border-slate-700 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-gradient-to-r from-pink-50/70 via-purple-50/50 to-pink-50/70 dark:from-pink-950/20 dark:via-purple-950/20 dark:to-pink-950/20">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 shrink-0">
              <i className="fa-solid fa-users text-pink-500" /> Profil Pengguna:
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {checklistUsers.map((u) => {
                const isActive = u.id === activeChecklistUserId;
                return (
                  <div key={u.id} className="inline-flex items-center">
                    <button
                      onClick={() => onSelectChecklistUser(u.id)}
                      className={`btn-bounce px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                        isActive
                          ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-sm'
                          : 'glass-pill text-slate-700 dark:text-slate-300 border border-white/80 dark:border-slate-700'
                      }`}
                    >
                      <span>{u.nama}</span>
                      {isActive && (
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenEditChecklistUser(u);
                          }}
                          className="ml-1 opacity-80 hover:opacity-100"
                          title="Edit / Hapus Profil"
                        >
                          <i className="fa-solid fa-gear text-[10px]" />
                        </span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={onOpenAddChecklistUser}
              className="btn-bounce px-3 py-1.5 rounded-xl text-xs font-bold glass-pill border border-pink-300 dark:border-pink-700 text-pink-600 dark:text-pink-300 hover:bg-white/80 transition flex items-center gap-1.5"
            >
              <i className="fa-solid fa-user-plus text-[10px]" /> + Tambah Teman
            </button>
            <button
              onClick={onOpenAddJadwalModal}
              className="btn-bounce px-3.5 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-md shadow-pink-500/20 hover:opacity-95 transition flex items-center gap-1.5"
            >
              <i className="fa-solid fa-plus text-[10px]" /> + Tambah Kegiatan
            </button>
          </div>
        </div>

        <div className="glass-card p-5 rounded-3xl border border-white/80 dark:border-slate-700 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <span>📋 Checklist Rutinitas Mandiri</span>
              <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-300">
                {activeUser.nama}
              </span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Data checklist ini terisolasi per profil dan tidak akan mengubah checklist temanmu.
            </p>
          </div>
          <div className="flex items-center gap-3 glass-pill px-4 py-2 rounded-2xl border border-white/80 dark:border-slate-700 shadow-sm shrink-0">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Progres Mandiri:</span>
            <div className="w-28 bg-slate-200/80 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden border border-white/40">
              <div
                className="bg-gradient-to-r from-pink-400 to-purple-500 h-full transition-all duration-500"
                style={{ width: `${jadwalPercent}%` }}
              />
            </div>
            <span className="text-xs font-black text-pink-600 dark:text-pink-400">{jadwalPercent}%</span>
          </div>
        </div>

        <div className="grid gap-3">
          {jadwalList.map((item) => {
            const isWajib = item.wajib || (item.nama && item.nama.includes('Shalat'));
            return (
              <div
                key={item.id}
                className={`glass-pill p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border transition-all ${
                  item.checked
                    ? 'border-pink-300 dark:border-pink-900 bg-pink-50/40 dark:bg-pink-950/20'
                    : 'border-white/80 dark:border-slate-700 hover:bg-white/70 dark:hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => onToggleJadwalCheck(item.id)}
                    className={`btn-bounce w-6 h-6 rounded-xl flex items-center justify-center transition shrink-0 ${
                      item.checked
                        ? 'bg-gradient-to-tr from-pink-500 to-purple-500 text-white shadow-md shadow-pink-500/30'
                        : 'border-2 border-slate-300 dark:border-slate-600 hover:border-pink-400 bg-white/50 dark:bg-slate-700/50'
                    }`}
                  >
                    {item.checked && <i className="fa-solid fa-check text-xs" />}
                  </button>
                  <div>
                    <span
                      className={`text-xs font-bold ${
                        item.checked ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {item.nama}
                    </span>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] font-semibold text-purple-600 dark:text-purple-300">
                        <i className="fa-regular fa-clock mr-1" />
                        {item.waktu}
                      </span>
                      <span className="text-[10px] text-slate-400">•</span>
                      <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                        <i className="fa-solid fa-location-dot mr-1" />
                        {item.tempat}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-end sm:self-center">
                  {isWajib && (
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300 border border-pink-200 dark:border-pink-800">
                      Wajib Jamaah
                    </span>
                  )}
                  <button
                    onClick={() => onOpenEditJadwalModal(item)}
                    className="text-slate-400 hover:text-purple-500 text-xs p-1.5 rounded-lg transition"
                    title="Edit Kegiatan"
                  >
                    <i className="fa-solid fa-pen" />
                  </button>
                  <button
                    onClick={() => onDeleteJadwal(item.id)}
                    className="text-slate-400 hover:text-rose-500 text-xs p-1.5 rounded-lg transition"
                    title="Hapus Kegiatan"
                  >
                    <i className="fa-solid fa-trash-can" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
