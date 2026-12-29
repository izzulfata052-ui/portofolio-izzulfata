import {
  ingestedAvatarUrl,
  ingestedBoardPatches,
  ingestedProjects
} from './ingestedProjects.generated';
import type { PortfolioState } from './types';

/**
 * v10 Authentic 4-Pillar Hybrid Portfolio State for Izzul Fata (STMM "MMTC" Yogyakarta).
 * All education, broadcast, short film, documentary, podcast, motion graphics,
 * Bukanofficial photography, and Dhanis Production / M4HAKAL web credits are verified.
 * Automatically merges any local assets ingested via `npm run ingest`.
 */
const baseProjects: PortfolioState['projects'] = [
  {
    id: 'proj-01a',
    code: '01A',
    section: '01',
    layout: 'showreel-broadcast',
    title: 'Live Broadcast & Studio Ops',
    subtitle: 'EVIO MULTIMEDIA, FLOW MEDIA, ACE ONE & NATIVE RADIO',
    clientLabel: 'Evio Multimedia Batch #4 & STMM MMTC Stations (2026)',
    role: 'vMix Operator, Stream Operator, Camera Person & Playback',
    summary:
      'Live multi-cam switching, streaming control, and studio playback across Evio Multimedia Batch #4 (vMix & Stream Operator), Flow Media (Camera Person), Ace One Radio (Playback Operator), Native Radio (vMix Operator), and STMM On Air TV/Radio documentation.',
    contributionHeading: 'Signal Flow & Live Control',
    contributionText:
      'Interactive multi-cam switcher and production chapter index across live broadcast setups at Evio Multimedia Batch #4, Flow Media, Ace One Radio, and Native Radio.',
    paletteHexes: ['#0E1118', '#C8352D', '#0F6B46', '#78D6FF', '#F6CE46'],
    techStack: ['vMix', 'OBS Studio', 'Multi-Cam', 'Playback', '1080p60', 'SRT / RTMP'],
    chapters: [
      { time: '00:00', label: 'Evio Batch #4 Live' },
      { time: '00:45', label: 'Flow Media Cam' },
      { time: '01:30', label: 'Ace One Playback' },
      { time: '02:15', label: 'Native Radio vMix' }
    ],
    deliverableUrl: 'https://instagram.com/izzulft',
    slotImages: {},
    galleryImages: [],
    isTemplateSlot: false,
    createdAt: '2026-01-01'
  },
  {
    id: 'proj-01b',
    code: '01B',
    section: '01',
    layout: 'crimson-campaign',
    title: 'NINGKOST PODCAST & REELS',
    subtitle: 'Podcast Editing, Color Grading & 9:16 Vertical Shorts',
    clientLabel: 'Ningkost Podcast & Vertical Film Production',
    role: 'Video Editor, Colorist, Shorts Editor & DOP',
    summary:
      'Full episode post-production and color grading for Podcast Ningkost Eps 1 "Gacoan", cut into three 1080x1920 vertical Shorts clips, paired with vertical short film "Kenapa Wrap Lagi" (DOP).',
    contributionHeading: 'Edit, Color & Vertical Pacing',
    contributionText:
      'Handled offline/online editing, color grading, B-roll pacing, and vertical 9:16 framing for social clips ("Fomo Bikin Gelisah", "Remaja Ikut Klitih", "Fomo Bukan Salah Zul") plus cinematography on vertical short fiction.',
    paletteHexes: ['#C4242B', '#59C3F7', '#9E1F26', '#F6CE46'],
    deliverableUrl: 'https://instagram.com/izzulft',
    slotImages: {},
    galleryImages: [],
    isTemplateSlot: false,
    createdAt: '2026-01-02'
  },
  {
    id: 'proj-01c',
    code: '01C',
    section: '01',
    layout: 'cream-orange',
    title: 'Short Films & Documentary',
    subtitle: 'SEBAB AKIBAT, HOWS IT GOING TO END & GARIS TANGAN PENGRAJIN',
    clientLabel: 'STMM MMTC & Independent Film Productions',
    role: 'DOP, Assistant Camera, Camera Person & Online Editor',
    summary:
      'Narrative and documentary camera work across three productions: "Sebab Akibat" (Director of Photography), "How\'s It Going to End" (Assistant Camera), and "Dokumenter Garis Tangan Pengrajin" (Camera Person & Online Editor).',
    contributionHeading: 'Cinematography & Online Edit',
    contributionText:
      'Narrative framing, on-set camera assistance, and documentary online editing across student and independent film productions in Yogyakarta.',
    paletteHexes: ['#FCEBDD', '#C23D0A', '#212A2F', '#EED1B7'],
    deliverableUrl: 'https://instagram.com/izzulft',
    slotImages: {},
    galleryImages: [],
    isTemplateSlot: false,
    createdAt: '2026-01-03'
  },
  {
    id: 'proj-02a',
    code: '02A',
    section: '02',
    layout: 'midnight-cgi',
    title: 'Motion Graphics & ILM',
    subtitle: 'ILM BALIK BOTOLNYA & ALGORITMA SCROLL',
    clientLabel: 'STMM MMTC Motion Studio',
    role: 'Motion Designer & Animator',
    summary:
      'Animated public-service and explainer pieces including "ILM Balik Botolnya" (1080p25 subtitled) and "Algoritma Scroll" (16:9 stick-figure motion studio), built with timed typography, vector animation, and audio sync.',
    contributionHeading: 'Motion Pipeline',
    contributionText:
      'Designed visual assets, keyframe easing, timing sheets, and final rendered masters in After Effects, Premiere Pro, and EffectCraft.',
    paletteHexes: ['#100E2B', '#78D6FF', '#FF6B9E', '#F6CE46'],
    deliverableUrl: 'https://instagram.com/izzulft',
    slotImages: {},
    galleryImages: [],
    isTemplateSlot: false,
    createdAt: '2026-01-04'
  },
  {
    id: 'proj-02b',
    code: '02B',
    section: '02',
    layout: 'ice-3d-video',
    title: '3D Product Study',
    subtitle: 'Interactive WebGL & Motion Visualization',
    clientLabel: 'Personal Exploration',
    role: '3D Generalist & Motion Designer',
    summary:
      'Interactive Three.js product scene with brushed-titanium physical anisotropy, woven strap sheen, live ticking OLED dial, finish switcher, and studio rim lighting.',
    contributionHeading: 'Real-time 3D visualization built with Three.js r188',
    contributionText: '',
    paletteHexes: ['#DFE8EA', '#1A242B', '#E57A35', '#7B9AA2'],
    videoEmbedUrl: undefined,
    slotImages: {},
    galleryImages: [],
    isTemplateSlot: false,
    createdAt: '2026-01-05'
  },
  {
    id: 'proj-02c',
    code: '02C',
    section: '02',
    layout: 'spark-pipeline',
    title: 'From Spark to Motion',
    subtitle: 'Sketch to Stylized 2D x 3D Visual Workflow',
    clientLabel: 'Personal Exploration',
    role: 'Visual Designer & Animator',
    summary:
      'Process breakdown connecting rough composition sketches, grayscale value studies, and finished textured artwork used across this portfolio theme.',
    contributionHeading:
      'Stage progression from initial blockout and flat value pass to final textured frame.',
    contributionText: '',
    paletteHexes: ['#FFFFFF', '#E4E9EC', '#D2E2FB', '#544DDA'],
    slotImages: {},
    galleryImages: [],
    isTemplateSlot: false,
    createdAt: '2026-01-06'
  },
  {
    id: 'proj-03a',
    code: '03A',
    section: '03',
    layout: 'photo-editorial',
    title: 'Bukanofficial: Stage & Editorial',
    subtitle: 'CONCERT, EDITORIAL & BACKSTAGE PHOTOGRAPHY',
    clientLabel: 'Bukanofficial (M4HAKAL, The Lucy, Numinous Crew, Showklik)',
    role: 'Photographer & Retoucher',
    summary:
      'Personal photography archive under Bukanofficial covering concert sets (M4HAKAL at LOTM/AXPO/Chroma, The Lucy at 25AM/Chroma, The Gardens, Showklik 2025), Numinous Crew editorial portraits, and backstage frames.',
    contributionHeading: 'Camera & Lighting Notes',
    contributionText:
      'Click any frame to open the keyboard lightbox. Drop exported JPGs into my-assets/03-photography/ and run npm run ingest to populate real camera EXIF tags automatically.',
    paletteHexes: ['#212A2F', '#4A5562', '#D8DEE6', '#C8352D'],
    exifMeta: ['35mm', 'f/1.8', '1/250s', 'ISO 400'],
    slotImages: {},
    galleryImages: [],
    isTemplateSlot: false,
    createdAt: '2026-01-07'
  },
  {
    id: 'proj-03b',
    code: '03B',
    section: '03',
    layout: 'key-visual',
    title: 'Event Coverage & Visual Posters',
    subtitle: 'STMM ON AIR, PETAK UMPET, UPNEXT & INAUGURASI 2026',
    clientLabel: 'STMM MMTC Events & Independent Productions',
    role: 'Event Photographer & Visual Designer',
    summary:
      'Multi-day event documentation and campaign key visuals covering STMM On Air TV/Radio, Petak Umpet, UPNext, Inaugurasi 2026, Kirab 2026, and film poster layouts such as Sebab Akibat.',
    contributionHeading: 'Visual Direction & Delivery',
    contributionText:
      'Delivered color-graded photo sets, monochrome variants, and print/social poster frames ready for stage and event promotion.',
    paletteHexes: ['#DC3522', '#F37A1F', '#F7C927', '#49B6E5', '#1B9A8B', '#0C6B58'],
    slotImages: {},
    galleryImages: [],
    isTemplateSlot: false,
    createdAt: '2026-01-08'
  },
  {
    id: 'proj-04a',
    code: '04A',
    section: '04',
    layout: 'web-3d-showcase',
    title: 'Dhanis Pro & Interactive Web',
    subtitle: 'EVENT RENTAL PORTAL, M4HAKAL STUDIO & REACT 3D PORTFOLIO',
    clientLabel: 'Dhanis Production & GitHub Open Builds',
    role: 'Web Developer & Creative Technologist',
    summary:
      'Built Dhanis Pro for a Yogyakarta sound, lighting, and staging vendor serving 1,000+ DIY & Central Java events: real-time equipment catalog, Dhanis AI automated package advisor, and an internal operations portal using JavaScript, PostgreSQL, and Vercel, alongside Unit Studio M4hakal and this React 19 + GSAP + Three.js portfolio.',
    contributionHeading: 'Production Stack, Dhanis AI & Ops Portal',
    contributionText:
      'Switch between Preview, Wireframe, and Grid modes on the right, or open the live Dhanis Production app (catalog + Dhanis AI) and GitHub source directly below.',
    paletteHexes: ['#111622', '#5248D8', '#78D6FF', '#C8D3E6'],
    techStack: ['JavaScript', 'PostgreSQL', 'React 19', 'TypeScript', 'GSAP', 'Three.js', 'Vercel'],
    deliverableUrl: 'https://dhanisproduction.vercel.app',
    repoUrl: 'https://github.com/izzulfata052-ui/dhanisproduction',
    slotImages: {},
    galleryImages: [],
    isTemplateSlot: false,
    createdAt: '2026-01-09'
  }
];

