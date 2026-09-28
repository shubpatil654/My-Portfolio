import cardBranding from '../assets/creative/card-branding.png';
import cardGraphic from '../assets/creative/card-graphic.png';
import cardPhotography from '../assets/creative/card-photography.png';
import cardVideo from '../assets/creative/card-video.png';

export const creativeCategories = [
  { id: "all", label: "All Work" },
  { id: "branding", label: "Logo & Branding" },
  { id: "graphics", label: "Graphic & Posters" },
  { id: "photography", label: "Photography" },
  { id: "motion", label: "Video & Motion" },
];

export const creativeWorksData = [
  {
    id: "creative-01",
    title: "Minimalist Brand Identity",
    category: "branding",
    categoryLabel: "Logo Design",
    aspectRatio: "aspect-[4/5]",
    description: "Geometric monogram and visual identity system crafted for a modern architectural consultancy. Emphasizes mathematical proportions, grid-aligned typography, and stark monochrome contrast.",
    gradient: "from-blue-600/20 via-indigo-500/10 to-transparent",
    tags: ["Logo Design", "Identity", "Minimalism", "Brand Guidelines"],
    imageUrl: cardBranding,
    images: [cardBranding, cardGraphic, cardPhotography],
    liveUrl: "https://dribbble.com",
  },
  {
    id: "creative-02",
    title: "Editorial Poster Series",
    category: "graphics",
    categoryLabel: "Poster Design",
    aspectRatio: "aspect-[3/4]",
    description: "Swiss-style typographic poster exploration focusing on dynamic grid structures, negative space, experimental font-weight pairing, and kinetic visual rhythm.",
    gradient: "from-amber-500/20 via-rose-500/10 to-transparent",
    tags: ["Typography", "Grid Systems", "Print", "Swiss Style"],
    imageUrl: cardGraphic,
    images: [cardGraphic, cardBranding, cardPhotography],
    liveUrl: "https://behance.net",
  },
  {
    id: "creative-03",
    title: "Spatial & Architecture Photography",
    category: "photography",
    categoryLabel: "Photography",
    aspectRatio: "aspect-[4/3]",
    description: "Exploration of modern brutalist and minimalist interior spaces, sculptural concrete forms, geometric shadows, and natural ambient light gradients.",
    gradient: "from-slate-700/30 via-slate-800/10 to-transparent",
    tags: ["Spatial", "Monochrome", "Light", "Brutalism"],
    imageUrl: cardPhotography,
    images: [cardPhotography, cardGraphic, cardBranding],
  },
  {
    id: "creative-04",
    title: "Modern Spatial Graphic Design",
    category: "graphics",
    categoryLabel: "Interior & Graphic",
    aspectRatio: "aspect-[1/1]",
    description: "Wayfinding graphics, environmental branding, and visual installations designed for high-density contemporary co-working spaces and tech campuses.",
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    tags: ["Environmental", "Graphic Design", "Wayfinding", "Signage"],
    imageUrl: cardGraphic,
    images: [cardGraphic, cardPhotography, cardBranding],
  },
  {
    id: "creative-05",
    title: "Cinematic Product Reels",
    category: "motion",
    categoryLabel: "Video Editing",
    aspectRatio: "aspect-[16/9]",
    description: "High-paced, rhythmically edited promotional video sequences with custom sound design, motion-tracked kinetic typography, and color-graded footage.",
    gradient: "from-purple-600/20 via-pink-500/10 to-transparent",
    tags: ["Motion", "Reels", "Sound Design", "Color Grading"],
    imageUrl: cardVideo,
    images: [cardVideo, cardBranding, cardGraphic],
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  },
];
