export interface TimelineEntry {
  organization: string;
  title: string;
  period: string;
  detail?: string;
}

interface SkillGroup {
  name: string;
  skills: readonly { label: string; icon: IconName }[];
}

export const profile = {
  name: 'Manith Chhun',
  introduction:
    'I study electrical engineering at Concordia University, with a background in computer science. I build projects in energy systems, electronics, and software.',
  contact: [
    { label: 'Email', href: 'mailto:chhunsmanith@gmail.com', icon: 'mail' },
    { label: 'GitHub', href: 'https://github.com/Manuith', icon: 'github' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/manith-chhun-14bba4258/',
      icon: 'linkedin',
    },
  ],
  resumes: [
    { label: 'English', path: 'assets/documents/Manith_Chhun_resumeEN.pdf' },
    { label: 'French', path: 'assets/documents/Manith_Chhun_resumeFR.pdf' },
  ],
} as const;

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
      { label: 'Arduino', icon: 'arduino' },
      { label: 'LTspice', icon: 'ltspice' },
      { label: 'Circuit Analysis', icon: 'circuit' },
      { label: 'Digital Logic', icon: 'digital' },
      { label: 'Altium', icon: 'altium' },
      { label: 'KiCad', icon: 'kicad' },
    ],
  },
  {
    name: 'Software',
    skills: [
      { label: 'Python', icon: 'python' },
      { label: 'C++', icon: 'cpp' },
      { label: 'C#', icon: 'csharp' },
      { label: 'JavaScript', icon: 'javascript' },
      { label: 'HTML/CSS', icon: 'htmlcss' },
      { label: 'React', icon: 'react' },
      { label: 'Unity', icon: 'unity' },
      { label: 'Git', icon: 'git' },
    ],
  },
  {
    name: 'Data & Automation',
    skills: [
      { label: 'MATLAB', icon: 'matlab' },
      { label: 'Excel', icon: 'excel' },
      { label: 'Data Logging', icon: 'log' },
      { label: 'CSV Processing', icon: 'csv' },
      { label: 'Plotting', icon: 'plot' },
    ],
  },
];
import type { IconName } from '../components/Icon';
