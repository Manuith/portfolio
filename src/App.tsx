import { useEffect, useRef, useSyncExternalStore } from 'react';
import { CircuitGlow } from './components/CircuitGlow';
import { SiteHeader } from './components/SiteHeader';
import { profile } from './data/profile';
import { projects } from './data/projects';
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
  const main = useRef<HTMLElement>(null);
  const visitedHome = useRef(false);
  const overlayWasOpen = useRef(false);
  const hash = useSyncExternalStore(subscribeToHash, getHash);
  const project = projects.find(({ slug }) => projectHref(slug) === hash);
  const showOverlay = portfolioSettings.projectPresentation === 'modal';

  useEffect(() => {
    document.title = project
      ? project.name + ' | ' + profile.name
      : profile.name + ' | Engineering Portfolio';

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

  const closeProject = () => {
    if (visitedHome.current) window.history.back();
    else window.location.replace('#' + sections.projects.id);
  };

  return (
    <>
      <CircuitGlow />
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
        }}
      >
        Skip to content
      </a>
      <SiteHeader name={profile.name} />
      <main ref={main} id="main-content" tabIndex={-1}>
        {(!project || showOverlay) && (
          <PortfolioHome modalOpen={Boolean(project && showOverlay)} />
        )}
        {project && (
          <ProjectDetails
            key={project.slug}
            project={project}
            onClose={showOverlay ? closeProject : undefined}
          />
        )}
      </main>
    </>
  );
}
