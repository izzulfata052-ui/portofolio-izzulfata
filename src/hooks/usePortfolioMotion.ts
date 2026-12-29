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

    // Lightweight scroll spy that works even when motion is paused or reduced
    const trackedIds = ['top', 'behind-the-visuals', 'section-01', 'section-02', 'section-03', 'section-04', 'contact'];
    const updateScrollSpy = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      updateProgressBar(window.scrollY / maxScroll);
      reportVisible(window.scrollY > 380);

      let current = 'top';
      for (const id of trackedIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= 180) current = id;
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

    // 1. Lenis Smooth Scroll synced with GSAP ticker & ScrollTrigger (single RAF owner)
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
      // 2. Rehearsed Hero Opening Sequence (one-shot pill expand stays 100% legible!)
      gsap.fromTo(
        '.bh-morph-h1',
        { y: 20, opacity: 0.92 },
        { y: 0, opacity: 1, duration: 0.72, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
      gsap.fromTo(
        '.bh-hero-stage',
        { y: 24, scale: 0.985, clipPath: 'inset(2.5% 2.5% 2.5% 2.5% round 36px)' },
        {
          y: 0,
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0% round 36px)',
          duration: 0.88,
          ease: 'power3.out',
          delay: 0.06,
          clearProps: 'transform,clipPath'
        }
      );

      const pill = root.querySelector('.bh-name-pill-morph');
      const pillInner = root.querySelector('.bh-name-pill-inner');
      if (pill && pillInner) {
        gsap.fromTo(
          pill,
          { clipPath: 'inset(0% 34% 0% 34% round 999px)', y: 10 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 999px)',
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            delay: 0.18,
            clearProps: 'clipPath,transform'
          }
        );
        gsap.fromTo(
          pillInner,
          { opacity: 0.25 },
          { opacity: 1, duration: 0.45, ease: 'power2.out', delay: 0.48, clearProps: 'opacity' }
        );
      }

      // Independent CSS translate parallax on hero layers (zero conflict with @keyframes transform!)
      const heroEl = root.querySelector('.bh-hero') as HTMLElement | null;
      if (heroEl) {
        const heroDepths = [6, 18, 22, 14, 24];
        const heroLayers = heroDepths.map((_, i) => heroEl.querySelector(`.bh-px-hero-${i}`) as HTMLElement | null);
        const qHeroX = heroLayers.map((el) =>
          el ? gsap.quickTo(el, '--mx', { duration: 0.6, ease: 'power3.out' }) : null
        );
        const qHeroY = heroLayers.map((el) =>
          el ? gsap.quickTo(el, '--my', { duration: 0.6, ease: 'power3.out' }) : null
        );

        const onHeroMove = (e: PointerEvent) => {
          const r = heroEl.getBoundingClientRect();
          const nx = (e.clientX - r.left) / Math.max(r.width, 1) - 0.5;
          const ny = (e.clientY - r.top) / Math.max(r.height, 1) - 0.5;
          heroDepths.forEach((d, i) => {
            qHeroX[i]?.(nx * d);
            qHeroY[i]?.(ny * d);
          });
        };
        const onHeroLeave = () => {
          heroDepths.forEach((_, i) => {
            qHeroX[i]?.(0);
            qHeroY[i]?.(0);
          });
        };
        heroEl.addEventListener('pointermove', onHeroMove);
        heroEl.addEventListener('pointerleave', onHeroLeave);
        cleanups.push(() => {
          heroEl.removeEventListener('pointermove', onHeroMove);
          heroEl.removeEventListener('pointerleave', onHeroLeave);
        });

        const pxWrap = heroEl.querySelector('.bh-hero-parallax');
        if (pxWrap) {
          gsap.to(pxWrap, {
            y: -26,
            ease: 'none',
            scrollTrigger: {
              trigger: heroEl,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.9
            }
          });
        }
      }

      // 3. Interactive Lanyard Spring Physics
      const lyHost = root.querySelector('.bh-lanyard-stage') as HTMLElement | null;
      const lyStage = lyHost?.querySelector('.ly-stage') as HTMLElement | null;
      if (lyHost && lyStage) {
        gsap.set(lyStage, { transformPerspective: 900 });
        const qRY = gsap.quickTo(lyStage, 'rotationY', { duration: 0.65, ease: 'power3.out' });
        const qRX = gsap.quickTo(lyStage, 'rotationX', { duration: 0.65, ease: 'power3.out' });
        const qX = gsap.quickTo(lyStage, 'x', { duration: 0.65, ease: 'power3.out' });
        const qY = gsap.quickTo(lyStage, 'y', { duration: 0.65, ease: 'power3.out' });

        const onLyMove = (e: PointerEvent) => {
          const r = lyHost.getBoundingClientRect();
          const nx = (e.clientX - r.left) / Math.max(r.width, 1) - 0.5;
          const ny = (e.clientY - r.top) / Math.max(r.height, 1) - 0.5;
          qRY(nx * 18);
          qRX(-ny * 12);
          qX(nx * 12);
          qY(ny * 10);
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
          { x: -14, opacity: 0.85 },
          {
            x: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.055,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.bh-profile-bottom',
              start: 'top 88%',
              once: true,
              fastScrollEnd: true
            }
          }
        );
      }

      // 4. 3D Sculpted Clay Toolkit Editorial Stagger & Scoped quickTo Hover
      const toolkitCards = gsap.utils.toArray<HTMLElement>('.bh-toolkit-grid .bh-keycap-3d');
      if (toolkitCards.length > 0) {
        gsap.fromTo(
          toolkitCards,
          { scale: 0.9, y: 20, opacity: 0.85 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.065,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.bh-toolkit-grid',
              start: 'top 86%',
              once: true,
              fastScrollEnd: true
            }
          }
        );

        toolkitCards.forEach((card) => {
          const qScale = gsap.quickTo(card, 'scale', { duration: 0.34, ease: 'power3.out' });
          const onEnter = () => qScale(1.07);
          const onLeave = () => qScale(1);
          card.addEventListener('pointerenter', onEnter);
          card.addEventListener('pointerleave', onLeave);
          cleanups.push(() => {
            card.removeEventListener('pointerenter', onEnter);
            card.removeEventListener('pointerleave', onLeave);
          });
        });
      }

      // 5. Section Dividers 01..04 Directional Masked Slide-Ins + 3D Scrubbed LCD Float
      gsap.utils.toArray<HTMLElement>('.bh-divider').forEach((div) => {
        const slideR = div.querySelector('.bh-div-reveal-r');
        const slideL = div.querySelector('.bh-div-reveal-l');
        const pillEl = div.querySelector('.bh-stack-pill');
        const lcd = div.querySelector('.retro-lcd-wrap');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: div,
            start: 'top 86%',
            once: true,
            fastScrollEnd: true
          }
        });

        if (slideR) {
          tl.fromTo(
            slideR,
            { x: 38, opacity: 0.88 },
            { x: 0, opacity: 1, duration: 0.72, ease: 'power3.out', clearProps: 'transform,opacity' },
            0
          );
        }
        if (slideL) {
          tl.fromTo(
            slideL,
            { x: -38, opacity: 0.88 },
            { x: 0, opacity: 1, duration: 0.72, ease: 'power3.out', clearProps: 'transform,opacity' },
            0
          );
        }
        if (pillEl) {
          tl.fromTo(
            pillEl,
            { scale: 0.94, y: 14 },
            { scale: 1, y: 0, duration: 0.72, ease: 'power3.out', clearProps: 'transform' },
            0.08
          );
        }
        if (lcd) {
          gsap.set(lcd, { transformPerspective: 800 });
          tl.fromTo(
            lcd,
            { scale: 0.93, rotation: -3 },
            { scale: 1, rotation: 0, duration: 0.78, ease: 'power4.out', clearProps: 'scale,rotation' },
            0.04
          );
          gsap.fromTo(
            lcd,
            { y: 18, rotationY: -7 },
            {
              y: -18,
              rotationY: 7,
              ease: 'none',
              scrollTrigger: {
                trigger: div,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.9
              }
            }
          );
        }
      });

      // 6. Pillar-Specific Board Choreography (Zero Identical Template Stamping)
      gsap.utils.toArray<HTMLElement>('.bh-board').forEach((board) => {
        if (board.classList.contains('bh-board--broadcast')) {
          gsap.fromTo(
            board,
            { scale: 0.985, y: 20 },
            {
              scale: 1,
              y: 0,
              duration: 0.68,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: { trigger: board, start: 'top 90%', once: true, fastScrollEnd: true }
            }
          );
          const chapters = board.querySelectorAll('.bbr-ch-btn');
          if (chapters.length) {
            gsap.fromTo(
              chapters,
              { y: 12, opacity: 0.85 },
              {
                y: 0,
                opacity: 1,
                duration: 0.45,
                stagger: 0.05,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: { trigger: chapters[0], start: 'top 92%', once: true, fastScrollEnd: true }
              }
            );
          }
        } else if (board.classList.contains('bh-board--photo')) {
          const frames = board.querySelectorAll('.bph-grid .bph-frame-btn, .bph-grid .slot-visual');
          if (frames.length) {
            gsap.fromTo(
              frames,
              { clipPath: 'inset(0% 0% 12% 0% round 16px)', y: 18 },
              {
                clipPath: 'inset(0% 0% 0% 0% round 16px)',
                y: 0,
                duration: 0.72,
                stagger: 0.08,
                ease: 'power3.out',
                clearProps: 'clipPath,transform',
                scrollTrigger: { trigger: '.bph-grid', start: 'top 88%', once: true, fastScrollEnd: true }
              }
            );
          }
        } else if (board.classList.contains('bh-board--web3d')) {
          gsap.fromTo(
            board,
            { y: 24, opacity: 0.95 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: { trigger: board, start: 'top 90%', once: true, fastScrollEnd: true }
            }
          );
        } else {
          // Folio settle on editorial, brand & 3D boards
          gsap.fromTo(
            board,
            { y: 26, rotationX: 2.5, transformPerspective: 1200 },
            {
              y: 0,
              rotationX: 0,
              duration: 0.72,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: { trigger: board, start: 'top 90%', once: true, fastScrollEnd: true }
            }
          );
        }

        // Gentle scrubbed inner image parallax on full-bleed hero shots
        const innerImgs = board.querySelectorAll('.b02a-hero-slot img, .b02b-hero-flush img, .b02c-hero-overlap img');
        innerImgs.forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -3, scale: 1.06 },
            {
              yPercent: 3,
              scale: 1.06,
              ease: 'none',
              scrollTrigger: { trigger: board, start: 'top bottom', end: 'bottom top', scrub: 0.7 }
            }
          );
        });

        const swatches = board.querySelectorAll('.bh-dot-swatches span, .b01b-swatch-row--top span');
        if (swatches.length) {
          gsap.fromTo(
            swatches,
            { scale: 0.78, opacity: 0.7 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.52,
              stagger: 0.035,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: { trigger: swatches[0], start: 'top 90%', once: true, fastScrollEnd: true }
            }
          );
        }
      });

      // Layered 3D Pointer Depth Tilt on Web & 3D Dev stage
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

        // Subtle Magnetic Glide on hero smiley & closing contact pills
        gsap.utils.toArray<HTMLElement>('[data-magnetic="true"]').forEach((el) => {
          const qX = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
          const qY = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });
          const onMove = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            qX(gsap.utils.clamp(-6, 6, (e.clientX - cx) * 0.22));
            qY(gsap.utils.clamp(-6, 6, (e.clientY - cy) * 0.22));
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

      // 7. Closing Board One-Shot Typewriter (Compositor-Only clipPath) + Blur-to-Sharp Contact Pills + 2.5D Parallax
      const typeEl = root.querySelector('.bh-typewriter') as HTMLElement | null;
      if (typeEl) {
        gsap.fromTo(
          typeEl,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.25,
            ease: 'steps(19)',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: typeEl,
              start: 'top 90%',
              once: true,
              fastScrollEnd: true
            }
          }
        );
      }

      const leftPills = gsap.utils.toArray<HTMLElement>('.bh-flank-col--left .bh-float-pill');
      const rightPills = gsap.utils.toArray<HTMLElement>('.bh-flank-col--right .bh-float-pill');
      if (leftPills.length) {
        gsap.fromTo(
          leftPills,
          { x: -18, filter: 'blur(5px)', opacity: 0.55 },
          {
            x: 0,
            filter: 'blur(0px)',
            opacity: 1,
            duration: 0.72,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'filter,transform,opacity',
            scrollTrigger: { trigger: '.bh-closing-composition', start: 'top 88%', once: true, fastScrollEnd: true }
          }
        );
      }
      if (rightPills.length) {
        gsap.fromTo(
          rightPills,
          { x: 18, filter: 'blur(5px)', opacity: 0.55 },
          {
            x: 0,
            filter: 'blur(0px)',
            opacity: 1,
            duration: 0.72,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'filter,transform,opacity',
            scrollTrigger: { trigger: '.bh-closing-composition', start: 'top 88%', once: true, fastScrollEnd: true }
          }
        );
      }

      const closeEl = root.querySelector('.bh-thankyou-stage') as HTMLElement | null;
      if (closeEl) {
        const closeDepths = [6, 20, 18, 16, 22];
        const closeLayers = closeDepths.map((_, i) => closeEl.querySelector(`.bh-px-close-${i}`) as HTMLElement | null);
        const qCloseX = closeLayers.map((el) =>
          el ? gsap.quickTo(el, '--mx', { duration: 0.6, ease: 'power3.out' }) : null
        );
        const qCloseY = closeLayers.map((el) =>
          el ? gsap.quickTo(el, '--my', { duration: 0.6, ease: 'power3.out' }) : null
        );

        const onCloseMove = (e: PointerEvent) => {
          const r = closeEl.getBoundingClientRect();
          const nx = (e.clientX - r.left) / Math.max(r.width, 1) - 0.5;
          const ny = (e.clientY - r.top) / Math.max(r.height, 1) - 0.5;
          closeDepths.forEach((d, i) => {
            qCloseX[i]?.(nx * d);
            qCloseY[i]?.(ny * d);
          });
        };
        const onCloseLeave = () => {
          closeDepths.forEach((_, i) => {
            qCloseX[i]?.(0);
            qCloseY[i]?.(0);
          });
        };
        closeEl.addEventListener('pointermove', onCloseMove);
        closeEl.addEventListener('pointerleave', onCloseLeave);
        cleanups.push(() => {
          closeEl.removeEventListener('pointermove', onCloseMove);
          closeEl.removeEventListener('pointerleave', onCloseLeave);
        });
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
