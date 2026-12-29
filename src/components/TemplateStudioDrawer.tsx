import { useEffect, useRef, useState } from 'react';
import {
  LAYOUT_OPTIONS,
  type BoardLayoutVariant,
  type ContactChannel,
  type PortfolioProject,
  type PortfolioState,
  type SectionCode
} from '../data/types';
import { compressImageFile } from '../state/usePortfolioStore';
import { MAX_IMPORT_JSON_BYTES } from '../utils/security';
import { extractDominantPalette, probeMediaDimensions, recommendBoardTemplate } from '../utils/autoMatch';

export type StudioTab = 'profile' | 'projects' | 'clients' | 'export';

interface TemplateStudioDrawerProps {
  open: boolean;
  initialTab: StudioTab;
  initialProjectId: string | null;
  state: PortfolioState;
  storageWarning: string | null;
  onClose: () => void;
  onUpdateProfile: (patch: Partial<PortfolioState['profile']>) => void;
  onUpdateContact: (id: ContactChannel['id'], patch: Partial<ContactChannel>) => void;
  onAddProject: (project: Omit<PortfolioProject, 'id' | 'createdAt'>) => string;
  onUpdateProject: (id: string, patch: Partial<PortfolioProject>) => void;
  onDeleteProject: (id: string) => void;
  onMoveProject: (id: string, dir: 'up' | 'down') => void;
  onUpsertCollaborator: (item: { id: string; name: string; category: string; logoUrl?: string; isTemplateSlot: boolean }) => void;
  onDeleteCollaborator: (id: string) => void;
  onExportJson: () => void;
  onImportJson: (text: string) => { ok: boolean; message: string };
  onGenerateTsExport: () => string;
  onResetToDefault: () => void;
}

