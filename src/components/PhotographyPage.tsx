import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  getAllPhotographyFrames,
  getCollectionFrames,
  getTotalShootCount,
  PHOTOGRAPHY_COLLECTIONS,
  PHOTOGRAPHY_COPY,
  type PhotographyCollectionSlug,
  type PhotographyFrame
} from '../data/photographyCatalog';
import {
  PRODUCTION_PAGES,
  type ProductionSlug
} from '../data/productionPages';
import type { Locale, UiCopy } from '../i18n/translations';
import { sanitizeHref } from '../utils/security';
import { playRelayClick } from '../utils/studioSound';

export interface PhotographyPageProps {
  slug?: PhotographyCollectionSlug;
  locale: Locale;
  soundEnabled: boolean;
  boardCopy: UiCopy['boards'];
  onNavigateHome: (hash?: string) => void;
  onNavigatePhotography: (slug?: PhotographyCollectionSlug) => void;
  onNavigateArchive: () => void;
  onNavigateStudies: () => void;
  onNavigateProduction: (slug: ProductionSlug) => void;
  onOpenCv: () => void;
}

interface LightboxState {
  frames: PhotographyFrame[];
  index: number;
  heading: string;
  driveUrl?: string;
}

export function PhotographyPage({
  slug,
  locale,
  soundEnabled,
  boardCopy,
  onNavigateHome,
  onNavigatePhotography,
  onNavigateArchive,
  onNavigateStudies,
  onNavigateProduction,
  onOpenCv
}: PhotographyPageProps) {
  const copy = PHOTOGRAPHY_COPY[locale];
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const activeCollection = useMemo(
    () => (slug ? PHOTOGRAPHY_COLLECTIONS.find((c) => c.slug === slug) ?? null : null),
    [slug]
  );

  const visibleCollections = useMemo(
    () => (activeCollection ? [activeCollection] : PHOTOGRAPHY_COLLECTIONS),
    [activeCollection]
  );

  const allFrames = useMemo(() => getAllPhotographyFrames(), []);
  const totalShoots = useMemo(() => getTotalShootCount(), []);

  const currentIdx = activeCollection
    ? PHOTOGRAPHY_COLLECTIONS.findIndex((c) => c.slug === activeCollection.slug)
    : -1;
  const prevCollection =
    currentIdx >= 0
      ? PHOTOGRAPHY_COLLECTIONS[
          (currentIdx - 1 + PHOTOGRAPHY_COLLECTIONS.length) % PHOTOGRAPHY_COLLECTIONS.length
        ]
      : null;
  const nextCollection =
    currentIdx >= 0
      ? PHOTOGRAPHY_COLLECTIONS[(currentIdx + 1) % PHOTOGRAPHY_COLLECTIONS.length]
      : null;

  useEffect(() => {
    setLightbox(null);
  }, [slug]);

  useEffect(() => {
    if (!lightbox) return;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
        lastTriggerRef.current?.focus();
      } else if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.frames.length } : null
        );
      } else if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.frames.length) % prev.frames.length }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, fn: () => void) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      playRelayClick(soundEnabled);
      fn();
    }
  };

  const activeColLoc = activeCollection
    ? locale === 'id'
      ? activeCollection.idText
      : activeCollection.en
    : null;
  const activeColFrames = activeCollection ? getCollectionFrames(activeCollection) : allFrames;

  const activeFrame = lightbox ? lightbox.frames[lightbox.index] ?? lightbox.frames[0] : null;
  const activeFrameLoc = activeFrame
    ? locale === 'id'
      ? activeFrame.idText
      : activeFrame.en
    : null;
  const activeDriveSafe = lightbox?.driveUrl ? sanitizeHref(lightbox.driveUrl) : null;

  return (
    <main id="main-content" className="pht-page">
      <section className="pht-hero theme-dark" aria-labelledby="pht-heading">
        <div className="ed-container">
          <div className="arc-hero-top">
            {activeCollection ? (
              <a
                href="/photography"
                className="arc-back-link"
                onClick={(e) => handleLink(e, () => onNavigatePhotography())}
              >
                <span aria-hidden="true">&larr;</span>
                <span>{copy.backToAllPhotos}</span>
              </a>
            ) : (
              <a
                href="/"
                className="arc-back-link"
                onClick={(e) => handleLink(e, () => onNavigateHome())}
              >
                <span aria-hidden="true">&larr;</span>
                <span>{copy.backToMonograph}</span>
              </a>
            )}
            <span className="arc-folio">
              {activeCollection
                ? `BUKANOFFICIAL PHOTOGRAPH \u00b7 ${activeCollection.code} / ${String(PHOTOGRAPHY_COLLECTIONS.length).padStart(2, '0')}`
                : copy.folioLine}
            </span>
          </div>

          {activeCollection && activeColLoc ? (
            <div className="prd-hero-grid">
              <div className="prd-hero-copy">
                <span className="prd-role-tag">{activeColLoc.role}</span>
                <h1 id="pht-heading" className="prd-h1">
                  {activeColLoc.title}
                </h1>
                <p className="prd-sub">{activeColLoc.subtitle}</p>
                <p className="arc-lead">{activeColLoc.summary}</p>
                <ul className="std-gear-row" aria-label="Photography gear and workflow">
                  {activeCollection.gear.map((item) => (
                    <li key={item} className="std-gear-chip">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="prd-drive-row">
                  {activeCollection.driveLinks.map((link) => {
                    const safeUrl = sanitizeHref(link.url);
                    if (!safeUrl) return null;
                    return (
                      <a
                        key={link.url}
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost-dark"
                        data-pht-drive="true"
                      >
                        {link.label} &#8599;
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="prd-hero-media">
                <img
                  src={activeCollection.coverSrc}
                  alt={activeColLoc.title}
                  width={activeCollection.coverWidth}
                  height={activeCollection.coverHeight}
                  loading="eager"
                  fetchPriority="high"
                  className="prd-hero-img"
                  style={{ objectPosition: activeCollection.coverPosition ?? 'center center' }}
                />
              </div>
            </div>
          ) : (
            <div className="arc-hero-body">
              <img
                src="/media/logos/brands/bukanofficial-light.webp"
                alt="Bukanofficial"
                width={521}
                height={320}
                loading="eager"
                className="pht-brand-lockup"
                data-brand-logo="pht-hub-bukanofficial"
              />
              <h1 id="pht-heading" className="pht-h1">
                {copy.heading}
              </h1>
              <p className="arc-lead">{copy.lead}</p>
            </div>
          )}

          {activeCollection ? (
            <dl className="arc-stats">
              <div className="arc-stat-cell">
                <dt>{copy.statFrames}</dt>
                <dd>{String(activeColFrames.length).padStart(2, '0')}</dd>
              </div>
              <div className="arc-stat-cell">
                <dt>{copy.shootsUnit}</dt>
                <dd>{String(activeCollection.shoots.length).padStart(2, '0')}</dd>
              </div>
              <div className="arc-stat-cell">
                <dt>{copy.collectionCodeLabel}</dt>
                <dd>{activeCollection.code}</dd>
              </div>
              <div className="arc-stat-cell">
                <dt>{copy.statYear}</dt>
                <dd>2025 - 26</dd>
              </div>
            </dl>
          ) : (
            <dl className="arc-stats">
              <div className="arc-stat-cell">
                <dt>{copy.statFrames}</dt>
                <dd>{String(allFrames.length).padStart(2, '0')}</dd>
              </div>
              <div className="arc-stat-cell">
                <dt>{copy.statCollections}</dt>
                <dd>{String(PHOTOGRAPHY_COLLECTIONS.length).padStart(2, '0')}</dd>
              </div>
              <div className="arc-stat-cell">
                <dt>{copy.statShoots}</dt>
                <dd>{String(totalShoots).padStart(2, '0')}</dd>
              </div>
              <div className="arc-stat-cell">
                <dt>{copy.statBody}</dt>
                <dd>a6300</dd>
              </div>
            </dl>
          )}
        </div>
      </section>

      <nav className="pht-switcher" aria-label={copy.switcherAria}>
        <div className="ed-container pht-switcher-inner">
          <a
            href="/photography"
            data-pht-switch="all"
            aria-current={!activeCollection ? 'page' : undefined}
            className={`prd-switch-link ${!activeCollection ? 'is-active' : ''}`}
            onClick={(e) => handleLink(e, () => onNavigatePhotography())}
          >
            <span className="prd-switch-code">00</span>
            <span>
              {copy.allCollectionsLabel} ({allFrames.length})
            </span>
          </a>
          {PHOTOGRAPHY_COLLECTIONS.map((col) => {
            const isCurrent = activeCollection?.slug === col.slug;
            const colLoc = locale === 'id' ? col.idText : col.en;
            const count = getCollectionFrames(col).length;
            return (
              <a
                key={col.slug}
                href={`/photography/${col.slug}`}
                data-pht-switch={col.slug}
                aria-current={isCurrent ? 'page' : undefined}
                className={`prd-switch-link ${isCurrent ? 'is-active' : ''}`}
                onClick={(e) => handleLink(e, () => onNavigatePhotography(col.slug))}
              >
                <span className="prd-switch-code">{col.code}</span>
                <span>
                  {colLoc.shortTitle} ({count})
                </span>
              </a>
            );
          })}
        </div>
      </nav>

      {visibleCollections.map((col) => {
        const colLoc = locale === 'id' ? col.idText : col.en;
        const isDark = col.surface === 'dark';
        const colFrames = getCollectionFrames(col);
        return (
          <section
            key={col.slug}
            id={col.slug}
            className={`pht-section ${isDark ? 'pht-section--dark theme-dark' : 'pht-section--paper'}`}
            aria-labelledby={`pht-col-${col.slug}`}
          >
            <div className="ed-container">
              <header className="pht-col-head">
                <div className="pht-col-head-left">
                  <span className="pht-col-code">
                    {col.code} &middot; {colFrames.length} {copy.framesUnit}
                  </span>
                  <h2 id={`pht-col-${col.slug}`} className="pht-col-title">
                    {colLoc.title}
                  </h2>
                  <p className="pht-col-sub">{colLoc.subtitle}</p>
                </div>
                <div className="pht-col-head-right">
                  <span className="pht-col-role">{colLoc.role}</span>
                  {!activeCollection && (
                    <a
                      href={`/photography/${col.slug}`}
                      className={`btn ${isDark ? 'btn-paper-ink' : 'btn-dark'}`}
                      onClick={(e) => handleLink(e, () => onNavigatePhotography(col.slug))}
                    >
                      {copy.openCollectionLabel} &rarr;
                    </a>
                  )}
                </div>
              </header>

              <div className="pht-shoots">
                {col.shoots.map((shoot) => {
                  const sLoc = locale === 'id' ? shoot.idText : shoot.en;
                  const safeShootDrive = shoot.driveUrl ? sanitizeHref(shoot.driveUrl) : null;
                  return (
                    <div key={shoot.id} className="pht-shoot-group">
                      <div className="pht-shoot-head">
                        <div className="pht-shoot-copy">
                          <div className="pht-shoot-title-row">
                            <h3 className="pht-shoot-title">
                              {shoot.name}{' '}
                              <span className="pht-shoot-count">
                                ({shoot.frames.length})
                              </span>
                            </h3>
                            {shoot.id === 'mahakal-band' && (
                              <img
                                src={
                                  isDark
                                    ? '/media/logos/brands/mahakal-light.webp'
                                    : '/media/logos/brands/mahakal-dark.webp'
                                }
                                alt="M4HAKAL"
                                width={560}
                                height={isDark ? 196 : 191}
                                loading="eager"
                                className="pht-shoot-brand"
                                data-brand-logo="pht-shoot-mahakal"
                              />
                            )}
                            {shoot.id === 'the-lucy-band' && (
                              <img
                                src="/media/logos/brands/the-lucy.webp"
                                alt="The Lucy"
                                width={560}
                                height={258}
                                loading="eager"
                                className="pht-shoot-brand pht-shoot-brand--crest"
                                data-brand-logo="pht-shoot-the-lucy"
                              />
                            )}
                            {(shoot.id === 'showklik-stage' || shoot.id === 'showklik-inaugurasi-docs') && (
                              <img
                                src={
                                  isDark
                                    ? '/media/logos/brands/showklik-light.webp'
                                    : '/media/logos/brands/showklik-dark.webp'
                                }
                                alt="Showklik"
                                width={560}
                                height={130}
                                loading="eager"
                                className="pht-shoot-brand"
                                data-brand-logo={`pht-shoot-${shoot.id}`}
                              />
                            )}
                            {shoot.id === 'club-and-diy-gigs' && (
                              <>
                                <img
                                  src={
                                    isDark
                                      ? '/media/logos/brands/the-gardens-light.webp'
                                      : '/media/logos/brands/the-gardens-dark.webp'
                                  }
                                  alt="The Gardens"
                                  width={342}
                                  height={320}
                                  loading="eager"
                                  className="pht-shoot-brand pht-shoot-brand--crest"
                                  data-brand-logo="pht-shoot-the-gardens"
                                />
                                <img
                                  src="/media/logos/brands/the-lucy.webp"
                                  alt="The Lucy"
                                  width={560}
                                  height={258}
                                  loading="eager"
                                  className="pht-shoot-brand pht-shoot-brand--crest"
                                  data-brand-logo="pht-shoot-the-lucy-gigs"
                                />
                              </>
                            )}
                            {shoot.id === 'profile-and-numinous' && (
                              <img
                                src="/media/logos/brands/numinous-production.webp"
                                alt="Numinous Production"
                                width={560}
                                height={171}
                                loading="eager"
                                className="pht-shoot-brand"
                                data-brand-logo="pht-shoot-numinous"
                              />
                            )}
                          </div>
                          <p className="pht-shoot-sub">
                            {sLoc.subtitle} &middot; {sLoc.roleNote}
                          </p>
                        </div>
                        {safeShootDrive && (
                          <a
                            href={safeShootDrive}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`pht-drive-link ${isDark ? 'is-dark' : ''}`}
                            data-pht-drive="true"
                          >
                            {copy.openDriveFolder} &#8599;
                          </a>
                        )}
                      </div>

                      <div className="pht-photo-grid">
                        {shoot.frames.map((frame, fIdx) => {
                          const fLoc = locale === 'id' ? frame.idText : frame.en;
                          return (
                            <button
                              key={frame.id}
                              type="button"
                              data-pht-frame={frame.id}
                              className={`pht-card ${isDark ? 'pht-card--dark' : 'pht-card--paper'}`}
                              onClick={(e) => {
                                lastTriggerRef.current = e.currentTarget;
                                playRelayClick(soundEnabled);
                                setLightbox({
                                  frames: shoot.frames,
                                  index: fIdx,
                                  heading: shoot.name,
                                  driveUrl: shoot.driveUrl
                                });
                              }}
                            >
                              <span
                                className="pht-card-media"
                                style={
                                  frame.fit === 'contain'
                                    ? { background: '#0B0A09' }
                                    : undefined
                                }
                              >
                                <img
                                  src={frame.src}
                                  alt={fLoc.alt}
                                  width={frame.width}
                                  height={frame.height}
                                  loading="lazy"
                                  style={{
                                    objectFit: frame.fit ?? 'cover',
                                    objectPosition: frame.objectPosition ?? 'center center'
                                  }}
                                />
                                <span className="pht-card-badge">
                                  {frame.code} &middot; {frame.aspectLabel}
                                </span>
                              </span>
                              <span className="pht-card-copy">
                                <strong>{fLoc.title}</strong>
                                <span className="pht-card-role">{fLoc.role}</span>
                                <span className="pht-card-cap">{fLoc.caption}</span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      <section className="arc-closing theme-dark" aria-labelledby="pht-closing-heading">
        <div className="ed-container">
          {prevCollection && nextCollection && (
            <div className="prd-pager">
              <a
                href={`/photography/${prevCollection.slug}`}
                className="prd-pager-card"
                onClick={(e) =>
                  handleLink(e, () => onNavigatePhotography(prevCollection.slug))
                }
              >
                <span className="prd-pager-dir">&larr; {copy.prevCollectionLabel}</span>
                <strong>
                  {prevCollection.code}{' '}
                  {locale === 'id' ? prevCollection.idText.title : prevCollection.en.title}
                </strong>
              </a>
              <a
                href={`/photography/${nextCollection.slug}`}
                className="prd-pager-card prd-pager-card--next"
                onClick={(e) =>
                  handleLink(e, () => onNavigatePhotography(nextCollection.slug))
                }
              >
                <span className="prd-pager-dir">{copy.nextCollectionLabel} &rarr;</span>
                <strong>
                  {nextCollection.code}{' '}
                  {locale === 'id' ? nextCollection.idText.title : nextCollection.en.title}
                </strong>
              </a>
            </div>
          )}

          <div className="arc-closing-inner">
            <div className="arc-closing-copy">
              <h2 id="pht-closing-heading" className="arc-closing-h2">
                {copy.closingHeading}
              </h2>
              <p className="arc-closing-p">{copy.closingBody}</p>
            </div>
            <div className="arc-closing-actions">
              <a
                href="/archive"
                className="btn btn-paper-ink"
                onClick={(e) => handleLink(e, onNavigateArchive)}
              >
                {copy.closingArchive}
              </a>
              <a
                href="/studies"
                className="btn btn-ghost-dark"
                onClick={(e) => handleLink(e, onNavigateStudies)}
              >
                {copy.closingStudies}
              </a>
              <button
                type="button"
                className="btn btn-ghost-dark"
                onClick={() => {
                  playRelayClick(soundEnabled);
                  onOpenCv();
                }}
              >
                {copy.closingCv}
              </button>
              <a
                href="/"
                className="btn btn-ghost-dark"
                onClick={(e) => handleLink(e, () => onNavigateHome())}
              >
                {copy.closingHome}
              </a>
            </div>
            <div className="arc-bts-strip">
              <span className="arc-bts-label">{copy.btsStripLabel}</span>
              <div className="arc-bts-pills">
                {PRODUCTION_PAGES.map((p) => (
                  <a
                    key={p.slug}
                    href={`/production/${p.slug}`}
                    className="arc-bts-pill"
                    onClick={(e) => handleLink(e, () => onNavigateProduction(p.slug))}
                  >
                    {p.code} {locale === 'id' ? p.idText.title : p.en.title}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <footer className="ed-container arc-footer">
          <span>Izzulfata (2026) &middot; Yogyakarta, Indonesia</span>
          <div className="arc-footer-links">
            <a href="mailto:izzulfata052@gmail.com">izzulfata052@gmail.com</a>
            <a href="https://wa.me/6288233790806" target="_blank" rel="noopener noreferrer">
              WhatsApp 088233790806
            </a>
            <a href="https://instagram.com/izzulft" target="_blank" rel="noopener noreferrer">
              @izzulft
            </a>
          </div>
        </footer>
      </section>

      {lightbox &&
        activeFrame &&
        activeFrameLoc &&
        createPortal(
          <div
            className="modal-backdrop"
            role="presentation"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setLightbox(null);
                lastTriggerRef.current?.focus();
              }
            }}
          >
            <div
              className="lightbox-box lightbox-box--cinema"
              role="dialog"
              aria-modal="true"
              aria-labelledby="pht-lb-title"
            >
              <div className="lightbox-head">
                <div>
                  <h4 id="pht-lb-title" className="lightbox-title">
                    {activeFrameLoc.title} ({lightbox.index + 1} / {lightbox.frames.length})
                  </h4>
                  <p className="lightbox-exif-line">
                    {activeFrameLoc.shoot} &middot; {activeFrameLoc.role} &middot;{' '}
                    {activeFrame.year}
                  </p>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  className="btn btn-ghost-dark"
                  onClick={() => {
                    setLightbox(null);
                    lastTriggerRef.current?.focus();
                  }}
                >
                  {boardCopy.close}
                </button>
              </div>
              <div className="lightbox-media lightbox-media--cinema">
                <img
                  src={activeFrame.src}
                  alt={activeFrameLoc.alt}
                  width={activeFrame.width}
                  height={activeFrame.height}
                  style={{
                    width: '100%',
                    height: 'auto',
                    maxHeight: '58dvh',
                    objectFit: 'contain'
                  }}
                />
              </div>
              <p className="arc-lb-caption">{activeFrameLoc.caption}</p>
              {activeDriveSafe && (
                <div className="pht-lb-drive-row">
                  <a
                    href={activeDriveSafe}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arc-drive-inline"
                  >
                    {copy.openDriveFolder} ({lightbox.heading}) &#8599;
                  </a>
                </div>
              )}
              {lightbox.frames.length > 1 && (
                <div className="cs-film-strip" role="list" aria-label="Contact sheet frames">
                  {lightbox.frames.map((item, idx) => {
                    const isSelected = idx === lightbox.index;
                    const itemTitle = locale === 'id' ? item.idText.title : item.en.title;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`cs-thumb ${isSelected ? 'is-active' : ''}`}
                        aria-label={`${idx + 1}. ${itemTitle}`}
                        aria-pressed={isSelected}
                        onClick={() =>
                          setLightbox((prev) => (prev ? { ...prev, index: idx } : null))
                        }
                      >
                        <img
                          src={item.src}
                          alt={itemTitle}
                          width={item.width}
                          height={item.height}
                          loading="lazy"
                        />
                        <span className="cs-thumb-num">{String(idx + 1).padStart(2, '0')}</span>
                      </button>
                    );
                  })}
                </div>
              )}
              <div className="lightbox-nav">
                <button
                  type="button"
                  className="btn btn-ghost-dark"
                  onClick={() =>
                    setLightbox((prev) =>
                      prev
                        ? {
                            ...prev,
                            index: (prev.index - 1 + prev.frames.length) % prev.frames.length
                          }
                        : null
                    )
                  }
                >
                  {boardCopy.prevFrame}
                </button>
                <span className="mono-tag" style={{ color: 'var(--ink-on-dark-sec)' }}>
                  {boardCopy.arrowEscHint}
                </span>
                <button
                  type="button"
                  className="btn btn-paper-ink"
                  onClick={() =>
                    setLightbox((prev) =>
                      prev ? { ...prev, index: (prev.index + 1) % prev.frames.length } : null
                    )
                  }
                >
                  {boardCopy.nextFrame}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </main>
  );
}

export default PhotographyPage;
