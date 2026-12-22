import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { CircuitGlow } from './components/CircuitGlow';
import { SiteHeader } from './components/SiteHeader';
import { profileByLanguage } from './data/profile';
import {
  LanguageContext,
  messages,
  readLanguage,
  saveLanguage,
  type Language,
} from './language';
import { projects, projectsByLanguage } from './data/projects';
import { PortfolioHome } from './features/portfolio/PortfolioHome';
import { ProjectDetails } from './features/projects/ProjectDetails';
import { projectHref } from './features/projects/projectHref';
import { portfolioSettings } from './portfolioSettings';
import { sections } from './sections';

function subscribeToHash(callback: () => void) {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
}

const getHash = () => window.location.hash;

export default function App() {
  const [language, setLanguage] = useState(readLanguage);
  const copy = messages[language];
  const profile = profileByLanguage[language];
  const main = useRef<HTMLElement>(null);
  const visitedHome = useRef(false);
  const overlayWasOpen = useRef(false);
  const hash = useSyncExternalStore(subscribeToHash, getHash);
  const project = projects.find(({ slug }) => projectHref(slug) === hash);
  const localizedProject = projectsByLanguage[language].find(
    ({ slug }) => slug === project?.slug,
  );
  const showOverlay = portfolioSettings.projectPresentation === 'modal';

  useEffect(() => {
    document.documentElement.lang = language === 'fr' ? 'fr-CA' : 'en';
    document.title = localizedProject
      ? localizedProject.name + ' | ' + profile.name
      : profile.name + ' | ' + copy.portfolioTitle;
  }, [language, localizedProject, copy.portfolioTitle, profile.name]);

  useEffect(() => {
    if (project && showOverlay) {
      overlayWasOpen.current = true;
      return;
    }

    const restoreTrigger = overlayWasOpen.current && visitedHome.current;
    overlayWasOpen.current = false;
    if (!project) visitedHome.current = true;
    if (restoreTrigger) return;

    const target = project
      ? main.current
      : document.getElementById(hash.slice(1));
    if (target) {
      target.focus({ preventScroll: true });
      if (project) window.scrollTo(0, 0);
      else target.scrollIntoView();
    }
  }, [hash, project, showOverlay]);

  const changeLanguage = (next: Language) => {
    setLanguage(next);
    saveLanguage(next);
  };

  const closeProject = () => {
    if (visitedHome.current) window.history.back();
    else window.location.replace('#' + sections.projects.id);
  };

  return (
    <LanguageContext.Provider value={language}>
      <CircuitGlow />
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
        }}
      >
        {copy.skip}
      </a>
      <SiteHeader name={profile.name} onLanguageChange={changeLanguage} />
      <main ref={main} id="main-content" tabIndex={-1}>
        {(!project || showOverlay) && (
          <PortfolioHome modalOpen={Boolean(project && showOverlay)} />
        )}
        {localizedProject && (
          <ProjectDetails
            key={localizedProject.slug}
            project={localizedProject}
            onClose={showOverlay ? closeProject : undefined}
          />
        )}
      </main>
    </LanguageContext.Provider>
  );
}
