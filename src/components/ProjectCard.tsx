import type { Project } from '../data/projects';
import { ProjectMedia } from './ProjectMedia';
import { TagList } from './TagList';

export function ProjectCard({
  project,
  href,
}: {
  project: Project;
  href: string;
}) {
  const cover = project.images[0];
  const headingId = 'project-title-' + project.slug;

  return (
    <article className="project-card" aria-labelledby={headingId}>
      {cover && (
        <div className="media-frame">
          <ProjectMedia image={cover} />
        </div>
      )}
      <div className="project-card-content">
        <h3 className="project-card-heading" id={headingId}>
          <a className="project-card-link" href={href}>
            {project.name}
            <span aria-hidden="true">→</span>
          </a>
        </h3>
        <p className="type-meta project-meta">
          {project.role} <span aria-hidden="true">·</span> {project.status}
        </p>
        <p className="project-card-summary">{project.summary}</p>
        <TagList items={project.stack} />
      </div>
    </article>
  );
}
