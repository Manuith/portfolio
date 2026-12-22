import { useId } from 'react';
import { Modal } from '../../components/Modal';
import { ProjectMetadata } from '../../components/ProjectMetadata';
import { TagList } from '../../components/TagList';
import type { Project } from '../../data/projects';
import { useCopy } from '../../language';
import { sections } from '../../sections';
import { Gallery } from './Gallery';

export function ProjectDetails({
  project,
  onClose,
}: {
  project: Project;
  onClose?: (() => void) | undefined;
}) {
  const copy = useCopy();
  const titleId = useId();
  const Heading = onClose ? 'h2' : 'h1';
  const summary = <p className="project-detail-summary">{project.summary}</p>;
  const detail = (
    <article className="container project-detail" aria-labelledby={titleId}>
      {!onClose && (
        <a className="back-link" href={'#' + sections.projects.id}>
          <span aria-hidden="true">←</span> {copy.allProjects}
        </a>
      )}

      <header className="project-detail-header">
        <Heading id={titleId} className="project-detail-title">
          {project.name}
        </Heading>
        {onClose && (
          <button
            className="icon-button"
            type="button"
            aria-label={copy.closeProject}
            onClick={onClose}
          >
            <span aria-hidden="true">×</span>
          </button>
        )}
        <ProjectMetadata project={project} />
        {!onClose && summary}
      </header>

      <div className="project-detail-grid">
        {project.images.length > 0 && (
          <Gallery images={project.images} projectName={project.name} />
        )}
        <div className="project-detail-notes">
          {onClose && summary}
          {project.highlights.length > 0 && (
            <section aria-labelledby="highlights-heading">
              <h2 className="group-heading" id="highlights-heading">
                {copy.highlights}
              </h2>
              <ul className="project-highlights">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </section>
          )}
          {project.stack.length > 0 && (
            <section aria-labelledby="stack-heading">
              <h2 className="group-heading" id="stack-heading">
                {copy.tools}
              </h2>
              <TagList items={project.stack} />
            </section>
          )}
        </div>
      </div>
    </article>
  );

  return onClose ? (
    <Modal className="project-dialog" labelledBy={titleId} onClose={onClose}>
      {detail}
    </Modal>
  ) : (
    detail
  );
}
