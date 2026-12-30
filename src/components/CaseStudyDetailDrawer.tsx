import { useEffect, useRef } from 'react';
import type { PortfolioProject } from '../data/types';
import type { UiCopy } from '../i18n/translations';
import { sanitizeHref } from '../utils/security';

interface CaseStudyDetailDrawerProps {
  project: PortfolioProject | null;
  copy: UiCopy['dossier'];
  boardCopy: UiCopy['boards'];
  onJumpToBoard: (projectId: string) => void;
  onClose: () => void;
}

export function CaseStudyDetailDrawer({
  project,
  copy,
  boardCopy,
  onJumpToBoard,
  onClose
}: CaseStudyDetailDrawerProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  const cover =
    project.coverImageUrl ||
    project.slotImages.hero ||
    project.slotImages.desktopMock ||
    project.slotImages.photo1;
  const safeDemo = sanitizeHref(project.deliverableUrl);
  const safeRepo = sanitizeHref(project.repoUrl);
  const dossier = project.dossier;

  return (
    <div
      className="dossier-backdrop print-hide"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        className="dossier-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-title"
      >
        <header className="dossier-head">
          <div className="dossier-head-meta">
            <span className="dossier-code">
              {project.code} &middot; {copy.heading}
            </span>
            <h2 id="dossier-title" className="dossier-title">
              {project.title}
            </h2>
            <p className="dossier-client">{project.clientLabel}</p>
          </div>
          <button ref={closeRef} type="button" className="btn btn-ghost-dark" onClick={onClose}>
            {copy.close}
          </button>
        </header>

        <div className="dossier-body">
          {cover && (
            <div className="dossier-media">
              <img
                src={cover}
                alt={project.title}
                width={960}
                height={540}
                className={project.id === 'proj-04b' ? 'is-contain' : ''}
              />
            </div>
          )}

          <p className="dossier-summary">{project.summary}</p>

          <dl className="dossier-spec-grid">
            <div className="dossier-spec-item">
              <dt>{copy.roleLabel}</dt>
              <dd>{project.role}</dd>
            </div>

            {dossier?.signalFlow && (
              <div className="dossier-spec-item">
                <dt>{copy.signalLabel}</dt>
                <dd>{dossier.signalFlow}</dd>
              </div>
            )}

            {dossier?.fieldNotes && (
              <div className="dossier-spec-item">
                <dt>{copy.fieldLabel}</dt>
                <dd>{dossier.fieldNotes}</dd>
              </div>
            )}
          </dl>

          {dossier && dossier.gearStack.length > 0 && (
            <section className="dossier-block">
              <h3 className="dossier-block-h">{copy.gearLabel}</h3>
              <ul className="dossier-chips">
                {dossier.gearStack.map((item) => (
                  <li key={item} className="dossier-chip">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {dossier && dossier.deliverables.length > 0 && (
            <section className="dossier-block">
              <h3 className="dossier-block-h">{copy.deliverablesLabel}</h3>
              <ul className="dossier-deliv-list">
                {dossier.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {project.exifMeta && project.exifMeta.length > 0 && (
            <section className="dossier-block">
              <h3 className="dossier-block-h">EXIF</h3>
              <p className="dossier-exif">{project.exifMeta.join(' \u00b7 ')}</p>
            </section>
          )}
        </div>

        <footer className="dossier-foot">
          <button
            type="button"
            className="btn btn-paper-ink"
            onClick={() => {
              onClose();
              onJumpToBoard(project.id);
            }}
          >
            {copy.jumpBoard}
          </button>
          {safeDemo && (
            <a
              href={safeDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost-dark"
            >
              {boardCopy.liveDemo}
            </a>
          )}
          {safeRepo && (
            <a
              href={safeRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost-dark"
            >
              {boardCopy.githubRepo}
            </a>
          )}
        </footer>
      </aside>
    </div>
  );
}
