import type { ReactNode } from 'react';
const glyphs: Record<string, ReactNode> = {
  python: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        className="python-blue"
        d="M12 2c-4 0-4.8 1.7-4.8 1.7v3.8H12v1.1H5.3S2 8.2 2 13.4c0 5.1 2.9 4.9 2.9 4.9h1.7v-2.4s-.1-2.9 2.8-2.9h4.8s2.7 0 2.7-2.6V4.7S17.4 2 12 2Z"
      />
      <path
        className="python-yellow"
        d="M12 22c4 0 4.8-1.7 4.8-1.7v-3.8H12v-1.1h6.7s3.3.4 3.3-4.8c0-5.1-2.9-4.9-2.9-4.9h-1.7v2.4s.1 2.9-2.8 2.9H9.8s-2.7 0-2.7 2.6v5.7S6.6 22 12 22Z"
      />
      <circle cx="9" cy="5" r="1" />
      <circle cx="15" cy="19" r="1" />
    </svg>
  ),
  excel: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5.5 12 4v16L4 18.5v-13Z" />
      <path d="M12 6h8v12h-8" />
      <path d="M15 9h3M15 12h3M15 15h3" />
      <path d="m6.5 9 3 6M9.5 9l-3 6" />
    </svg>
  ),
  api: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 8 4 12l4 4M16 8l4 4-4 4M14 5l-4 14" />
    </svg>
  ),
  ltspice: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13 2 5 13h6l-1 9 9-13h-6l1-7Z" />
    </svg>
  ),
  altium: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle className="altium-gold" cx="12" cy="12" r="8" />
      <path
        className="altium-dark"
        d="M7 15.5 11.2 6h2L17 15.5h-2.2l-.8-2H10.2l-.8 2H7Zm3.8-3.7h2.6L12.1 8.4l-1.3 3.4Z"
      />
    </svg>
  ),
  kicad: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path className="kicad-blue" d="M6 6h12v12H6z" />
      <path
        className="kicad-gold"
        d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"
      />
      <circle className="kicad-white" cx="12" cy="12" r="2.4" />
    </svg>
  ),
  ai: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4v16M4 12h16M7 7l10 10M17 7 7 17" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  circuit: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h4M16 12h4M8 12a4 4 0 0 1 8 0 4 4 0 0 1-8 0Z" />
      <path d="M12 4v4M12 16v4" />
    </svg>
  ),
  ac: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 12c2.5-6 5.5-6 8 0s5.5 6 10 0" />
    </svg>
  ),
  opamp: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 5v14l12-7L6 5Z" />
      <path d="M3 9h3M3 15h3M18 12h3M7.5 9h2M7.5 15h2M8.5 14v2" />
    </svg>
  ),
  digital: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h5v10H4zM15 7h5v10h-5zM9 12h6" />
      <path d="M6.5 10v4M17.5 10v4" />
    </svg>
  ),
  kcl: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v6M12 15v6M3 12h6M15 12h6" />
    </svg>
  ),
  phasor: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 18h14M6 18 17 7" />
      <path d="M13 7h4v4" />
      <path d="M8 18a7 7 0 0 1 2-5" />
    </svg>
  ),
  csv: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 3h9l3 3v15H6V3Z" />
      <path d="M14 3v4h4M8 11h8M8 15h8M8 19h5" />
    </svg>
  ),
  log: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 5h14v14H5z" />
      <path d="M8 9h8M8 12h8M8 15h5" />
    </svg>
  ),
  calc: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 3h12v18H6z" />
      <path d="M8 6h8v3H8zM8 12h2M12 12h2M16 12h0M8 15h2M12 15h2M16 15h0M8 18h6" />
    </svg>
  ),
  plot: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 19h16M5 17l4-5 4 3 6-8" />
      <circle cx="9" cy="12" r="1.4" />
      <circle cx="13" cy="15" r="1.4" />
      <circle cx="19" cy="7" r="1.4" />
    </svg>
  ),
  automation: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z" />
      <path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1" />
    </svg>
  ),
};
const devicons: Record<string, string> = {
  cpp: 'devicon-cplusplus-plain colored',
  csharp: 'devicon-csharp-plain colored',
  javascript: 'devicon-javascript-plain colored',
  git: 'devicon-git-plain colored',
  node: 'devicon-nodejs-plain colored',
  react: 'devicon-react-original colored',
  unity: 'devicon-unity-plain',
  arduino: 'devicon-arduino-plain colored',
  matlab: 'devicon-matlab-plain colored',
};
export function SkillIcon({ name }: { name: string }) {
  const custom = !devicons[name] && name !== 'htmlcss' && name !== 'python';
  return (
    <span
      className={
        'skills-chip-icon skills-chip-icon--' +
        name +
        (custom ? ' skills-chip-icon--custom' : '') +
        (name === 'htmlcss' ? ' skills-chip-icon--stack' : '') +
        (['altium', 'kicad'].includes(name) ? ' skills-chip-icon--brand' : '')
      }
      aria-hidden="true"
    >
      {name === 'htmlcss' ? (
        <>
          <i className="devicon-html5-plain colored" />
          <i className="devicon-css3-plain colored" />
        </>
      ) : devicons[name] ? (
        <i className={devicons[name]} />
      ) : (
        (glyphs[name] ?? <span>{name.slice(0, 3).toUpperCase()}</span>)
      )}
    </span>
  );
}
