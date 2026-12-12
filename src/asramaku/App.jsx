import React, { useState, useEffect, useCallback } from 'react';
import {
  getPastelAvatar,
  initialProfile,
  initialJadwal,
  initialSantri,
  initialPiket,
  initialPengumuman,
  initialHukuman,
  initialNotifikasi,
} from './data/defaults';
import {
  getStorage,
  setStorage,
  pullCloudRows,
  pushKeyToCloud,
  setApplyingCloud,
} from './utils/storage';
import { playNotificationRingtone, triggerBrowserNotification } from './utils/audio';

import AuthScreen from './components/AuthScreen';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import MenuTab from './components/MenuTab';
import SantriTab from './components/SantriTab';
import MusholaTab from './components/MusholaTab';
import PiketTab from './components/PiketTab';
import PengumumanTab from './components/PengumumanTab';
import PelanggaranTab from './components/PelanggaranTab';
import RekapChecklistTab from './components/RekapChecklistTab';
import ProfileModal from './components/ProfileModal';
import {
  SantriModal,
  PiketModal,
  PengumumanModal,
  HukumanModal,
  JadwalModal,
  ChecklistUserModal,
  PengingatModal,
  MasbuqModal,
  MasbuqListModal,
  RingtoneModal,
} from './components/AppModals';

function getInitialTab() {
  if (typeof window !== 'undefined' && window.location.hash) {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'jadwal') return 'rekap';
    if (['menu', 'santri', 'mushola', 'piket', 'pengumuman', 'kedisiplinan', 'rekap'].includes(hash)) {
      return hash;
    }
  }
  return 'menu';
}

