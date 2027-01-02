/**
 * Global single-active-media coordinator.
 * Whenever any <video> or <audio> begins playing anywhere in the portfolio
 * (including native HTML5 controls or the fullscreen VideoTheaterModal),
 * every other media element currently playing is paused automatically.
 */
export function pauseAllVideos(except?: HTMLMediaElement | null): void {
  if (typeof document === 'undefined') return;
  const mediaEls = document.querySelectorAll<HTMLMediaElement>('video, audio');
  mediaEls.forEach((el) => {
    if (el !== except && !el.paused) {
      el.pause();
    }
  });
}

export function installGlobalMediaCoordinator(): () => void {
  if (typeof document === 'undefined') return () => undefined;
  const handlePlayCapture = (event: Event) => {
    const target = event.target;
    if (target instanceof HTMLMediaElement) {
      pauseAllVideos(target);
    }
  };
  document.addEventListener('play', handlePlayCapture, true);
  return () => {
    document.removeEventListener('play', handlePlayCapture, true);
  };
}
