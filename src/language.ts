import { createContext, useContext } from 'react';

export type Language = 'en' | 'fr';

const storageKey = 'portfolio-language';

export function readLanguage(): Language {
  try {
    return window.localStorage.getItem(storageKey) === 'fr' ? 'fr' : 'en';
  } catch {
    return 'en';
  }
}

export function saveLanguage(language: Language) {
  try {
    window.localStorage.setItem(storageKey, language);
  } catch {
    // The current visit still uses the selected language.
  }
}

export const LanguageContext = createContext<Language>('en');

export const messages = {
  en: {
    portfolioTitle: 'Engineering Portfolio',
    skip: 'Skip to content',
    navigation: 'Main navigation',
    projects: 'Projects',
    background: 'Background',
    skills: 'Skills',
    contact: 'Contact',
    viewProjects: 'View projects',
    emptyProjects: 'No projects are listed yet.',
    education: 'Education',
    findMe: 'Find me',
    allProjects: 'All projects',
    closeProject: 'Close project',
    highlights: 'Project highlights',
    tools: 'Tools & methods',
    previousImage: 'Previous project image',
    nextImage: 'Next project image',
    fullImage: 'View full image',
    close: 'Close',
    projectCards: 'Project cards',
    projectControls: 'Project controls',
    previousProject: 'Previous project',
    nextProject: 'Next project',
    inProgress: 'In Progress',
    completed: 'Completed',
  },
  fr: {
    portfolioTitle: 'Portfolio de génie électrique',
    skip: 'Aller au contenu',
    navigation: 'Navigation principale',
    projects: 'Projets',
    background: 'Parcours',
    skills: 'Compétences',
    contact: 'Contact',
    viewProjects: 'Voir les projets',
    emptyProjects: 'Aucun projet pour le moment.',
    education: 'Formation',
    findMe: 'Me joindre',
    allProjects: 'Tous les projets',
    closeProject: 'Fermer le projet',
    highlights: 'Points saillants du projet',
    tools: 'Outils et méthodes',
    previousImage: 'Image précédente du projet',
    nextImage: 'Image suivante du projet',
    fullImage: 'Agrandir l’image',
    close: 'Fermer',
    projectCards: 'Cartes de projets',
    projectControls: 'Navigation des projets',
    previousProject: 'Projet précédent',
    nextProject: 'Projet suivant',
    inProgress: 'En cours',
    completed: 'Terminé',
  },
};

export function useLanguage() {
  return useContext(LanguageContext);
}

export function useCopy() {
  return messages[useLanguage()];
}
