import { useId } from 'react';
import type { Project } from '../data/projects';
import { ProjectMedia } from './ProjectMedia';
import { ProjectMetadata } from './ProjectMetadata';
import { TagList } from './TagList';

export function ProjectCard({
  project,
  href,
  duplicate = false,
}: {
  project: Project;
  href: string;
  duplicate?: boolean;
}) {
  const cover = project.images[0];
  const headingId = useId();

  return (
    <article
      className="project-card"
      aria-labelledby={headingId}
      aria-hidden={duplicate || undefined}
      data-duplicate={duplicate || undefined}
    >
      {cover && (
        <div className="media-frame">
          <ProjectMedia image={cover} />
        </div>
      )}
      <div className="project-card-content">
        <h3 className="project-card-heading" id={headingId}>
          <a
            className="project-card-link"
            href={href}
            tabIndex={duplicate ? -1 : undefined}
          >
            {project.name}
            <span aria-hidden="true">→</span>
          </a>
        </h3>
        <ProjectMetadata project={project} />
        <p className="project-card-summary">{project.summary}</p>
        <TagList items={project.stack} />
      </div>
    </article>
  );
}
