export type WorkCategory =
  | 'Video Editing'
  | 'Graphics Design'
  | 'Cinematic & Ads';

export interface ReelProject {
  id: string;
  title: string;
  category: WorkCategory;
  subtitle: string;
  client: string;
  year: string;
  duration: string;
  durationSeconds: number;
  fps: string;
  format: string;
  role: string;
  tools: string[];
  image?: string;
  imageAlt?: string;
  externalVideoUrl?: string;
  embedUrl?: string;
  summary: string;
  outcome: string;
  chapters: { label: string; timeSec: number }[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  details: string;
  turnaround: string;
}

export interface ToolItem {
  abbr: string;
  name: string;
  role: string;
  accent: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  metric: string;
}

export const EDITOR_PROFILE = {
  name: 'Russell Sheikh',
  displayFirst: 'RUSSELL',
  displayLast: 'SHEIKH',
  role: 'Video Editor & Colorist',
  kickerLeft: 'Commercial & Narrative Post-Production',
  kickerRight: 'Booking Q1 2027 Commissions',
  disciplines: [
    'Music Videos',
    'Color Grading',
    'Cinematic Video',
    'Photography & Videography',
    'Editing & Cinematic Storytelling',
  ],
  shortTagline: 'CINEMATIC / VIDEO / REELS',
  heroQuote:
    'I cut rhythm, pacing, and emotion that turn raw footage into stories people finish watching.',
  heroBio:
    'I am a freelance video editor crafting high-retention commercials, narrative films, and atmospheric color grades. I help brands, artists, and creators command attention from the very first frame.',
  heroImage: '/assets/aistudio/IMG_5263_913c8986.PNG',
  aboutImage: '/assets/aistudio/IMG_6322_54588d25.jpg',
  aboutParagraph1:
    'I am a video editor and finishing colorist obsessed with timing, sound transitions, and intentional restraint. Every cut should push the feeling forward.',
  aboutParagraph2:
    'Great editing is invisible. Whether cutting a 30-second launch spot or a 12-minute documentary, I build structure that holds attention without gimmicks.',
  traits: [
    'Frame-accurate pacing',
    'Story-first structure',
    'Cinema-grade color',
    'Clear revision loops',
  ],
  email: 'rsrussllsheikh@gmail.com',
  phone: 'Coming Soon',
  location: 'Available Worldwide · Remote Suite',
  website: 'russellsheikh.com',
  closingMotto: ['CUTTING', 'RHYTHM.', 'BUILDING', 'STORIES.'],
  stats: [
    { value: '2+', label: 'Years of Experience', sublabel: '2024–2026' },
    { value: '60+', label: 'Completed Projects', sublabel: 'Commercial & Design' },
    { value: '100+', label: 'Videos Edited', sublabel: 'Video & Reels' },
    { value: '25+', label: 'Happy Clients', sublabel: 'Brands & Creators' },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'commercial',
    title: 'Commercial & Ads',
    description: 'High-impact ad spots, launch films, and promo cuts crafted for attention and conversion.',
    deliverable: '16:9 & 9:16 Masters',
  },
  {
    id: 'color',
    title: 'Color Grading',
    description: 'Film-emulated DaVinci Resolve look development that gives footage cohesion and mood.',
    deliverable: 'ACES / Rec.709 Pipeline',
  },
  {
    id: 'music-video',
    title: 'Music Videos',
    description: 'Beat-synced visual storytelling pairing kinetic match cuts with atmospheric holds.',
    deliverable: 'Director & Artist Cut',
  },
  {
    id: 'motion',
    title: 'Motion & Titles',
    description: 'Editorial typography, clean lower-thirds, and restrained kinetic titles in After Effects.',
    deliverable: '4K Alpha Overlays',
  },
  {
    id: 'sound',
    title: 'Sound Design',
    description: 'Layered foley, risers, dialogue cleanup, and mix balancing that make edits feel alive.',
    deliverable: 'Stereo Broadcast Mix',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    summary: 'Aligning on story goal, target platform, tone references, and delivery specs.',
    details: 'We review raw footage structure, reference films, music direction, and key retention moments before a single clip hits the timeline.',
    turnaround: 'Day 1',
  },
  {
    number: '02',
    title: 'Assemble',
    summary: 'Building selects, logging best takes, and structuring the narrative spine.',
    details: 'Every camera card is organized cleanly into narrative beats so we lock the strongest story arc early without wasted polish.',
    turnaround: 'Days 2–3',
  },
  {
    number: '03',
    title: 'Rhythm Cut',
    summary: 'Shaping pacing, match cuts, transitions, and temp sound to lock momentum.',
    details: 'You receive a timecoded review link to leave frame-specific notes across up to two streamlined revision rounds.',
    turnaround: 'Days 4–5',
  },
  {
    number: '04',
    title: 'Grade & Sound',
    summary: 'Finishing color balance, film grain, motion titles, and immersive sound design.',
    details: 'Skin tones, shadow density, LUT look, dialogue loudness, and subtle atmospheric SFX are sculpted together for theatrical depth.',
    turnaround: 'Days 6–7',
  },
  {
    number: '05',
    title: 'Deliver',
    summary: 'Final master exports tailored for cinema, YouTube 4K, and vertical social feeds.',
    details: 'Delivered in ProRes 422 HQ, H.265 4K web masters, and clean vertical cutdowns alongside archived project files.',
    turnaround: 'Final Handoff',
  },
];

const createCinematicReel = (reelId: string, index: number): ReelProject => {
  const num = String(index).padStart(2, '0');
  const url = `https://www.facebook.com/reel/${reelId}`;
  return {
    id: `fb-cinematic-${reelId}`,
    title: `Cinematic & Ads ${num}`,
    category: 'Cinematic & Ads',
    subtitle: 'Facebook Reel / Cinematic & Ads',
    client: 'Russell Sheikh',
    year: '2026',
    duration: 'Reel',
    durationSeconds: 30,
    fps: '9:16',
    format: 'Vertical Reel · Facebook',
    role: 'Video Editor & Colorist',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    externalVideoUrl: url,
    embedUrl: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&width=360`,
    summary:
      'Featured cinematic and commercial reel crafted with atmospheric color grading, smooth transitions, and intentional pacing.',
    outcome: 'Published live on Facebook Reels.',
    chapters: [{ label: 'Watch Full Reel', timeSec: 0 }],
  };
};

const SELECTED_CINEMATIC_REEL_IDS = [
  '1580750513101791',
  '1450264480183524', // former #9
  '1381117307536790', // former #10
  '1761697148708605', // former #14
  '9439684442737183', // former #2
  '1320686689201895', // former #1
];

export const REEL_PROJECTS: ReelProject[] = [
  ...SELECTED_CINEMATIC_REEL_IDS.map((id, i) => createCinematicReel(id, i + 1)),
  {
    id: 'fb-reel-1833078891454216',
    title: 'Facebook Reel Edit',
    category: 'Video Editing',
    subtitle: 'Facebook Reel / Pacing & Grade',
    client: 'Russell Sheikh',
    year: '2026',
    duration: 'Reel',
    durationSeconds: 30,
    fps: '9:16',
    format: 'Vertical Reel · Facebook',
    role: 'Video Editor',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    externalVideoUrl: 'https://www.facebook.com/reel/1833078891454216',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1833078891454216&show_text=false&width=360',
    summary:
      'Featured short-form vertical reel edited for high retention with crisp rhythm cuts, transitions, and cohesive dark finishing.',
    outcome: 'Published live on Facebook Reels.',
    chapters: [{ label: 'Watch Full Reel', timeSec: 0 }],
  },
  {
    id: 'fb-reel-1547316533860239',
    title: 'Facebook Reel Edit 02',
    category: 'Video Editing',
    subtitle: 'Facebook Reel / Rhythm & Transitions',
    client: 'Russell Sheikh',
    year: '2026',
    duration: 'Reel',
    durationSeconds: 30,
    fps: '9:16',
    format: 'Vertical Reel · Facebook',
    role: 'Video Editor',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    externalVideoUrl: 'https://www.facebook.com/reel/1547316533860239',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1547316533860239&show_text=false&width=360',
    summary:
      'Featured short-form vertical edit combining smooth transitions, beat-synced pacing, and clean finishing.',
    outcome: 'Published live on Facebook Reels.',
    chapters: [{ label: 'Watch Full Reel', timeSec: 0 }],
  },
  {
    id: 'fb-reel-831620009454945',
    title: 'Facebook Reel Edit 03',
    category: 'Video Editing',
    subtitle: 'Facebook Reel / Pacing & Finishing',
    client: 'Russell Sheikh',
    year: '2026',
    duration: 'Reel',
    durationSeconds: 30,
    fps: '9:16',
    format: 'Vertical Reel · Facebook',
    role: 'Video Editor',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    externalVideoUrl: 'https://www.facebook.com/reel/831620009454945',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F831620009454945&show_text=false&width=360',
    summary:
      'Featured short-form vertical edit focused on tight pacing, clean cuts, and atmospheric color finishing.',
    outcome: 'Published live on Facebook Reels.',
    chapters: [{ label: 'Watch Full Reel', timeSec: 0 }],
  },
  {
    id: 'gfx-collage-01',
    title: 'Poster & Brand Showcase I',
    category: 'Graphics Design',
    subtitle: 'Social Ads / Photo Manipulation',
    client: 'Selected Client Work',
    year: '2026',
    duration: 'Sheet',
    durationSeconds: 30,
    fps: 'Design',
    format: 'Showcase Board · 16:9',
    role: 'Graphic Designer',
    tools: ['Photoshop'],
    image: '/assets/aistudio/image_9c8a4636.png',
    imageAlt: 'Graphic design showcase featuring burger promo posters, Fanta Lemon splash manipulation, red halo designer poster, and delivery ad',
    summary:
      'Collection of commercial food promos, product splash manipulation, personal branding key art, and social campaign ads.',
    outcome: 'Delivered for social media campaigns.',
    chapters: [{ label: 'Full Board', timeSec: 0 }],
  },
  {
    id: 'gfx-collage-02',
    title: 'Poster & Banner Showcase II',
    category: 'Graphics Design',
    subtitle: 'YouTube Banners / Thumbnails',
    client: 'Selected Client Work',
    year: '2026',
    duration: 'Sheet',
    durationSeconds: 30,
    fps: 'Design',
    format: 'Showcase Board · 16:9',
    role: 'Graphic Designer',
    tools: ['Photoshop'],
    image: '/assets/aistudio/image_9a975103.png',
    imageAlt: 'Graphic design showcase featuring Green astronaut cover art, Russell watermark poster, Mehendi promo, MNS Outfit banner, thumbnail design, and Feroz Aura channel art',
    summary:
      'Showcase of concept cover art, YouTube channel banners, high-CTR thumbnail art, and retail promotional graphics.',
    outcome: 'Delivered for creators and local brands.',
    chapters: [{ label: 'Full Board', timeSec: 0 }],
  },
  {
    id: 'gfx-burger-offer',
    title: 'Super Delicious Burger Promo',
    category: 'Graphics Design',
    subtitle: 'Social Ad / Food Compositing',
    client: 'Commercial Poster',
    year: '2026',
    duration: 'Poster',
    durationSeconds: 30,
    fps: '1:1',
    format: 'Square Social Ad · 1:1',
    role: 'Graphic Designer',
    tools: ['Photoshop'],
    image: '/assets/aistudio/image_102a4d60.png',
    imageAlt: 'Red and white promotional burger poster featuring a crowned burger with motion-blurred tomato and onion slices',
    summary:
      'High-impact promotional food poster with depth motion blur, sculpted gold crown accent, and bold offer typography.',
    outcome: 'Designed for Instagram and Facebook ads.',
    chapters: [{ label: 'Full Poster', timeSec: 0 }],
  },
  {
    id: 'gfx-solomo-bike',
    title: 'Solomo Street Tracking Bikes',
    category: 'Graphics Design',
    subtitle: 'Product Poster / Typography',
    client: 'Solomo Bikes',
    year: '2026',
    duration: 'Poster',
    durationSeconds: 30,
    fps: '4:5',
    format: 'Product Poster · Vertical',
    role: 'Graphic Designer',
    tools: ['Photoshop'],
    image: '/assets/aistudio/image_590ef79b.png',
    imageAlt: 'Bright lime green Solomo Street Tracking Bikes promotional poster',
    summary:
      'Bold lime-green bicycle launch poster combining layered display typography, subtle background wordmarks, and price callout.',
    outcome: 'Created for retail campaign promotion.',
    chapters: [{ label: 'Full Poster', timeSec: 0 }],
  },
  {
    id: 'gfx-russell-watermark',
    title: 'The Watermark of Russell',
    category: 'Graphics Design',
    subtitle: 'Concept Poster / Manipulation',
    client: 'Personal Brand',
    year: '2026',
    duration: 'Poster',
    durationSeconds: 30,
    fps: '4:5',
    format: 'Editorial Key Art · Vertical',
    role: 'Graphic Designer',
    tools: ['Photoshop'],
    image: '/assets/aistudio/image_f1151d18.png',
    imageAlt: 'Moody dark forest manipulation poster titled The Watermark of Russell',
    summary:
      'Atmospheric photo manipulation blending portrait lighting, winged fist foreground elements, and misty forest layering.',
    outcome: 'Personal visual identity artwork.',
    chapters: [{ label: 'Full Poster', timeSec: 0 }],
  },
  {
    id: 'gfx-mehendi-goldenbasket',
    title: 'Mehendi by Mim — GoldenBasket',
    category: 'Graphics Design',
    subtitle: 'Retail Promo / Brand Flyer',
    client: 'GoldenBasket Super Shop',
    year: '2026',
    duration: 'Flyer',
    durationSeconds: 30,
    fps: '4:5',
    format: 'Promotional Flyer · Vertical',
    role: 'Graphic Designer',
    tools: ['Photoshop'],
    image: '/assets/aistudio/image_f952d998.png',
    imageAlt: 'Warm orange promotional flyer for Mehendi by Mim at GoldenBasket Super Shop',
    summary:
      'Warm orange retail flyer highlighting organic mehendi products with clean brand hierarchy and store location details.',
    outcome: 'Designed for local retail promotion.',
    chapters: [{ label: 'Full Flyer', timeSec: 0 }],
  },
];

export const SHOWREEL_FEATURE: ReelProject = {
  id: 'showreel-2026',
  title: 'Featured Facebook Reel',
  category: 'Video Editing',
  subtitle: 'Video Editing · Reels · Color',
  client: 'Russell Sheikh',
  year: '2026',
  duration: 'Reel',
  durationSeconds: 30,
  fps: '9:16',
  format: 'Vertical Reel · Facebook',
  role: 'Video Editor & Colorist',
  tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
  externalVideoUrl: 'https://www.facebook.com/reel/1833078891454216',
  embedUrl:
    'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1833078891454216&show_text=false&width=360',
  summary:
    'Featured vertical reel showcasing rhythm cuts, transitions, and cohesive dark finishing.',
  outcome: '100+ videos edited across 60+ projects for 25+ happy clients.',
  chapters: [{ label: 'Watch Full Reel', timeSec: 0 }],
};

export const TOOLS: ToolItem[] = [
  { abbr: 'Pr', name: 'Premiere Pro', role: 'Offline & Assembly', accent: '#9999ff' },
  { abbr: 'Ae', name: 'After Effects', role: 'Motion & Titles', accent: '#a89eff' },
  { abbr: 'Dr', name: 'DaVinci Resolve', role: 'Color Grading', accent: '#e06b5c' },
  { abbr: 'Ps', name: 'Photoshop', role: 'Frames & Key Art', accent: '#59a6ff' },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Russell turned 19 hours of chaotic mountain footage into a film that made our whole crew quiet on first watch. Pacing, sound, and color arrived right on schedule.',
    author: 'Maya Kulkarni',
    role: 'Executive Producer',
    organization: 'Altitude Journal',
    metric: '1.9M organic views in 90 days',
  },
  {
    id: 't2',
    quote:
      'Our previous launch ads lost viewers in three seconds. Russell rebuilt the opening rhythm and mix from scratch — watch time jumped dramatically overnight.',
    author: 'Daniel Park',
    role: 'Creative Director',
    organization: 'Veloce Motorsport',
    metric: '78% average view duration',
  },
  {
    id: 't3',
    quote:
      'Rare to find an editor who treats audio transitions and color mood with the same precision as the cut itself. Every revision round was effortless.',
    author: 'Devon Rao',
    role: 'Recording Artist',
    organization: 'Independent Release',
    metric: '4.2M combined release plays',
  },
];

export function formatTimecode(totalSeconds: number, frame = 0): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  const ff = Math.max(0, Math.min(23, Math.floor(frame)));
  return [hrs, mins, secs, ff].map((v) => String(v).padStart(2, '0')).join(':');
}
