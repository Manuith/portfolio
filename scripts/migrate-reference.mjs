import { readFile, writeFile } from 'node:fs/promises';

const snapshot = JSON.parse(
  await readFile('docs/research/legacy-portfolio-content.json', 'utf8'),
);
const projects = snapshot.projects.map((project) => {
  const view = project.variants?.[0] ?? project;
  return {
    slug: project.slug,
    name: project.name,
    role: view.role,
    status: project.status,
    stack: project.stack,
    version: project.variants ? view.name : null,
    summary: view.summary,
    highlights: view.highlights,
    images: view.images,
  };
});

const types = `// Migrated from the original portfolio. Prototype V2 authoring prompts are excluded.
export interface ProjectImage { label: string; note: string; src: string; fitClass: string; }
export interface Project {
  slug: string; name: string; role: string; status: string; stack: readonly string[];
  version: string | null; summary: string; highlights: readonly string[]; images: readonly ProjectImage[];
}
export const projects: readonly Project[] = `;
await writeFile(
  'src/data/projects.ts',
  types + JSON.stringify(projects, null, 2) + ';\n',
);
const css = (await readFile('docs/research/original-site/styles.css', 'utf8'))
  .replaceAll("'JetBrains Mono'", "'JetBrains Mono Variable'")
  .replaceAll("'Space Grotesk'", "'Space Grotesk Variable'");
await writeFile('src/styles.css', css);

const sourceScript = await readFile(
  'docs/research/original-site/script.js',
  'utf8',
);
const glyphs = [
  ...sourceScript.matchAll(/^\s+(\w+): `(<svg[^`]+<\/svg>)`,?$/gm),
].map(
  (match) =>
    `${JSON.stringify(match[1])}: (${match[2].replaceAll('class=', 'className=')})`,
);
const devicons = sourceScript.match(
  /const DEVICON_SKILL_ICONS = (\{[\s\S]*?\n\s*\});/,
)[1];
await writeFile(
  'src/components/SkillIcon.tsx',
  `import type { ReactNode } from 'react';
const glyphs: Record<string, ReactNode> = {${glyphs.join(',\n')}};
const devicons: Record<string, string> = ${devicons};
export function SkillIcon({ name }: { name: string }) {
  const custom = !devicons[name] && name !== 'htmlcss' && name !== 'python';
  return <span className={'skills-chip-icon skills-chip-icon--' + name + (custom ? ' skills-chip-icon--custom' : '') + (name === 'htmlcss' ? ' skills-chip-icon--stack' : '') + (['altium','kicad'].includes(name) ? ' skills-chip-icon--brand' : '')} aria-hidden="true">
    {name === 'htmlcss' ? <><i className="devicon-html5-plain colored"/><i className="devicon-css3-plain colored"/></> : devicons[name] ? <i className={devicons[name]}/> : glyphs[name] ?? <span>{name.slice(0,3).toUpperCase()}</span>}
  </span>;
}
`,
);
