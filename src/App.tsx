import { useEffect, useRef, useSyncExternalStore } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { profile } from './data/profile';
import { projects } from './data/projects';
import { PortfolioHome } from './features/portfolio/PortfolioHome';
import { ProjectDetails } from './features/projects/ProjectDetails';
import { projectHref } from './features/projects/projectHref';

function subscribeToHash(callback: () => void) {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
}

const getHash = () => window.location.hash;

export default function App() {
  const main = useRef<HTMLElement>(null);
  const hash = useSyncExternalStore(subscribeToHash, getHash);
  const project = projects.find(({ slug }) => projectHref(slug) === hash);

  useEffect(() => {
    document.title = project
      ? project.name + ' | ' + profile.name
      : profile.name + ' | Engineering Portfolio';

    const target = project
      ? main.current
      : document.getElementById(hash.slice(1));
    if (target) {
      target.focus({ preventScroll: true });
      if (project) window.scrollTo(0, 0);
      else target.scrollIntoView();
    }
  }, [hash, project]);

  return (
    <>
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
        {project ? (
          <ProjectDetails key={project.slug} project={project} />
        ) : (
          <PortfolioHome />
        )}
      </main>
    </>
  );
}
