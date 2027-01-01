import { useState } from 'react';
import type { ProfileInfo } from '../data/types';
import type { Locale } from '../i18n/translations';

interface BrandMarqueeRibbonProps {
  collaborators: ProfileInfo['collaborators'];
  locale: Locale;
  motionPaused: boolean;
}

export function BrandMarqueeRibbon({
  collaborators,
  locale,
  motionPaused
}: BrandMarqueeRibbonProps) {
  const [paused, setPaused] = useState(false);
  const logos = collaborators.filter((c) => Boolean(c.logoUrl));

  if (logos.length === 0) return null;

  const isPaused = paused || motionPaused;
  const ariaRegion =
    locale === 'id' ? 'Daftar produksi dan kolaborator resmi' : 'Official productions and collaborators';
  const toggleLabel = paused
    ? locale === 'id'
      ? 'Putar'
      : 'Play'
    : locale === 'id'
      ? 'Jeda'
      : 'Pause';
  const toggleAria = paused
    ? locale === 'id'
      ? 'Putar pita logo kolaborator'
      : 'Resume collaborator logo marquee'
    : locale === 'id'
      ? 'Jeda pita logo kolaborator'
      : 'Pause collaborator logo marquee';

  const renderTrack = (isDuplicate: boolean) => (
    <ul className="bm-track" aria-hidden={isDuplicate || undefined}>
      {logos.map((item) => (
        <li key={`${isDuplicate ? 'dup' : 'main'}-${item.id}`} className="bm-item">
          <span
            className={`bm-plate${item.logoSurface === 'dark' ? ' bm-plate--dark' : ''}`}
            title={isDuplicate ? undefined : item.name}
          >
            <img
              src={item.logoUrl}
              alt={isDuplicate ? '' : item.name}
              width={item.logoWidth ?? 160}
              height={item.logoHeight ?? 64}
              loading="eager"
              data-marquee-logo={isDuplicate ? undefined : item.id}
            />
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <section className="bm-ribbon print-hide" aria-label={ariaRegion}>
      <div className="ed-container bm-inner">
        <div className="bm-track-wrap" data-paused={isPaused ? 'true' : 'false'}>
          <div className="bm-track-rail">
            {renderTrack(false)}
            {renderTrack(true)}
          </div>
        </div>
        <button
          type="button"
          className="bm-toggle"
          aria-label={toggleAria}
          onClick={() => setPaused((prev) => !prev)}
        >
          <span className="bm-toggle-icon" aria-hidden="true">
            {paused ? (
              <svg width="9" height="9" viewBox="0 0 12 12" fill="currentColor">
                <polygon points="2 1 11 6 2 11 2 1" />
              </svg>
            ) : (
              <svg width="9" height="9" viewBox="0 0 12 12" fill="currentColor">
                <rect x="2" y="1" width="3" height="10" />
                <rect x="7" y="1" width="3" height="10" />
              </svg>
            )}
          </span>
          <span>{toggleLabel}</span>
        </button>
      </div>
    </section>
  );
}
