export interface ProcessStep {
  id: 'discover' | 'define' | 'design' | 'validate';
  index: string;
  name: string;
  duration: string;
  description: string;
  deliverables: string[];
  tools: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'discover',
    index: '01',
    name: 'DISCOVER',
    duration: 'WEEKS 1–2',
    description:
      'I start with people, not pixels. Interviews, analytics and support tickets tell me where the real friction is.',
    deliverables: ['USER INTERVIEWS', 'JOURNEY MAPS', 'OPPORTUNITY AREAS'],
    tools: ['DOVETAIL', 'AMPLITUDE', 'MIRO'],
  },
  {
    id: 'define',
    index: '02',
    name: 'DEFINE',
    duration: 'WEEK 3',
    description:
      'I turn findings into a sharp problem statement and success metrics the whole team agrees on before anything gets designed.',
    deliverables: ['PROBLEM FRAMING', 'SUCCESS METRICS', 'USER FLOWS'],
    tools: ['FIGJAM', 'NOTION'],
  },
  {
    id: 'design',
    index: '03',
    name: 'DESIGN',
    duration: 'WEEKS 4–8',
    description:
      'Fast, ugly sketches first, then high-fidelity prototypes built on a system so engineering can ship it without guesswork.',
    deliverables: ['WIREFRAMES', 'PROTOTYPES', 'DESIGN SYSTEM COMPONENTS'],
    tools: ['FIGMA', 'PROTOPIE'],
  },
  {
    id: 'validate',
    index: '04',
    name: 'VALIDATE',
    duration: 'ONGOING',
    description:
      'Usability tests before launch, metrics after. Every release teaches me something for the next one.',
    deliverables: ['USABILITY TESTS', 'A/B RESULTS', 'ITERATION PLAN'],
    tools: ['MAZE', 'HOTJAR', 'LOOKER'],
  },
];
