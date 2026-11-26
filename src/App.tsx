import { useEffect } from 'react';
import { MapView } from './features/map/MapView';
import { TopLinks } from './components/TopLinks';
import { Modal } from './components/Modal';
import { SectionContent } from './features/panels/SectionContent';
import { ProjectsPanel } from './features/projects/ProjectsPanel';
import { nodes, sectionHeadings } from './data/map';
import { projects } from './data/projects';
import {
  closeSection,
  openProject,
  openSection,
  usePortfolioRoute,
} from './features/navigation';
export function App() {
  const route = usePortfolioRoute();
  const selected = nodes.find((node) => node.id === route.section);
  const project = projects[route.projectIndex] ?? projects[0];
  const heading = route.section ? sectionHeadings[route.section] : null;
  useEffect(() => {
    document.title =
      (heading ? heading.title + ' — ' : '') + 'Manith Chhun | Portfolio Map';
  }, [heading]);
  return (
    <>
      <h1 className="sr-only">Manith Chhun — Portfolio Map</h1>
      <a
        className="skip-link"
        href="#/root"
        onClick={() => openSection('root')}
      >
        Read about me
      </a>
      <MapView selected={route.section} onSelect={openSection} />
      <TopLinks />
      <aside
        className="missions-dock visible"
        aria-label="Current mission status"
      >
        <h2 className="missions-title">Current Mission Status</h2>
        {projects.map((item, index) => (
          <button
            type="button"
            className="mission-link"
            key={item.slug}
            onClick={(event) => {
              event.currentTarget.focus();
              openProject(index);
            }}
            aria-haspopup="dialog"
          >
            <span className="mission-name">{item.name}</span>
            <span className="mission-status">{item.status}</span>
          </button>
        ))}
      </aside>
      <aside className="bottom-hint visible" aria-label="Map status">
        <p className="bottom-hint-title">
          {route.section === 'projects'
            ? project?.name
            : (selected?.label ?? 'Portfolio Map')}
        </p>
        <p className="bottom-hint-subtitle">
          {route.section === 'projects'
            ? 'Current Mission · ' + project?.status
            : selected
              ? 'Active Node'
              : 'Instructions'}
        </p>
        <p className="bottom-hint-detail">
          {route.section === 'projects'
            ? project?.role
            : (selected?.description ??
              'Scroll or pinch to zoom · drag to pan · tap a node to explore')}
        </p>
      </aside>
      {route.section && heading && (
        <Modal
          className="side-panel open"
          labelledBy="section-title"
          onClose={closeSection}
        >
          <button
            type="button"
            className="side-panel-close"
            onClick={closeSection}
            aria-label="Close panel"
          >
            ×
          </button>
          <h2 className="panel-title" id="section-title">
            {heading.title}
          </h2>
          <p className="panel-subtitle">{heading.subtitle}</p>
          {route.section === 'projects' ? (
            <ProjectsPanel index={route.projectIndex} />
          ) : (
            <SectionContent section={route.section} />
          )}
        </Modal>
      )}
    </>
  );
}