export function TemplateStudioDrawer({
  open,
  initialTab,
  initialProjectId,
  state,
  storageWarning,
  onClose,
  onUpdateProfile,
  onUpdateContact,
  onAddProject,
  onDeleteProject,
  onMoveProject,
  onUpdateProject,
  onUpsertCollaborator,
  onDeleteCollaborator,
  onExportJson,
  onImportJson,
  onGenerateTsExport,
  onResetToDefault
}: TemplateStudioDrawerProps) {
  const [tab, setTab] = useState<StudioTab>(initialTab);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(initialProjectId);
  const [feedback, setFeedback] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newSection, setNewSection] = useState<SectionCode>('01');
  const [newLayout, setNewLayout] = useState<BoardLayoutVariant>('key-visual');
  const [newClientName, setNewClientName] = useState('');
  const [newClientCat, setNewClientCat] = useState('Brand Partner');
  const [autoBusy, setAutoBusy] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setTab(initialTab);
    setSelectedProjectId(initialProjectId);
    setFeedback('');
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, initialTab, initialProjectId, onClose]);

  if (!open) return null;

  const editingProject = selectedProjectId
    ? state.projects.find((p) => p.id === selectedProjectId) ?? null
    : null;

  const handleAvatarUpload = async (file?: File) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 480, 0.85);
      onUpdateProfile({ avatarUrl: dataUrl });
      setFeedback('Portrait uploaded to lanyard badge.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Failed to load portrait.');
    }
  };

  const handleCoverUpload = async (projectId: string, file?: File) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 1280, 0.82);
      onUpdateProject(projectId, { coverImageUrl: dataUrl, isTemplateSlot: false });
      setFeedback('Cover image updated.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Failed to upload image.');
    }
  };

  const handleClientLogoUpload = async (
    client: PortfolioState['profile']['collaborators'][number],
    file?: File
  ) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 400, 0.85);
      onUpsertCollaborator({ ...client, logoUrl: dataUrl, isTemplateSlot: false });
      setFeedback(`Uploaded logo for ${client.name}.`);
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Failed to upload logo.');
    }
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) {
      setFeedback('Enter a board title first.');
      return;
    }
    const countInSection = state.projects.filter((p) => p.section === newSection).length;
    const letter = String.fromCharCode(65 + (countInSection % 26));
    const createdId = onAddProject({
      code: `${newSection}${letter}`,
      section: newSection,
      layout: newLayout,
      title,
      subtitle: 'CASE STUDY 2026',
      clientLabel: 'Client Name',
      role: 'Designer',
      summary: 'Replace with project context, creative goal, and primary deliverables.',
      contributionHeading: 'Production Contribution',
      contributionText: 'Summarize your direct contribution and production steps.',
      paletteHexes: ['#212A2F', '#D2E2FB', '#544DDA', '#C8352D'],
      slotImages: {},
      galleryImages: [],
      isTemplateSlot: false
    });
    setNewTitle('');
    setSelectedProjectId(createdId);
    setFeedback(`Added "${title}" to section ${newSection}.`);
  };

  const handleAutoMatchDrop = async (file?: File) => {
    if (!file) return;
    setAutoBusy(true);
    try {
      const { aspectRatio, isVideo } = await probeMediaDimensions(file);
      const baseTitle = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
      const rec = recommendBoardTemplate({
        fileName: file.name,
        title: newTitle || baseTitle,
        aspectRatio,
        isVideo
      });
      let coverUrl: string | undefined;
      let palette = ['#212A2F', '#544DDA', '#D2E2FB', '#C8352D'];
      if (!isVideo && file.type.startsWith('image/')) {
        coverUrl = await compressImageFile(file, 1280, 0.84);
        palette = await extractDominantPalette(coverUrl, 5);
      }
      const title = (newTitle.trim() || baseTitle || 'Auto-Matched Project').replace(/\b\w/g, (c) => c.toUpperCase());
      const countInSection = state.projects.filter((p) => p.section === rec.section).length;
      const letter = String.fromCharCode(65 + (countInSection % 26));
      const createdId = onAddProject({
        code: `${rec.section}${letter}`,
        section: rec.section,
        layout: rec.layout,
        title,
        subtitle: 'AUTO-MATCHED CASE STUDY 2026',
        clientLabel: 'Personal / Client Project',
        role: rec.section === '01' ? 'Broadcast & Video Editor' : rec.section === '02' ? 'Motion Graphics & 3D Artist' : rec.section === '03' ? 'Photographer' : 'Web Developer',
        summary: `Auto-matched from ${file.name}. Replace copy anytime.`,
        contributionHeading: 'Production Highlights',
        contributionText: rec.reason,
        paletteHexes: palette,
        coverImageUrl: coverUrl,
        slotImages: coverUrl ? { hero: coverUrl, photo1: coverUrl, desktopMock: coverUrl, frame1: coverUrl } : {},
        galleryImages: [],
        autoMatchedReason: rec.reason,
        isTemplateSlot: false
      });
      setNewTitle('');
      setNewSection(rec.section);
      setNewLayout(rec.layout);
      setSelectedProjectId(createdId);
      setFeedback(`Auto-Matched "${title}" -> ${rec.layout} (${rec.reason}).`);
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Could not auto-match this file.');
    } finally {
      setAutoBusy(false);
    }
  };

  const handleCopyTs = async () => {
    const code = onGenerateTsExport();
    try {
      await navigator.clipboard.writeText(code);
      setFeedback('Copied TypeScript defaultState.ts to clipboard.');
    } catch {
      setFeedback('Clipboard access blocked. Use Download JSON instead.');
    }
  };

  const handleImportFile = (file?: File) => {
    if (!file) return;
    if (file.size > MAX_IMPORT_JSON_BYTES) {
      setFeedback('JSON file is too large (maximum 5 MB).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const res = onImportJson(String(reader.result));
      setFeedback(res.message);
    };
    reader.readAsText(file);
  };

  return (
    <div
      className="drawer-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-panel" role="dialog" aria-modal="true" aria-labelledby="studio-drawer-title">
        <div className="drawer-head">
          <div>
            <h2 id="studio-drawer-title" style={{ fontSize: '1.25rem', fontWeight: 800 }}>
              Template Studio
            </h2>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-secondary)' }}>
              Changes save automatically in your browser local storage.
            </p>
          </div>
          <button ref={closeBtnRef} type="button" className="btn btn-light" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="drawer-tabs" role="tablist" aria-label="Template editor sections">
          <button type="button" role="tab" aria-selected={tab === 'projects'} className={tab === 'projects' ? 'btn btn-dark' : 'btn btn-light'} onClick={() => setTab('projects')}>
            Boards ({state.projects.length})
          </button>
          <button type="button" role="tab" aria-selected={tab === 'profile'} className={tab === 'profile' ? 'btn btn-dark' : 'btn btn-light'} onClick={() => setTab('profile')}>
            Profile
          </button>
          <button type="button" role="tab" aria-selected={tab === 'clients'} className={tab === 'clients' ? 'btn btn-dark' : 'btn btn-light'} onClick={() => setTab('clients')}>
            Clients ({state.profile.collaborators.length})
          </button>
          <button type="button" role="tab" aria-selected={tab === 'export'} className={tab === 'export' ? 'btn btn-dark' : 'btn btn-light'} onClick={() => setTab('export')}>
            Export
          </button>
        </div>

        <div className="drawer-body">
          {storageWarning && (
            <div className="studio-card" style={{ borderColor: '#C8352D', background: '#FFF1F0' }}>
              <strong style={{ fontSize: 'var(--text-xs)', color: '#9E1F25' }}>{storageWarning}</strong>
            </div>
          )}

          {feedback && (
            <div className="studio-card" style={{ borderColor: '#0E7A4B', background: '#EDFBF4' }} aria-live="polite">
              <strong style={{ fontSize: 'var(--text-xs)', color: '#0E7A4B' }}>{feedback}</strong>
            </div>
          )}

          {tab === 'projects' && (
            <>
              <form className="studio-card" onSubmit={handleCreateProject}>
                <h3 style={{ fontSize: '1rem', fontWeight: 800 }}>+ Add New Board</h3>
                <div className="studio-field">
                  <label htmlFor="new-proj-title" className="studio-label">Board Title</label>
                  <input
                    id="new-proj-title"
                    type="text"
                    className="bh-input"
                    placeholder="e.g. Summer Campaign Visuals"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                  />
                </div>
                <div className="bh-grid-2">
                  <div className="studio-field">
                    <label htmlFor="new-proj-sec" className="studio-label">Section</label>
                    <select id="new-proj-sec" className="bh-input" value={newSection} onChange={(e) => setNewSection(e.target.value as SectionCode)}>
                      <option value="01">01 Broadcast &amp; Video</option>
                      <option value="02">02 Motion &amp; 3D Lab</option>
                      <option value="03">03 Photography &amp; Visuals</option>
                      <option value="04">04 Web Dev &amp; Interactive</option>
                    </select>
                  </div>
                  <div className="studio-field">
                    <label htmlFor="new-proj-layout" className="studio-label">Board Layout</label>
                    <select id="new-proj-layout" className="bh-input" value={newLayout} onChange={(e) => setNewLayout(e.target.value as BoardLayoutVariant)}>
                      {LAYOUT_OPTIONS.map((t) => (
                        <option key={t.id} value={t.id}>{t.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="studio-field" style={{ paddingTop: 6, borderTop: '1px dashed #D1D6DF' }}>
                  <label htmlFor="auto-match-file" className="studio-label">
                    Auto-Match Layout &amp; Palette from Media (1 click)
                  </label>
                  <input
                    id="auto-match-file"
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm"
                    disabled={autoBusy}
                    onChange={(e) => {
                      void handleAutoMatchDrop(e.target.files?.[0]);
                      e.target.value = '';
                    }}
                  />
                </div>
                <button type="submit" className="btn btn-cobalt">
                  Add Board to Portfolio
                </button>
              </form>

              {editingProject && (
                <div className="studio-card" style={{ background: '#FFFFFF', borderColor: 'var(--lanyard-cobalt)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800 }}>Edit Board: {editingProject.code}</h3>
                    <button type="button" className="btn btn-light" onClick={() => setSelectedProjectId(null)}>
                      Done
                    </button>
                  </div>

                  <div className="studio-field">
                    <label htmlFor="edit-title" className="studio-label">Title</label>
                    <input
                      id="edit-title"
                      type="text"
                      className="bh-input"
                      value={editingProject.title}
                      onChange={(e) => onUpdateProject(editingProject.id, { title: e.target.value, isTemplateSlot: false })}
                    />
                  </div>
                  <div className="studio-field">
                    <label htmlFor="edit-sub" className="studio-label">Subtitle</label>
                    <input
                      id="edit-sub"
                      type="text"
                      className="bh-input"
                      value={editingProject.subtitle}
                      onChange={(e) => onUpdateProject(editingProject.id, { subtitle: e.target.value })}
                    />
                  </div>
                  <div className="bh-grid-2">
                    <div className="studio-field">
                      <label htmlFor="edit-client" className="studio-label">Client</label>
                      <input
                        id="edit-client"
                        type="text"
                        className="bh-input"
                        value={editingProject.clientLabel}
                        onChange={(e) => onUpdateProject(editingProject.id, { clientLabel: e.target.value, isTemplateSlot: false })}
                      />
                    </div>
                    <div className="studio-field">
                      <label htmlFor="edit-role" className="studio-label">Role</label>
                      <input
                        id="edit-role"
                        type="text"
                        className="bh-input"
                        value={editingProject.role}
                        onChange={(e) => onUpdateProject(editingProject.id, { role: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="bh-grid-2">
                    <div className="studio-field">
                      <label htmlFor="edit-sec" className="studio-label">Section</label>
                      <select
                        id="edit-sec"
                        className="bh-input"
                        value={editingProject.section}
                        onChange={(e) => onUpdateProject(editingProject.id, { section: e.target.value as SectionCode })}
                      >
                        <option value="01">01 Broadcast &amp; Video</option>
                        <option value="02">02 Motion &amp; 3D Lab</option>
                        <option value="03">03 Photography &amp; Visuals</option>
                        <option value="04">04 Web Dev &amp; Interactive</option>
                      </select>
                    </div>
                    <div className="studio-field">
                      <label htmlFor="edit-layout" className="studio-label">Layout Variant</label>
                      <select
                        id="edit-layout"
                        className="bh-input"
                        value={editingProject.layout}
                        onChange={(e) => onUpdateProject(editingProject.id, { layout: e.target.value as BoardLayoutVariant })}
                      >
                        {LAYOUT_OPTIONS.map((t) => (
                          <option key={t.id} value={t.id}>{t.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="studio-field">
                    <label htmlFor="edit-sum" className="studio-label">Project Summary</label>
                    <textarea
                      id="edit-sum"
                      className="studio-textarea"
                      value={editingProject.summary}
                      onChange={(e) => onUpdateProject(editingProject.id, { summary: e.target.value, isTemplateSlot: false })}
                    />
                  </div>
                  <div className="studio-field">
                    <label htmlFor="edit-ch" className="studio-label">Lower Section Heading</label>
                    <input
                      id="edit-ch"
                      type="text"
                      className="bh-input"
                      value={editingProject.contributionHeading}
                      onChange={(e) => onUpdateProject(editingProject.id, { contributionHeading: e.target.value })}
                    />
                  </div>
                  <div className="studio-field">
                    <label htmlFor="edit-ct" className="studio-label">Production Contribution / Breakdown Copy</label>
                    <textarea
                      id="edit-ct"
                      className="studio-textarea"
                      value={editingProject.contributionText}
                      onChange={(e) => onUpdateProject(editingProject.id, { contributionText: e.target.value })}
                    />
                  </div>
                  <div className="studio-field">
                    <label htmlFor="edit-video" className="studio-label">Video Embed URL (optional: YouTube/Vimeo embed)</label>
                    <input
                      id="edit-video"
                      type="url"
                      className="bh-input"
                      placeholder="https://www.youtube-nocookie.com/embed/..."
                      value={editingProject.videoEmbedUrl || ''}
                      onChange={(e) => onUpdateProject(editingProject.id, { videoEmbedUrl: e.target.value || undefined })}
                    />
                  </div>
                  <div className="studio-field">
                    <label htmlFor="edit-link" className="studio-label">Final Artwork URL (optional)</label>
                    <input
                      id="edit-link"
                      type="url"
                      className="bh-input"
                      placeholder="https://..."
                      value={editingProject.deliverableUrl || ''}
                      onChange={(e) => onUpdateProject(editingProject.id, { deliverableUrl: e.target.value || undefined })}
                    />
                  </div>
                  <div className="studio-field">
                    <label htmlFor="edit-cover-file" className="studio-label">Upload Hero / Cover Image</label>
                    <input
                      id="edit-cover-file"
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      onChange={(e) => handleCoverUpload(editingProject.id, e.target.files?.[0])}
                    />
                    {editingProject.coverImageUrl && (
                      <button
                        type="button"
                        className="btn btn-light"
                        onClick={() => onUpdateProject(editingProject.id, { coverImageUrl: undefined })}
                      >
                        Remove Cover
                      </button>
                    )}
                  </div>
                  <div className="studio-field">
                    <label htmlFor="edit-palette" className="studio-label">Palette Hex Codes (comma separated)</label>
                    <input
                      id="edit-palette"
                      type="text"
                      className="bh-input"
                      value={editingProject.paletteHexes.join(', ')}
                      onChange={(e) =>
                        onUpdateProject(editingProject.id, {
                          paletteHexes: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter((s) => /^#[0-9A-Fa-f]{3,6}$/.test(s))
                        })
                      }
                    />
                  </div>
                  <p className="mono-tag" style={{ color: 'var(--ink-secondary)' }}>
                    Tip: Turn on &quot;Edit&quot; in the right rail to upload images directly into individual board slots.
                  </p>
                </div>
              )}

              <div className="stack-grid" style={{ gap: 8 }}>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 800 }}>All Portfolio Boards</h3>
                {state.projects.map((p, idx) => (
                  <div key={p.id} className="studio-card" style={{ padding: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <div style={{ minWidth: 0 }}>
                        <span className="mono-tag" style={{ color: 'var(--lanyard-cobalt)', fontWeight: 700 }}>
                          {p.section} &bull; {p.code}
                        </span>
                        <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)', overflowWrap: 'anywhere' }}>{p.title}</div>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                        <button type="button" className="btn btn-light" onClick={() => setSelectedProjectId(p.id)}>
                          Edit
                        </button>
                        <button type="button" className="btn btn-light" disabled={idx === 0} onClick={() => onMoveProject(p.id, 'up')}>
                          Up
                        </button>
                        <button type="button" className="btn btn-light" disabled={idx === state.projects.length - 1} onClick={() => onMoveProject(p.id, 'down')}>
                          Down
                        </button>
                        <button
                          type="button"
                          className="btn btn-coral"
                          onClick={() => {
                            onDeleteProject(p.id);
                            if (selectedProjectId === p.id) setSelectedProjectId(null);
                            setFeedback(`Deleted board "${p.title}".`);
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'profile' && (
            <div className="stack-grid" style={{ gap: 12 }}>
              <div className="studio-card">
                <h3 style={{ fontSize: '1rem', fontWeight: 800 }}>Identity &amp; Lanyard Card</h3>
                <div className="studio-field">
                  <label htmlFor="pf-name" className="studio-label">Display Name</label>
                  <input id="pf-name" type="text" className="bh-input" value={state.profile.displayName} onChange={(e) => onUpdateProfile({ displayName: e.target.value })} />
                </div>
                <div className="studio-field">
                  <label htmlFor="pf-role" className="studio-label">Role Line</label>
                  <input id="pf-role" type="text" className="bh-input" value={state.profile.roleLine} onChange={(e) => onUpdateProfile({ roleLine: e.target.value })} />
                </div>
                <div className="bh-grid-2">
                  <div className="studio-field">
                    <label htmlFor="pf-loc" className="studio-label">Location</label>
                    <input id="pf-loc" type="text" className="bh-input" value={state.profile.location} onChange={(e) => onUpdateProfile({ location: e.target.value })} />
                  </div>
                  <div className="studio-field">
                    <label htmlFor="pf-year" className="studio-label">Year</label>
                    <input id="pf-year" type="text" maxLength={4} className="bh-input" value={state.profile.year} onChange={(e) => onUpdateProfile({ year: e.target.value })} />
                  </div>
                </div>
                <div className="studio-field">
                  <label htmlFor="pf-birth" className="studio-label">ID Badge Sub-line</label>
                  <input id="pf-birth" type="text" className="bh-input" value={state.profile.birthLine} onChange={(e) => onUpdateProfile({ birthLine: e.target.value })} />
                </div>
                <div className="studio-field">
                  <label htmlFor="pf-bio" className="studio-label">Bio Paragraphs (one per line)</label>
                  <textarea
                    id="pf-bio"
                    className="studio-textarea"
                    value={state.profile.bio.join('\n')}
                    onChange={(e) => onUpdateProfile({ bio: e.target.value.split('\n').filter((l) => l.trim().length > 0) })}
                  />
                </div>
                <div className="studio-field">
                  <label htmlFor="pf-avatar" className="studio-label">Upload Lanyard Portrait</label>
                  <input id="pf-avatar" type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(e) => handleAvatarUpload(e.target.files?.[0])} />
                  {state.profile.avatarUrl && (
                    <button type="button" className="btn btn-light" onClick={() => onUpdateProfile({ avatarUrl: undefined })}>
                      Remove Portrait
                    </button>
                  )}
                </div>
              </div>

              <div className="studio-card">
                <h3 style={{ fontSize: '1rem', fontWeight: 800 }}>Contact Channels (5)</h3>
                {state.profile.contacts.map((c) => (
                  <div key={c.id} className="bh-grid-2">
                    <div className="studio-field">
                      <label htmlFor={`ct-val-${c.id}`} className="studio-label">{c.label} Display</label>
                      <input
                        id={`ct-val-${c.id}`}
                        type="text"
                        className="bh-input"
                        value={c.value}
                        onChange={(e) => onUpdateContact(c.id, { value: e.target.value })}
                      />
                    </div>
                    <div className="studio-field">
                      <label htmlFor={`ct-href-${c.id}`} className="studio-label">{c.label} URL</label>
                      <input
                        id={`ct-href-${c.id}`}
                        type="text"
                        className="bh-input"
                        value={c.href}
                        onChange={(e) => onUpdateContact(c.id, { href: e.target.value })}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'clients' && (
            <div className="stack-grid" style={{ gap: 12 }}>
              <div className="studio-card">
                <h3 style={{ fontSize: '1rem', fontWeight: 800 }}>Add Client Logo Slot</h3>
                <div className="studio-field">
                  <label htmlFor="cl-name" className="studio-label">Client Name</label>
                  <input id="cl-name" type="text" className="bh-input" value={newClientName} onChange={(e) => setNewClientName(e.target.value)} placeholder="e.g. Studio Partner" />
                </div>
                <div className="studio-field">
                  <label htmlFor="cl-cat" className="studio-label">Category</label>
                  <input id="cl-cat" type="text" className="bh-input" value={newClientCat} onChange={(e) => setNewClientCat(e.target.value)} />
                </div>
                <button
                  type="button"
                  className="btn btn-cobalt"
                  onClick={() => {
                    if (!newClientName.trim()) return;
                    onUpsertCollaborator({
                      id: `col-${Date.now().toString(36)}`,
                      name: newClientName.trim(),
                      category: newClientCat.trim() || 'Client',
                      isTemplateSlot: false
                    });
                    setNewClientName('');
                    setFeedback('Client slot added.');
                  }}
                >
                  Save Client
                </button>
              </div>

              {state.profile.collaborators.map((c) => (
                <div key={c.id} className="studio-card" style={{ padding: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <div>
                      <strong style={{ fontSize: 'var(--text-sm)' }}>{c.name}</strong>
                      <div className="mono-tag" style={{ color: 'var(--ink-secondary)' }}>{c.category}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <label className="btn btn-light" style={{ margin: 0 }}>
                        Logo
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/gif"
                          className="sr-only"
                          onChange={(e) => handleClientLogoUpload(c, e.target.files?.[0])}
                        />
                      </label>
                      <button type="button" className="btn btn-coral" onClick={() => onDeleteCollaborator(c.id)}>
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'export' && (
            <div className="studio-card">
              <h3 style={{ fontSize: '1rem', fontWeight: 800 }}>Export, Import &amp; Publish</h3>
              <p className="bh-copy-sm" style={{ color: 'var(--ink-secondary)' }}>
                Save a JSON backup or copy the generated TypeScript module to replace <code>src/data/defaultState.ts</code> before committing.
              </p>
              <button type="button" className="btn btn-cobalt" onClick={onExportJson}>
                Download JSON Backup
              </button>
              <button type="button" className="btn btn-dark" onClick={handleCopyTs}>
                Copy defaultState.ts
              </button>
              <div className="studio-field">
                <label htmlFor="import-json-file" className="studio-label">Import JSON Template File</label>
                <input id="import-json-file" type="file" accept="application/json" onChange={(e) => handleImportFile(e.target.files?.[0])} />
              </div>
              <a href="?view=clean" className="btn btn-light">
                Open Clean Presentation View
              </a>
              <button
                type="button"
                className="btn btn-coral"
                onClick={() => {
                  onResetToDefault();
                  setFeedback('Template restored to pure default state.');
                }}
              >
                Reset to Pure Template
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
