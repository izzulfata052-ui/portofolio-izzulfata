import { useEffect, useState } from 'react';

/**
 * Shared 25fps SMPTE timecode hook synced with global motion pause,
 * prefers-reduced-motion, and document visibility.
 */
export function useSmpteTimecode(paused: boolean): string {
  const [frames, setFrames] = useState(26 * 25);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || prefersReduced) {
      return undefined;
    }

    const tick = () => {
      if (document.hidden) return;
      setFrames((prev) => (prev + 1) % (60 * 60 * 25));
    };

    const timer = window.setInterval(tick, 40);
    return () => window.clearInterval(timer);
  }, [paused]);

  const ff = frames % 25;
  const totalSec = Math.floor(frames / 25);
  const ss = totalSec % 60;
  const mm = Math.floor(totalSec / 60) % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `01:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
}
