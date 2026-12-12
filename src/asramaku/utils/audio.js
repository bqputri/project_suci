let activeAudioObj = null;

export function stopActiveRingtone() {
  if (activeAudioObj) {
    try {
      activeAudioObj.pause();
      activeAudioObj.currentTime = 0;
    } catch {}
    activeAudioObj = null;
  }
}

export function playNotificationRingtone(toneKey = 'adzan', volume = 80, customAudioData = null) {
  stopActiveRingtone();
  const vol = Math.max(0.05, Math.min(1, (volume || 80) / 100));

  if (toneKey === 'custom' && customAudioData) {
    try {
      const audio = new Audio(customAudioData);
      audio.volume = vol;
      audio.play().catch(() => {});
      activeAudioObj = audio;
      return;
    } catch {}
  }

  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const sequences = {
      adzan: [
        [440, 0, 0.25], [523.25, 0.28, 0.25], [587.33, 0.56, 0.45],
      ],
      lonceng: [
        [783.99, 0, 0.2], [987.77, 0.22, 0.2], [1174.66, 0.44, 0.4],
      ],
      murottal: [
        [392.0, 0, 0.3], [440.0, 0.32, 0.25], [493.88, 0.58, 0.25], [587.33, 0.85, 0.45],
      ],
      alarm: [
        [880, 0, 0.15], [880, 0.2, 0.15], [1046.5, 0.4, 0.3],
      ],
    };
    const notes = sequences[toneKey] || sequences.adzan;

    notes.forEach(([freq, start, dur]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = toneKey === 'alarm' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + start);
      gain.gain.setValueAtTime(0.001, now + start);
      gain.gain.exponentialRampToValueAtTime(vol * 0.35, now + start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.02);
    });
  } catch {}
}

export function triggerBrowserNotification(title, body) {
  try {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { body, icon: 'icons/icon-192.png' });
    }
  } catch {}
}
