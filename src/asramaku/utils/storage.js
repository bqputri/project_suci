export const SUPABASE_URL = 'https://jghfayicdqegteqtqudx.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_I7oStR-1Qj07BlnLqv-XHQ_UGXU2h1V';

export const SHARED_SYNC_KEYS = new Set([
  'asramaku_santri',
  'asramaku_mushola',
  'asramaku_masbuq_logs',
  'asramaku_piket',
  'asramaku_pengumuman',
  'asramaku_hukuman',
  'asramaku_notifikasi',
]);

let _isApplyingCloud = false;
const _syncTimers = {};

export function getStorage(key, defaultData) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultData;
  } catch {
    return defaultData;
  }
}

export function setStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error('Storage Error:', e);
  }
  if (!_isApplyingCloud && SHARED_SYNC_KEYS.has(key)) {
    scheduleCloudPush(key, data);
  }
}

function markPendingSyncKey(key) {
  try {
    const list = JSON.parse(localStorage.getItem('asramaku_pending_sync') || '[]');
    if (!list.includes(key)) {
      list.push(key);
      localStorage.setItem('asramaku_pending_sync', JSON.stringify(list));
    }
  } catch {}
}

function clearPendingSyncKey(key) {
  try {
    const list = JSON.parse(localStorage.getItem('asramaku_pending_sync') || '[]').filter(k => k !== key);
    localStorage.setItem('asramaku_pending_sync', JSON.stringify(list));
  } catch {}
}

export async function pushKeyToCloud(key, data) {
  if (!navigator.onLine) {
    markPendingSyncKey(key);
    return false;
  }
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/asramaku_sync`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=minimal',
      },
      body: JSON.stringify({ key, value: data, updated_at: new Date().toISOString() }),
    });
    if (res.ok) {
      clearPendingSyncKey(key);
      return true;
    }
    markPendingSyncKey(key);
    return false;
  } catch {
    markPendingSyncKey(key);
    return false;
  }
}

export function scheduleCloudPush(key, data) {
  if (_syncTimers[key]) clearTimeout(_syncTimers[key]);
  _syncTimers[key] = setTimeout(() => {
    delete _syncTimers[key];
    pushKeyToCloud(key, data);
  }, 400);
}

export async function flushPendingCloudSync() {
  if (!navigator.onLine) return;
  try {
    const pending = JSON.parse(localStorage.getItem('asramaku_pending_sync') || '[]');
    for (const key of pending) {
      if (SHARED_SYNC_KEYS.has(key)) {
        const raw = localStorage.getItem(key);
        if (raw) await pushKeyToCloud(key, JSON.parse(raw));
      }
    }
  } catch {}
}

export async function pullCloudRows() {
  if (!navigator.onLine) return null;
  try {
    await flushPendingCloudSync();
    const res = await fetch(`${SUPABASE_URL}/rest/v1/asramaku_sync?select=key,value,updated_at`, {
      headers: { apikey: SUPABASE_KEY },
    });
    if (!res.ok) return null;
    const rows = await res.json();
    return Array.isArray(rows) ? rows : null;
  } catch {
    return null;
  }
}

export function setApplyingCloud(val) {
  _isApplyingCloud = val;
}
