import type { PhotographyCollectionSlug } from './photographyCatalog';

export type SectionCode = '01' | '02' | '03' | '04';
export type FilterId = 'all' | SectionCode;
export type CvTrackId = 'kp' | 'hybrid' | 'web';

export type BoardLayoutVariant =
  | 'key-visual'
  | 'swatch-gallery'
  | 'brand-identity'
  | 'midnight-cgi'
  | 'mint-product'
  | 'crimson-campaign'
  | 'cream-orange'
  | 'sky-storyboard'
  | 'ice-3d-video'
  | 'spark-pipeline'
  | 'showreel-broadcast'
  | 'photo-editorial'
  | 'web-3d-showcase'
  | 'photo-series';

export interface TechnicalDossier {
  signalFlow: string;
  gearStack: string[];
  fieldNotes: string;
  deliverables: string[];
}

export interface ContactChannel {
  id: 'email' | 'location' | 'instagram' | 'whatsapp' | 'github' | 'linkedin' | 'behance';
  label: string;
  value: string;
  href: string;
  external: boolean;
}

export interface ToolkitKeycap {
  id: string;
  code: string;
  name: string;
  bg: string;
  fg: string;
  note: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  isTemplateSlot: boolean;
}

export interface CollaboratorItem {
  id: string;
  name: string;
  category: string;
  logoUrl?: string;
  logoWidth?: number;
  logoHeight?: number;
  logoSurface?: 'light' | 'dark';
  isTemplateSlot: boolean;
}

export interface ProfileInfo {
  displayName: string;
  roleLine: string;
  location: string;
  year: string;
  birthLine: string;
  bio: string[];
  avatarUrl?: string;
  showTemplateBadges: boolean;
  contacts: ContactChannel[];
  toolkit: ToolkitKeycap[];
  capabilities: string[];
  education: TimelineEntry[];
  career: TimelineEntry[];
  collaborators: CollaboratorItem[];
}

export interface PortfolioSectionMeta {
  code: SectionCode;
  headingLine1: string;
  headingLine2: string;
  pillItems: string[];
  pillPosition: 'under-left' | 'inline-right' | 'inline-left';
  subRoleNote?: string;
  accent: 'cyan' | 'coral' | 'yellow' | 'violet';
  lcdSide: 'right' | 'left';
}

export interface GalleryImageItem {
  id: string;
  url: string;
  caption: string;
}

export interface AnatomyCallout {
  title: string;
  text: string;
}

export interface PortfolioProject {
  id: string;
  code: string;
  section: SectionCode;
  layout: BoardLayoutVariant;
  title: string;
  subtitle: string;
  clientLabel: string;
  role: string;
  summary: string;
  contributionHeading: string;
  contributionText: string;
  paletteHexes: string[];
  paletteCaption?: string;
  anatomyCallouts?: AnatomyCallout[];
  coverImageUrl?: string;
  slotImages: Record<string, string>;
  galleryImages: GalleryImageItem[];
  videoEmbedUrl?: string;
  videoFileUrl?: string;
  deliverableUrl?: string;
  repoUrl?: string;
  techStack?: string[];
  chapters?: { time: string; label: string }[];
  exifMeta?: string[];
  photographySlug?: PhotographyCollectionSlug;
  dossier?: TechnicalDossier;
  autoMatchedReason?: string;
  isTemplateSlot: boolean;
  createdAt: string;
}

export interface PortfolioState {
  version: number;
  profile: ProfileInfo;
  sections: PortfolioSectionMeta[];
  projects: PortfolioProject[];
}