export default function App() {
  const todayStr = new Date().toISOString().split('T')[0];

  // Auth & Profile
  const [loggedInUser, setLoggedInUser] = useState(() => getStorage('asramaku_logged_in_user', null));
  const [adminProfile, setAdminProfile] = useState(() => getStorage('asramaku_profile', initialProfile));

  // Theme
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('asramaku_theme') === 'dark');

  // Navigation
  const [activeTab, setActiveTab] = useState(getInitialTab);

  // Toasts
  const [toasts, setToasts] = useState([]);
  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  // Clock
  const [clock, setClock] = useState({ time: '00:00:00', date: 'Hari, Tanggal' });
  useEffect(() => {
    const update = () => {
      const now = new Date();
      setClock({
        time: now.toLocaleTimeString('id-ID', { hour12: false }),
        date: now.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
      });
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  // Apply Dark/Light Class to <html>
  useEffect(() => {
    const html = document.documentElement;
    if (isDarkMode) {
      html.classList.add('dark');
      html.classList.remove('light');
    } else {
      html.classList.add('light');
      html.classList.remove('dark');
    }
    localStorage.setItem('asramaku_theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  // Core Shared Data
  const [santriList, setSantriList] = useState(() => {
    const list = getStorage('asramaku_santri', initialSantri).map((s) => ({
      ...s,
      kelas: s.kelas || (s.kamar ? s.kamar.replace('Kamar ', 'Kelas ') : 'Kelas 10'),
    }));
    if (!list.some((s) => (s.kelas || '').toLowerCase().includes('pengabdian'))) {
      list.push({ id: `S${list.length + 1}`, nama: 'Suci Ramadhani', kelas: 'Pengabdian', favorite: true });
      setStorage('asramaku_santri', list);
    }
    return list;
  });

  const [selectedMusholaDate, setSelectedMusholaDate] = useState(todayStr);
  const [musholaRecords, setMusholaRecords] = useState(() =>
    getStorage('asramaku_mushola', {
      [`${todayStr}_S1`]: { subuh: 'hadir', maghrib: 'hadir', isya: 'hadir' },
      [`${todayStr}_S2`]: { subuh: 'hadir', maghrib: 'hadir', isya: 'hadir' },
      [`${todayStr}_S3`]: { subuh: 'uzur', maghrib: 'uzur', isya: 'uzur' },
      [`${todayStr}_S4`]: { subuh: 'telat_1', maghrib: 'hadir', isya: 'hadir', telatRakaat: { subuh: 1 } },
    })
  );

  const [masbuqLogs, setMasbuqLogs] = useState(() =>
    getStorage('asramaku_masbuq_logs', [
      {
        id: 1,
        date: todayStr,
        santriId: 'S4',
        santriName: 'Nabila Putri',
        santriKelas: 'Kelas 11',
        prayer: 'subuh',
        rakaat: 1,
        alasan: 'Antre wudhu di asrama',
        timestamp: '04:45',
      },
    ])
  );

  const [piketList, setPiketList] = useState(() => getStorage('asramaku_piket', initialPiket));
  const [pengumumanList, setPengumumanList] = useState(() => getStorage('asramaku_pengumuman', initialPengumuman));
  const [hukumanList, setHukumanList] = useState(() => getStorage('asramaku_hukuman', initialHukuman));
  const [notifikasiList, setNotifikasiList] = useState(() => getStorage('asramaku_notifikasi', initialNotifikasi));

  // Multi-user Checklist (per-device / per-user)
  const [checklistUsers, setChecklistUsers] = useState(() => {
    const raw = getStorage('asramaku_checklist_users', [{ id: 'aku', nama: 'Aku (Suci)' }]);
    const seen = new Set();
    return raw.filter((u) => {
      const k = (u.nama || '').trim().toLowerCase();
      if (!k || seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  });

  const [activeChecklistUserId, setActiveChecklistUserId] = useState(() =>
    getStorage('asramaku_active_checklist_user_id', loggedInUser?.user_id || checklistUsers[0]?.id || 'aku')
  );

  const [jadwalList, setJadwalList] = useState(() =>
    getStorage(`asramaku_jadwal_${activeChecklistUserId}`, initialJadwal)
  );

  useEffect(() => {
    setJadwalList(getStorage(`asramaku_jadwal_${activeChecklistUserId}`, JSON.parse(JSON.stringify(initialJadwal))));
    setStorage('asramaku_active_checklist_user_id', activeChecklistUserId);
  }, [activeChecklistUserId]);

  // Notifications & Audio
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(() => getStorage('asramaku_sound_enabled', true));
  const [currentRingtone, setCurrentRingtone] = useState(() => getStorage('asramaku_ringtone_key', 'adzan'));
  const [ringtoneVolume, setRingtoneVolume] = useState(() => getStorage('asramaku_ringtone_volume', 80));
  const [customAudioData, setCustomAudioData] = useState(() => localStorage.getItem('asramaku_custom_audio_data') || null);

  // PWA Install Prompt
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallPWA = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
    } else {
      showToast('Gunakan menu browser "Add to Home Screen" untuk install aplikasi.', 'info');
    }
  };

  // Cloud Sync (Supabase asramaku_sync)
  const syncFromCloud = useCallback(async () => {
    const rows = await pullCloudRows();
    if (!rows) return;

    if (rows.length === 0) {
      const seed = {
        asramaku_santri: santriList,
        asramaku_mushola: musholaRecords,
        asramaku_masbuq_logs: masbuqLogs,
        asramaku_piket: piketList,
        asramaku_pengumuman: pengumumanList,
        asramaku_hukuman: hukumanList,
        asramaku_notifikasi: notifikasiList,
      };
      Object.entries(seed).forEach(([k, v]) => pushKeyToCloud(k, v));
      return;
    }

    setApplyingCloud(true);
    try {
      rows.forEach(({ key, value }) => {
        if (value === null || value === undefined) return;
        const prev = localStorage.getItem(key);
        const next = JSON.stringify(value);
        if (prev === next) return;
        setStorage(key, value);
        if (key === 'asramaku_santri' && Array.isArray(value)) setSantriList(value);
        else if (key === 'asramaku_mushola' && typeof value === 'object') setMusholaRecords(value);
        else if (key === 'asramaku_masbuq_logs' && Array.isArray(value)) setMasbuqLogs(value);
        else if (key === 'asramaku_piket' && Array.isArray(value)) setPiketList(value);
        else if (key === 'asramaku_pengumuman' && Array.isArray(value)) setPengumumanList(value);
        else if (key === 'asramaku_hukuman' && Array.isArray(value)) setHukumanList(value);
        else if (key === 'asramaku_notifikasi' && Array.isArray(value)) setNotifikasiList(value);
      });
    } finally {
      setApplyingCloud(false);
    }
  }, [santriList, musholaRecords, masbuqLogs, piketList, pengumumanList, hukumanList, notifikasiList]);

  useEffect(() => {
    syncFromCloud();
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible' && navigator.onLine) {
        syncFromCloud();
      }
    }, 30000);
    const onOnline = () => {
      showToast('Kembali online! Sinkronisasi data siap 🟢', 'success');
      syncFromCloud();
    };
    const onOffline = () => showToast('Anda dalam mode offline. AsramaKu tetap dapat digunakan 📡', 'warning');
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      clearInterval(interval);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  // Scheduled Reminders Checker
  useEffect(() => {
    const check = () => {
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      notifikasiList.forEach((n) => {
        if (n.jam === hhmm && n._lastFired !== hhmm) {
          n._lastFired = hhmm;
          if (soundEnabled) playNotificationRingtone(n.ringtone || currentRingtone, ringtoneVolume, customAudioData);
          triggerBrowserNotification(n.judul, n.pesan);
          showToast(`🔔 ${n.judul}`, 'info');
        }
      });
    };
    const timer = setInterval(check, 20000);
    return () => clearInterval(timer);
  }, [notifikasiList, soundEnabled, currentRingtone, ringtoneVolume, customAudioData, showToast]);

  // Modal States
  const [modalProfileOpen, setModalProfileOpen] = useState(false);
  const [modalSantriOpen, setModalSantriOpen] = useState(false);
  const [modalPiket, setModalPiket] = useState({ open: false, item: null });
  const [modalPengumumanOpen, setModalPengumumanOpen] = useState(false);
  const [modalHukuman, setModalHukuman] = useState({ open: false, item: null, prefill: null });
  const [modalJadwal, setModalJadwal] = useState({ open: false, item: null });
  const [modalChecklistUser, setModalChecklistUser] = useState({ open: false, user: null });
  const [modalPengingat, setModalPengingat] = useState({ open: false, item: null });
  const [modalMasbuqOpen, setModalMasbuqOpen] = useState(false);
  const [modalMasbuqListOpen, setModalMasbuqListOpen] = useState(false);
  const [modalRingtoneOpen, setModalRingtoneOpen] = useState(false);

  // Auth Handlers
  const handleNameLogin = (nama, role) => {
    const cleanName = nama.trim();
    const existing = checklistUsers.find((u) => (u.nama || '').trim().toLowerCase() === cleanName.toLowerCase());
    const uid = existing ? existing.id : `user_${Date.now()}`;

    const account = {
      user_id: uid,
      nama: existing ? existing.nama : cleanName,
      role,
      avatar: getPastelAvatar(cleanName),
    };
    setLoggedInUser(account);
    setStorage('asramaku_logged_in_user', account);

    const updatedAdmin = { ...adminProfile, nama: account.nama, jabatan: role };
    setAdminProfile(updatedAdmin);
    setStorage('asramaku_profile', updatedAdmin);

    if (!existing) {
      const nextUsers = [...checklistUsers, { id: uid, nama: cleanName }];
      setChecklistUsers(nextUsers);
      setStorage('asramaku_checklist_users', nextUsers);
    }
    setActiveChecklistUserId(uid);
    setActiveTab('menu');
    showToast(
      existing
        ? `Assalamu’alaikum, ${account.nama}! Masuk ke profil yang sudah ada 🌸`
        : `Assalamu’alaikum, ${account.nama}! Selamat datang di AsramaKu 🌸`
    );
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setStorage('asramaku_logged_in_user', null);
    showToast('Anda telah keluar. Silakan masukkan nama untuk masuk kembali.', 'info');
  };

  // Santri CRUD
  const handleSaveSantri = ({ nama, kelas }) => {
    const maxNum = santriList.reduce((max, s) => {
      const n = parseInt(String(s.id).replace(/\D/g, ''), 10);
      return Number.isFinite(n) && n > max ? n : max;
    }, 0);
    const next = [...santriList, { id: `S${maxNum + 1}`, nama, kelas, favorite: false }];
    setSantriList(next);
    setStorage('asramaku_santri', next);
    setModalSantriOpen(false);
    showToast('Santriwati baru berhasil ditambahkan! 🌸');
  };

  const handleToggleFavorite = (id) => {
    const target = santriList.find((s) => s.id === id);
    const next = santriList.map((s) => (s.id === id ? { ...s, favorite: !s.favorite } : s));
    setSantriList(next);
    setStorage('asramaku_santri', next);
    if (target) showToast(!target.favorite ? `${target.nama} ditambah ke favorit ✨` : `Favorit ${target.nama} dihapus`, 'info');
  };

  const handleDeleteSantri = (id) => {
    const next = santriList.filter((s) => s.id !== id);
    setSantriList(next);
    setStorage('asramaku_santri', next);
    showToast('Data santriwati dihapus.', 'warning');
  };

  // Mushola CRUD
  const handleCycleMusholaStatus = (santriId, prayer) => {
    const key = `${selectedMusholaDate}_${santriId}`;
    const currentRec = musholaRecords[key] || { subuh: 'belum', maghrib: 'belum', isya: 'belum' };
    const states = ['belum', 'hadir', 'terlambat', 'uzur', 'alpha'];
    const cur = currentRec[prayer] || 'belum';
    const baseCur = cur.startsWith('telat_') ? 'terlambat' : cur;
    const nextState = states[(states.indexOf(baseCur) + 1) % states.length];
    const next = {
      ...musholaRecords,
      [key]: { ...currentRec, [prayer]: nextState },
    };
    setMusholaRecords(next);
    setStorage('asramaku_mushola', next);
  };

  const handleMarkAllPresent = () => {
    const next = { ...musholaRecords };
    santriList.forEach((s) => {
      const key = `${selectedMusholaDate}_${s.id}`;
      next[key] = { ...(next[key] || { maghrib: 'belum', isya: 'belum' }), subuh: 'hadir' };
    });
    setMusholaRecords(next);
    setStorage('asramaku_mushola', next);
    showToast('Semua santri ditandai Hadir Subuh ✨');
  };

  const handleSaveMasbuq = ({ santriId, prayer, rakaat, alasan }) => {
    const santri = santriList.find((s) => s.id === santriId);
    const key = `${selectedMusholaDate}_${santriId}`;
    const curRec = musholaRecords[key] || { subuh: 'belum', maghrib: 'belum', isya: 'belum' };
    const nextRecords = {
      ...musholaRecords,
      [key]: {
        ...curRec,
        [prayer]: `telat_${rakaat}`,
        telatRakaat: { ...(curRec.telatRakaat || {}), [prayer]: rakaat },
      },
    };
    setMusholaRecords(nextRecords);
    setStorage('asramaku_mushola', nextRecords);

    const now = new Date();
    const newLog = {
      id: Date.now(),
      date: selectedMusholaDate,
      santriId,
      santriName: santri?.nama || 'Santri',
      santriKelas: santri?.kelas || '-',
      prayer,
      rakaat,
      alasan,
      timestamp: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
    };
    const nextLogs = [newLog, ...masbuqLogs];
    setMasbuqLogs(nextLogs);
    setStorage('asramaku_masbuq_logs', nextLogs);
    setModalMasbuqOpen(false);
    showToast(`Catatan telat ${rakaat} raka'at tersimpan ⏱️`);
  };

  const handleDeleteMasbuqLog = (id) => {
    const next = masbuqLogs.filter((l) => l.id !== id);
    setMasbuqLogs(next);
    setStorage('asramaku_masbuq_logs', next);
  };

  // Piket CRUD
  const handleSavePiket = ({ id, area, petugas, detail }) => {
    const next = id
      ? piketList.map((p) => (p.id === id ? { ...p, area, petugas, detail } : p))
      : [...piketList, { id: Date.now(), area, petugas, detail, status: 'Belum' }];
    setPiketList(next);
    setStorage('asramaku_piket', next);
    setModalPiket({ open: false, item: null });
    showToast(id ? 'Tugas piket diperbarui! 🧹' : 'Tugas piket baru ditambahkan! 🧹');
  };

  const handleTogglePiketStatus = (id) => {
    const next = piketList.map((p) => (p.id === id ? { ...p, status: p.status === 'Selesai' ? 'Belum' : 'Selesai' } : p));
    setPiketList(next);
    setStorage('asramaku_piket', next);
  };

  const handleDeletePiket = (id) => {
    const next = piketList.filter((p) => p.id !== id);
    setPiketList(next);
    setStorage('asramaku_piket', next);
    showToast('Tugas piket dihapus.', 'warning');
  };

  // Pengumuman CRUD
  const handleSavePengumuman = ({ judul, kategori, isi }) => {
    const tanggal = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    const next = [{ id: Date.now(), judul, kategori, tanggal, isi }, ...pengumumanList];
    setPengumumanList(next);
    setStorage('asramaku_pengumuman', next);
    setModalPengumumanOpen(false);
    showToast('Pengumuman baru telah diterbitkan! 📢');
  };

  const handleDeletePengumuman = (id) => {
    const next = pengumumanList.filter((p) => p.id !== id);
    setPengumumanList(next);
    setStorage('asramaku_pengumuman', next);
    showToast('Pengumuman dihapus.', 'warning');
  };

  // Hukuman CRUD
  const handleSaveHukuman = ({ id, nama, pelanggaran, hukuman }) => {
    const next = id
      ? hukumanList.map((h) => (h.id === id ? { ...h, nama, pelanggaran, hukuman } : h))
      : [...hukumanList, { id: Date.now(), nama, pelanggaran, hukuman, status: 'Belum Selesai' }];
    setHukumanList(next);
    setStorage('asramaku_hukuman', next);
    setModalHukuman({ open: false, item: null, prefill: null });
    showToast(id ? 'Catatan pelanggaran diperbarui.' : 'Catatan pelanggaran disimpan.', id ? 'success' : 'warning');
  };

  const handleToggleHukumanStatus = (id) => {
    const next = hukumanList.map((h) =>
      h.id === id ? { ...h, status: h.status === 'Selesai' ? 'Belum Selesai' : 'Selesai' } : h
    );
    setHukumanList(next);
    setStorage('asramaku_hukuman', next);
  };

  const handleDeleteHukuman = (id) => {
    const next = hukumanList.filter((h) => h.id !== id);
    setHukumanList(next);
    setStorage('asramaku_hukuman', next);
    showToast('Catatan pelanggaran dihapus.', 'warning');
  };

  // Checklist & Multi-User CRUD
  const handleToggleJadwalCheck = (id) => {
    const next = jadwalList.map((j) => (j.id === id ? { ...j, checked: !j.checked } : j));
    setJadwalList(next);
    setStorage(`asramaku_jadwal_${activeChecklistUserId}`, next);
  };

  const handleSaveJadwal = ({ id, nama, waktu, tempat, wajib }) => {
    const next = id
      ? jadwalList.map((j) => (j.id === id ? { ...j, nama, waktu, tempat, wajib } : j))
      : [...jadwalList, { id: Date.now(), nama, waktu, tempat, wajib, checked: false }];
    setJadwalList(next);
    setStorage(`asramaku_jadwal_${activeChecklistUserId}`, next);
    setModalJadwal({ open: false, item: null });
    showToast(id ? 'Kegiatan diperbarui! ✨' : 'Kegiatan baru ditambahkan! ✨');
  };

  const handleDeleteJadwal = (id) => {
    const next = jadwalList.filter((j) => j.id !== id);
    setJadwalList(next);
    setStorage(`asramaku_jadwal_${activeChecklistUserId}`, next);
    showToast('Kegiatan dihapus dari checklist.', 'warning');
  };

  const handleSaveChecklistUser = ({ id, nama }) => {
    if (id) {
      const next = checklistUsers.map((u) => (u.id === id ? { ...u, nama } : u));
      setChecklistUsers(next);
      setStorage('asramaku_checklist_users', next);
      showToast('Profil checklist diperbarui! ✨');
    } else {
      const newId = `user_${Date.now()}`;
      const next = [...checklistUsers, { id: newId, nama }];
      setChecklistUsers(next);
      setStorage('asramaku_checklist_users', next);
      setActiveChecklistUserId(newId);
      showToast(`Profil "${nama}" berhasil dibuat! 🌸`);
    }
    setModalChecklistUser({ open: false, user: null });
  };

  const handleDeleteChecklistUser = (id) => {
    const next = checklistUsers.filter((u) => u.id !== id);
    setChecklistUsers(next);
    setStorage('asramaku_checklist_users', next);
    localStorage.removeItem(`asramaku_jadwal_${id}`);
    if (activeChecklistUserId === id && next[0]) setActiveChecklistUserId(next[0].id);
    setModalChecklistUser({ open: false, user: null });
    showToast('Profil checklist dihapus.', 'warning');
  };

  // Profile Save
  const handleSaveProfile = (updated) => {
    setAdminProfile(updated);
    setStorage('asramaku_profile', updated);
    setModalProfileOpen(false);
    showToast('Profil pengurus berhasil diperbarui! ✨');
  };

  // Notifications CRUD
  const handleSavePengingat = ({ id, judul, pesan, jam, kategori, ringtone }) => {
    const next = id
      ? notifikasiList.map((n) => (n.id === id ? { ...n, judul, pesan, jam, kategori, ringtone, waktu: `Jam ${jam}` } : n))
      : [{ id: Date.now(), judul, pesan, jam, kategori, ringtone, waktu: `Jam ${jam}` }, ...notifikasiList];
    setNotifikasiList(next);
    setStorage('asramaku_notifikasi', next);
    setModalPengingat({ open: false, item: null });
    showToast('Pengingat berhasil disimpan! 🔔');
  };

  const handleDeleteNotif = (id) => {
    const next = notifikasiList.filter((n) => n.id !== id);
    setNotifikasiList(next);
    setStorage('asramaku_notifikasi', next);
  };

  const handleNotifClick = (notif) => {
    setIsNotifOpen(false);
    if (notif.kategori === 'piket' || notif.judul?.toLowerCase().includes('piket')) setActiveTab('piket');
    else if (notif.kategori === 'mushola' || notif.judul?.toLowerCase().includes('shalat')) setActiveTab('mushola');
    else if (notif.kategori === 'jadwal') setActiveTab('rekap');
    else if (notif.kategori === 'pengumuman') setActiveTab('pengumuman');
  };

  return (
    <div className="min-h-screen flex flex-col relative pb-20 md:pb-10">
      {/* Ambient Background */}
      <div className="fixed top-[-5%] left-[-5%] w-72 h-72 md:w-96 md:h-96 bg-pink-200/35 dark:bg-pink-900/20 rounded-full blur-2xl md:blur-3xl pointer-events-none" />
      <div className="hidden md:block fixed top-[35%] right-[-10%] w-[500px] h-[500px] bg-purple-200/40 dark:bg-purple-900/20 rounded-full blur-3xl pointer-events-none" />
      <div className="hidden md:block fixed bottom-[-5%] left-[25%] w-[450px] h-[450px] bg-emerald-100/50 dark:bg-emerald-900/20 rounded-full blur-3xl pointer-events-none" />

      {/* Toast Container */}
      <div className="fixed top-20 right-5 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none">
        {toasts.map((t) => {
          let bg = 'bg-emerald-500 text-white';
          let icon = 'fa-circle-check';
          if (t.type === 'info') {
            bg = 'bg-purple-500 text-white';
            icon = 'fa-circle-info';
          } else if (t.type === 'warning') {
            bg = 'bg-amber-500 text-white';
            icon = 'fa-triangle-exclamation';
          } else if (t.type === 'error') {
            bg = 'bg-rose-500 text-white';
            icon = 'fa-circle-xmark';
          }
          return (
            <div key={t.id} className={`toast-animate px-4 py-3 rounded-2xl shadow-lg font-bold text-xs flex items-center gap-2.5 pointer-events-auto ${bg}`}>
              <i className={`fa-solid ${icon}`} /> <span>{t.message}</span>
            </div>
          );
        })}
      </div>

      {/* Auth Screen */}
      {!loggedInUser && <AuthScreen onLogin={handleNameLogin} />}

      {/* Header & Top Tabs */}
      <Header
        activeTab={activeTab}
        onSwitchTab={setActiveTab}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => {
          setIsDarkMode((v) => !v);
          showToast(!isDarkMode ? 'Mode Gelap Aktif 🌙' : 'Mode Terang Aktif ☀️', 'info');
        }}
        adminProfile={adminProfile}
        onOpenProfileModal={() => setModalProfileOpen(true)}
        canInstallPWA={!!deferredPrompt}
        onInstallPWA={handleInstallPWA}
        isNotifOpen={isNotifOpen}
        onToggleNotif={() => setIsNotifOpen((v) => !v)}
        notifikasiList={notifikasiList}
        onOpenAddPengingat={() => setModalPengingat({ open: true, item: null })}
        onOpenEditPengingat={(item) => setModalPengingat({ open: true, item })}
        onDeleteNotif={handleDeleteNotif}
        onClearAllNotifs={() => {
          setNotifikasiList([]);
          setStorage('asramaku_notifikasi', []);
        }}
        onNotifClick={handleNotifClick}
        soundEnabled={soundEnabled}
        onToggleSound={(val) => {
          setSoundEnabled(val);
          setStorage('asramaku_sound_enabled', val);
        }}
        onOpenRingtoneModal={() => setModalRingtoneOpen(true)}
        currentRingtone={currentRingtone}
        clock={clock}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <main className="asramaku-container max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1">
        {activeTab === 'menu' && (
          <MenuTab
            onSwitchTab={setActiveTab}
            onOpenProfileModal={() => setModalProfileOpen(true)}
            onToggleDarkMode={() => setIsDarkMode((v) => !v)}
            onToggleNotif={() => setIsNotifOpen(true)}
            onInstallPWA={handleInstallPWA}
            onOpenSantriModal={() => setModalSantriOpen(true)}
            onOpenPiketModal={() => setModalPiket({ open: true, item: null })}
            onOpenPengumumanModal={() => setModalPengumumanOpen(true)}
            onOpenHukumanModal={() => setModalHukuman({ open: true, item: null, prefill: null })}
          />
        )}

        {activeTab === 'santri' && (
          <SantriTab
            santriList={santriList}
            onToggleFavorite={handleToggleFavorite}
            onDeleteSantri={handleDeleteSantri}
            onOpenSantriModal={() => setModalSantriOpen(true)}
          />
        )}

        {activeTab === 'mushola' && (
          <MusholaTab
            santriList={santriList}
            selectedDate={selectedMusholaDate}
            onDateChange={setSelectedMusholaDate}
            musholaRecords={musholaRecords}
            masbuqLogs={masbuqLogs}
            onCycleStatus={handleCycleMusholaStatus}
            onMarkAllPresent={handleMarkAllPresent}
            onToggleFavorite={handleToggleFavorite}
            onOpenSantriModal={() => setModalSantriOpen(true)}
            onOpenMasbuqModal={() => setModalMasbuqOpen(true)}
            onOpenMasbuqListModal={() => setModalMasbuqListOpen(true)}
          />
        )}

        {activeTab === 'piket' && (
          <PiketTab
            piketList={piketList}
            onOpenPiketModal={() => setModalPiket({ open: true, item: null })}
            onOpenEditPiketModal={(item) => setModalPiket({ open: true, item })}
            onTogglePiketStatus={handleTogglePiketStatus}
            onDeletePiket={handleDeletePiket}
            onHukumPiket={(petugas, area) =>
              setModalHukuman({
                open: true,
                item: null,
                prefill: {
                  nama: petugas,
                  pelanggaran: `Tidak mengerjakan piket harian (${area})`,
                  hukuman: `Membersihkan ${area} dua kali lipat & merapikan lingkungan asrama`,
                },
              })
            }
          />
        )}

        {activeTab === 'pengumuman' && (
          <PengumumanTab
            pengumumanList={pengumumanList}
            onOpenPengumumanModal={() => setModalPengumumanOpen(true)}
            onDeletePengumuman={handleDeletePengumuman}
          />
        )}

        {activeTab === 'kedisiplinan' && (
          <PelanggaranTab
            hukumanList={hukumanList}
            onOpenHukumanModal={() => setModalHukuman({ open: true, item: null, prefill: null })}
            onOpenEditHukumanModal={(item) => setModalHukuman({ open: true, item, prefill: null })}
            onToggleHukumanStatus={handleToggleHukumanStatus}
            onDeleteHukuman={handleDeleteHukuman}
          />
        )}

        {activeTab === 'rekap' && (
          <RekapChecklistTab
            santriList={santriList}
            musholaRecords={musholaRecords}
            selectedDate={selectedMusholaDate}
            piketList={piketList}
            hukumanList={hukumanList}
            checklistUsers={checklistUsers}
            activeChecklistUserId={activeChecklistUserId}
            onSelectChecklistUser={setActiveChecklistUserId}
            onOpenAddChecklistUser={() => setModalChecklistUser({ open: true, user: null })}
            onOpenEditChecklistUser={(user) => setModalChecklistUser({ open: true, user })}
            jadwalList={jadwalList}
            onToggleJadwalCheck={handleToggleJadwalCheck}
            onOpenAddJadwalModal={() => setModalJadwal({ open: true, item: null })}
            onOpenEditJadwalModal={(item) => setModalJadwal({ open: true, item })}
            onDeleteJadwal={handleDeleteJadwal}
          />
        )}
      </main>

      {/* Bottom Mobile Navigation */}
      <BottomNav activeTab={activeTab} onSwitchTab={setActiveTab} />

      {/* Modals */}
      <ProfileModal
        isOpen={modalProfileOpen}
        onClose={() => setModalProfileOpen(false)}
        adminProfile={adminProfile}
        onSaveProfile={handleSaveProfile}
        showToast={showToast}
      />

      <SantriModal
        isOpen={modalSantriOpen}
        onClose={() => setModalSantriOpen(false)}
        onSave={handleSaveSantri}
      />

      <PiketModal
        isOpen={modalPiket.open}
        onClose={() => setModalPiket({ open: false, item: null })}
        editingItem={modalPiket.item}
        onSave={handleSavePiket}
      />

      <PengumumanModal
        isOpen={modalPengumumanOpen}
        onClose={() => setModalPengumumanOpen(false)}
        onSave={handleSavePengumuman}
      />

      <HukumanModal
        isOpen={modalHukuman.open}
        onClose={() => setModalHukuman({ open: false, item: null, prefill: null })}
        editingItem={modalHukuman.item}
        prefill={modalHukuman.prefill}
        onSave={handleSaveHukuman}
      />

      <JadwalModal
        isOpen={modalJadwal.open}
        onClose={() => setModalJadwal({ open: false, item: null })}
        editingItem={modalJadwal.item}
        onSave={handleSaveJadwal}
      />

      <ChecklistUserModal
        isOpen={modalChecklistUser.open}
        onClose={() => setModalChecklistUser({ open: false, user: null })}
        editingUser={modalChecklistUser.user}
        canDelete={checklistUsers.length > 1}
        onSave={handleSaveChecklistUser}
        onDelete={handleDeleteChecklistUser}
      />

      <PengingatModal
        isOpen={modalPengingat.open}
        onClose={() => setModalPengingat({ open: false, item: null })}
        editingItem={modalPengingat.item}
        onSave={handleSavePengingat}
        volume={ringtoneVolume}
        customAudioData={customAudioData}
      />

      <MasbuqModal
        isOpen={modalMasbuqOpen}
        onClose={() => setModalMasbuqOpen(false)}
        santriList={santriList}
        onSave={handleSaveMasbuq}
      />

      <MasbuqListModal
        isOpen={modalMasbuqListOpen}
        onClose={() => setModalMasbuqListOpen(false)}
        selectedDate={selectedMusholaDate}
        logs={masbuqLogs}
        onDeleteLog={handleDeleteMasbuqLog}
      />

      <RingtoneModal
        isOpen={modalRingtoneOpen}
        onClose={() => setModalRingtoneOpen(false)}
        currentRingtone={currentRingtone}
        volume={ringtoneVolume}
        customAudioData={customAudioData}
        onSave={(tone, vol) => {
          setCurrentRingtone(tone);
          setRingtoneVolume(vol);
          setStorage('asramaku_ringtone_key', tone);
          setStorage('asramaku_ringtone_volume', vol);
          setModalRingtoneOpen(false);
          showToast('Pengaturan nada dering disimpan! 🔔✨');
        }}
        onUploadCustomAudio={(data) => {
          setCustomAudioData(data);
          localStorage.setItem('asramaku_custom_audio_data', data);
        }}
        showToast={showToast}
      />
    </div>
  );
}
