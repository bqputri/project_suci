import React, { useState, useEffect } from 'react';
import { RINGTONE_NAMES } from '../data/defaults';
import { playNotificationRingtone, stopActiveRingtone } from '../utils/audio';

function ModalWrapper({ isOpen, onClose, title, icon, children }) {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="glass-card rounded-3xl max-w-md w-full p-6 shadow-2xl border border-white/80 dark:border-slate-700 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base flex items-center gap-2">
            {icon && <i className={icon} />} {title}
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100/50"
          >
            <i className="fa-solid fa-xmark text-lg" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function SantriModal({ isOpen, onClose, onSave }) {
  const [nama, setNama] = useState('');
  const [kelas, setKelas] = useState('Kelas 10');

  useEffect(() => {
    if (isOpen) {
      setNama('');
      setKelas('Kelas 10');
    }
  }, [isOpen]);

  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Tambah Santriwati Baru" icon="fa-solid fa-user-plus text-pink-500">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!nama.trim()) return;
          onSave({ nama: nama.trim(), kelas });
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Lengkap Santriwati</label>
          <input
            type="text"
            required
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Contoh: Maryam Al-Batuul"
            className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Pilih Kelas</label>
          <select
            value={kelas}
            onChange={(e) => setKelas(e.target.value)}
            className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
          >
            {['Kelas 7', 'Kelas 8', 'Kelas 9', 'Kelas 10', 'Kelas 11', 'Kelas 12', 'Pengabdian'].map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 glass-pill hover:bg-white/80 rounded-2xl">
            Batal
          </button>
          <button type="submit" className="btn-bounce px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl shadow-md">
            Simpan Data Santri
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}

export function PiketModal({ isOpen, onClose, editingItem, onSave }) {
  const [area, setArea] = useState('');
  const [petugas, setPetugas] = useState('');
  const [detail, setDetail] = useState('');

  useEffect(() => {
    if (isOpen) {
      setArea(editingItem?.area || '');
      setPetugas(editingItem?.petugas || '');
      setDetail(editingItem?.detail || '');
    }
  }, [isOpen, editingItem]);

  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={onClose}
      title={editingItem ? 'Edit Tugas Piket' : 'Tambah Tugas Piket Baru'}
      icon="fa-solid fa-broom text-amber-500"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave({ id: editingItem?.id, area: area.trim(), petugas: petugas.trim(), detail: detail.trim() });
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Area Piket</label>
          <input
            type="text"
            required
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="Contoh: Teras & Koridor Depan"
            className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Petugas Piket</label>
          <input
            type="text"
            required
            value={petugas}
            onChange={(e) => setPetugas(e.target.value)}
            placeholder="Contoh: Fatimah & Nabila"
            className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Detail Rincian Tugas</label>
          <textarea
            rows={2}
            required
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            placeholder="Contoh: Menyapu, mengepel, dan merapikan rak sepatu."
            className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 glass-pill hover:bg-white/80 rounded-2xl">
            Batal
          </button>
          <button type="submit" className="btn-bounce px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl shadow-md">
            Simpan Piket
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}

export function PengumumanModal({ isOpen, onClose, onSave }) {
  const [judul, setJudul] = useState('');
  const [kategori, setKategori] = useState('Kegiatan');
  const [isi, setIsi] = useState('');

  useEffect(() => {
    if (isOpen) {
      setJudul('');
      setKategori('Kegiatan');
      setIsi('');
    }
  }, [isOpen]);

  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Buat Pengumuman Baru" icon="fa-solid fa-bullhorn text-sky-500">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave({ judul: judul.trim(), kategori, isi: isi.trim() });
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Judul Pengumuman</label>
          <input
            type="text"
            required
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            placeholder="Contoh: Kajian Rutin Malam Jumat"
            className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Kategori / Label</label>
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
          >
            <option value="Kegiatan">Kegiatan Asrama</option>
            <option value="Aturan">Peraturan / Himbauan</option>
            <option value="Penting">Penting / Mendesak</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Isi Pengumuman</label>
          <textarea
            rows={3}
            required
            value={isi}
            onChange={(e) => setIsi(e.target.value)}
            placeholder="Tuliskan detail pengumuman..."
            className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 glass-pill hover:bg-white/80 rounded-2xl">
            Batal
          </button>
          <button type="submit" className="btn-bounce px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-blue-500 rounded-2xl shadow-md">
            Terbitkan
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}

export function HukumanModal({ isOpen, onClose, editingItem, prefill, onSave }) {
  const [nama, setNama] = useState('');
  const [pelanggaran, setPelanggaran] = useState('');
  const [hukuman, setHukuman] = useState('');

  useEffect(() => {
    if (isOpen) {
      setNama(editingItem?.nama || prefill?.nama || '');
      setPelanggaran(editingItem?.pelanggaran || prefill?.pelanggaran || '');
      setHukuman(editingItem?.hukuman || prefill?.hukuman || '');
    }
  }, [isOpen, editingItem, prefill]);

  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={onClose}
      title={editingItem ? 'Edit Catatan Pelanggaran' : 'Catat Pelanggaran Santriwati'}
      icon="fa-solid fa-scale-balanced text-rose-500"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave({ id: editingItem?.id, nama: nama.trim(), pelanggaran: pelanggaran.trim(), hukuman: hukuman.trim() });
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Santriwati</label>
          <input
            type="text"
            required
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Contoh: Nabila Putri"
            className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Jenis Pelanggaran</label>
          <input
            type="text"
            required
            value={pelanggaran}
            onChange={(e) => setPelanggaran(e.target.value)}
            placeholder="Contoh: Terlambat mengikuti shalat berjamaah"
            className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Bentuk Hukuman / Konsekuensi</label>
          <textarea
            rows={2}
            required
            value={hukuman}
            onChange={(e) => setHukuman(e.target.value)}
            placeholder="Contoh: Membaca Al-Qur'an Surat Al-Mulk & merapikan mushola."
            className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 glass-pill hover:bg-white/80 rounded-2xl">
            Batal
          </button>
          <button type="submit" className="btn-bounce px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-rose-500 to-red-600 rounded-2xl shadow-md">
            Simpan Catatan
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}

export function JadwalModal({ isOpen, onClose, editingItem, onSave }) {
  const [nama, setNama] = useState('');
  const [waktu, setWaktu] = useState('');
  const [tempat, setTempat] = useState('');
  const [wajib, setWajib] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setNama(editingItem?.nama || '');
      setWaktu(editingItem?.waktu || '');
      setTempat(editingItem?.tempat || '');
      setWajib(!!(editingItem?.wajib || editingItem?.nama?.includes('Shalat')));
    }
  }, [isOpen, editingItem]);

  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={onClose}
      title={editingItem ? 'Edit Kegiatan Checklist' : 'Tambah Kegiatan Checklist Baru'}
      icon="fa-solid fa-calendar-plus text-pink-500"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave({ id: editingItem?.id, nama: nama.trim(), waktu: waktu.trim(), tempat: tempat.trim(), wajib });
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Kegiatan / Rutinitas</label>
          <input
            type="text"
            required
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Contoh: Shalat Tahajjud & Muroja'ah"
            className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Waktu Pelaksanaan</label>
            <input
              type="text"
              required
              value={waktu}
              onChange={(e) => setWaktu(e.target.value)}
              placeholder="03:30 - 04:30"
              className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Tempat / Lokasi</label>
            <input
              type="text"
              required
              value={tempat}
              onChange={(e) => setTempat(e.target.value)}
              placeholder="Kamar / Mushola"
              className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
            />
          </div>
        </div>
        <div className="flex items-center gap-2 pt-1">
          <input
            type="checkbox"
            id="jadwalWajibCheckbox"
            checked={wajib}
            onChange={(e) => setWajib(e.target.checked)}
            className="w-4 h-4 rounded text-pink-500"
          />
          <label htmlFor="jadwalWajibCheckbox" className="text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
            Tandai sebagai kegiatan Wajib Jamaah
          </label>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 glass-pill hover:bg-white/80 rounded-2xl">
            Batal
          </button>
          <button type="submit" className="btn-bounce px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl shadow-md">
            Simpan Kegiatan
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}

