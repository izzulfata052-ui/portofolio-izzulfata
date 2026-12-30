import { useEffect, useMemo, useRef, useState } from 'react';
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
import { ProductionInActionSection } from './components/ProductionInActionSection';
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

function readInitialFocus(): FilterId {
  const raw = new URLSearchParams(window.location.search).get('focus');
  if (raw === '01' || raw === '02' || raw === '03' || raw === '04') return raw;
  return 'all';
}

export function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<FilterId>(readInitialFocus);
  const [motionPaused, setMotionPaused] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [dossierProjectId, setDossierProjectId] = useState<string | null>(null);
  const [activeSectionId, setActiveSectionId] = useState('top');
  const [locale, setLocale] = useState<Locale>(readInitialLocale);
  const copy = UI_COPY[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    persistLocale(locale);
  }, [locale]);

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

  usePortfolioMotion(rootRef, motionPaused, `${filter}|${visibleProjects.length}|${locale}`, {
    onActiveSection: setActiveSectionId
  });

  return (
    <div id="top" ref={rootRef} className={motionPaused ? 'motion-paused' : ''}>
      <a href="#main-content" className="skip-link">
        {copy.skipToContent}
      </a>

      <FloatingChapterNav
        activeId={activeSectionId}
        motionPaused={motionPaused}
        soundEnabled={soundEnabled}
        copy={copy.nav}
        railCopy={copy.rail}
        closingCopy={copy.closing}
        onToggleMotion={() => setMotionPaused((p) => !p)}
        onToggleSound={handleToggleSound}
        onToggleLocale={handleToggleLocale}
        onOpenCv={() => setCvOpen(true)}
        onPrintPdf={handleExportPdf}
      />

      <div className="behance-board">
        <main id="main-content">
          <BehanceHero
            profile={displayState.profile}
            motionPaused={motionPaused}
            soundEnabled={soundEnabled}
            copy={copy.hero}
            onOpenCv={() => setCvOpen(true)}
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
            soundEnabled={soundEnabled}
            copy={copy.profile}
            onOpenCv={() => setCvOpen(true)}
          />

          <ProductionInActionSection
            soundEnabled={soundEnabled}
            copy={copy.inProduction}
            boardCopy={copy.boards}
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
            motionPaused={motionPaused}
            soundEnabled={soundEnabled}
            copy={copy.closing}
            soundAria={copy.hero.soundAria}
            onPrintPdf={handleExportPdf}
            onToggleMotion={() => setMotionPaused((p) => !p)}
            onToggleSound={handleToggleSound}
          />
        </main>
      </div>

      <CaseStudyDetailDrawer
        project={activeDossierProject}
        copy={copy.dossier}
        boardCopy={copy.boards}
        onJumpToBoard={handleJumpToProject}
        onClose={() => setDossierProjectId(null)}
      />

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
