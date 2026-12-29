import { useEffect, useMemo, useRef, useState } from 'react';
import { BehanceClosingBoard } from './components/BehanceClosingBoard';
import { BehanceHero } from './components/BehanceHero';
import { BehanceProfileBoard } from './components/BehanceProfileBoard';
import { BehanceSectionDivider } from './components/BehanceSectionDivider';
import { CaseStudyBoard } from './components/CaseStudyBoard';
import { CvModal } from './components/CvModal';
import { EditorialWorksIndex } from './components/EditorialWorksIndex';
import { FloatingChapterNav } from './components/FloatingChapterNav';
import { FloatingStudioRail } from './components/FloatingStudioRail';
import { TemplateStudioDrawer, type StudioTab } from './components/TemplateStudioDrawer';
import { defaultPortfolioState } from './data/defaultState';
import type { FilterId } from './data/types';
import { usePortfolioMotion } from './hooks/usePortfolioMotion';
import {
  localizePortfolioState,
  persistLocale,
  readInitialLocale,
  UI_COPY,
  type Locale
} from './i18n/translations';
import { usePortfolioStore } from './state/usePortfolioStore';

function readInitialFocus(): FilterId {
  const raw = new URLSearchParams(window.location.search).get('focus');
  if (raw === '01' || raw === '02' || raw === '03' || raw === '04') return raw;
  return 'all';
}

function readCleanView(): boolean {
  return new URLSearchParams(window.location.search).get('view') === 'clean';
}

function readStudioAccess(): boolean {
  return new URLSearchParams(window.location.search).get('studio') === '1';
}

export function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const store = usePortfolioStore();
  const [filter, setFilter] = useState<FilterId>(readInitialFocus);
  const [search, setSearch] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [inlineEditMode, setInlineEditMode] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [studioUnlocked, setStudioUnlocked] = useState<boolean>(readStudioAccess);
  const [cvOpen, setCvOpen] = useState(false);
  const [studioTab, setStudioTab] = useState<StudioTab>('projects');
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [activeSectionId, setActiveSectionId] = useState('top');
  const [locale, setLocale] = useState<Locale>(readInitialLocale);
  const isCleanView = readCleanView();
  const copy = UI_COPY[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    persistLocale(locale);
  }, [locale]);

  const handleToggleLocale = () => {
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
    () => localizePortfolioState(store.state, defaultPortfolioState, locale),
    [store.state, locale]
  );

  useEffect(() => {
    if (!filterOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFilterOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filterOpen]);

  const openStudio = (tab: StudioTab, projectId: string | null = null) => {
    setFilterOpen(false);
    setStudioTab(tab);
    setEditingProjectId(projectId);
    setStudioOpen(true);
  };

  const handleUnlockStudio = () => {
    setStudioUnlocked(true);
    const url = new URL(window.location.href);
    url.searchParams.set('studio', '1');
    window.history.replaceState({}, '', url.toString());
    openStudio('projects');
  };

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

  const handleSelectIndexProject = (projectId: string) => {
    const isVisible = visibleProjects.some((p) => p.id === projectId);
    if (!isVisible && hasActiveFilter) {
      setSearch('');
      handleFilterChange('all');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.getElementById(projectId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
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
        showStudioTools={studioUnlocked}
        inlineEditMode={inlineEditMode}
        filterOpen={filterOpen}
        hasActiveFilter={hasActiveFilter}
        sections={displayState.sections}
        activeId={activeSectionId}
        motionPaused={motionPaused}
        copy={copy.nav}
        railCopy={copy.rail}
        onToggleFilter={() => setFilterOpen((o) => !o)}
        onToggleEditMode={() => setInlineEditMode((m) => !m)}
        onToggleMotion={() => setMotionPaused((p) => !p)}
        onToggleLocale={handleToggleLocale}
        onOpenCv={() => setCvOpen(true)}
        onPrintPdf={handleExportPdf}
        onOpenStudio={(tab) => openStudio(tab)}
      />

      <FloatingStudioRail
        isCleanView={isCleanView}
        showStudioTools={studioUnlocked}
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
        onOpenStudio={(tab) => openStudio(tab)}
      />

      <div className="behance-board">
        <main id="main-content">
          <BehanceHero
            profile={displayState.profile}
            motionPaused={motionPaused}
            copy={copy.hero}
            isCleanView={isCleanView}
            onOpenCv={() => setCvOpen(true)}
          />

          <EditorialWorksIndex
            projects={displayState.projects}
            copy={copy.index}
            onSelectProject={handleSelectIndexProject}
          />

          <BehanceProfileBoard
            profile={displayState.profile}
            isCleanView={isCleanView}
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
                        showEditControls={!isCleanView && studioUnlocked && inlineEditMode}
                        isCleanView={isCleanView}
                        motionPaused={motionPaused}
                        copy={copy.boards}
                        onEditProject={(id) => openStudio('projects', id)}
                        onUpdateSlotImage={store.updateProjectSlotImage}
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
            onUnlockStudio={handleUnlockStudio}
          />
        </main>
      </div>

      <CvModal
        open={cvOpen}
        profile={displayState.profile}
        copy={copy.cv}
        onPrintCv={handlePrintCv}
        onClose={() => setCvOpen(false)}
      />

      <TemplateStudioDrawer
        open={studioOpen}
        initialTab={studioTab}
        initialProjectId={editingProjectId}
        state={store.state}
        storageWarning={store.storageWarning}
        onClose={() => setStudioOpen(false)}
        onUpdateProfile={store.updateProfile}
        onUpdateContact={store.updateContact}
        onAddProject={store.addProject}
        onUpdateProject={store.updateProject}
        onDeleteProject={store.deleteProject}
        onMoveProject={store.moveProject}
        onUpsertCollaborator={store.upsertCollaborator}
        onDeleteCollaborator={store.deleteCollaborator}
        onExportJson={store.exportJson}
        onImportJson={store.importJson}
        onGenerateTsExport={store.generateTsExport}
        onResetToDefault={store.resetToDefault}
      />
    </div>
  );
}
