export type SectionCode = '01' | '02' | '03' | '04';
export type FilterId = 'all' | SectionCode;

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
  | 'web-3d-showcase';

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

export const LAYOUT_OPTIONS: { id: BoardLayoutVariant; label: string; swatch: string }[] = [
  { id: 'showreel-broadcast', label: '01-A Dark Broadcast Showreel', swatch: '#0E1118' },
  { id: 'crimson-campaign', label: '01-B Crimson Highlight & Reel', swatch: '#C4242B' },
  { id: 'midnight-cgi', label: '02-A Midnight Navy CGI', swatch: '#100E2B' },
  { id: 'ice-3d-video', label: '02-B Ice Blue 3D & Video', swatch: '#DFE8EA' },
  { id: 'spark-pipeline', label: '02-C Spark Pipeline 3x2', swatch: '#E4E9EC' },
  { id: 'photo-editorial', label: '03-A Editorial Photo Contact Sheet', swatch: '#F5F6F8' },
  { id: 'key-visual', label: '03-B Key Visual Breakdown', swatch: '#FFFFFF' },
  { id: 'swatch-gallery', label: 'Swatch Gallery Editorial', swatch: '#E8ECEF' },
  { id: 'brand-identity', label: 'Brand Identity Bento', swatch: '#F0F4F2' },
  { id: 'mint-product', label: 'Mint Aqua Product Studio', swatch: '#B8F2EC' },
  { id: 'cream-orange', label: 'Warm Cream & Orange', swatch: '#C23D0A' },
  { id: 'sky-storyboard', label: 'Sky Storyboard Grid', swatch: '#BAE9FC' },
  { id: 'web-3d-showcase', label: '04-A Interactive Web & 3D Dev', swatch: '#111622' }
];
