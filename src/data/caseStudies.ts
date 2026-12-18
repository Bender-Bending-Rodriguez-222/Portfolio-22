export interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  roles: [string, string];
  year: number;
  summary: string;
  image: string;
  alt: string;
  timeline: string;
  platform: string;
  team: string;
  outcomeValue: string;
  outcomeLabel: string;
  thumbnail: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'lumen',
    title: 'LUMEN',
    category: 'Fintech · Mobile App',
    roles: ['UX RESEARCH', 'PRODUCT DESIGN'],
    year: 2026,
    summary:
      'Redesigning onboarding for a budgeting app, lifting activation by 34%.',
    image: '/src/assets/images/case_study_lumen_1797634628027.jpg',
    alt: 'Lumen mobile budgeting application displayed on a matte-black smartphone against dark concrete architecture',
    timeline: '6 MONTHS',
    platform: 'iOS / ANDROID',
    team: '4 PEOPLE',
    outcomeValue: '+34%',
    outcomeLabel: 'ACTIVATION',
    thumbnail: '/src/assets/images/thumb_lumen_alt_1797635577082.jpg',
  },
  {
    slug: 'atlas',
    title: 'ATLAS',
    category: 'B2B SaaS · Dashboard',
    roles: ['INFORMATION ARCHITECTURE', 'UI DESIGN'],
    year: 2025,
    summary:
      'Turning a cluttered analytics tool into a dashboard teams actually open daily.',
    image: '/src/assets/images/case_study_atlas_1797634629285.jpg',
    alt: 'Atlas B2B analytics dashboard presented on an ultrawide studio monitor in a minimalist workspace',
    timeline: '9 MONTHS',
    platform: 'WEB APP',
    team: '7 PEOPLE',
    outcomeValue: '3×',
    outcomeLabel: 'DAILY ACTIVE USE',
    thumbnail: '/src/assets/images/thumb_atlas_alt_1797635579067.jpg',
  },
  {
    slug: 'verde',
    title: 'VERDE',
    category: 'Marketplace · Web',
    roles: ['DESIGN SYSTEMS', 'INTERACTION DESIGN'],
    year: 2025,
    summary:
      'Building a design system and checkout flow for a sustainable goods marketplace.',
    image: '/src/assets/images/case_study_verde_1797634627788.jpg',
    alt: 'Verde sustainable goods marketplace displayed on a laptop resting on a dark basalt stone plinth',
    timeline: '5 MONTHS',
    platform: 'RESPONSIVE WEB',
    team: '5 PEOPLE',
    outcomeValue: '−22%',
    outcomeLabel: 'CHECKOUT DROP-OFF',
    thumbnail: '/src/assets/images/thumb_verde_alt_1797635578116.jpg',
  },
];
