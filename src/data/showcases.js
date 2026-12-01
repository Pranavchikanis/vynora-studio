import plate01Social from '../assets/plates/plate-01-social.png';
import plate02Posters from '../assets/plates/plate-02-posters.png';
import plate03Reels from '../assets/plates/plate-03-reels.png';
import plate04Branding from '../assets/plates/plate-04-branding.png';
import plate05Campaigns from '../assets/plates/plate-05-campaigns.png';

export const SHOWCASES = [
  {
    id: 'social-media',
    slug: 'social-media',
    index: '01',
    title: 'Social Media',
    subtitle: 'Posts & Carousels',
    image: plate01Social,
    shortDesc:
      'Cohesive grid systems, editorial carousels, and high-retention static posts tailored for growing brands.',
    editorialDesc:
      'A brand feed is an ongoing publication. We compose structured post templates, panoramic multi-slide carousels, and disciplined typographic grids that elevate daily presence without visual noise.',
    specs: {
      Deliverables: 'Feed posts, multi-slide carousels, story grids',
      Formats: '1080 × 1350 px (4:5), 1080 × 1920 px (9:16)',
      'Ideal For': 'Small businesses, creators & design-led storefronts',
      Turnaround: '3 – 5 business days per batch',
    },
    detailCrops: [
      {
        caption: 'Editorial composition & precision grid alignment',
        aspect: 'aspect-[4/3]',
        imgClass: 'object-cover object-[50%_30%] scale-[1.35]',
      },
      {
        caption: 'Chiaroscuro rim lighting & structural proportions',
        aspect: 'aspect-[16/10]',
        imgClass: 'object-cover object-[42%_62%] scale-[1.22]',
      },
    ],
  },
  {
    id: 'promotional-posters',
    slug: 'promotional-posters',
    index: '02',
    title: 'Promotional Posters',
    subtitle: 'Campaign Visuals',
    image: plate02Posters,
    shortDesc:
      'Sculptural typography and high-contrast campaign posters designed for launches, offers, and events.',
    editorialDesc:
      'Promotional communication deserves the restraint and tension of gallery print. We craft bespoke offer posters, seasonal launches, and event artwork that command attention cleanly across feed and print.',
    specs: {
      Deliverables: 'Offer creatives, event posters, launch announcements',
      Formats: '3:4 Editorial vertical, A3 / A4 print-ready CMYK & RGB',
      'Ideal For': 'Product drops, pop-up events & seasonal campaigns',
      Turnaround: '2 – 4 business days',
    },
    detailCrops: [
      {
        caption: 'Brushed metallic surface study & violet specular edge',
        aspect: 'aspect-[4/3]',
        imgClass: 'object-cover object-[58%_42%] scale-[1.4]',
      },
      {
        caption: 'Dynamic ribbon tension across obsidian ground',
        aspect: 'aspect-[16/10]',
        imgClass: 'object-cover object-[35%_72%] scale-[1.25]',
      },
    ],
  },
  {
    id: 'reels-content',
    slug: 'reels-content',
    index: '03',
    title: 'Reels & Content',
    subtitle: 'Short-Form Motion',
    image: plate03Reels,
    shortDesc:
      'Rhythm-driven vertical edits, kinetic title hooks, and unified cover artwork engineered for watch time.',
    editorialDesc:
      'Motion should clarify, never overwhelm. We edit short-form Instagram Reels with sound-synced pacing, crisp kinetic opening hooks, and clean cover frames that keep your profile cohesive.',
    specs: {
      Deliverables: 'Edited vertical reels, kinetic hooks, custom covers',
      Formats: '1080 × 1920 px (9:16), 60 fps MP4 + static cover set',
      'Ideal For': 'Product stories, founder dispatches & launch teasers',
      Turnaround: '3 – 5 business days',
    },
    detailCrops: [
      {
        caption: 'Optical prism refraction & kinetic light trajectories',
        aspect: 'aspect-[4/3]',
        imgClass: 'object-cover object-[50%_46%] scale-[1.42]',
      },
      {
        caption: 'High-velocity horizon cuts & luminous chromatic beams',
        aspect: 'aspect-[16/10]',
        imgClass: 'object-cover object-[60%_65%] scale-[1.2]',
      },
    ],
  },
  {
    id: 'creative-branding',
    slug: 'creative-branding',
    index: '04',
    title: 'Creative Branding',
    subtitle: 'Identity Systems',
    image: plate04Branding,
    shortDesc:
      'Distinguished logotypes, typographic pairings, chromatic palettes, and starter kits for small businesses.',
    editorialDesc:
      'Small businesses earn lasting credibility when their visual identity looks considered from the first impression. We craft foundational logo marks, color discipline, and typographic guidelines built to scale.',
    specs: {
      Deliverables: 'Primary & secondary marks, palette, type system, kit',
      Formats: 'Vector SVG / EPS, PDF brand guide, social profile pack',
      'Ideal For': 'New ventures & businesses ready for an intentional rebrand',
      Turnaround: '10 – 14 business days',
    },
    detailCrops: [
      {
        caption: 'Tactile obsidian packaging silhouette & smoked glass study',
        aspect: 'aspect-[4/3]',
        imgClass: 'object-cover object-[52%_58%] scale-[1.35]',
      },
      {
        caption: 'Subtle violet rim accent along matte architectural edges',
        aspect: 'aspect-[16/10]',
        imgClass: 'object-cover object-[35%_52%] scale-[1.28]',
      },
    ],
  },
  {
    id: 'digital-campaigns',
    slug: 'digital-campaigns',
    index: '05',
    title: 'Digital Campaigns',
    subtitle: 'Art Direction',
    image: plate05Campaigns,
    shortDesc:
      'End-to-end visual direction uniting posters, social feeds, and short-form motion into a cohesive rollout.',
    editorialDesc:
      'When a release matters, fragmented graphics dilute impact. We direct unified digital campaigns—aligning teaser motion, launch posters, and multi-slide storytelling under one unmistakable visual language.',
    specs: {
      Deliverables: 'Art direction, launch posters, social suite, reel covers',
      Formats: 'Multi-aspect digital suite (4:5, 3:4, 9:16)',
      'Ideal For': 'Flagship launches, seasonal drops & milestone campaigns',
      Turnaround: '5 – 10 business days',
    },
    detailCrops: [
      {
        caption: 'Sculptural chrome artifact suspended over violet horizon',
        aspect: 'aspect-[4/3]',
        imgClass: 'object-cover object-[50%_38%] scale-[1.45]',
      },
      {
        caption: 'Fluted architectural plinth & controlled studio contrast',
        aspect: 'aspect-[16/10]',
        imgClass: 'object-cover object-[50%_68%] scale-[1.22]',
      },
    ],
  },
];

