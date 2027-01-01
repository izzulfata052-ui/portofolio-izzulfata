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
  const logos = collaborators.filter((c) => Boolean(c.logoUrl));

  if (logos.length === 0) return null;

  const isPaused = motionPaused;
  const ariaRegion =
    locale === 'id' ? 'Daftar produksi dan kolaborator resmi' : 'Official productions and collaborators';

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
      </div>
    </section>
  );
}
