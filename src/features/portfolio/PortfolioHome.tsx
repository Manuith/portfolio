import { assetUrl } from '../../assetUrl';
import { Icon } from '../../components/Icon';
import { PageSection } from '../../components/PageSection';
import { ProjectCard } from '../../components/ProjectCard';
import { TagList } from '../../components/TagList';
import { Timeline } from '../../components/Timeline';
import {
  education,
  experience,
  profile,
  skillGroups,
} from '../../data/profile';
import { projects } from '../../data/projects';
import { sections } from '../../sections';
import { projectHref } from '../projects/projectHref';

export function PortfolioHome() {
  return (
    <div className="container">
      <section className="intro" aria-labelledby="portfolio-title">
        <h1 className="intro-name" id="portfolio-title">
          {profile.name}
        </h1>
        <div className="intro-content">
          <p>{profile.introduction}</p>
          <div className="link-group">
            <a
              className="link-button link-button-primary"
              href={'#' + sections.projects.id}
            >
              View projects <span aria-hidden="true">↓</span>
            </a>
            <a className="link-button" href="#resume">
              <Icon name="document" />
              Résumé
            </a>
          </div>
        </div>
      </section>

      <PageSection section={sections.projects}>
        {projects.length > 0 ? (
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                href={projectHref(project.slug)}
              />
            ))}
          </div>
        ) : (
          <p>No projects are listed yet.</p>
        )}
      </PageSection>

      <PageSection section={sections.background}>
        <div className="background-grid">
          <div>
            <h3 className="group-heading">Education</h3>
            <Timeline entries={education} />
          </div>
          <div>
            <h3 className="group-heading">Experience</h3>
            <Timeline entries={experience} />
          </div>
        </div>
      </PageSection>

      <PageSection section={sections.skills}>
        <div className="skill-grid">
          {skillGroups.map(({ name, skills }) => (
            <div className="skill-group" key={name}>
              <h3 className="group-heading">{name}</h3>
              <TagList items={skills} />
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection section={sections.contact}>
        <div className="contact-grid">
          <div>
            <h3 className="group-heading">Find me</h3>
            <div className="link-group">
              {profile.contact.map(({ label, href, icon }) => (
                <a className="link-button" key={href} href={href}>
                  <Icon name={icon} />
                  {label}
                </a>
              ))}
            </div>
          </div>
          <div id="resume" tabIndex={-1} className="resume">
            <h3 className="group-heading">Résumé</h3>
            <div className="link-group">
              {profile.resumes.map(({ label, path }) => (
                <a
                  className="link-button"
                  key={path}
                  href={assetUrl(path)}
                  aria-label={label + ' résumé'}
                >
                  <Icon name="document" />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </PageSection>
    </div>
  );
}