export const ENGAGEMENT_SCOPES = [
  {
    id: 'starter-boost',
    title: 'Starter Boost',
    summary: 'Focused visual refresh for targeted promotions and new profiles.',
    items: [
      '2 Promotional campaign posters',
      '5 Curated social posts or carousels',
      'Instagram highlight & profile refresh',
      'Print and digital master exports',
    ],
  },
  {
    id: 'digital-growth',
    title: 'Digital Growth',
    summary: 'Consistent monthly creative direction to scale brand presence.',
    items: [
      '12 Custom social posts & carousels',
      '4 Promotional offer or event posters',
      '4 Reels motion edits & cover frames',
      'Ongoing creative alignment',
    ],
  },
  {
    id: 'complete-brand-identity',
    title: 'Complete Brand Identity',
    summary: 'Foundational logo system and launch suite built from scratch.',
    items: [
      'Primary mark, badge & monochrome kit',
      'Curated typography & chromatic rules',
      'Brand specification book & vectors',
      'Launch poster & social starter suite',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Brief',
    description:
      'Share your brand, goals, and visual references through our drawer or direct message. We align on scope within 24 hours.',
  },
  {
    number: '02',
    title: 'Craft',
    description:
      'We build bespoke compositions rooted in clear typography and visual restraint, refining details through focused review.',
  },
  {
    number: '03',
    title: 'Launch',
    description:
      'Receive organized, print-ready and social-optimized master deliverables built for immediate deployment.',
  },
];
