import type { IconName } from '../components/Icon';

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

function createProfile(fr: boolean) {
  return {
    name: 'Manith Chhun',
    introduction: fr
      ? 'J’étudie en génie électrique à l’Université Concordia et je réalise des projets en systèmes embarqués, en électronique et en développement logiciel.'
      : 'I study electrical engineering at Concordia University and build projects in embedded systems, electronics, and software.',
    contact: [
      {
        label: fr ? 'Courriel' : 'Email',
        href: 'mailto:chhunsmanith@gmail.com',
        icon: 'mail',
      },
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
}

function createEducation(fr: boolean): readonly TimelineEntry[] {
  return [
    {
      organization: fr ? 'Université Concordia' : 'Concordia University',
      title: fr
        ? 'Génie électrique'
        : 'Electrical Engineering',
      period: fr ? 'Depuis 2025' : '2025–Present',
    },
    {
      organization: 'Collège Lionel-Groulx',
      title: fr
        ? 'DEC en sciences informatiques et mathématiques'
        : 'DEC in Computer Science and Mathematics',
      period: '2023–2025',
    },
  ];
}

export const experience: readonly TimelineEntry[] = [
  {
    organization: 'Ecko Unltd',
    title: 'Sales Associate',
    period: '2022–2023',
    detail: 'Customer service and sales support in Rosemère, QC.',
  },
];

function createSkillGroups(fr: boolean): readonly SkillGroup[] {
  return [
    {
      name: fr ? 'Électronique' : 'Electronics',
      skills: [
        { label: 'Arduino', icon: 'arduino' },
        { label: 'LTspice', icon: 'ltspice' },
        {
          label: fr ? 'Analyse de circuits' : 'Circuit Analysis',
          icon: 'circuit',
        },
        { label: fr ? 'Logique numérique' : 'Digital Logic', icon: 'digital' },
        { label: 'Altium', icon: 'altium' },
        { label: 'KiCad', icon: 'kicad' },
      ],
    },
    {
      name: fr ? 'Logiciels' : 'Software',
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
      name: fr ? 'Données et automatisation' : 'Data & Automation',
      skills: [
        { label: 'MATLAB', icon: 'matlab' },
        { label: 'Excel', icon: 'excel' },
        { label: fr ? 'Acquisition de données' : 'Data Logging', icon: 'log' },
        {
          label: fr ? 'Traitement de fichiers CSV' : 'CSV Processing',
          icon: 'csv',
        },
        { label: fr ? 'Tracé de graphiques' : 'Plotting', icon: 'plot' },
      ],
    },
  ];
}

export const profileByLanguage = {
  en: createProfile(false),
  fr: createProfile(true),
};
export const educationByLanguage = {
  en: createEducation(false),
  fr: createEducation(true),
};
export const skillsByLanguage = {
  en: createSkillGroups(false),
  fr: createSkillGroups(true),
};
