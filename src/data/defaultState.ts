import {
  ingestedAvatarUrl,
  ingestedBoardPatches,
  ingestedProjects
} from './ingestedProjects.generated';
import type { PortfolioState } from './types';

/**
 * v16 Authentic 4-Pillar Hybrid Portfolio State for Izzul Fata (STMM "MMTC" Yogyakarta).
 * Tactile Broadcast & Darkroom Atelier edition. All credits are verified.
 * Zero Unit Studio M4hakal, zero testimonials, zero Studio Mode.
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
    paletteHexes: ['#11100F', '#C83E2B', '#1F6E47', '#6CA8C8', '#C69C53'],
    techStack: ['vMix Live', 'NDI / SDI', 'Playback', 'Multi-Cam', '1080p60', 'RTMP Stream'],
    chapters: [
      { time: '00:00', label: 'Evio Batch #4 Live' },
      { time: '00:45', label: 'Flow Media Cam' },
      { time: '01:30', label: 'Ace One Playback' },
      { time: '02:15', label: 'Native Radio vMix' }
    ],
    dossier: {
      signalFlow:
        'Multi-cam HDMI/SDI and NDI feeds enter capture cards into vMix -> graphic overlays and lower-thirds -> VT playback & audio cueing bus -> real-time SRT/RTMP stream monitoring and local recording.',
      gearStack: [
        'vMix Live Switcher',
        'OBS Studio',
        'NDI / SDI / Capture Card',
        'Broadcast Camcorder & Mirrorless',
        'Playback Deck (VT & Bumper)',
        'Audio Cueing'
      ],
      fieldNotes:
        'Maintained clean camera transitions, graphic cue timing, and reliable audio sync across live radio/studio handoffs while keeping stream health monitored end-to-end.',
      deliverables: [
        '1080p60 live program output (Evio Batch #4 & Native Radio)',
        'Multi-angle event camera feed (Flow Media)',
        'Queued VT, bumper, and stinger playback (Ace One Radio)',
        'Broadcast control room & on-air documentation (STMM On Air)'
      ]
    },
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
    paletteHexes: ['#C83E2B', '#C69C53', '#8E251A', '#F2ECE1'],
    dossier: {
      signalFlow:
        'Multi-track camera & audio sync -> offline story trim -> primary color match & grading -> 9:16 vertical reframe, captions & pacing -> H.264 social master export.',
      gearStack: [
        'Adobe Premiere Pro',
        'DaVinci Resolve',
        'CapCut',
        'Mirrorless Camera Rig',
        '1080x1920 Vertical Master'
      ],
      fieldNotes:
        'Condensed long conversational podcast beats into sharp 16-second vertical cuts with readable timing and matched skin tones across camera angles.',
      deliverables: [
        'Full episode edit & color grade: Podcast Ningkost Eps 1 "Gacoan"',
        '3 vertical Shorts clips (Fomo Gelisah, Remaja Klitih, Fomo Bukan Salah Zul)',
        'Vertical short fiction cinematography: "Kenapa Wrap Lagi" (DOP)'
      ]
    },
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
    paletteHexes: ['#F2ECE1', '#C83E2B', '#181715', '#C69C53'],
    dossier: {
      signalFlow:
        'Blocking & lighting setup -> mirrorless/rig capture on tripod or gimbal -> ingest & proxy prep -> offline assembly -> online conform & finishing.',
      gearStack: [
        'Mirrorless Camera Rig',
        'Tripod & Gimbal Stabilizer',
        'Wireless Monitor Setup',
        'Adobe Premiere Pro',
        'DaVinci Resolve'
      ],
      fieldNotes:
        'Balanced motivated lighting on tight narrative studio sets while staying agile for unscripted documentary subjects inside craft workshops.',
      deliverables: [
        '"Sebab Akibat" short film (Director of Photography)',
        '"How\'s It Going to End" short film (Assistant Camera)',
        '"Dokumenter Garis Tangan Pengrajin" (Camera Person & Online Editor)'
      ]
    },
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
      'Animated public-service and explainer pieces including "ILM Balik Botolnya" (1080p25 subtitled) and "Algoritma Scroll" (16:9 kinetic explainer studio), built with timed typography, vector animation, and audio sync.',
    contributionHeading: 'Motion Pipeline',
    contributionText:
      'Designed visual assets, keyframe easing, timing sheets, and final rendered masters in After Effects, Premiere Pro, and EffectCraft.',
    paletteHexes: ['#11100F', '#6CA8C8', '#C83E2B', '#C69C53'],
    dossier: {
      signalFlow:
        'Script & beat board -> vector asset & type layout -> After Effects keyframe timing & graph easing -> subtitle/audio sync -> 1080p25 broadcast master.',
      gearStack: [
        'Adobe After Effects',
        'Adobe Premiere Pro',
        'EffectCraft',
        'Broadcast Packaging (Bumper / Lower-Third / ILM)',
        '1080p25 Master'
      ],
      fieldNotes:
        'Structured data callouts and kinetic captions so public-service messages remain legible within short broadcast durations.',
      deliverables: [
        '"ILM Balik Botolnya" (1080p25 subtitled PSA master)',
        '"Algoritma Scroll" (16:9 kinetic explainer reel)'
      ]
    },
    deliverableUrl: 'https://instagram.com/izzulft',
    slotImages: {},
    galleryImages: [],
    isTemplateSlot: false,
    createdAt: '2026-01-04'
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
      'Click any frame to open the fullscreen 35mm contact sheet viewer with keyboard navigation. Real EXIF tags are read directly from the Sony ILCE-6300 original files.',
    paletteHexes: ['#181715', '#575148', '#E6DDD0', '#C83E2B'],
    exifMeta: ['35mm', 'f/2.2', '1/320s', 'ISO 1600'],
    dossier: {
      signalFlow:
        'Stage metering under shifting concert beams -> burst RAW/JPG capture on Sony ILCE-6300 -> contact sheet culling -> Lightroom tonal grading -> Photoshop cleanup & export.',
      gearStack: [
        'Sony ILCE-6300 (a6300)',
        'Adobe Lightroom',
        'Adobe Photoshop',
        'High-ISO Concert Metering'
      ],
      fieldNotes:
        'Preserved natural skin tones and highlight roll-off under dense LED washes and back-lit haze without flattening stage contrast.',
      deliverables: [
        'Concert sets: M4HAKAL, The Lucy, The Gardens, Showklik 2025',
        'Editorial portrait series: Numinous Crew',
        'Backstage documentary & 35mm contact sheet selects'
      ]
    },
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
    paletteHexes: ['#C83E2B', '#C69C53', '#181715', '#E6DDD0'],
    dossier: {
      signalFlow:
        'Shot list planning -> daylight & dark-room coverage -> rapid selects culling -> Lightroom cohesive grade -> Photoshop poster compositing & print/social export.',
      gearStack: [
        'Sony ILCE-6300 (a6300)',
        'Adobe Lightroom',
        'Adobe Photoshop'
      ],
      fieldNotes:
        'Kept visual tone consistent across mixed campus daylight ceremonies, crowd flashes, and low-light indoor broadcasts.',
      deliverables: [
        'Event galleries: STMM On Air, Petak Umpet, UPNext, Inaugurasi 2026, Kirab 2026',
        'Film poster & key visual adaptations (incl. Sebab Akibat)'
      ]
    },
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
    subtitle: 'SOLO FULL-STACK RENTAL PORTAL, DHANIS AI & OPS BACKEND',
    clientLabel: 'Dhanis Production (Live Production App)',
    role: 'Solo Full-Stack / Lead Builder',
    summary:
      'End-to-end build for a Yogyakarta sound, lighting, and staging vendor serving 1,000+ DIY & Central Java events: frontend UI/UX with a real-time equipment rental catalog, Dhanis AI automated package advisor, PostgreSQL database, and internal operations portal.',
    contributionHeading: 'Production Stack, Dhanis AI & Ops Portal',
    contributionText:
      'Switch between Preview, Wireframe, and Grid modes on the right, or open the live Dhanis Production app and GitHub repository directly below.',
    paletteHexes: ['#11100F', '#C83E2B', '#6CA8C8', '#EFECE6'],
    techStack: ['JavaScript', 'PostgreSQL', 'Dhanis AI', 'React 19', 'TypeScript', 'GSAP', 'Vercel'],
    dossier: {
      signalFlow:
        'Responsive rental catalog UI -> Dhanis AI automated event package advisor -> PostgreSQL inventory & booking backend -> internal operations tracking portal deployed on Vercel.',
      gearStack: [
        'JavaScript & TypeScript',
        'React 19 & GSAP',
        'PostgreSQL',
        'Dhanis AI Integration',
        'Vercel Hosting'
      ],
      fieldNotes:
        'Designed and shipped solo from UX architecture through database schema and AI recommendation prompts so non-technical event teams can quote packages quickly.',
      deliverables: [
        'Live event equipment catalog (1,000+ DIY & Central Java events)',
        'Dhanis AI automated package recommendation flow',
        'PostgreSQL database & internal operations portal',
        'Portfolio 2026 web platform (React 19 + GSAP + Three.js r188)'
      ]
    },
    deliverableUrl: 'https://dhanisproduction.vercel.app',
    repoUrl: 'https://github.com/izzulfata052-ui/dhanisproduction',
    slotImages: {},
    galleryImages: [],
    isTemplateSlot: false,
    createdAt: '2026-01-09'
  },
  {
    id: 'proj-04b',
    code: '04B',
    section: '04',
    layout: 'stage-rig-3d',
    title: 'Interactive 3D Broadcast & Stage Rig',
    subtitle: 'THREE.JS R188 MULTI-CAM SWITCHER & CONCERT LIGHTING CONSOLE',
    clientLabel: 'Broadcast & Creative Tech R&D',
    role: 'Creative Technologist & 3D Web Developer',
    summary:
      'Real-time Three.js r188 broadcast stage simulator uniting live switching and concert lighting workflows. Switch active program cameras across CAM 1 WIDE, CAM 2 FOH, CAM 3 STAGE L, and CAM 4 CRANE, update tally LEDs, and trigger Tungsten, Crimson Live, or Broadcast Cool lighting cues.',
    contributionHeading: 'Real-time 3D multi-cam stage rig built with Three.js r188',
    contributionText: '',
    paletteHexes: ['#11100F', '#C83E2B', '#C69C53', '#6CA8C8'],
    coverImageUrl: '/media/ingested/proj-04b/01-01-stage-rig-preview.webp',
    techStack: ['Three.js r188', 'WebGL', 'TypeScript', 'Multi-Cam Rig', 'DMX Lighting Cues'],
    dossier: {
      signalFlow:
        'Procedural WebGL truss, stage deck, 4 camera rigs & animated CanvasTexture LED wall -> live camera bus interpolation (CAM 1-4) with active PGM tally state -> real-time SpotLight & volumetric beam cues.',
      gearStack: [
        'Three.js r188',
        'WebGL / ACES Filmic',
        'TypeScript',
        'React 19',
        'CanvasTexture Live LED Wall'
      ],
      fieldNotes:
        'Built specifically to replace generic 3D product demos with an interactive console matching live broadcast blocking and stage lighting responsibilities.',
      deliverables: [
        '4 switchable broadcast camera positions with tally indicators',
        '3 real-time DMX-inspired lighting cues (Tungsten, Crimson Live, Broadcast Cool)',
        'Animated backstage LED wall & pointer-drag orbit inspection'
      ]
    },
    slotImages: {},
    galleryImages: [],
    isTemplateSlot: false,
    createdAt: '2026-01-10'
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
  version: 7,
  profile: {
    displayName: 'Izzul Fata',
    roleLine: 'Hybrid Creative Technologist \u00b7 Broadcast, Film, Photo & Web',
    location: 'Yogyakarta, Indonesia',
    year: '2026',
    birthLine: 'Yogyakarta \u2022 2026',
    showTemplateBadges: false,
    avatarUrl: ingestedAvatarUrl,
    bio: [
      'Matekstosi student at STMM "MMTC" Yogyakarta working across live broadcast production (vMix operator, stream operator, playback, camera person), short films, video editing, motion graphics, and stage photography under Bukanofficial.',
      'I also architect and ship production web apps as a solo full-stack builder using JavaScript, PostgreSQL, React, TypeScript, GSAP, and Three.js, including Dhanis Production (1,000+ DIY & Central Java events).'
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
        href: 'https://wa.me/6288233790806?text=Halo%20Izzul%2C%20saya%20melihat%20portofolio%202026%20kamu%20dan%20ingin%20berdiskusi%20soal%20KP%20atau%20proyek.',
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
      { id: 'pr', code: 'Pr', name: 'Premiere Pro & Resolve', bg: '#181715', fg: '#EFECE6', note: 'Offline/online edit & color grading' },
      { id: 'ae', code: 'Ae', name: 'After Effects', bg: '#181715', fg: '#EFECE6', note: 'Motion graphics & broadcast ILM' },
      { id: 'vm', code: 'vM', name: 'vMix Live', bg: '#181715', fg: '#EFECE6', note: 'Live broadcast, playback & stream' },
      { id: 'ps', code: 'Lr', name: 'Lightroom & Photoshop', bg: '#181715', fg: '#EFECE6', note: 'Sony a6300 retouch & grading' },
      { id: 'd3', code: '3D', name: '3D & WebGL', bg: '#181715', fg: '#EFECE6', note: 'Three.js r188 stage rigs' },
      { id: 'dev', code: 'Dev', name: 'Full-Stack Web', bg: '#181715', fg: '#EFECE6', note: 'React, TS, PostgreSQL & GSAP' }
    ],
    capabilities: [
      'vMix Live & Streaming',
      'Camera, DOP & Playback',
      'Offline/Online Edit & Color',
      'Motion Graphics & ILM',
      'Stage Photo (Bukanofficial)',
      'Visual Direction',
      'Full-Stack Web Dev',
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
        organization: 'Bukanofficial (Sub-Brand)',
        title: 'Stage, Concert & Editorial Photographer',
        isTemplateSlot: false
      },
      {
        id: 'car-4',
        period: '2025\n2026',
        organization: 'Dhanis Production, Film & Motion',
        title: 'Solo Full-Stack Builder, DOP, Editor & Motion Designer',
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
      { id: 'col-7', name: 'M4HAKAL', category: 'Concert Archive', isTemplateSlot: false },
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
      headingLine2: '& Broadcast ILM',
      pillItems: ['After Effects', 'Kinetic Titles', '1080p25 Master'],
      pillPosition: 'inline-right',
      subRoleNote: 'Public Service Motion & Kinetic Explainer Pipelines',
      accent: 'coral',
      lcdSide: 'left'
    },
    {
      code: '03',
      headingLine1: 'Photography &',
      headingLine2: 'Visual Direction',
      pillItems: ['Bukanofficial', 'Sony ILCE-6300'],
      pillPosition: 'inline-left',
      accent: 'yellow',
      lcdSide: 'right'
    },
    {
      code: '04',
      headingLine1: 'Creative Web &',
      headingLine2: '3D Stage Rig',
      pillItems: ['Dhanis Pro AI', 'PostgreSQL', 'Three.js r188'],
      pillPosition: 'inline-right',
      subRoleNote: 'Full-Stack Production Web & Real-Time Broadcast Simulation',
      accent: 'violet',
      lcdSide: 'left'
    }
  ],
  projects: [...ingestedProjects, ...patchedBaseProjects]
};
