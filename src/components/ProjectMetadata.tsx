import type { Project } from '../data/projects';

import { useCopy } from '../language';

export function ProjectMetadata({
  project,
}: {
  project: Pick<Project, 'status' | 'timeline'>;
}) {
  const copy = useCopy();
  if (!project.status && !project.timeline) return null;

  return (
    <div className="project-meta">
      {project.status && (
        <p className="type-meta project-status" data-status={project.status}>
          {project.status === 'In Progress' ? copy.inProgress : copy.completed}
        </p>
      )}
      {project.timeline && <p className="project-period">{project.timeline}</p>}
    </div>
  );
}
