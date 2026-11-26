import type { MapNode } from '../features/map/geometry';
export type NodeId =
  | 'root'
  | 'home'
  | 'projects'
  | 'about'
  | 'skills'
  | 'contact'
  | 'resume'
  | 'work';
export const nodes = [
  {
    id: 'root',
    label: 'ME',
    description: 'Intro & how to start',
    desktop: { x: 0.5, y: 0.5 },
    mobile: { x: 0.5, y: 0.5 },
  },
  {
    id: 'home',
    label: 'Intro',
    description: 'Introduction & overview',
    desktop: { x: 0.53, y: 0.345 },
    mobile: { x: 0.5, y: 0.24 },
  },
  {
    id: 'projects',
    label: 'Projects',
    description: 'Selected work & case studies',
    desktop: { x: 0.6, y: 0.42 },
    mobile: { x: 0.75, y: 0.43 },
  },
  {
    id: 'about',
    label: 'Education',
    description: 'School history & academic path',
    desktop: { x: 0.61, y: 0.56 },
    mobile: { x: 0.75, y: 0.59 },
  },
  {
    id: 'skills',
    label: 'Skills',
    description: 'Technical expertise',
    desktop: { x: 0.5, y: 0.65 },
    mobile: { x: 0.5, y: 0.76 },
  },
  {
    id: 'contact',
    label: 'Contact',
    description: 'Get in touch',
    desktop: { x: 0.39, y: 0.56 },
    mobile: { x: 0.25, y: 0.59 },
  },
  {
    id: 'resume',
    label: 'Resume/CV',
    description: 'Resume/CV',
    desktop: { x: 0.4, y: 0.42 },
    mobile: { x: 0.25, y: 0.43 },
  },
  {
    id: 'work',
    label: 'Experience',
    description: 'Work history',
    desktop: { x: 0.425, y: 0.362 },
    mobile: { x: 0.25, y: 0.33 },
  },
] as const satisfies readonly (MapNode & { id: NodeId })[];

export const sectionHeadings: Record<
  NodeId,
  { title: string; subtitle: string }
> = {
  root: { title: 'ME', subtitle: 'Intro & How To Start' },
  home: { title: 'Intro', subtitle: 'Introduction' },
  projects: { title: 'Projects', subtitle: 'Selected Work' },
  about: { title: 'Education', subtitle: 'Academic Timeline' },
  skills: { title: 'Skills', subtitle: 'Technical Expertise' },
  contact: { title: 'Contact', subtitle: 'Get In Touch' },
  resume: { title: 'Resume', subtitle: 'Experience Overview' },
  work: { title: 'Experience', subtitle: 'Work History' },
};
