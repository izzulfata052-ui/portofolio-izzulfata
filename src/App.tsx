import { useEffect, useMemo, useRef, useState } from 'react';
import { BehanceClosingBoard } from './components/BehanceClosingBoard';
import { BehanceHero } from './components/BehanceHero';
import { BehanceProfileBoard } from './components/BehanceProfileBoard';
import { BehanceSectionDivider } from './components/BehanceSectionDivider';
import { CaseStudyBoard } from './components/CaseStudyBoard';
import { CaseStudyDetailDrawer } from './components/CaseStudyDetailDrawer';
import { CvModal } from './components/CvModal';
import { EditorialWorksIndex } from './components/EditorialWorksIndex';
import { FloatingChapterNav } from './components/FloatingChapterNav';
import { FloatingStudioRail } from './components/FloatingStudioRail';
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

function readCleanView(): boolean {
  return new URLSearchParams(window.location.search).get('view') === 'clean';
}

export function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<FilterId>(readInitialFocus);
  const [search, setSearch] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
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

  useEffect(() => {
    if (!filterOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFilterOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filterOpen]);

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
    const q = search.trim().toLowerCase();
    return displayState.projects.filter((project) => {
      const matchSection = filter === 'all' || project.section === filter;
      if (!matchSection) return false;
      if (!q) return true;
      const hay = [
        project.title,
        project.subtitle,
        project.role,
        project.clientLabel,
        project.summary,
        project.layout
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [displayState.projects, filter, search]);

  const groupedSections = useMemo(() => {
    return displayState.sections
      .map((sec) => ({
        section: sec,
        items: visibleProjects.filter((p) => p.section === sec.code)
      }))
      .filter((g) => g.items.length > 0);
  }, [displayState.sections, visibleProjects]);

  const hasActiveFilter = filter !== 'all' || search.trim().length > 0;

  const handleJumpToProject = (projectId: string) => {
    const isVisible = visibleProjects.some((p) => p.id === projectId);
    if (!isVisible && hasActiveFilter) {
      setSearch('');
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

  usePortfolioMotion(rootRef, motionPaused, `${filter}|${search}|${visibleProjects.length}|${locale}`, {
    onActiveSection: setActiveSectionId
  });

  return (
    <div id="top" ref={rootRef} className={motionPaused ? 'motion-paused' : ''}>
      <a href="#main-content" className="skip-link">
        {copy.skipToContent}
      </a>

      <FloatingChapterNav
        isCleanView={isCleanView}
        filterOpen={filterOpen}
        hasActiveFilter={hasActiveFilter}
        sections={displayState.sections}
        activeId={activeSectionId}
        motionPaused={motionPaused}
        soundEnabled={soundEnabled}
        copy={copy.nav}
        railCopy={copy.rail}
        heroCopy={copy.hero}
        onToggleFilter={() => setFilterOpen((o) => !o)}
        onToggleMotion={() => setMotionPaused((p) => !p)}
        onToggleSound={handleToggleSound}
        onToggleLocale={handleToggleLocale}
        onOpenCv={() => setCvOpen(true)}
        onPrintPdf={handleExportPdf}
      />

      <FloatingStudioRail
        isCleanView={isCleanView}
        motionPaused={motionPaused}
        filterOpen={filterOpen}
        filter={filter}
        hasActiveFilter={hasActiveFilter}
        search={search}
        sections={displayState.sections}
        totalCount={displayState.projects.length}
        visibleCount={visibleProjects.length}
        copy={copy.rail}
        onToggleFilter={() => setFilterOpen((o) => !o)}
        onChangeFilter={handleFilterChange}
        onChangeSearch={setSearch}
        onToggleMotion={() => setMotionPaused((p) => !p)}
        onToggleLocale={handleToggleLocale}
        onOpenCv={() => setCvOpen(true)}
      />

      <div className="behance-board">
        <main id="main-content">
          <BehanceHero
            profile={displayState.profile}
            motionPaused={motionPaused}
            soundEnabled={soundEnabled}
            copy={copy.hero}
            isCleanView={isCleanView}
            onOpenCv={() => setCvOpen(true)}
          />

          <EditorialWorksIndex
            projects={displayState.projects}
            filter={filter}
            soundEnabled={soundEnabled}
            copy={copy.index}
            onChangeFilter={handleFilterChange}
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
            {groupedSections.length === 0 ? (
              <div className="ed-container">
                <div className="empty-state" role="status">
                  <h2>{copy.boards.noMatchTitle}</h2>
                  <p>{copy.boards.noMatchBody(displayState.projects.length)}</p>
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={() => {
                      setSearch('');
                      handleFilterChange('all');
                    }}
                  >
                    {copy.boards.showAllBoards}
                  </button>
                </div>
              </div>
            ) : (
              groupedSections.map(({ section, items }) => (
                <div
                  key={section.code}
                  className={`bh-section-block ${section.code === '03' ? 'bh-section-block--paper paper-band' : ''}`}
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
                        onOpenDossier={(proj) => setDossierProjectId(proj.id)}
                      />
                    ))}
                  </div>
                </div>
              ))
            )}
          </section>

          <BehanceClosingBoard
            profile={displayState.profile}
            isCleanView={isCleanView}
            motionPaused={motionPaused}
            copy={copy.closing}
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
