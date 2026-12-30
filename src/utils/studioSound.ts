let sharedCtx: AudioContext | null = null;

/**
 * Emits a subtle 40ms mechanical switcher relay click when the user explicitly
 * enables SOUND ON. Never initializes AudioContext while muted (default OFF).
 */
export function playRelayClick(enabled: boolean): void {
  if (!enabled) return;
  try {
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;
    if (!sharedCtx) {
      sharedCtx = new AudioCtor();
    }
    if (sharedCtx.state === 'suspended') {
      sharedCtx.resume().catch(() => undefined);
    }
    const now = sharedCtx.currentTime;
    const osc = sharedCtx.createOscillator();
    const gain = sharedCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(145, now + 0.036);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);
    osc.connect(gain);
    gain.connect(sharedCtx.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  } catch {
    // ignore browser audio restriction errors
  }
}
