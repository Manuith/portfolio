import { TagList } from '../../components/TagList';
import type { Project } from '../../data/projects';
import { sections } from '../../sections';
import { Gallery } from './Gallery';

export function ProjectDetails({ project }: { project: Project }) {
  return (
    <article
      className="container project-detail"
      aria-labelledby="project-title"
    >
      <a className="back-link" href={'#' + sections.projects.id}>
        <span aria-hidden="true">←</span> All projects
      </a>

      <header className="project-detail-header">
        <p className="type-meta project-meta">
          {project.role} <span aria-hidden="true">·</span> {project.status}
        </p>
        <h1 id="project-title">{project.name}</h1>
        <p className="project-detail-summary">{project.summary}</p>
      </header>

      <div className="project-detail-grid">
        {project.images.length > 0 && (
          <Gallery images={project.images} projectName={project.name} />
        )}
        <div className="project-detail-notes">
          {project.highlights.length > 0 && (
            <section aria-labelledby="highlights-heading">
              <h2 className="group-heading" id="highlights-heading">
                Project highlights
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
                Tools &amp; methods
              </h2>
              <TagList items={project.stack} />
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
