import type { KeyboardEvent } from 'react';
import { projects } from '../../data/projects';
import { SkillIcon } from '../../components/SkillIcon';
import { openProject } from '../navigation';
import { Gallery } from './Gallery';
const iconKeys: Record<string, string> = {
  Arduino: 'arduino',
  Python: 'python',
  Excel: 'excel',
  'Energy Systems': 'circuit',
  Unity: 'unity',
  'C#': 'csharp',
  Animation: 'automation',
  Gameplay: 'unity',
  LTSpice: 'ltspice',
  'Circuit Analysis': 'circuit',
  'Ac Circuits': 'ac',
  'Op-Amps': 'opamp',
};
export function ProjectsPanel({ index }: { index: number }) {
  const project = projects[index] ?? projects[0];
  if (!project) return null;
  function keydown(event: KeyboardEvent<HTMLDivElement>) {
    let next: number;
    if (event.key === 'ArrowRight') next = (index + 1) % projects.length;
    else if (event.key === 'ArrowLeft')
      next = (index - 1 + projects.length) % projects.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = projects.length - 1;
    else return;
    event.preventDefault();
    const tabs =
      event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabs.item(next)?.focus();
    openProject(next);
  }
  return (
    <>
      <div
        className="project-tabs"
        role="tablist"
        aria-label="Projects"
        onKeyDown={keydown}
      >
        {projects.map((item, itemIndex) => (
          <button
            type="button"
            key={item.slug}
            id={'tab-' + item.slug}
            role="tab"
            aria-selected={itemIndex === index}
            aria-controls="project-details"
            tabIndex={itemIndex === index ? 0 : -1}
            className={'project-tab' + (itemIndex === index ? ' active' : '')}
            onClick={() => openProject(itemIndex)}
          >
            {item.name}
          </button>
        ))}
      </div>
      {project.version && (
        <div className="project-tabs">
          <span className="project-tab active">{project.version}</span>
        </div>
      )}
      <article
        className="project-detail"
        id="project-details"
        role="tabpanel"
        aria-labelledby={'tab-' + project.slug}
        tabIndex={0}
      >
        <Gallery
          key={project.slug}
          images={project.images}
          projectName={project.name}
        />
        <div className="project-copy">
          <h3 className="project-card-title">{project.name}</h3>
          <p className="project-detail-meta">{project.role}</p>
          <p className="project-card-desc project-detail-summary">
            {project.summary}
          </p>
          <div className="project-tags">
            {project.stack.map((tag) => (
              <span className="project-tag" key={tag}>
                {iconKeys[tag] && <SkillIcon name={iconKeys[tag]} />}
                <span>{tag}</span>
              </span>
            ))}
          </div>
          <details key={project.slug} className="project-more">
            <summary className="project-more-toggle">See more</summary>
            <ul className="project-detail-list">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </details>
        </div>
      </article>
    </>
  );
}
