import React, { useState } from 'react';

export default function AuthScreen({ onLogin }) {
  const [nama, setNama] = useState('');
  const [role, setRole] = useState('Santriwati');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nama.trim()) return;
    onLogin(nama.trim(), role);
    setNama('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xl flex items-center justify-center p-4 transition-all duration-300">
      <div className="glass-card rounded-[2.5rem] max-w-md w-full p-6 sm:p-8 shadow-2xl border border-white/80 dark:border-slate-700 relative overflow-hidden bg-white/95 dark:bg-slate-900/95">
        <div className="absolute -top-16 -right-16 w-40 h-40 bg-pink-400/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-40 h-40 bg-purple-400/20 rounded-full blur-2xl pointer-events-none" />

        <div className="text-center mb-6 relative z-10">
          <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-pink-400 to-purple-500 text-white flex items-center justify-center text-3xl shadow-lg shadow-pink-500/25 mb-3">
            🌸
          </div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight">AsramaKu</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
            Cukup ketik nama Anda untuk langsung masuk — tanpa email &amp; tanpa kata sandi.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          <div>
            <label htmlFor="loginNama" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
              <i className="fa-regular fa-user text-pink-500" /> Nama Lengkap / Panggilan
            </label>
            <input
              type="text"
              id="loginNama"
              required
              autoFocus
              autoComplete="name"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Contoh: Suci Ramadhani"
              className="w-full glass-input px-4 py-3.5 rounded-2xl text-sm font-medium focus:outline-none border border-pink-200 dark:border-slate-700"
            />
          </div>

          <div>
            <label htmlFor="loginRole" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
              <i className="fa-solid fa-sparkles text-purple-500" /> Masuk Sebagai
            </label>
            <select
              id="loginRole"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full glass-input px-4 py-3 rounded-2xl text-xs font-semibold focus:outline-none border border-pink-200 dark:border-slate-700"
            >
              <option value="Santriwati">Santriwati</option>
              <option value="Pengurus Asrama">Pengurus Asrama</option>
              <option value="Pengabdian">Pengabdian</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn-bounce w-full py-3.5 rounded-2xl font-black text-sm text-white bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 shadow-lg shadow-pink-500/25 transition-all"
          >
            Masuk ke AsramaKu ✨
          </button>
        </form>

        <p className="text-[10px] text-center text-slate-400 mt-5 flex items-center justify-center gap-1 relative z-10">
          <i className="fa-solid fa-shield-halved text-[9px] text-emerald-500" /> Checklist pribadi otomatis tersimpan sesuai nama Anda.
        </p>
      </div>
    </div>
  );
}
