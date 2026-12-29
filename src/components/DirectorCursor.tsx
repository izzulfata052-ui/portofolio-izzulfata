import { useEffect, useRef, useState } from 'react';

interface DirectorCursorProps {
  disabled: boolean;
}

const TARGET_SELECTOR =
  '[data-cursor], .reel-play-overlay, .bbr-quad-cell, .bbr-ch-btn, .bh-hero-thumb, .slot-img-btn, .bph-frame-btn, .three-watch-canvas-wrap, .three-trio-canvas-wrap';

function resolveCursorLabel(el: Element): string {
  const explicit = el.getAttribute('data-cursor');
  if (explicit) return explicit;
  if (el.matches('.reel-play-overlay')) return 'PLAY';
  if (el.matches('.bbr-quad-cell, .bbr-ch-btn, .bh-hero-thumb')) return 'CUT';
  if (el.matches('.three-watch-canvas-wrap, .three-trio-canvas-wrap')) return 'DRAG 3D';
  return 'VIEW';
}

export function DirectorCursor({ disabled }: DirectorCursorProps) {
  const pillRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState('VIEW');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (disabled) {
      setVisible(false);
      return undefined;
    }

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return undefined;

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;
    let active = false;
    let currentLabel = '';

    const applyTransform = () => {
      const node = pillRef.current;
      if (node) {
        node.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
      }
    };

    const tick = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      applyTransform();
      const dx = Math.abs(targetX - curX);
      const dy = Math.abs(targetY - curY);
      if (active || dx > 0.4 || dy > 0.4) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const nextX = e.clientX + 18;
      const nextY = e.clientY + 18;
      if (!active) {
        curX = nextX;
        curY = nextY;
      }
      targetX = nextX;
      targetY = nextY;

      const hit = (e.target as Element | null)?.closest?.(TARGET_SELECTOR) ?? null;
      if (hit) {
        const nextLabel = resolveCursorLabel(hit);
        if (nextLabel !== currentLabel) {
          currentLabel = nextLabel;
          setLabel(nextLabel);
        }
        if (!active) {
          active = true;
          setVisible(true);
        }
        ensureLoop();
      } else if (active) {
        active = false;
        setVisible(false);
        ensureLoop();
      }
    };

    const onLeave = () => {
      active = false;
      setVisible(false);
    };

    const onScroll = () => {
      if (active) {
        active = false;
        setVisible(false);
      }
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <div
      ref={pillRef}
      className={`director-cursor ${visible ? 'is-visible' : ''}`}
      aria-hidden="true"
    >
      <span className="director-cursor-dot" />
      <span className="director-cursor-label">{label}</span>
    </div>
  );
}
