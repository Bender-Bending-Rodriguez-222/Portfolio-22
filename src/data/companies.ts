export type WordmarkStyle =
  | 'bold-tight'
  | 'light-wide'
  | 'italic'
  | 'mono'
  | 'geometric-mark'
  | 'lowercase';

export interface Company {
  name: string;
  years: string;
  logo?: string;
  url?: string;
  wordmarkStyle: WordmarkStyle;
}

export interface CareerStat {
  value: number;
  padLength: number;
  suffix: string;
  label: string;
}

export const COMPANIES: Company[] = [
  {
    name: 'NORTHWIND',
    years: '2024–2026',
    wordmarkStyle: 'bold-tight',
  },
  {
    name: 'HALCYON',
    years: '2022–2024',
    wordmarkStyle: 'light-wide',
  },
  {
    name: 'PARALLEL',
    years: '2021–2022',
    wordmarkStyle: 'italic',
  },
  {
    name: 'KINETIC LABS',
    years: '2020–2021',
    wordmarkStyle: 'mono',
  },
  {
    name: 'ORBITAL',
    years: '2019–2020',
    wordmarkStyle: 'geometric-mark',
  },
  {
    name: 'MERIDIAN',
    years: '2018–2019',
    wordmarkStyle: 'lowercase',
  },
];

export const CAREER_STATS: CareerStat[] = [
  {
    value: 8,
    padLength: 2,
    suffix: '',
    label: 'YEARS DESIGNING PRODUCTS',
  },
  {
    value: 40,
    padLength: 0,
    suffix: '+',
    label: 'FEATURES SHIPPED',
  },
  {
    value: 3,
    padLength: 2,
    suffix: '',
    label: 'INDUSTRIES — FINTECH, SAAS, COMMERCE',
  },
];
