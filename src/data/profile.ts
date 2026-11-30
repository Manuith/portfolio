export interface TimelineEntry {
  organization: string;
  title: string;
  period: string;
  detail?: string;
}

interface SkillGroup {
  name: string;
  skills: readonly string[];
}

export const profile = {
  name: 'Manith Chhun',
  headline: 'Electrical Engineering Co-op Student',
  introduction:
    'I study electrical engineering at Concordia University, with a background in computer science. I build projects in energy systems, electronics, and software.',
  contact: [
    { label: 'Email', href: 'mailto:chhunsmanith@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/Manuith' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/manith-chhun-14bba4258/',
    },
  ],
  resumes: [
    { label: 'English', path: 'assets/documents/Manith_Chhun_resumeEN.pdf' },
    { label: 'French', path: 'assets/documents/Manith_Chhun_resumeFR.pdf' },
  ],
};

export const education: readonly TimelineEntry[] = [
  {
    organization: 'Concordia University',
    title: 'Electrical Engineering (Co-op)',
    period: '2025–Present',
  },
  {
    organization: 'Collège Lionel-Groulx',
    title: 'DEC in Computer Science and Mathematics',
    period: '2023–2025',
  },
];

export const experience: readonly TimelineEntry[] = [
  {
    organization: 'Ecko Unltd',
    title: 'Sales Associate',
    period: '2022–2023',
    detail: 'Customer service and sales support in Rosemère, QC.',
  },
];

export const skillGroups: readonly SkillGroup[] = [
  {
    name: 'Electronics',
    skills: [
      'Arduino',
      'LTspice',
      'Circuit Analysis',
      'Digital Logic',
      'Altium',
      'KiCad',
    ],
  },
  {
    name: 'Software',
    skills: [
      'Python',
      'C++',
      'C#',
      'JavaScript',
      'HTML/CSS',
      'React',
      'Unity',
      'Git',
    ],
  },
  {
    name: 'Data & Automation',
    skills: ['MATLAB', 'Excel', 'Data Logging', 'CSV Processing', 'Plotting'],
  },
];
