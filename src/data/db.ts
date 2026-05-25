export interface Project {
  slug: string;
  title: string;
  desc: string;
  fullDesc: string;
  tools: string[];
  image: string;
}

export interface Art {
  id: string;
  title: string;
  desc: string;
  image: string;
}

export const projects: Project[] = [
  {
    slug: 'deanshing',
    title: 'Deanshing',
    desc: 'App for Phishing URL Classification',
    fullDesc: 'A machine learning implementation for detecting malicious URLs using Random Forest.',
    tools: ['Python', 'Scikit-Learn', 'Astro'],
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop'
  },
  {
    slug: 'kobara-secure',
    title: 'Kobara Secure',
    desc: 'Security Dashboard Prototype',
    fullDesc: 'High-fidelity dashboard focused on real-time threat monitoring.',
    tools: ['Figma', 'React', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop'
  },
  {
    slug: 'maos',
    title: 'MAOS',
    desc: 'Reading App UI',
    fullDesc: 'Minimalist mobile application for digital book enthusiasts.',
    tools: ['Figma', 'Adobe XD'],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop'
  },
  {
    slug: 'furistudio',
    title: 'Furistudio',
    desc: 'Interior Studio Website',
    fullDesc: 'Professional portfolio and e-commerce for an interior design studio.',
    tools: ['Figma', 'Webflow'],
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop'
  }
];

export const arts: Art[] = [
  { id: '1', title: 'Sketch One', desc: 'Charcoal study.', image: 'img/sigma.heic' },
  { id: '2', title: 'Digital Art', desc: 'Abstract colors.', image: 'img/hulk.heic' },
  { id: '3', title: 'Anatomy', desc: 'Structure practice.', image: 'img/wanwan.jpg' },
  { id: '4', title: 'Landscape', desc: 'Concept art.', image: 'img/anya.heic' },
  { id: '5', title: 'Sketch One', desc: 'Charcoal study.', image: 'img/bruce.heic' },
  { id: '6', title: 'Digital Art', desc: 'Abstract colors.', image: 'img/mike.heic' },
  { id: '7', title: 'Anatomy', desc: 'Structure practice.', image: 'img/martin.heic' },
  { id: '8', title: 'Landscape', desc: 'Concept art.', image: 'img/keonho.heic' },
  { id: '9', title: 'Sketch One', desc: 'Charcoal study.', image: 'img/skull.heic' },
  { id: '10', title: 'Sketch One', desc: 'Charcoal study.', image: 'img/pocong.heic' }
];