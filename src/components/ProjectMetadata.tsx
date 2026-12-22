import type { Project } from '../data/projects';

export function ProjectMetadata({
  project,
}: {
  project: Pick<Project, 'status' | 'timeline'>;
}) {
  return (
    <div className="project-meta">
      <p className="type-meta project-status" data-status={project.status}>
        {project.status}
      </p>
      <p className="project-period">{project.timeline}</p>
    </div>
  );
}
