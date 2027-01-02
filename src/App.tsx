import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { BehanceClosingBoard } from './components/BehanceClosingBoard';
import { BehanceHero } from './components/BehanceHero';
import { BehanceProfileBoard } from './components/BehanceProfileBoard';
import { BehanceSectionDivider } from './components/BehanceSectionDivider';
import { BrandMarqueeRibbon } from './components/BrandMarqueeRibbon';
import { CaseStudyBoard } from './components/CaseStudyBoard';
import { CaseStudyDetailDrawer } from './components/CaseStudyDetailDrawer';
import { CvModal } from './components/CvModal';
import { DisciplineSpotlight } from './components/DisciplineSpotlight';
import { EditorialWorksIndex } from './components/EditorialWorksIndex';
import { FloatingChapterNav } from './components/FloatingChapterNav';
import { ProductionInActionSection } from './components/ProductionInActionSection';
import { SelectedWorkGallery } from './components/SelectedWorkGallery';
import { VideoTheaterModal, type TheaterVideoRequest } from './components/VideoTheaterModal';
import { ARCHIVE_COPY, type ArchiveCategoryId } from './data/archiveCatalog';
import {
  isPhotographySlug,
  PHOTOGRAPHY_COLLECTIONS,
  PHOTOGRAPHY_COPY,
  type PhotographyCollectionSlug
} from './data/photographyCatalog';
import {
  isProductionSlug,
  PRODUCTION_PAGE_COPY,
  PRODUCTION_PAGES,
  type ProductionSlug
} from './data/productionPages';
import { STUDIES_COPY } from './data/productionStudies';
import { defaultPortfolioState } from './data/defaultState';
import type { FilterId, PortfolioProject } from './data/types';
import { usePortfolioMotion } from './hooks/usePortfolioMotion';
import {
  localizePortfolioState,
  persistLocale,
  readInitialLocale,
  UI_COPY,
  type Locale
} from './i18n/translations';
import { playRelayClick } from './utils/studioSound';
import { installGlobalMediaCoordinator, pauseAllVideos } from './utils/mediaCoordinator';

const ArchivePage = lazy(() => import('./components/ArchivePage'));
const StudiesPage = lazy(() => import('./components/StudiesPage'));
const ProductionDetailPage = lazy(() => import('./components/ProductionDetailPage'));
const PhotographyPage = lazy(() => import('./components/PhotographyPage'));

type AppRouteState =
  | { kind: 'home' }
  | { kind: 'studies' }
  | { kind: 'archive' }
  | { kind: 'photography'; slug?: PhotographyCollectionSlug }
  | { kind: 'production'; slug: ProductionSlug };

function readInitialRouteState(): AppRouteState {
  try {
    const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
    if (pathname.startsWith('/production/')) {
      const slug = pathname.slice('/production/'.length);
      if (isProductionSlug(slug)) return { kind: 'production', slug };
    }
    if (pathname.startsWith('/photography/')) {
      const slug = pathname.slice('/photography/'.length);
      if (isPhotographySlug(slug)) return { kind: 'photography', slug };
    }
    if (pathname === '/photography') return { kind: 'photography' };
    if (pathname === '/studies') return { kind: 'studies' };
    if (pathname === '/archive') return { kind: 'archive' };
    const sp = new URLSearchParams(window.location.search);
    const qProd = sp.get('production');
    if (isProductionSlug(qProd)) return { kind: 'production', slug: qProd };
    const qCol = sp.get('collection');
    if (isPhotographySlug(qCol)) return { kind: 'photography', slug: qCol };
    const qPage = sp.get('page');
    if (qPage === 'photography') return { kind: 'photography' };
    if (qPage === 'studies') return { kind: 'studies' };
    if (qPage === 'archive') return { kind: 'archive' };
  } catch {
    // ignore URL errors
  }
  return { kind: 'home' };
}

function readInitialFocus(): FilterId {
  const raw = new URLSearchParams(window.location.search).get('focus');
  if (raw === '01' || raw === '02' || raw === '03' || raw === '04') return raw;
  return 'all';
}

