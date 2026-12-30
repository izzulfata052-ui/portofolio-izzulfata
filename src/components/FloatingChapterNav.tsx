import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { UiCopy } from '../i18n/translations';
import { playRelayClick } from '../utils/studioSound';

interface FloatingChapterNavProps {
  route: 'home' | 'studies' | 'archive' | 'production';
  activeId: string;
  motionPaused: boolean;
  soundEnabled: boolean;
  copy: UiCopy['nav'];
  railCopy: UiCopy['rail'];
  closingCopy: UiCopy['closing'];
  onNavigateRoute: (next: 'home' | 'studies' | 'archive', hash?: string, cat?: string) => void;
  onToggleMotion: () => void;
  onToggleSound: () => void;
  onToggleLocale: () => void;
  onOpenCv: () => void;
  onPrintPdf: () => void;
}

export function FloatingChapterNav({
  route,
  activeId,
  motionPaused,
  soundEnabled,
  copy,
  railCopy,
  closingCopy,
  onNavigateRoute,
  onToggleMotion,
  onToggleSound,
  onToggleLocale,
  onOpenCv,
  onPrintPdf
}: FloatingChapterNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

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
    target: 'studies' | 'archive'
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
    routeTarget?: 'studies' | 'archive';
  }> = [
    { num: '01', label: copy.workLabel, href: '#selected-work' },
    { num: '02', label: copy.indexLabel, href: '#index' },
    { num: '03', label: copy.profile, href: '#behind-the-visuals' },
    { num: '04', label: copy.studiesLabel, href: '/studies', routeTarget: 'studies' },
    { num: '05', label: copy.archiveLabel, href: '/archive', routeTarget: 'archive' },
    { num: '06', label: copy.contact, href: '#contact' }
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
              aria-label={`Izzul Fata, ${copy.backToTop}`}
              aria-current={route === 'home' && activeId === 'top' ? 'location' : undefined}
              onClick={(e) => handleHomeAnchor(e, '#top')}
            >
              Izzul Fata
            </a>

            <nav className="sh-nav" aria-label={copy.ariaLabel}>
              <a
                href="#selected-work"
                className={`sh-link ${route === 'home' && activeId === 'selected-work' ? 'is-active' : ''}`}
                aria-current={route === 'home' && activeId === 'selected-work' ? 'location' : undefined}
                onClick={(e) => handleHomeAnchor(e, '#selected-work')}
              >
                {copy.workLabel}
              </a>
              <a
                href="#index"
                className={`sh-link ${route === 'home' && activeId === 'index' ? 'is-active' : ''}`}
                aria-current={route === 'home' && activeId === 'index' ? 'location' : undefined}
                onClick={(e) => handleHomeAnchor(e, '#index')}
              >
                {copy.indexLabel}
              </a>
              <a
                href="/studies"
                className={`sh-link ${route === 'studies' ? 'is-active' : ''}`}
                aria-current={route === 'studies' ? 'page' : undefined}
                onClick={(e) => handleRouteClick(e, 'studies')}
              >
                {copy.studiesLabel}
              </a>
              <a
                href="/archive"
                className={`sh-link ${route === 'archive' ? 'is-active' : ''}`}
                aria-current={route === 'archive' ? 'page' : undefined}
                onClick={(e) => handleRouteClick(e, 'archive')}
              >
                {copy.archiveLabel}
              </a>
              <a
                href="#behind-the-visuals"
                className={`sh-link ${route === 'home' && activeId === 'behind-the-visuals' ? 'is-active' : ''}`}
                aria-current={route === 'home' && activeId === 'behind-the-visuals' ? 'location' : undefined}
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
              <span className="nk-drawer-brand">Izzul Fata</span>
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

            <div className="nk-drawer-utils">
              {route === 'home' && (
                <button
                  type="button"
                  className="nk-drawer-util"
                  onClick={() => closeAndRun(onPrintPdf)}
                >
                  {closingCopy.pdfDeck}
                </button>
              )}
              <button
                type="button"
                className="nk-drawer-util"
                aria-pressed={motionPaused}
                onClick={() => closeAndRun(onToggleMotion)}
              >
                {motionPaused ? closingCopy.resumeMotion : closingCopy.pauseMotion}
              </button>
              <button
                type="button"
                className="nk-drawer-util"
                aria-pressed={soundEnabled}
                onClick={() => {
                  onToggleSound();
                }}
              >
                {soundEnabled ? closingCopy.soundOn : closingCopy.soundOff}
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
