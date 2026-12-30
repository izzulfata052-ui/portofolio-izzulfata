import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export interface PortfolioMotionCallbacks {
  onActiveSection?: (id: string) => void;
  onNavVisible?: (visible: boolean) => void;
}

export function usePortfolioMotion(
  rootRef: RefObject<HTMLElement | null>,
  motionPaused: boolean,
  depsKey: string,
  callbacks: PortfolioMotionCallbacks = {}
) {
  const cbRef = useRef(callbacks);
  cbRef.current = callbacks;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    let lastActive = '';
    let lastVisible = false;
    const reportActive = (id: string) => {
      if (id !== lastActive) {
        lastActive = id;
        cbRef.current.onActiveSection?.(id);
      }
    };
    const reportVisible = (v: boolean) => {
      if (v !== lastVisible) {
        lastVisible = v;
        cbRef.current.onNavVisible?.(v);
      }
    };

    let progressBar = root.querySelector('.chapter-nav-progress') as HTMLElement | null;
    const updateProgressBar = (p: number) => {
      if (!progressBar || !progressBar.isConnected) {
        progressBar = root.querySelector('.chapter-nav-progress') as HTMLElement | null;
      }
      if (progressBar) {
        progressBar.style.setProperty('--scroll-progress', String(Math.min(1, Math.max(0, p))));
      }
    };

    // Lightweight scroll spy active even when motion is paused or reduced
    const trackedIds = [
      'top',
      'selected-work',
      'index',
      'behind-the-visuals',
      'section-01',
      'section-02',
      'section-03',
      'section-04',
      'contact'
    ];
    const updateScrollSpy = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      updateProgressBar(window.scrollY / maxScroll);
      reportVisible(window.scrollY > 320);

      let current = 'top';
      for (const id of trackedIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= 160) current = id;
      }
      reportActive(current);
    };

    window.addEventListener('scroll', updateScrollSpy, { passive: true });
    updateScrollSpy();

    if (motionPaused || prefersReduced) {
      return () => {
        window.removeEventListener('scroll', updateScrollSpy);
      };
    }

    // 1. Lenis Smooth Scroll synced with GSAP ticker & ScrollTrigger
    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.09,
      wheelMultiplier: 0.95,
      smoothWheel: true,
      touchMultiplier: 1.2
    });
    const onLenisScroll = () => {
      ScrollTrigger.update();
      updateScrollSpy();
    };
    lenis.on('scroll', onLenisScroll);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onVisibilityChange = () => {
      if (document.hidden) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // Smooth internal anchor navigation via Lenis
    const onAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      if (hash === '#top') {
        e.preventDefault();
        lenis.scrollTo(0);
        return;
      }
      const dest = document.querySelector(hash);
      if (dest instanceof HTMLElement) {
        e.preventDefault();
        lenis.scrollTo(dest, { offset: -72 });
      }
    };
    root.addEventListener('click', onAnchorClick);

    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      // 2. Hero opening motion (opacity stays 1 so LCP never stalls)
      if (root.querySelector('.bh-cinema-stage')) {
        gsap.fromTo(
          '.bh-cinema-stage',
          { y: 16 },
          { y: 0, duration: 0.68, ease: 'power3.out', clearProps: 'transform' }
        );
      }
      if (root.querySelector('.bh-cinema-hud')) {
        gsap.fromTo(
          '.bh-cinema-hud',
          { y: 14 },
          { y: 0, duration: 0.72, ease: 'power3.out', delay: 0.06, clearProps: 'transform' }
        );
      }

      // 3. Interactive Production Crew Pass subtle pointer spring tilt
      const lyHost = root.querySelector('.bh-lanyard-stage') as HTMLElement | null;
      const lyStage = lyHost?.querySelector('.ly-stage') as HTMLElement | null;
      if (lyHost && lyStage && finePointer) {
        gsap.set(lyStage, { transformPerspective: 900 });
        const qRY = gsap.quickTo(lyStage, 'rotationY', { duration: 0.6, ease: 'power3.out' });
        const qRX = gsap.quickTo(lyStage, 'rotationX', { duration: 0.6, ease: 'power3.out' });
        const qX = gsap.quickTo(lyStage, 'x', { duration: 0.6, ease: 'power3.out' });
        const qY = gsap.quickTo(lyStage, 'y', { duration: 0.6, ease: 'power3.out' });

        const onLyMove = (e: PointerEvent) => {
          const r = lyHost.getBoundingClientRect();
          const nx = (e.clientX - r.left) / Math.max(r.width, 1) - 0.5;
          const ny = (e.clientY - r.top) / Math.max(r.height, 1) - 0.5;
          qRY(nx * 14);
          qRX(-ny * 10);
          qX(nx * 8);
          qY(ny * 8);
        };
        const onLyLeave = () => {
          qRY(0);
          qRX(0);
          qX(0);
          qY(0);
        };
        lyHost.addEventListener('pointermove', onLyMove);
        lyHost.addEventListener('pointerleave', onLyLeave);
        cleanups.push(() => {
          lyHost.removeEventListener('pointermove', onLyMove);
          lyHost.removeEventListener('pointerleave', onLyLeave);
        });
      }

      // Profile Timeline gentle stagger
      const tlRows = gsap.utils.toArray<HTMLElement>('.bh-tl-row');
      if (tlRows.length > 0) {
        gsap.fromTo(
          tlRows,
          { x: -12, opacity: 0.86 },
          {
            x: 0,
            opacity: 1,
            duration: 0.52,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.bh-profile-bottom',
              start: 'top 88%',
              toggleActions: 'play none none none'
            }
          }
        );
      }

      // 4. Broadcast Field Monitor Dividers 01..04
      gsap.utils.toArray<HTMLElement>('.bh-divider').forEach((div) => {
        const slideR = div.querySelector('.bh-div-reveal-r');
        const slideL = div.querySelector('.bh-div-reveal-l');
        const monitor = div.querySelector('.field-monitor-wrap');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: div,
            start: 'top 88%',
            toggleActions: 'play none none none'
          }
        });

        if (slideR) {
          tl.fromTo(
            slideR,
            { x: 28, opacity: 0.9 },
            { x: 0, opacity: 1, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' },
            0
          );
        }
        if (slideL) {
          tl.fromTo(
            slideL,
            { x: -28, opacity: 0.9 },
            { x: 0, opacity: 1, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' },
            0
          );
        }
        if (monitor) {
          tl.fromTo(
            monitor,
            { scale: 0.95, y: 10 },
            { scale: 1, y: 0, duration: 0.65, ease: 'power3.out', clearProps: 'transform' },
            0.04
          );
        }
      });

      // 5. Pillar-Specific Board Choreography
      gsap.utils.toArray<HTMLElement>('.bh-board').forEach((board) => {
        if (board.classList.contains('bh-board--photo')) {
          const frames = board.querySelectorAll('.bph-grid .bph-frame-btn, .bph-grid .slot-visual');
          if (frames.length) {
            gsap.fromTo(
              frames,
              { y: 18 },
              {
                y: 0,
                duration: 0.66,
                stagger: 0.065,
                ease: 'power3.out',
                clearProps: 'transform',
                scrollTrigger: { trigger: board, start: 'top 88%', toggleActions: 'play none none none' }
              }
            );
          }
        } else {
          gsap.fromTo(
            board,
            { y: 20 },
            {
              y: 0,
              duration: 0.64,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: { trigger: board, start: 'top 90%', toggleActions: 'play none none none' }
            }
          );
        }

        const innerImgs = board.querySelectorAll('.b02a-hero-slot img, .b02c-right img');
        innerImgs.forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -2.5, scale: 1.05 },
            {
              yPercent: 2.5,
              scale: 1.05,
              ease: 'none',
              scrollTrigger: { trigger: board, start: 'top bottom', end: 'bottom top', scrub: 0.7 }
            }
          );
        });
      });

      // 6. Layered 3D Pointer Depth Tilt on Web & 3D Dev stage
      if (finePointer) {
        gsap.utils.toArray<HTMLElement>('[data-depth-stage="web3d"]').forEach((stage) => {
          const browser = stage.querySelector('.bwb-browser') as HTMLElement | null;
          const mobile = stage.querySelector('.bwb-mobile') as HTMLElement | null;
          if (!browser && !mobile) return;
          if (browser) gsap.set(browser, { transformPerspective: 1000 });
          if (mobile) gsap.set(mobile, { transformPerspective: 1000 });
          const qBRY = browser ? gsap.quickTo(browser, 'rotationY', { duration: 0.5, ease: 'power3.out' }) : null;
          const qBRX = browser ? gsap.quickTo(browser, 'rotationX', { duration: 0.5, ease: 'power3.out' }) : null;
          const qMRY = mobile ? gsap.quickTo(mobile, 'rotationY', { duration: 0.48, ease: 'power3.out' }) : null;
          const qMRX = mobile ? gsap.quickTo(mobile, 'rotationX', { duration: 0.48, ease: 'power3.out' }) : null;
          const qMX = mobile ? gsap.quickTo(mobile, 'x', { duration: 0.52, ease: 'power3.out' }) : null;
          const qMY = mobile ? gsap.quickTo(mobile, 'y', { duration: 0.52, ease: 'power3.out' }) : null;

          const onMove = (e: PointerEvent) => {
            const r = stage.getBoundingClientRect();
            const nx = (e.clientX - r.left) / Math.max(r.width, 1) - 0.5;
            const ny = (e.clientY - r.top) / Math.max(r.height, 1) - 0.5;
            qBRY?.(nx * 6);
            qBRX?.(-ny * 4.5);
            qMRY?.(nx * 10);
            qMRX?.(-ny * 6.5);
            qMX?.(-nx * 14);
            qMY?.(-ny * 10);
          };
          const onLeave = () => {
            qBRY?.(0);
            qBRX?.(0);
            qMRY?.(0);
            qMRX?.(0);
            qMX?.(0);
            qMY?.(0);
          };
          stage.addEventListener('pointermove', onMove);
          stage.addEventListener('pointerleave', onLeave);
          cleanups.push(() => {
            stage.removeEventListener('pointermove', onMove);
            stage.removeEventListener('pointerleave', onLeave);
          });
        });

        // Subtle Magnetic Glide on End Slate contact pills
        gsap.utils.toArray<HTMLElement>('[data-magnetic="true"]').forEach((el) => {
          const qX = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
          const qY = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });
          const onMove = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            qX(gsap.utils.clamp(-5, 5, (e.clientX - cx) * 0.18));
            qY(gsap.utils.clamp(-5, 5, (e.clientY - cy) * 0.18));
          };
          const onLeave = () => {
            qX(0);
            qY(0);
          };
          el.addEventListener('pointermove', onMove);
          el.addEventListener('pointerleave', onLeave);
          cleanups.push(() => {
            el.removeEventListener('pointermove', onMove);
            el.removeEventListener('pointerleave', onLeave);
          });
        });
      }

      // 7. Selected Work subtle card scroll reveal & End Slate reveal
      const swItems = gsap.utils.toArray<HTMLElement>('.sw-grid--editorial .sw-item');
      if (swItems.length > 0) {
        gsap.fromTo(
          swItems,
          { y: 18 },
          {
            y: 0,
            duration: 0.62,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: '.sw-grid--editorial', start: 'top 90%', toggleActions: 'play none none none' }
          }
        );
      }

      const slateEl = root.querySelector('.bh-closing-slate') as HTMLElement | null;
      if (slateEl) {
        gsap.fromTo(
          slateEl,
          { y: 20 },
          {
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: slateEl, start: 'top 90%', toggleActions: 'play none none none' }
          }
        );
      }
    }, root);

    let refreshTimer = 0;
    let unmounted = false;
    const scheduleRefresh = () => {
      if (unmounted) return;
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        if (!unmounted) ScrollTrigger.refresh();
      }, 120);
    };
    ScrollTrigger.refresh();
    document.fonts?.ready.then(scheduleRefresh).catch(() => undefined);

    return () => {
      unmounted = true;
      window.clearTimeout(refreshTimer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('scroll', updateScrollSpy);
      cleanups.forEach((fn) => fn());
      root.removeEventListener('click', onAnchorClick);
      ctx.revert();
      gsap.ticker.remove(onTick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
    };
  }, [rootRef, motionPaused, depsKey]);
}
