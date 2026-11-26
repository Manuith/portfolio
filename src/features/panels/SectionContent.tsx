import type { NodeId } from '../../data/map';
import { SkillIcon } from '../../components/SkillIcon';
import { assetUrl } from '../navigation';
const skills = [
  {
    title: 'Programming',
    meta: 'Core Languages',
    items: [
      ['Python', 'python'],
      ['C++', 'cpp'],
      ['C#', 'csharp'],
      ['Matlab', 'matlab'],
      ['JavaScript', 'javascript'],
      ['Html/CSS', 'htmlcss'],
      ['Git', 'git'],
    ],
  },
  {
    title: 'Frameworks & Tools',
    meta: 'Build Stack',
    items: [
      ['Node.js', 'node'],
      ['React', 'react'],
      ['APIs', 'api'],
      ['Unity', 'unity'],
      ['AI', 'ai'],
    ],
  },
  {
    title: 'Electrical',
    meta: 'Engineering Foundations',
    items: [
      ['Circuit Analysis', 'circuit'],
      ['Ac Circuits', 'ac'],
      ['Op-Amps', 'opamp'],
      ['Digital Logic', 'digital'],
      ['KCL/KVL', 'kcl'],
      ['Phasors', 'phasor'],
      ['Arduino', 'arduino'],
      ['LTSpice', 'ltspice'],
      ['Altium', 'altium'],
      ['KiCad', 'kicad'],
    ],
  },
  {
    title: 'Data & Automation',
    meta: 'Engineering Workflow',
    items: [
      ['CSV Processing', 'csv'],
      ['Excel', 'excel'],
      ['Data Logging', 'log'],
      ['Calculations', 'calc'],
      ['Plotting', 'plot'],
      ['Automation', 'automation'],
    ],
  },
] as const;
export function SectionContent({
  section,
}: {
  section: Exclude<NodeId, 'projects'>;
}) {
  if (section === 'root')
    return (
      <p className="panel-body">
        I'm an Electrical Engineering student with a background in computer
        science. I've worked on a Unity/C# project, and I'm currently building
        projects with Arduino and electronic circuits. I'm interested in
        power/energy systems and automation. Recently, I've also become
        interested in embedded systems and electronics. I enjoy building things
        that combine hardware and software, and I like understanding how real
        systems work through hands-on projects.
      </p>
    );
  if (section === 'home')
    return (
      <p className="panel-body">
        Hi, welcome to my portfolio website. Use the nodes to navigate through
        areas of my work and background. Scroll or pinch to zoom, drag to pan,
        and select a node to explore. You can also use Tab and Enter to
        navigate.
      </p>
    );
  if (section === 'about')
    return (
      <div className="education-timeline">
        {[
          {
            period: '2025 – Present',
            school: 'Concordia University',
            degree: 'Electrical Engineering (Co-op)',
          },
          {
            period: '2023 – 2025',
            school: 'Collège Lionel-Groulx',
            degree: 'DEC in Computer Science and Mathematics',
          },
        ].map((item) => (
          <div className="education-item" key={item.school}>
            <span className="education-dot" aria-hidden="true" />
            <div className="education-content">
              <p className="education-period">{item.period}</p>
              <h3 className="education-school">{item.school}</h3>
              <p className="education-degree">{item.degree}</p>
            </div>
          </div>
        ))}
      </div>
    );
  if (section === 'work')
    return (
      <div className="education-timeline">
        <div className="education-item">
          <span className="education-dot" aria-hidden="true" />
          <div className="education-content">
            <p className="education-period">2022 – 2023</p>
            <h3 className="education-school">Sales Associate — Ecko Unltd</h3>
            <p className="education-degree">Rosemere, QC</p>
            <p className="education-note">
              Delivered customer service and sales support in a fast-paced
              retail environment while building communication, teamwork, and
              problem-solving skills.
            </p>
          </div>
        </div>
      </div>
    );
  if (section === 'skills')
    return (
      <div className="skills-showcase">
        <p className="skills-intro panel-body">
          Programming, tooling, and electrical foundations that support my work
          across engineering analysis, automation, simulation, and
          hardware-software integration.
        </p>
        <div className="skills-grid">
          {skills.map((group) => (
            <section className="skills-card" key={group.title}>
              <div className="skills-card-header">
                <h3 className="skills-card-title">{group.title}</h3>
                <span className="skills-card-meta">{group.meta}</span>
              </div>
              <div className="skills-chip-row">
                {group.items.map(([label, icon]) => (
                  <span className="skills-chip" key={label}>
                    <SkillIcon name={icon} />
                    <span className="skills-chip-label">{label}</span>
                  </span>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    );
  if (section === 'resume')
    return (
      <div className="resume-links">
        {(
          [
            ['English', 'EN'],
            ['French', 'FR'],
          ] as const
        ).map(([language, code]) => (
          <a
            className="project-card"
            href={assetUrl(
              'assets/documents/Manith_Chhun_resume' + code + '.pdf',
            )}
            target="_blank"
            rel="noreferrer"
            key={code}
          >
            <h3 className="project-card-title">{language} Resume</h3>
            <p className="project-card-desc">
              Download the {language.toLowerCase()} version of my resume.
            </p>
          </a>
        ))}
      </div>
    );
  return (
    <div>
      {[
        {
          label: 'Email',
          text: 'chhunsmanith@gmail.com',
          href: 'mailto:chhunsmanith@gmail.com',
        },
        {
          label: 'GitHub',
          text: 'github.com/Manuith',
          href: 'https://github.com/Manuith',
        },
        {
          label: 'LinkedIn',
          text: 'linkedin.com/in/manith-chhun-14bba4258',
          href: 'https://www.linkedin.com/in/manith-chhun-14bba4258/',
        },
      ].map((link) => (
        <a
          className="project-card contact-card"
          href={link.href}
          key={link.label}
        >
          <h3 className="project-card-title">{link.label}</h3>
          <p className="project-card-desc">{link.text}</p>
        </a>
      ))}
      <p className="panel-body contact-note">
        Best way to reach me is by email, and you can also browse my work and
        background from the links above.
      </p>
    </div>
  );
}