export function ChecklistUserModal({ isOpen, onClose, editingUser, canDelete, onSave, onDelete }) {
  const [nama, setNama] = useState('');

  useEffect(() => {
    if (isOpen) {
      setNama(editingUser?.nama || '');
    }
  }, [isOpen, editingUser]);

  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={onClose}
      title={editingUser ? 'Edit Profil Checklist' : 'Tambah Profil Teman'}
      icon="fa-solid fa-user-plus text-pink-500"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!nama.trim()) return;
          onSave({ id: editingUser?.id, nama: nama.trim() });
        }}
        className="space-y-4"
      >
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {editingUser
            ? 'Ubah nama tampilan profil checklist ini.'
            : 'Buat profil checklist terpisah agar teman bisa mencentang kegiatannya sendiri tanpa mengganggu milikmu.'}
        </p>
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Pengguna / Teman</label>
          <input
            type="text"
            required
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Contoh: Aisyah atau Fatimah"
            className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
          />
        </div>
        <div className="flex justify-between items-center pt-2">
          {editingUser && canDelete ? (
            <button
              type="button"
              onClick={() => onDelete(editingUser.id)}
              className="px-3.5 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-2xl transition flex items-center gap-1.5"
            >
              <i className="fa-solid fa-trash-can" /> Hapus Profil
            </button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 glass-pill hover:bg-white/80 rounded-2xl">
              Batal
            </button>
            <button type="submit" className="btn-bounce px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl shadow-md">
              Simpan Profil
            </button>
          </div>
        </div>
      </form>
    </ModalWrapper>
  );
}

