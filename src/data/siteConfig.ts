export interface NavItem {
  label: string;
  href: string;
  type: 'anchor' | 'route' | 'external';
}

export const SITE_CONFIG = {
  name: 'OSCAR CORAL',
  role: 'PRODUCT DESIGNER',
  statusDesktop: 'OPEN TO FULL-TIME ROLES',
  statusMobile: 'OPEN TO WORK',
  timezone: 'America/Los_Angeles',
  year: 2026,
  email: 'hello@oscarcoral.com',
  linkedinUrl: 'https://www.linkedin.com/in/oscarcoral',
  resumeUrl: '/resume.pdf',
  greetingAccent: 'hello —',
  navItems: [
    { label: 'WORK', href: '#work', type: 'anchor' },
    { label: 'ABOUT', href: '#about', type: 'anchor' },
    { label: 'TESTIMONIALS', href: '#testimonials', type: 'anchor' },
    { label: 'CONTACT', href: '/contact', type: 'route' },
    { label: 'LINKEDIN ↗', href: 'https://www.linkedin.com/in/oscarcoral', type: 'external' },
  ] as NavItem[],
} as const;
