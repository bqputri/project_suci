import React, { useState, useRef, useEffect } from 'react';
import { formatBytes } from '../data/defaults';

export default function ProfileModal({ isOpen, onClose, adminProfile, onSaveProfile, showToast }) {
  const [nama, setNama] = useState(adminProfile.nama || '');
  const [jabatan, setJabatan] = useState(adminProfile.jabatan || '');
  const [kontak, setKontak] = useState(adminProfile.kontak || '');
  const [previewSrc, setPreviewSrc] = useState(adminProfile.avatar || '');
  const [isDragging, setIsDragging] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);
  const [uploadInfo, setUploadInfo] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setNama(adminProfile.nama || '');
      setJabatan(adminProfile.jabatan || '');
      setKontak(adminProfile.kontak || '');
      setPreviewSrc(adminProfile.avatar || '');
      setUploadInfo(null);
      setIsCompressing(false);
      setIsDragging(false);
    }
  }, [isOpen, adminProfile]);

  if (!isOpen) return null;

  const processImageFile = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      showToast('⚠️ File harus berupa gambar (JPG, PNG, WebP)!', 'warning');
      return;
    }

    const originalSize = file.size;
    const maxSizeKB = 150;
    const maxDim = 400;
    setIsCompressing(true);
    setUploadInfo(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);

        let quality = 0.8;
        let dataUrl = canvas.toDataURL('image/jpeg', quality);
        while (dataUrl.length > maxSizeKB * 1370 && quality > 0.1) {
          quality -= 0.1;
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }

        const compressedSize = Math.round(dataUrl.length * 0.75);
        const ratio = Math.max(0, Math.round((1 - compressedSize / originalSize) * 100));

        setPreviewSrc(dataUrl);
        setIsCompressing(false);
        setUploadInfo({
          name: file.name,
          summary: `${formatBytes(originalSize)} → ${formatBytes(compressedSize)} (hemat ${ratio}%)`,
        });
        showToast('📸 Foto berhasil diupload & dikompres!');
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveProfile({
      nama: nama.trim(),
      jabatan: jabatan.trim(),
      kontak: kontak.trim(),
      avatar: previewSrc,
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="glass-card rounded-3xl max-w-md w-full p-6 shadow-2xl border border-white/80 dark:border-slate-700 max-h-[92vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base flex items-center gap-2">
            <i className="fa-solid fa-user-gear text-purple-500" /> Profil Pengurus Asrama
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100/50"
          >
            <i className="fa-solid fa-xmark text-lg" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col items-center justify-center pb-2">
            <img
              src={previewSrc}
              alt="Avatar Preview"
              className="w-24 h-24 rounded-2xl object-cover ring-4 ring-pink-400/50 shadow-md"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              <i className="fa-solid fa-camera-retro text-pink-500 mr-1" /> Upload Foto Profil
            </label>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={(e) => {
                e.preventDefault();
                setIsDragging(false);
              }}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                if (e.dataTransfer.files.length > 0) processImageFile(e.dataTransfer.files[0]);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all duration-300 group ${
                isDragging
                  ? 'border-pink-500 bg-pink-50/50 scale-[1.02]'
                  : uploadInfo
                  ? 'border-emerald-400 hover:bg-pink-50/30'
                  : 'border-pink-300 dark:border-pink-600 hover:border-pink-500 hover:bg-pink-50/50 dark:hover:bg-pink-900/20'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files.length > 0) processImageFile(e.target.files[0]);
                }}
              />

              {isCompressing ? (
                <div className="flex flex-col items-center gap-2 py-1">
                  <div className="w-10 h-10 rounded-full border-4 border-pink-200 border-t-pink-500 animate-spin" />
                  <p className="text-xs font-semibold text-pink-500">Mengompres foto...</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-100 to-purple-100 dark:from-pink-900/40 dark:to-purple-900/40 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <i className="fa-solid fa-cloud-arrow-up text-xl text-pink-500 dark:text-pink-400" />
                  </div>
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Drag &amp; drop foto di sini
                  </p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500">
                    atau <span className="text-pink-500 font-bold underline">klik untuk pilih</span> • JPG, PNG, WebP
                  </p>
                </div>
              )}

              {uploadInfo && !isCompressing && (
                <div className="mt-2 pt-2 border-t border-pink-100 dark:border-pink-800">
                  <div className="flex items-center justify-center gap-2">
                    <i className="fa-solid fa-circle-check text-emerald-500" />
                    <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 truncate max-w-[180px]">
                      {uploadInfo.name}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{uploadInfo.summary}</p>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Nama Lengkap Pengurus
            </label>
            <input
              type="text"
              required
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Jabatan / Amanah
            </label>
            <input
              type="text"
              required
              value={jabatan}
              onChange={(e) => setJabatan(e.target.value)}
              className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Nomor Kontak WhatsApp
            </label>
            <input
              type="text"
              value={kontak}
              onChange={(e) => setKontak(e.target.value)}
              placeholder="+62 812-3456-7890"
              className="w-full glass-input px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 glass-pill hover:bg-white/80 rounded-2xl"
            >
              Batal
            </button>
            <button
              type="submit"
              className="btn-bounce px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl shadow-md"
            >
              Simpan Profil
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