export function PengingatModal({ isOpen, onClose, editingItem, onSave, volume, customAudioData }) {
  const [judul, setJudul] = useState('');
  const [pesan, setPesan] = useState('');
  const [jam, setJam] = useState('18:00');
  const [kategori, setKategori] = useState('mushola');
  const [ringtone, setRingtone] = useState('adzan');

  useEffect(() => {
    if (isOpen) {
      setJudul(editingItem?.judul || '');
      setPesan(editingItem?.pesan || '');
      setJam(editingItem?.jam || '18:00');
      setKategori(editingItem?.kategori || 'mushola');
      setRingtone(editingItem?.ringtone || 'adzan');
    }
  }, [isOpen, editingItem]);

  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={onClose}
      title={editingItem ? 'Edit Pengingat' : 'Buat Pengingat Baru'}
      icon="fa-solid fa-bell text-pink-500"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave({
            id: editingItem?.id,
            judul: judul.trim(),
            pesan: pesan.trim() || `Pengingat jadwal ${judul.trim()}`,
            jam,
            kategori,
            ringtone,
          });
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Judul Pengingat</label>
          <input
            type="text"
            required
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            placeholder="Contoh: Persiapan Shalat Maghrib"
            className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Jam Pengingat</label>
            <input
              type="time"
              required
              value={jam}
              onChange={(e) => setJam(e.target.value)}
              className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Kategori</label>
            <select
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
              className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
            >
              <option value="mushola">🕌 Mushola</option>
              <option value="piket">🧹 Piket</option>
              <option value="jadwal">📋 Checklist</option>
              <option value="pengumuman">📢 Pengumuman</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nada Dering</label>
          <div className="flex gap-2">
            <select
              value={ringtone}
              onChange={(e) => setRingtone(e.target.value)}
              className="flex-1 glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
            >
              {Object.entries(RINGTONE_NAMES).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => playNotificationRingtone(ringtone, volume, customAudioData)}
              className="px-3 py-2 glass-pill rounded-2xl text-xs font-bold text-purple-600"
            >
              <i className="fa-solid fa-play" />
            </button>
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Catatan Tambahan</label>
          <textarea
            rows={2}
            value={pesan}
            onChange={(e) => setPesan(e.target.value)}
            placeholder="Pesan pengingat..."
            className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 glass-pill hover:bg-white/80 rounded-2xl">
            Batal
          </button>
          <button type="submit" className="btn-bounce px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl shadow-md">
            Simpan Pengingat
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}