export function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [routeState, setRouteState] = useState<AppRouteState>(readInitialRouteState);
  const route = routeState.kind;
  const [filter, setFilter] = useState<FilterId>(readInitialFocus);
  const [motionPaused] = useState(false);
  const [soundEnabled] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [theaterVideo, setTheaterVideo] = useState<TheaterVideoRequest | null>(null);
  const [dossierProjectId, setDossierProjectId] = useState<string | null>(null);
  const [activeSectionId, setActiveSectionId] = useState('top');
  const [locale, setLocale] = useState<Locale>(readInitialLocale);
  const copy = UI_COPY[locale];

  useEffect(() => installGlobalMediaCoordinator(), []);

  const handleOpenTheater = (video: TheaterVideoRequest) => {
    pauseAllVideos();
    setTheaterVideo(video);
  };

  useEffect(() => {
    document.documentElement.lang = locale;
    persistLocale(locale);
  }, [locale]);

  useEffect(() => {
    if (routeState.kind === 'production') {
      const prod = PRODUCTION_PAGES.find((p) => p.slug === routeState.slug);
      const label = prod ? (locale === 'id' ? prod.idText.title : prod.en.title) : 'Production';
      document.title =
        locale === 'id'
          ? `${label} (Di Balik Layar) | Izzulfata 2026`
          : `${label} (Behind the Scenes) | Izzulfata 2026`;
      return;
    }
    if (routeState.kind === 'photography') {
      if (routeState.slug) {
        const col = PHOTOGRAPHY_COLLECTIONS.find((c) => c.slug === routeState.slug);
        const label = col ? (locale === 'id' ? col.idText.title : col.en.title) : 'Photography';
        document.title = `${label} | Bukanofficial Photograph`;
      } else {
        document.title = 'Bukanofficial Photograph | Izzulfata 2026';
      }
      return;
    }
    document.title =
      routeState.kind === 'archive'
        ? locale === 'id'
          ? 'Arsip Karya Lengkap | Izzulfata 2026'
          : 'Full Works Archive | Izzulfata 2026'
        : routeState.kind === 'studies'
          ? locale === 'id'
            ? 'Studi Produksi | Izzulfata 2026'
            : 'Production Studies | Izzulfata 2026'
          : 'Izzulfata | Hybrid Creative Technologist & Broadcast Portfolio 2026';
  }, [routeState, locale]);

  useEffect(() => {
    const onPopState = () => {
      setRouteState(readInitialRouteState());
      setFilter(readInitialFocus());
      setTheaterVideo(null);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const runViewTransition = (update: () => void, focusSel?: string) => {
    const canTransition =
      typeof document !== 'undefined' &&
      'startViewTransition' in document &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canTransition) {
      update();
      if (focusSel) {
        requestAnimationFrame(() => {
          const el = document.querySelector(focusSel) as HTMLElement | null;
          if (el) {
            if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
            el.focus({ preventScroll: true });
          }
        });
      }
      return;
    }
    try {
      const vt = (document as Document & {
        startViewTransition: (cb: () => void) => { finished: Promise<void> };
      }).startViewTransition(() => {
        flushSync(update);
      });
      if (focusSel) {
        vt.finished
          .finally(() => {
            const el = document.querySelector(focusSel) as HTMLElement | null;
            if (el) {
              if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
              el.focus({ preventScroll: true });
            }
          })
          .catch(() => undefined);
      }
    } catch {
      update();
    }
  };

  const handleNavigateProduction = (slug: ProductionSlug) => {
    const targetUrl = new URL(window.location.href);
    targetUrl.pathname = `/production/${slug}`;
    targetUrl.searchParams.delete('page');
    targetUrl.searchParams.delete('focus');
    targetUrl.searchParams.delete('cat');
    targetUrl.searchParams.delete('production');
    targetUrl.hash = '';
    if (locale === 'en') targetUrl.searchParams.delete('lang');
    else targetUrl.searchParams.set('lang', locale);
    window.history.pushState({}, '', targetUrl.pathname + targetUrl.search);
    runViewTransition(() => {
      setRouteState({ kind: 'production', slug });
      setDossierProjectId(null);
      setTheaterVideo(null);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 'h1.prd-h1');
  };

  const handleNavigatePhotography = (slug?: PhotographyCollectionSlug) => {
    const targetUrl = new URL(window.location.href);
    targetUrl.pathname = slug ? `/photography/${slug}` : '/photography';
    targetUrl.searchParams.delete('page');
    targetUrl.searchParams.delete('focus');
    targetUrl.searchParams.delete('cat');
    targetUrl.searchParams.delete('production');
    targetUrl.searchParams.delete('collection');
    targetUrl.hash = '';
    if (locale === 'en') targetUrl.searchParams.delete('lang');
    else targetUrl.searchParams.set('lang', locale);
    window.history.pushState({}, '', targetUrl.pathname + targetUrl.search);
    runViewTransition(() => {
      setRouteState({ kind: 'photography', slug });
      setDossierProjectId(null);
      setTheaterVideo(null);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, slug ? 'h1.prd-h1' : 'h1.pht-h1');
  };

  const handleNavigateRoute = (next: 'home' | 'studies' | 'archive' | 'photography', hash?: string, cat?: string) => {
    if (next === 'photography') {
      handleNavigatePhotography();
      return;
    }
    const targetUrl = new URL(window.location.href);
    targetUrl.searchParams.delete('page');
    targetUrl.searchParams.delete('production');
    if (next === 'archive') {
      targetUrl.pathname = '/archive';
      targetUrl.searchParams.delete('focus');
      targetUrl.hash = '';
      if (cat && cat !== 'all') targetUrl.searchParams.set('cat', cat);
      else targetUrl.searchParams.delete('cat');
      if (locale === 'en') targetUrl.searchParams.delete('lang');
      else targetUrl.searchParams.set('lang', locale);
      window.history.pushState({}, '', targetUrl.pathname + targetUrl.search);
      runViewTransition(() => {
        setRouteState({ kind: 'archive' });
        setDossierProjectId(null);
        setTheaterVideo(null);
        window.scrollTo({ top: 0, behavior: 'instant' });
      }, 'h1.arc-h1');
      return;
    }

    if (next === 'studies') {
      targetUrl.pathname = '/studies';
      targetUrl.searchParams.delete('focus');
      targetUrl.searchParams.delete('cat');
      targetUrl.hash = '';
      if (locale === 'en') targetUrl.searchParams.delete('lang');
      else targetUrl.searchParams.set('lang', locale);
      window.history.pushState({}, '', targetUrl.pathname + targetUrl.search);
      runViewTransition(() => {
        setRouteState({ kind: 'studies' });
        setDossierProjectId(null);
        setTheaterVideo(null);
        window.scrollTo({ top: 0, behavior: 'instant' });
      }, 'h1');
      return;
    }

    targetUrl.pathname = '/';
    targetUrl.searchParams.delete('cat');
    if (locale === 'en') targetUrl.searchParams.delete('lang');
    else targetUrl.searchParams.set('lang', locale);
    const cleanHash = hash && hash !== '#top' ? hash : '';
    window.history.pushState({}, '', targetUrl.pathname + targetUrl.search + cleanHash);
    runViewTransition(() => {
      setRouteState({ kind: 'home' });
      setTheaterVideo(null);
    }, cleanHash ? undefined : 'h1.bh-morph-h1');
    if (cleanHash) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.querySelector(cleanHash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const handleToggleLocale = () => {
    playRelayClick(soundEnabled);
    const next: Locale = locale === 'en' ? 'id' : 'en';
    setLocale(next);
    const url = new URL(window.location.href);
    if (next === 'en') {
      url.searchParams.delete('lang');
    } else {
      url.searchParams.set('lang', next);
    }
    window.history.replaceState({}, '', url.toString());
  };

  const handleExportPdf = async () => {
    const imgs = Array.from(document.querySelectorAll('#main-content img')) as HTMLImageElement[];
    imgs.forEach((img) => {
      img.loading = 'eager';
    });
    const waitAll = Promise.all(
      imgs.map((img) => {
        if (img.complete && img.naturalWidth > 0) return Promise.resolve();
        if (typeof img.decode === 'function') {
          return img.decode().catch(() => undefined);
        }
        return new Promise<void>((resolve) => {
          img.addEventListener('load', () => resolve(), { once: true });
          img.addEventListener('error', () => resolve(), { once: true });
        });
      })
    );
    await Promise.race([waitAll, new Promise<void>((resolve) => window.setTimeout(resolve, 1200))]);
    window.print();
  };

  const displayState = useMemo(
    () => localizePortfolioState(defaultPortfolioState, defaultPortfolioState, locale),
    [locale]
  );

  const activeDossierProject = useMemo<PortfolioProject | null>(
    () =>
      dossierProjectId
        ? displayState.projects.find((p) => p.id === dossierProjectId) ?? null
        : null,
    [displayState.projects, dossierProjectId]
  );

  const handlePrintCv = () => {
    document.documentElement.classList.add('print-cv-only');
    document.body.classList.add('print-cv-only');
    const cleanup = () => {
      document.documentElement.classList.remove('print-cv-only');
      document.body.classList.remove('print-cv-only');
    };
    window.addEventListener('afterprint', cleanup, { once: true });
    window.setTimeout(cleanup, 2500);
    window.print();
  };

  const handleFilterChange = (next: FilterId) => {
    const url = new URL(window.location.href);
    if (next === 'all') {
      url.searchParams.delete('focus');
    } else {
      url.searchParams.set('focus', next);
    }
    window.history.replaceState({}, '', url.toString());
    runViewTransition(() => {
      setFilter(next);
    });
  };

  const visibleProjects = useMemo(() => {
    if (filter === 'all') return displayState.projects;
    return displayState.projects.filter((project) => project.section === filter);
  }, [displayState.projects, filter]);

  const groupedSections = useMemo(() => {
    return displayState.sections
      .map((sec) => ({
        section: sec,
        items: visibleProjects.filter((p) => p.section === sec.code)
      }))
      .filter((g) => g.items.length > 0);
  }, [displayState.sections, visibleProjects]);

  const handleJumpToProject = (projectId: string) => {
    const isVisible = visibleProjects.some((p) => p.id === projectId);
    if (!isVisible && filter !== 'all') {
      handleFilterChange('all');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.getElementById(projectId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    } else {
      document.getElementById(projectId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const motionRouteKey =
    routeState.kind === 'production'
      ? `prod-${routeState.slug}`
      : routeState.kind === 'photography'
        ? `photo-${routeState.slug ?? 'all'}`
        : routeState.kind;
  usePortfolioMotion(rootRef, motionPaused, `${motionRouteKey}|${filter}|${visibleProjects.length}|${locale}`, {
    onActiveSection: setActiveSectionId
  });

  return (
    <div id="top" ref={rootRef} className={motionPaused ? 'motion-paused' : ''}>
      <a href="#main-content" className="skip-link">
        {copy.skipToContent}
      </a>

      <FloatingChapterNav
        route={route}
        activeId={activeSectionId}
        soundEnabled={soundEnabled}
        copy={copy.nav}
        railCopy={copy.rail}
        closingCopy={copy.closing}
        onNavigateRoute={handleNavigateRoute}
        onToggleLocale={handleToggleLocale}
        onOpenCv={() => setCvOpen(true)}
        onPrintPdf={handleExportPdf}
      />

      {routeState.kind === 'production' ? (
        <Suspense
          fallback={
            <div id="main-content" className="arc-loading theme-dark">
              {PRODUCTION_PAGE_COPY[locale].loadingLabel}
            </div>
          }
        >
          <ProductionDetailPage
            slug={routeState.slug}
            locale={locale}
            soundEnabled={soundEnabled}
            boardCopy={copy.boards}
            onNavigateHome={(hash) => handleNavigateRoute('home', hash)}
            onNavigateProduction={handleNavigateProduction}
            onNavigateArchive={() => handleNavigateRoute('archive')}
            onNavigateStudies={() => handleNavigateRoute('studies')}
            onOpenCv={() => setCvOpen(true)}
            onOpenTheater={handleOpenTheater}
          />
        </Suspense>
      ) : routeState.kind === 'photography' ? (
        <Suspense
          fallback={
            <div id="main-content" className="arc-loading theme-dark">
              {PHOTOGRAPHY_COPY[locale].loadingLabel}
            </div>
          }
        >
          <PhotographyPage
            slug={routeState.slug}
            locale={locale}
            soundEnabled={soundEnabled}
            boardCopy={copy.boards}
            onNavigateHome={(hash) => handleNavigateRoute('home', hash)}
            onNavigatePhotography={handleNavigatePhotography}
            onNavigateArchive={() => handleNavigateRoute('archive')}
            onNavigateStudies={() => handleNavigateRoute('studies')}
            onNavigateProduction={handleNavigateProduction}
            onOpenCv={() => setCvOpen(true)}
          />
        </Suspense>
      ) : routeState.kind === 'archive' ? (
        <Suspense
          fallback={
            <div id="main-content" className="arc-loading theme-dark">
              {ARCHIVE_COPY[locale].loadingLabel}
            </div>
          }
        >
          <ArchivePage
            locale={locale}
            soundEnabled={soundEnabled}
            boardCopy={copy.boards}
            onNavigateHome={(hash) => handleNavigateRoute('home', hash)}
            onNavigateStudies={() => handleNavigateRoute('studies')}
            onNavigatePhotography={() => handleNavigatePhotography()}
            onNavigateProduction={handleNavigateProduction}
            onOpenCv={() => setCvOpen(true)}
            onOpenTheater={handleOpenTheater}
          />
        </Suspense>
      ) : routeState.kind === 'studies' ? (
        <Suspense
          fallback={
            <div id="main-content" className="arc-loading theme-dark">
              {STUDIES_COPY[locale].loadingLabel}
            </div>
          }
        >
          <StudiesPage
            locale={locale}
            soundEnabled={soundEnabled}
            boardCopy={copy.boards}
            onNavigateHome={(hash) => handleNavigateRoute('home', hash)}
            onNavigateArchive={(cat?: ArchiveCategoryId) => handleNavigateRoute('archive', undefined, cat)}
            onNavigatePhotography={() => handleNavigatePhotography()}
            onNavigateProduction={handleNavigateProduction}
            onOpenCv={() => setCvOpen(true)}
            onOpenTheater={handleOpenTheater}
          />
        </Suspense>
      ) : (
        <div className="behance-board">
          <main id="main-content">
            <BehanceHero
              profile={displayState.profile}
              motionPaused={motionPaused}
              soundEnabled={soundEnabled}
              copy={copy.hero}
              theaterLabel={copy.boards.watchTheater}
              onOpenTheater={handleOpenTheater}
            />

            <BrandMarqueeRibbon
              collaborators={displayState.profile.collaborators}
              locale={locale}
              motionPaused={motionPaused}
            />

            <DisciplineSpotlight
              soundEnabled={soundEnabled}
              copy={copy.spotlight}
              onFilterDiscipline={handleFilterChange}
            />

            <SelectedWorkGallery
              projects={displayState.projects}
              filter={filter}
              soundEnabled={soundEnabled}
              copy={copy.gallery}
              indexCopy={copy.index}
              onChangeFilter={handleFilterChange}
              onSelectProject={handleJumpToProject}
              onOpenDossier={(project) => setDossierProjectId(project.id)}
              onOpenStudies={() => handleNavigateRoute('studies')}
              onOpenArchive={() => handleNavigateRoute('archive')}
              onOpenPhotography={() => handleNavigatePhotography()}
            />

            <EditorialWorksIndex
              projects={displayState.projects}
              filter={filter}
              soundEnabled={soundEnabled}
              copy={copy.index}
              onSelectProject={handleJumpToProject}
              onOpenDossier={(project) => setDossierProjectId(project.id)}
            />

            <BehanceProfileBoard
              profile={displayState.profile}
              motionPaused={motionPaused}
              soundEnabled={soundEnabled}
              copy={copy.profile}
            />

            <ProductionInActionSection
              locale={locale}
              soundEnabled={soundEnabled}
              copy={copy.inProduction}
              onOpenProduction={handleNavigateProduction}
            />

            <section id="works" aria-label="Portfolio project boards">
              {groupedSections.map(({ section, items }) => (
                <div
                  key={section.code}
                  className={`bh-section-block ${section.code === '01' || section.code === '03' ? 'bh-section-block--darkroom theme-dark' : ''}`}
                >
                  <div className="ed-container">
                    <BehanceSectionDivider section={section} />
                    {items.map((project) => (
                      <CaseStudyBoard
                        key={project.id}
                        project={project}
                        motionPaused={motionPaused}
                        soundEnabled={soundEnabled}
                        copy={copy.boards}
                        onOpenDossier={(proj) => setDossierProjectId(proj.id)}
                        onOpenPhotography={handleNavigatePhotography}
                        onOpenTheater={handleOpenTheater}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </section>

            <BehanceClosingBoard
              locale={locale}
              profile={displayState.profile}
              motionPaused={motionPaused}
              soundEnabled={soundEnabled}
              copy={copy.closing}
              onPrintPdf={handleExportPdf}
              onOpenStudies={() => handleNavigateRoute('studies')}
              onOpenArchive={(cat?: ArchiveCategoryId) => handleNavigateRoute('archive', undefined, cat)}
              onOpenPhotography={() => handleNavigatePhotography()}
              onOpenProduction={handleNavigateProduction}
            />
          </main>
        </div>
      )}

      {route === 'home' && (
        <CaseStudyDetailDrawer
          project={activeDossierProject}
          copy={copy.dossier}
          boardCopy={copy.boards}
          onJumpToBoard={handleJumpToProject}
          onClose={() => setDossierProjectId(null)}
        />
      )}

      <CvModal
        open={cvOpen}
        profile={displayState.profile}
        soundEnabled={soundEnabled}
        copy={copy.cv}
        onPrintCv={handlePrintCv}
        onClose={() => setCvOpen(false)}
      />

      <VideoTheaterModal
        video={theaterVideo}
        copy={copy.boards}
        onClose={() => setTheaterVideo(null)}
      />
    </div>
  );
}
