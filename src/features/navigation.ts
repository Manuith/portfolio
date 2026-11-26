import { useSyncExternalStore } from 'react';
import { nodes } from '../data/map';
import type { NodeId } from '../data/map';
import { projects } from '../data/projects';
export function parseRoute(hash: string): {
  section: NodeId | null;
  projectIndex: number;
} {
  let route: string;
  try {
    route = decodeURIComponent(hash.replace(/^#\/?/, ''));
  } catch {
    return { section: null, projectIndex: 0 };
  }
  const [section, slug] = route.split('/');
  if (!nodes.some((node) => node.id === section))
    return { section: null, projectIndex: 0 };
  return {
    section: section as NodeId,
    projectIndex: Math.max(
      0,
      projects.findIndex((project) => project.slug === slug),
    ),
  };
}
const subscribe = (callback: () => void) => {
  addEventListener('hashchange', callback);
  return () => removeEventListener('hashchange', callback);
};
const snapshot = () => location.hash;
export function usePortfolioRoute() {
  return parseRoute(useSyncExternalStore(subscribe, snapshot, () => ''));
}
export function openSection(id: NodeId) {
  location.hash = '/' + id;
}
export function openProject(index: number) {
  const project = projects[index];
  if (project) location.hash = '/projects/' + project.slug;
}
export function closeSection() {
  location.hash = '';
}
export function assetUrl(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\//, '');
}