export function MasbuqModal({ isOpen, onClose, santriList, onSave }) {
  const [santriId, setSantriId] = useState('');
  const [prayer, setPrayer] = useState('subuh');
  const [rakaat, setRakaat] = useState(1);
  const [alasan, setAlasan] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSantriId(santriList[0]?.id || '');
      setPrayer('subuh');
      setRakaat(1);
      setAlasan('');
    }
  }, [isOpen, santriList]);

  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Catat Telat Raka'at (Masbuq)" icon="fa-solid fa-clock-rotate-left text-amber-500">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave({ santriId, prayer, rakaat: Number(rakaat), alasan: alasan.trim() });
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Pilih Santriwati</label>
          <select
            value={santriId}
            onChange={(e) => setSantriId(e.target.value)}
            className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
          >
            {santriList.map((s) => (
              <option key={s.id} value={s.id}>
                {s.nama} ({s.kelas || s.kamar})
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Waktu Shalat</label>
            <select
              value={prayer}
              onChange={(e) => setPrayer(e.target.value)}
              className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
            >
              <option value="subuh">Subuh</option>
              <option value="maghrib">Maghrib</option>
              <option value="isya">Isya</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Telat Raka&apos;at</label>
            <select
              value={rakaat}
              onChange={(e) => setRakaat(e.target.value)}
              className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
            >
              {[1, 2, 3, 4].map((r) => (
                <option key={r} value={r}>
                  {r} Raka&apos;at
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Keterangan / Alasan</label>
          <input
            type="text"
            value={alasan}
            onChange={(e) => setAlasan(e.target.value)}
            placeholder="Contoh: Antre wudhu di asrama"
            className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 glass-pill hover:bg-white/80 rounded-2xl">
            Batal
          </button>
          <button type="submit" className="btn-bounce px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl shadow-md">
            Simpan Masbuq
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}

export function MasbuqListModal({ isOpen, onClose, selectedDate, logs, onDeleteLog }) {
  const todayLogs = logs.filter((l) => l.date === selectedDate);
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title={`Catatan Masbuq (${selectedDate})`} icon="fa-solid fa-clipboard-list text-amber-500">
      <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
        {todayLogs.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-6">Tidak ada santriwati yang tercatat masbuq pada tanggal ini.</p>
        ) : (
          todayLogs.map((log) => (
            <div key={log.id} className="glass-pill p-3 rounded-2xl border border-amber-200/70 flex justify-between items-start gap-2">
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  {log.santriName} <span className="text-[10px] text-amber-600">• {log.prayer.toUpperCase()} ({log.rakaat} Raka&apos;at)</span>
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{log.alasan || '-'}</p>
              </div>
              <button onClick={() => onDeleteLog(log.id)} className="text-rose-500 text-xs p-1 hover:bg-rose-50 rounded-lg">
                <i className="fa-solid fa-trash-can" />
              </button>
            </div>
          ))
        )}
      </div>
    </ModalWrapper>
  );
}

export function RingtoneModal({
  isOpen,
  onClose,
  currentRingtone,
  volume,
  customAudioData,
  onSave,
  onUploadCustomAudio,
  showToast,
}) {
  const [selected, setSelected] = useState(currentRingtone);
  const [vol, setVol] = useState(volume);

  useEffect(() => {
    if (isOpen) {
      setSelected(currentRingtone);
      setVol(volume);
    }
  }, [isOpen, currentRingtone, volume]);

  const handleClose = () => {
    stopActiveRingtone();
    onClose();
  };

  return (
    <ModalWrapper isOpen={isOpen} onClose={handleClose} title="Pengaturan Nada Dering Sholat" icon="fa-solid fa-music text-purple-500">
      <div className="space-y-4">
        <div className="space-y-2">
          {Object.entries(RINGTONE_NAMES).map(([key, label]) => (
            <label
              key={key}
              className="flex items-center justify-between p-3 rounded-2xl glass-pill border border-white/70 dark:border-slate-700 cursor-pointer hover:bg-white/80 transition"
            >
              <div className="flex items-center gap-2.5">
                <input
                  type="radio"
                  name="ringtone"
                  value={key}
                  checked={selected === key}
                  onChange={() => setSelected(key)}
                  className="text-pink-500"
                />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{label}</span>
              </div>
              <button
                type="button"
                onClick={() => playNotificationRingtone(key, vol, customAudioData)}
                className="px-2.5 py-1 rounded-xl bg-purple-100 text-purple-600 text-[11px] font-bold"
              >
                <i className="fa-solid fa-play mr-1" /> Tes
              </button>
            </label>
          ))}
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            Upload Audio Kustom (MP3/WAV, max 5MB)
          </label>
          <input
            type="file"
            accept="audio/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              if (file.size > 5 * 1024 * 1024) {
                showToast('Ukuran file audio maksimal 5MB!', 'warning');
                return;
              }
              const reader = new FileReader();
              reader.onload = (ev) => {
                onUploadCustomAudio(ev.target.result);
                setSelected('custom');
                showToast(`File audio "${file.name}" berhasil diunggah! 🎵`);
              };
              reader.readAsDataURL(file);
            }}
            className="w-full text-xs text-slate-500"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            <span>Volume Alarm</span>
            <span>{vol}%</span>
          </div>
          <input
            type="range"
            min="10"
            max="100"
            value={vol}
            onChange={(e) => setVol(Number(e.target.value))}
            className="w-full accent-pink-500"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={handleClose} className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 glass-pill rounded-2xl">
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              stopActiveRingtone();
              onSave(selected, vol);
            }}
            className="btn-bounce px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl shadow-md"
          >
            Simpan Pengaturan
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
