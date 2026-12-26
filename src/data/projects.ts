export type ProjectCategory =
  | 'Brand Identity'
  | 'Campus & Events'
  | 'Personal Work';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  client: 'Brand Identity' | 'Campus & Events' | 'Personal Project';
  imageUrl: string;
  width: number;
  height: number;
  tools: string[];
  brief: string;
  directionNotes: string;
}

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Brand Identity',
  'Campus & Events',
  'Personal Work',
];

export const ABOUT_PORTRAIT_URL = '/about.png';

const REAL_TOOLS = ['Adobe Photoshop', 'Affinity Designer', 'Figma'];

const KALON_BRIEF =
  'A complete visual identity system for Kalon, a specialty coffee brand built around intentionality, minimalism, and everyday ritual.';

const KALON_NOTES =
  'Anchored by a custom geometric serif wordmark and circular monogram in deep espresso (#1C120C) and warm cream. Extended across takeaway cups, dark flat-lay photography, and repeating monogram patterns for cohesive brand recognition.';

export const HERO_FEATURED_PROJECT_ID = 'kalon-2';

/**
 * ============================================================================
 * PROJECTS_DATA
 * Real design portfolio entries from public/projects/.
 * ============================================================================
 */
export const PROJECTS_DATA: ProjectItem[] = [
  // Brand Identity (public/projects/brand-identity)
  {
    id: 'kalon',
    title: 'Kalon — Coffee Brand Identity (Poster)',
    category: 'Brand Identity',
    client: 'Brand Identity',
    imageUrl: '/projects/brand-identity/KALON.png',
    width: 562,
    height: 795,
    tools: REAL_TOOLS,
    brief: KALON_BRIEF,
    directionNotes: KALON_NOTES,
  },
  {
    id: 'kalon-1',
    title: 'Kalon — Coffee Brand Identity (Packaging)',
    category: 'Brand Identity',
    client: 'Brand Identity',
    imageUrl: '/projects/brand-identity/KALON%201.png',
    width: 809,
    height: 1146,
    tools: REAL_TOOLS,
    brief: KALON_BRIEF,
    directionNotes: KALON_NOTES,
  },
  {
    id: 'kalon-2',
    title: 'Kalon — Coffee Brand Identity (Campaign)',
    category: 'Brand Identity',
    client: 'Brand Identity',
    imageUrl: '/projects/brand-identity/KALON%202.png',
    width: 804,
    height: 1146,
    tools: REAL_TOOLS,
    brief: KALON_BRIEF,
    directionNotes: KALON_NOTES,
  },
  {
    id: 'kalon-3',
    title: 'Kalon — Coffee Brand Identity (Lockup)',
    category: 'Brand Identity',
    client: 'Brand Identity',
    imageUrl: '/projects/brand-identity/KALON%203.png',
    width: 1920,
    height: 1080,
    tools: REAL_TOOLS,
    brief: KALON_BRIEF,
    directionNotes: KALON_NOTES,
  },
  {
    id: 'kalon-4',
    title: 'Kalon — Coffee Brand Identity (Monogram)',
    category: 'Brand Identity',
    client: 'Brand Identity',
    imageUrl: '/projects/brand-identity/KALON%204.png',
    width: 1793,
    height: 1080,
    tools: REAL_TOOLS,
    brief: KALON_BRIEF,
    directionNotes: KALON_NOTES,
  },
  {
    id: 'kalon-5',
    title: 'Kalon — Coffee Brand Identity (Pattern)',
    category: 'Brand Identity',
    client: 'Brand Identity',
    imageUrl: '/projects/brand-identity/KALON%205.png',
    width: 2520,
    height: 3566,
    tools: REAL_TOOLS,
    brief: KALON_BRIEF,
    directionNotes: KALON_NOTES,
  },

  // Campus & Events (public/projects/campus)
  {
    id: '1st-service',
    title: 'Welcome to 1st Service',
    category: 'Campus & Events',
    client: 'Campus & Events',
    imageUrl: '/projects/campus/1st%20service.png',
    width: 1080,
    height: 1350,
    tools: REAL_TOOLS,
    brief:
      'Promotional graphic welcoming students to the first chapel service of the semester, designed to stand out on campus socials.',
    directionNotes:
      'GTA-inspired comic-grid collage framing candid student photos. Paired thick black-outlined display type with a sunset pink-to-violet gradient mark for high energy and instant contrast.',
  },
  {
    id: 'best-gradstudent-5',
    title: 'Best Graduating Student',
    category: 'Campus & Events',
    client: 'Campus & Events',
    imageUrl: '/projects/campus/best%20gradstudent%205.png',
    width: 1080,
    height: 1350,
    tools: REAL_TOOLS,
    brief:
      'Spotlight graphic celebrating the Department of Computer Science (Software Engineering) Best Graduating Student, Gbenle Similoluwa Goodness (4.98 CGPA).',
    directionNotes:
      'Bold crimson editorial backdrop with oversized white display typography layered behind the portrait cutouts and a high-contrast gold CGPA badge for clear visual hierarchy.',
  },
  {
    id: 'bts',
    title: 'Welcome Back to School',
    category: 'Campus & Events',
    client: 'Campus & Events',
    imageUrl: '/projects/campus/BTS.png',
    width: 1080,
    height: 1350,
    tools: REAL_TOOLS,
    brief:
      'Back-to-school announcement flyer for the NACOS MTU Chapter welcoming students to a new academic session.',
    directionNotes:
      'Overhead flat-lay composition featuring a clean clipboard, laptop, and calculator. Minimalist sans-serif and bold condensed type give it a crisp, academic feel.',
  },
  {
    id: 'convo-4',
    title: 'Class of 2026 Congratulations',
    category: 'Campus & Events',
    client: 'Campus & Events',
    imageUrl: '/projects/campus/convo%204.png',
    width: 1080,
    height: 1350,
    tools: REAL_TOOLS,
    brief:
      'Convocation tribute graphic celebrating the graduating Class of 2026.',
    directionNotes:
      "Group portrait framing anchored by a gold script 'Congratulations!!!' overlay and a translucent glassmorphic message card on a deep navy gradient base.",
  },
  {
    id: 'design-2',
    title: 'See You Next Session',
    category: 'Campus & Events',
    client: 'Campus & Events',
    imageUrl: '/projects/campus/Design2.png',
    width: 1650,
    height: 2048,
    tools: REAL_TOOLS,
    brief:
      "End-of-semester sign-off graphic asking 'Are you ready for the next chapter? See you next Session.'",
    directionNotes:
      "Purple wax-sealed envelope focal point emerging from oversized '2025/2026' background typography with subtle academic icons and warm paper texture.",
  },
  {
    id: 'see-you-next-sunday',
    title: 'See You Next Sunday',
    category: 'Campus & Events',
    client: 'Campus & Events',
    imageUrl: '/projects/campus/see%20you%20next%20sunday.png',
    width: 1080,
    height: 1350,
    tools: REAL_TOOLS,
    brief:
      'Weekly Sunday service reminder graphic for the campus chapel community.',
    directionNotes:
      'Angled oversized condensed typography over a burnt-orange-to-burgundy halftone gradient, framing a live stage cutout with dynamic depth.',
  },

  // Personal Work (public/projects/personal)
  {
    id: 'cftc',
    title: 'Creative for the Creator',
    category: 'Personal Work',
    client: 'Personal Project',
    imageUrl: '/projects/personal/cftc.png',
    width: 1080,
    height: 1350,
    tools: REAL_TOOLS,
    brief:
      "Faith-inspired typographic poster reflecting on Ephesians 2:10 — 'We are His workmanship.'",
    directionNotes:
      'Metallic gold sculpted hands reaching toward a spark of light over a cracked stone texture, paired with clean classical serif lettering.',
  },
  {
    id: 'fsh',
    title: 'FSH — Father, Son & Holy Spirit',
    category: 'Personal Work',
    client: 'Personal Project',
    imageUrl: '/projects/personal/FSH.png',
    width: 1080,
    height: 1350,
    tools: REAL_TOOLS,
    brief:
      'Artist tribute poster concept exploring the visual identity of Nigerian hip-hop artist FSH (Fola/FSH).',
    directionNotes:
      "Gritty black-and-white/warm portrait integrated behind distressed crimson 'FSH' display type with bold white sub-text and editorial micro-credits at the base.",
  },
  {
    id: 'lust-2',
    title: 'LUST',
    category: 'Personal Work',
    client: 'Personal Project',
    imageUrl: '/projects/personal/lust%202.png',
    width: 1080,
    height: 1350,
    tools: REAL_TOOLS,
    brief:
      'Concept poster series exploring human emotion and psychological tension through minimal portraiture.',
    directionNotes:
      "High-saturation crimson wash with heavy motion blur, isolating the subject's eyes in a sharp rectangular crop above stark distressed typography and a small barcode accent.",
  },
  {
    id: 'rolex-design',
    title: 'Rolex Oyster Perpetual Datejust',
    category: 'Personal Work',
    client: 'Personal Project',
    imageUrl: '/projects/personal/ROLEX.design.png',
    width: 1638,
    height: 2048,
    tools: REAL_TOOLS,
    brief:
      'Luxury product advertisement concept for the Rolex Oyster Perpetual Datejust.',
    directionNotes:
      'Signature Rolex emerald green backdrop with glossy liquid-ripple texture, bold white display type overlapping the timepiece silhouette, and gold pill CTAs.',
  },
  {
    id: 'zine',
    title: 'ZINÉ',
    category: 'Personal Work',
    client: 'Personal Project',
    imageUrl: '/projects/personal/ZINE.png',
    width: 1080,
    height: 1350,
    tools: REAL_TOOLS,
    brief:
      'Editorial magazine cover concept exploring modern portraiture, bold color blocking, and layered typography.',
    directionNotes:
      "Oversized mustard-yellow 'ZINÉ' masthead layered behind the subject's silhouette on a cerulean blue backdrop, letting the braids overlap the headline for depth.",
  },
];

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    index: '01.',
    title: 'Brand Identity & Logos',
    description:
      'Cohesive visual systems engineered for distinction—from custom logotypes and geometric marks to comprehensive brand guidelines and packaging.',
    deliverables: ['Logotypes & Monograms', 'Visual Guidelines', 'Packaging & Stationery'],
  },
  {
    index: '02.',
    title: 'Editorial & Promotional Posters',
    description:
      'High-impact print and digital key visuals rooted in Swiss typographic rigor, bold hierarchy, and tactile composition for culture, music, and exhibitions.',
    deliverables: ['Exhibition & Event Posters', 'Typography Systems', 'Print Production Files'],
  },
  {
    index: '03.',
    title: 'Visual Direction & Content',
    description:
      'End-to-end art direction, campaign retouching, and visual compositions crafted to make brand launches impossible to scroll past.',
    deliverables: ['Campaign Art Direction', 'Photo Manipulation', 'Social Launch Toolkits'],
  },
];

export interface StackTool {
  name: string;
  discipline: string;
}

export const CREATIVE_STACK: StackTool[] = [
  { name: 'Adobe Photoshop', discipline: 'Compositing, Posters & Retouching' },
  { name: 'Affinity Designer', discipline: 'Brand Identity, Logos & Vector Art' },
  { name: 'Figma', discipline: 'Layouts, Carousels & Visual Systems' },
];
