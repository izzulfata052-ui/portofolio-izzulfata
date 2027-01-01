import {
  PRODUCTION_PAGE_COPY,
  PRODUCTION_PAGES,
  type ProductionSlug
} from '../data/productionPages';
import type { Locale, UiCopy } from '../i18n/translations';
import { playRelayClick } from '../utils/studioSound';

interface ProductionInActionSectionProps {
  locale: Locale;
  soundEnabled: boolean;
  copy: UiCopy['inProduction'];
  onOpenProduction: (slug: ProductionSlug) => void;
}

export function ProductionInActionSection({
  locale,
  soundEnabled,
  copy,
  onOpenProduction
}: ProductionInActionSectionProps) {
  const prodCopy = PRODUCTION_PAGE_COPY[locale];

  return (
    <section
      id="in-production"
      className="pia-section theme-dark print-hide"
      aria-labelledby="in-production-heading"
    >
      <div className="ed-container">
        <div className="pia-head">
          <div className="pia-head-copy">
            <span className="pia-kicker">{copy.kicker}</span>
            <h2 id="in-production-heading" className="pia-heading">
              {copy.heading}
            </h2>
          </div>
          <p className="pia-sub">{copy.sub}</p>
        </div>

        <div className="pia-photo-block">
          <div className="pia-photo-grid pia-photo-grid--unified">
            {PRODUCTION_PAGES.map((item, idx) => {
              const itemLoc = locale === 'id' ? item.idText : item.en;
              const outPart = item.programOutput ? `1 ${prodCopy.outputUnit} \u00b7 ` : '';
              const countsLabel =
                item.videos.length > 0
                  ? `${outPart}${item.photos.length} ${prodCopy.photosUnit} \u00b7 ${item.videos.length} BTS`
                  : `${outPart}${item.photos.length} ${prodCopy.photosUnit}`;
              const cardClass = idx < 2 ? 'pia-photo-card is-featured' : 'pia-photo-card';
              return (
                <a
                  key={item.slug}
                  href={`/production/${item.slug}`}
                  data-pia-page={item.slug}
                  className={cardClass}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                      e.preventDefault();
                      playRelayClick(soundEnabled);
                      onOpenProduction(item.slug);
                    }
                  }}
                >
                  <span className="pia-photo-media">
                    <img
                      src={item.heroSrc}
                      alt={itemLoc.title}
                      width={item.heroWidth}
                      height={item.heroHeight}
                      loading="lazy"
                    />
                    <span className="pia-photo-tag">{item.code} &middot; {item.year}</span>
                  </span>
                  <span className="pia-photo-meta">
                    <span className="pia-photo-head-row">
                      <strong>{itemLoc.title}</strong>
                      {item.brandLogo && (
                        item.brandLogo.surface === 'paper' ? (
                          <span className="pia-brand-plate pia-brand-plate--paper">
                            <img
                              src={item.brandLogo.src}
                              alt={item.brandLogo.alt}
                              width={item.brandLogo.width}
                              height={item.brandLogo.height}
                              loading="eager"
                              className="pia-brand-logo"
                              data-brand-logo={`pia-${item.slug}`}
                            />
                          </span>
                        ) : (
                          <img
                            src={item.brandLogo.src}
                            alt={item.brandLogo.alt}
                            width={item.brandLogo.width}
                            height={item.brandLogo.height}
                            loading="eager"
                            className="pia-brand-logo"
                            data-brand-logo={`pia-${item.slug}`}
                          />
                        )
                      )}
                    </span>
                    <span className="pia-photo-role">{itemLoc.role}</span>
                    <span className="pia-photo-foot">
                      <span className="pia-photo-counts">{countsLabel}</span>
                      <span className="pia-photo-cta">{prodCopy.openPageLabel} &rarr;</span>
                    </span>
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
