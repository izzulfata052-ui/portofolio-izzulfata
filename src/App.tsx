import { useEffect, useMemo, useRef, useState } from 'react';
import { BehanceClosingBoard } from './components/BehanceClosingBoard';
import { BehanceHero } from './components/BehanceHero';
import { BehanceProfileBoard } from './components/BehanceProfileBoard';
import { BehanceSectionDivider } from './components/BehanceSectionDivider';
import { CaseStudyBoard } from './components/CaseStudyBoard';
import { FloatingChapterNav } from './components/FloatingChapterNav';
import { FloatingStudioRail } from './components/FloatingStudioRail';
import { TemplateStudioDrawer, type StudioTab } from './components/TemplateStudioDrawer';
import type { FilterId } from './data/types';
import { usePortfolioMotion } from './hooks/usePortfolioMotion';
import { usePortfolioStore } from './state/usePortfolioStore';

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
  const store = usePortfolioStore();
  const [filter, setFilter] = useState<FilterId>(readInitialFocus);
  const [search, setSearch] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [inlineEditMode, setInlineEditMode] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [studioTab, setStudioTab] = useState<StudioTab>('projects');
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [activeSectionId, setActiveSectionId] = useState('top');
  const [navVisible, setNavVisible] = useState(false);
  const isCleanView = readCleanView();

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
    return store.state.projects.filter((project) => {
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
  }, [store.state.projects, filter, search]);

  const groupedSections = useMemo(() => {
    return store.state.sections
      .map((sec) => ({
        section: sec,
        items: visibleProjects.filter((p) => p.section === sec.code)
      }))
      .filter((g) => g.items.length > 0);
  }, [store.state.sections, visibleProjects]);

  const hasActiveFilter = filter !== 'all' || search.trim().length > 0;

  usePortfolioMotion(rootRef, motionPaused, `${filter}|${search}|${visibleProjects.length}`, {
    onActiveSection: setActiveSectionId,
    onNavVisible: setNavVisible
  });

  return (
    <div id="top" ref={rootRef} className={motionPaused ? 'motion-paused' : ''}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <FloatingChapterNav
        isCleanView={isCleanView}
        sections={groupedSections.map((g) => g.section)}
        activeId={activeSectionId}
        visible={navVisible}
      />

      <FloatingStudioRail
        isCleanView={isCleanView}
        inlineEditMode={inlineEditMode}
        motionPaused={motionPaused}
        filterOpen={filterOpen}
        filter={filter}
        hasActiveFilter={hasActiveFilter}
        search={search}
        sections={store.state.sections}
        totalCount={store.state.projects.length}
        visibleCount={visibleProjects.length}
        onToggleFilter={() => setFilterOpen((o) => !o)}
        onChangeFilter={handleFilterChange}
        onChangeSearch={setSearch}
        onToggleEditMode={() => setInlineEditMode((m) => !m)}
        onToggleMotion={() => setMotionPaused((p) => !p)}
        onOpenStudio={(tab) => openStudio(tab)}
      />

      <div className="behance-board">
        <main id="main-content">
          <BehanceHero profile={store.state.profile} motionPaused={motionPaused} />

          <BehanceProfileBoard profile={store.state.profile} isCleanView={isCleanView} />

          <section id="works" aria-label="Portfolio project boards">
            {groupedSections.length === 0 ? (
              <div className="empty-state" role="status">
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>No matching boards</h2>
                <p style={{ color: 'var(--ink-secondary)', maxWidth: '46ch' }}>
                  Try a different search keyword or reset the filter to view all {store.state.projects.length} boards.
                </p>
                <button
                  type="button"
                  className="btn btn-dark"
                  onClick={() => {
                    setSearch('');
                    handleFilterChange('all');
                  }}
                >
                  Show All Boards
                </button>
              </div>
            ) : (
              groupedSections.map(({ section, items }) => (
                <div key={section.code} className="bh-section-block">
                  <BehanceSectionDivider section={section} />
                  {items.map((project) => (
                    <CaseStudyBoard
                      key={project.id}
                      project={project}
                      showEditControls={!isCleanView && inlineEditMode}
                      isCleanView={isCleanView}
                      motionPaused={motionPaused}
                      onEditProject={(id) => openStudio('projects', id)}
                      onUpdateSlotImage={store.updateProjectSlotImage}
                    />
                  ))}
                </div>
              ))
            )}
          </section>

          <BehanceClosingBoard
            profile={store.state.profile}
            isCleanView={isCleanView}
            motionPaused={motionPaused}
          />
        </main>
      </div>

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