const patchedBaseProjects: PortfolioState['projects'] = baseProjects.map((project) => {
  const patch = ingestedBoardPatches[project.id];
  if (!patch) return project;
  return {
    ...project,
    ...patch,
    slotImages: {
      ...project.slotImages,
      ...(patch.slotImages ?? {})
    }
  };
});

export const defaultPortfolioState: PortfolioState = {
  version: 6,
  profile: {
    displayName: 'Izzul Fata',
    roleLine: 'Broadcast, Multimedia & Creative Dev',
    location: 'Yogyakarta, Indonesia',
    year: '2026',
    birthLine: 'Yogyakarta \u2022 2026',
    showTemplateBadges: true,
    avatarUrl: ingestedAvatarUrl,
    bio: [
      'Matekstosi student at STMM MMTC Yogyakarta working across live broadcast production (vMix operator, stream operator, playback, camera person), short films, video editing, motion graphics, and stage photography under my personal brand Bukanofficial.',
      'I also build production web apps and interactive sites with JavaScript, React, TypeScript, GSAP, and Three.js, including an event equipment portal for Dhanis Production.'
    ],
    contacts: [
      {
        id: 'email',
        label: 'Email',
        value: 'izzulfata052@gmail.com',
        href: 'mailto:izzulfata052@gmail.com',
        external: false
      },
      {
        id: 'location',
        label: 'Location',
        value: 'Yogyakarta, Indonesia',
        href: '#behind-the-visuals',
        external: false
      },
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        value: '088233790806',
        href: 'https://wa.me/6288233790806',
        external: true
      },
      {
        id: 'instagram',
        label: 'Instagram',
        value: '@izzulft',
        href: 'https://instagram.com/izzulft',
        external: true
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'izzulfata052-ui',
        href: 'https://github.com/izzulfata052-ui',
        external: true
      }
    ],
    toolkit: [
      { id: 'pr', code: 'Pr', name: 'Premiere Pro', bg: '#3526B3', fg: '#E0DDFF', note: 'Video editing & pacing' },
      { id: 'ae', code: 'Ae', name: 'After Effects', bg: '#DEC0DF', fg: '#31143D', note: 'Motion graphics & VFX' },
      { id: 'vm', code: 'vM', name: 'vMix Live', bg: '#104E6B', fg: '#D6F4FF', note: 'Live broadcast, playback & stream' },
      { id: 'ps', code: 'Ps', name: 'Photoshop', bg: '#0A1D3B', fg: '#9CC4FF', note: 'Retouching & compositing' },
      { id: 'd3', code: '3D', name: '3D & WebGL', bg: '#B84D00', fg: '#FFFFFF', note: 'Modeling, lighting & Three.js' },
      { id: 'dev', code: 'Dev', name: 'Web Development', bg: '#242933', fg: '#78E8FF', note: 'React, TypeScript & GSAP' }
    ],
    capabilities: [
      'Live Broadcast & vMix',
      'Camera & Stream Operator',
      'DOP & Short Film Edit',
      'Motion Graphics & ILM',
      'Stage & Editorial Photo',
      'Visual Direction',
      'Web Development',
      'Interactive 3D & GSAP'
    ],
    education: [
      {
        id: 'edu-1',
        period: '2024\nPresent',
        organization: 'STMM "MMTC" Yogyakarta',
        title: 'Manajemen Teknik Studio Produksi (Matekstosi)',
        isTemplateSlot: false
      },
      {
        id: 'edu-2',
        period: 'Grad.\n2024',
        organization: 'SMA Negeri 1 Wedung',
        title: 'Senior High School',
        isTemplateSlot: false
      }
    ],
    career: [
      {
        id: 'car-1',
        period: '2026',
        organization: 'Evio Multimedia (Batch #4)',
        title: 'vMix Operator & Stream Operator',
        isTemplateSlot: false
      },
      {
        id: 'car-2',
        period: '2026',
        organization: 'Flow Media, Ace One & Native Radio',
        title: 'Camera Person, Playback & vMix Operator',
        isTemplateSlot: false
      },
      {
        id: 'car-3',
        period: '2025\n2026',
        organization: 'Bukanofficial (Personal Brand)',
        title: 'Stage, Concert & Editorial Photographer',
        isTemplateSlot: false
      },
      {
        id: 'car-4',
        period: '2025\n2026',
        organization: 'Independent Film, Motion & Web Dev',
        title: 'DOP, Video Editor, Motion Designer & Web Builder',
        isTemplateSlot: false
      }
    ],
    collaborators: [
      { id: 'col-1', name: 'Evio Multimedia', category: 'Live Broadcast', isTemplateSlot: false },
      { id: 'col-2', name: 'Dhanis Production', category: 'Event Web & Ops', isTemplateSlot: false },
      { id: 'col-3', name: 'Flow Media', category: 'Live Station', isTemplateSlot: false },
      { id: 'col-4', name: 'Ace One Radio', category: 'Broadcast Radio', isTemplateSlot: false },
      { id: 'col-5', name: 'Native Radio', category: 'Broadcast Radio', isTemplateSlot: false },
      { id: 'col-6', name: 'Numinous Crew', category: 'Editorial Shoot', isTemplateSlot: false },
      { id: 'col-7', name: 'M4HAKAL', category: 'Concert & Web', isTemplateSlot: false },
      { id: 'col-8', name: 'The Lucy', category: 'Concert Photo', isTemplateSlot: false },
      { id: 'col-9', name: 'Showklik', category: 'Live Music Event', isTemplateSlot: false },
      { id: 'col-10', name: 'Ningkost Podcast', category: 'Podcast & Shorts', isTemplateSlot: false }
    ]
  },
  sections: [
    {
      code: '01',
      headingLine1: 'Broadcast &',
      headingLine2: 'Video Production',
      pillItems: ['vMix & Stream', 'Camera & DOP', 'Film & Editing'],
      pillPosition: 'under-left',
      accent: 'cyan',
      lcdSide: 'right'
    },
    {
      code: '02',
      headingLine1: 'Motion Graphics',
      headingLine2: '& 3D Lab',
      pillItems: ['Kinetic Titles', '3D Visualization'],
      pillPosition: 'inline-right',
      subRoleNote: 'Interactive Three.js WebGL & GSAP Motion Pipelines',
      accent: 'coral',
      lcdSide: 'left'
    },
    {
      code: '03',
      headingLine1: 'Photography &',
      headingLine2: 'Visual Direction',
      pillItems: ['Stage & Event', 'Editorial Photo'],
      pillPosition: 'inline-left',
      accent: 'yellow',
      lcdSide: 'right'
    },
    {
      code: '04',
      headingLine1: 'Web Dev &',
      headingLine2: 'Interactive UI',
      pillItems: ['React & TypeScript', 'GSAP & Three.js'],
      pillPosition: 'inline-right',
      subRoleNote: 'Responsive Production Websites & Creative Tools',
      accent: 'violet',
      lcdSide: 'left'
    }
  ],
  projects: [...ingestedProjects, ...patchedBaseProjects]
};
