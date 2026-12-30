import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { BehanceClosingBoard } from './components/BehanceClosingBoard';
import { BehanceHero } from './components/BehanceHero';
import { BehanceProfileBoard } from './components/BehanceProfileBoard';
import { BehanceSectionDivider } from './components/BehanceSectionDivider';
import { CaseStudyBoard } from './components/CaseStudyBoard';
import { CaseStudyDetailDrawer } from './components/CaseStudyDetailDrawer';
import { CvModal } from './components/CvModal';
import { DisciplineSpotlight } from './components/DisciplineSpotlight';
import { EditorialWorksIndex } from './components/EditorialWorksIndex';
import { FloatingChapterNav } from './components/FloatingChapterNav';
import { SelectedWorkGallery } from './components/SelectedWorkGallery';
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

const KpKitPage = lazy(() => import('./components/KpKitPage'));

type AppRoute = 'home' | 'kit';

function readInitialRoute(): AppRoute {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/kit') return 'kit';
  if (new URLSearchParams(window.location.search).get('page') === 'kit') return 'kit';
  return 'home';
}

function readInitialFocus(): FilterId {
  const raw = new URLSearchParams(window.location.search).get('focus');
  if (raw === '01' || raw === '02' || raw === '03' || raw === '04') return raw;
  return 'all';
}

function readCleanView(): boolean {
  return new URLSearchParams(window.location.search).get('view') === 'clean';
}

export function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [route, setRoute] = useState<AppRoute>(readInitialRoute);
  const [filter, setFilter] = useState<FilterId>(readInitialFocus);
  const [motionPaused, setMotionPaused] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [dossierProjectId, setDossierProjectId] = useState<string | null>(null);
  const [activeSectionId, setActiveSectionId] = useState('top');
  const [locale, setLocale] = useState<Locale>(readInitialLocale);
  const isCleanView = readCleanView();
  const copy = UI_COPY[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    persistLocale(locale);
  }, [locale]);

  useEffect(() => {
    document.title =
      route === 'kit'
        ? 'Izzul Fata | KP & Production Kit 2026'
        : 'Izzul Fata | Hybrid Creative Technologist & Broadcast Portfolio 2026';
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(readInitialRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (next: AppRoute, hash?: string) => {
    const url = new URL(window.location.href);
    url.pathname = next === 'kit' ? '/kit' : '/';
    url.searchParams.delete('page');
    url.hash = next === 'home' && hash && hash !== 'top' ? `#${hash}` : '';
    if (window.location.pathname !== url.pathname || window.location.hash !== url.hash) {
      window.history.pushState({}, '', url.toString());
    }
    setRoute(next);
    if (next === 'kit' || !hash || hash === 'top') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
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

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) playRelayClick(true);
      return next;
    });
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
    setFilter(next);
    const url = new URL(window.location.href);
    if (next === 'all') {
      url.searchParams.delete('focus');
    } else {
      url.searchParams.set('focus', next);
    }
    window.history.replaceState({}, '', url.toString());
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

  const handlePrintDeckFromKit = () => {
    if (route === 'kit') {
      navigateTo('home', 'top');
      window.setTimeout(() => {
        void handleExportPdf();
      }, 350);
      return;
    }
    void handleExportPdf();
  };

  usePortfolioMotion(rootRef, motionPaused, `${route}|${filter}|${visibleProjects.length}|${locale}`, {
    onActiveSection: setActiveSectionId
  });

  return (
    <div id="top" ref={rootRef} className={motionPaused ? 'motion-paused' : ''}>
      <a href="#main-content" className="skip-link">
        {copy.skipToContent}
      </a>

      <FloatingChapterNav
        route={route}
        isCleanView={isCleanView}
        activeId={activeSectionId}
        motionPaused={motionPaused}
        soundEnabled={soundEnabled}
        copy={copy.nav}
        railCopy={copy.rail}
        closingCopy={copy.closing}
        onNavigateRoute={navigateTo}
        onToggleMotion={() => setMotionPaused((p) => !p)}
        onToggleSound={handleToggleSound}
        onToggleLocale={handleToggleLocale}
        onOpenCv={() => setCvOpen(true)}
        onPrintPdf={handlePrintDeckFromKit}
      />

      {route === 'kit' ? (
        <div className="behance-board">
          <Suspense fallback={<main id="main-content" className="kp-loading-pad" />}>
            <KpKitPage
              profile={displayState.profile}
              locale={locale}
              soundEnabled={soundEnabled}
              signalCopy={copy.signalFlow}
              closingCopy={copy.closing}
              onBackToMonograph={() => navigateTo('home', 'top')}
              onOpenCv={() => setCvOpen(true)}
              onPrintDeck={handlePrintDeckFromKit}
            />
          </Suspense>
        </div>
      ) : (
        <div className="behance-board">
          <main id="main-content">
            <BehanceHero
              profile={displayState.profile}
              motionPaused={motionPaused}
              soundEnabled={soundEnabled}
              copy={copy.hero}
              isCleanView={isCleanView}
              onOpenCv={() => setCvOpen(true)}
              onOpenKpKit={() => navigateTo('kit')}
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
              isCleanView={isCleanView}
              soundEnabled={soundEnabled}
              copy={copy.profile}
              onOpenCv={() => setCvOpen(true)}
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
                        isCleanView={isCleanView}
                        motionPaused={motionPaused}
                        soundEnabled={soundEnabled}
                        copy={copy.boards}
                        stageRigCopy={copy.stageRig}
                        signalFlowCopy={copy.signalFlow}
                        onOpenDossier={(proj) => setDossierProjectId(proj.id)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </section>

            <BehanceClosingBoard
              profile={displayState.profile}
              isCleanView={isCleanView}
              motionPaused={motionPaused}
              soundEnabled={soundEnabled}
              copy={copy.closing}
              kpKitLabel={copy.nav.kpKitLabel}
              soundAria={copy.hero.soundAria}
              onNavigateRoute={navigateTo}
              onPrintPdf={handleExportPdf}
              onToggleMotion={() => setMotionPaused((p) => !p)}
              onToggleSound={handleToggleSound}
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
    </div>
  );
}
