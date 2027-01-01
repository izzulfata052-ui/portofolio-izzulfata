import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { UiCopy } from '../i18n/translations';
import { playRelayClick } from '../utils/studioSound';

interface FloatingChapterNavProps {
  route: 'home' | 'studies' | 'archive' | 'production' | 'photography';
  activeId: string;
  soundEnabled: boolean;
  copy: UiCopy['nav'];
  railCopy: UiCopy['rail'];
  closingCopy: UiCopy['closing'];
  onNavigateRoute: (next: 'home' | 'studies' | 'archive' | 'photography', hash?: string, cat?: string) => void;
  onToggleLocale: () => void;
  onOpenCv: () => void;
  onPrintPdf: () => void;
}

export function FloatingChapterNav({
  route,
  activeId,
  soundEnabled,
  copy,
  railCopy,
  closingCopy,
  onNavigateRoute,
  onToggleLocale,
  onOpenCv,
  onPrintPdf
}: FloatingChapterNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0
  });
  const navRef = useRef<HTMLElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const measure = () => {
      const target = hoveredHref
        ? (nav.querySelector(`a[href="${hoveredHref}"]`) as HTMLElement | null)
        : (nav.querySelector('.sh-link.is-active') as HTMLElement | null);
      if (!target || target.offsetWidth === 0) {
        setPillStyle((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
        return;
      }
      setPillStyle({
        left: target.offsetLeft,
        width: target.offsetWidth,
        opacity: 1
      });
    };

    measure();
    window.addEventListener('resize', measure);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measure);
      ro.observe(nav);
    }
    return () => {
      window.removeEventListener('resize', measure);
      ro?.disconnect();
    };
  }, [route, activeId, hoveredHref, copy]);

  useEffect(() => {
    if (!menuOpen) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const handleHomeAnchor = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (route !== 'home' && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      playRelayClick(soundEnabled);
      onNavigateRoute('home', hash);
    }
  };

  const handleRouteClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: 'studies' | 'archive' | 'photography'
  ) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      playRelayClick(soundEnabled);
      onNavigateRoute(target);
    }
  };

  const drawerLinks: Array<{
    num: string;
    label: string;
    href: string;
    routeTarget?: 'studies' | 'archive' | 'photography';
  }> = [
    { num: '01', label: copy.workLabel, href: '#selected-work' },
    { num: '02', label: copy.indexLabel, href: '#index' },
    { num: '03', label: 'Bukanofficial Photograph', href: '/photography', routeTarget: 'photography' },
    { num: '04', label: copy.profile, href: '#behind-the-visuals' },
    { num: '05', label: copy.studiesLabel, href: '/studies', routeTarget: 'studies' },
    { num: '06', label: copy.archiveLabel, href: '/archive', routeTarget: 'archive' },
    { num: '07', label: copy.contact, href: '#contact' }
  ];

  const closeAndRun = (fn: () => void) => {
    setMenuOpen(false);
    fn();
  };

  return (
    <>
      <header className="studio-header sillage-bar print-hide">
        <div className="sh-inner">
          <div className="sh-left">
            <a
              href="#top"
              className="sh-brand"
              aria-label={`Izzulfata, ${copy.backToTop}`}
              aria-current={route === 'home' && activeId === 'top' ? 'location' : undefined}
              onClick={(e) => handleHomeAnchor(e, '#top')}
            >
              Izzulfata
            </a>

            <nav
              ref={navRef}
              className="sh-nav"
              aria-label={copy.ariaLabel}
              onMouseLeave={() => setHoveredHref(null)}
            >
              <span
                className="sh-nav-pill"
                aria-hidden="true"
                style={{
                  transform: `translateX(${pillStyle.left}px)`,
                  width: `${pillStyle.width}px`,
                  opacity: pillStyle.opacity
                }}
              />
              <a
                href="#selected-work"
                className={`sh-link ${route === 'home' && activeId === 'selected-work' ? 'is-active' : ''}`}
                aria-current={route === 'home' && activeId === 'selected-work' ? 'location' : undefined}
                onMouseEnter={() => setHoveredHref('#selected-work')}
                onClick={(e) => handleHomeAnchor(e, '#selected-work')}
              >
                {copy.workLabel}
              </a>
              <a
                href="#index"
                className={`sh-link ${route === 'home' && activeId === 'index' ? 'is-active' : ''}`}
                aria-current={route === 'home' && activeId === 'index' ? 'location' : undefined}
                onMouseEnter={() => setHoveredHref('#index')}
                onClick={(e) => handleHomeAnchor(e, '#index')}
              >
                {copy.indexLabel}
              </a>
              <a
                href="/photography"
                className={`sh-link ${route === 'photography' ? 'is-active' : ''}`}
                aria-current={route === 'photography' ? 'page' : undefined}
                onMouseEnter={() => setHoveredHref('/photography')}
                onClick={(e) => handleRouteClick(e, 'photography')}
              >
                {copy.photoLabel}
              </a>
              <a
                href="/studies"
                className={`sh-link ${route === 'studies' ? 'is-active' : ''}`}
                aria-current={route === 'studies' ? 'page' : undefined}
                onMouseEnter={() => setHoveredHref('/studies')}
                onClick={(e) => handleRouteClick(e, 'studies')}
              >
                {copy.studiesLabel}
              </a>
              <a
                href="/archive"
                className={`sh-link ${route === 'archive' ? 'is-active' : ''}`}
                aria-current={route === 'archive' ? 'page' : undefined}
                onMouseEnter={() => setHoveredHref('/archive')}
                onClick={(e) => handleRouteClick(e, 'archive')}
              >
                {copy.archiveLabel}
              </a>
              <a
                href="#behind-the-visuals"
                className={`sh-link ${route === 'home' && activeId === 'behind-the-visuals' ? 'is-active' : ''}`}
                aria-current={route === 'home' && activeId === 'behind-the-visuals' ? 'location' : undefined}
                onMouseEnter={() => setHoveredHref('#behind-the-visuals')}
                onClick={(e) => handleHomeAnchor(e, '#behind-the-visuals')}
              >
                {copy.profile}
              </a>
            </nav>
          </div>

          <div className="sh-right rail-desktop">
            <button
              type="button"
              className="sh-action rail-btn rail-btn--cv"
              aria-label={railCopy.cvAria}
              onClick={() => {
                playRelayClick(soundEnabled);
                onOpenCv();
              }}
            >
              {railCopy.cv}
            </button>
            <button
              type="button"
              className="sh-action rail-btn rail-btn--lang"
              aria-label={railCopy.langAria}
              onClick={onToggleLocale}
            >
              {railCopy.langButton}
            </button>
            <a
              href="#contact"
              className={`sh-action sh-contact-link ${route === 'home' && activeId === 'contact' ? 'is-active' : ''}`}
              aria-current={route === 'home' && activeId === 'contact' ? 'location' : undefined}
              onClick={(e) => handleHomeAnchor(e, '#contact')}
            >
              {copy.contact}
            </a>
          </div>

          <div className="sh-mobile-actions">
            <button
              type="button"
              className="sh-action rail-btn--cv"
              aria-label={railCopy.cvAria}
              onClick={() => {
                playRelayClick(soundEnabled);
                onOpenCv();
              }}
            >
              {railCopy.cv}
            </button>
            <button
              type="button"
              className="sh-action rail-btn--lang"
              aria-label={railCopy.langAria}
              onClick={onToggleLocale}
            >
              {railCopy.langButton}
            </button>
            <button
              type="button"
              className="sh-action sh-menu-trigger"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => {
                playRelayClick(soundEnabled);
                setMenuOpen((prev) => !prev);
              }}
            >
              {menuOpen ? copy.menuClose : copy.menuOpen}
            </button>
          </div>
        </div>
        <span className="chapter-nav-progress" aria-hidden="true" />
      </header>

      {menuOpen &&
        createPortal(
          <div
            id="mobile-nav-drawer"
            className="nk-drawer print-hide"
            role="dialog"
            aria-modal="true"
            aria-label={copy.drawerAria}
          >
            <div className="nk-drawer-head">
              <span className="nk-drawer-brand">Izzulfata</span>
              <button
                ref={closeBtnRef}
                type="button"
                className="nk-drawer-close"
                onClick={() => setMenuOpen(false)}
              >
                {copy.menuClose}
              </button>
            </div>

            <nav className="nk-drawer-nav" aria-label={copy.ariaLabel}>
              {drawerLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="nk-drawer-link"
                  onClick={(e) => {
                    setMenuOpen(false);
                    if (item.routeTarget) {
                      handleRouteClick(e, item.routeTarget);
                    } else {
                      handleHomeAnchor(e, item.href);
                    }
                  }}
                >
                  <span className="nk-drawer-num">{item.num}</span>
                  <span className="nk-drawer-text">{item.label}</span>
                </a>
              ))}
            </nav>

            {route === 'home' && (
              <div className="nk-drawer-utils">
                <button
                  type="button"
                  className="nk-drawer-util"
                  onClick={() => closeAndRun(onPrintPdf)}
                >
                  {closingCopy.pdfDeck}
                </button>
              </div>
            )}
          </div>,
          document.body
        )}
    </>
  );
}
