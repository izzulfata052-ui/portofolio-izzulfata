import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { UiCopy } from '../i18n/translations';
import { playRelayClick } from '../utils/studioSound';

interface FloatingChapterNavProps {
  isCleanView: boolean;
  activeId: string;
  motionPaused: boolean;
  soundEnabled: boolean;
  copy: UiCopy['nav'];
  railCopy: UiCopy['rail'];
  closingCopy: UiCopy['closing'];
  onToggleMotion: () => void;
  onToggleSound: () => void;
  onToggleLocale: () => void;
  onOpenCv: () => void;
  onPrintPdf: () => void;
}

export function FloatingChapterNav({
  isCleanView,
  activeId,
  motionPaused,
  soundEnabled,
  copy,
  railCopy,
  closingCopy,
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

  if (isCleanView) return null;

  const drawerLinks = [
    { num: '01', label: copy.workLabel, href: '#selected-work' },
    { num: '02', label: copy.indexLabel, href: '#index' },
    { num: '03', label: copy.profile, href: '#behind-the-visuals' },
    { num: '04', label: copy.contact, href: '#contact' }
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
              aria-current={activeId === 'top' ? 'location' : undefined}
            >
              Izzul Fata
            </a>

            <nav className="sh-nav" aria-label={copy.ariaLabel}>
              <a
                href="#selected-work"
                className={`sh-link ${activeId === 'selected-work' ? 'is-active' : ''}`}
                aria-current={activeId === 'selected-work' ? 'location' : undefined}
              >
                {copy.workLabel}
              </a>
              <a
                href="#index"
                className={`sh-link ${activeId === 'index' ? 'is-active' : ''}`}
                aria-current={activeId === 'index' ? 'location' : undefined}
              >
                {copy.indexLabel}
              </a>
              <a
                href="#behind-the-visuals"
                className={`sh-link ${activeId === 'behind-the-visuals' ? 'is-active' : ''}`}
                aria-current={activeId === 'behind-the-visuals' ? 'location' : undefined}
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
              className={`sh-action sh-contact-link ${activeId === 'contact' ? 'is-active' : ''}`}
              aria-current={activeId === 'contact' ? 'location' : undefined}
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
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="nk-drawer-num">{item.num}</span>
                  <span className="nk-drawer-text">{item.label}</span>
                </a>
              ))}
            </nav>

            <div className="nk-drawer-utils">
              <button
                type="button"
                className="nk-drawer-util"
                onClick={() => closeAndRun(onPrintPdf)}
              >
                {closingCopy.pdfDeck}
              </button>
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
