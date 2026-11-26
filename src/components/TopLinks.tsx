import { openSection } from '../features/navigation';
const paths = {
  github:
    'M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.09.66-.22.66-.49 0-.24-.01-1.03-.01-1.87-2.78.62-3.37-1.21-3.37-1.21-.46-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .08 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.15-4.55-5.1 0-1.13.39-2.05 1.03-2.78-.1-.26-.45-1.31.1-2.74 0 0 .84-.28 2.75 1.06A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.34 2.75-1.06 2.75-1.06.55 1.43.2 2.48.1 2.74.64.73 1.03 1.65 1.03 2.78 0 3.96-2.33 4.84-4.56 5.09.36.32.68.95.68 1.92 0 1.39-.01 2.5-.01 2.84 0 .27.17.59.67.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z',
  linkedin:
    'M6.94 8.5H3.56V20h3.38V8.5Zm.22-3.55C7.15 3.86 6.33 3 5.25 3S3.34 3.86 3.34 4.95c0 1.08.82 1.95 1.9 1.95 1.08 0 1.92-.87 1.92-1.95ZM20.66 12.95c0-3.02-1.61-4.43-3.76-4.43-1.73 0-2.5.96-2.93 1.63V8.5h-3.38c.04 1.09 0 11.5 0 11.5h3.38v-6.42c0-.34.02-.68.13-.92.27-.68.88-1.38 1.91-1.38 1.35 0 1.89 1.04 1.89 2.56V20H21v-7.05Z',
  email:
    'M3 5.5h18a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1Zm0 2.08V18h18V7.58l-8.39 6.38a1 1 0 0 1-1.22 0L3 7.58Zm16.35-1.08H4.65L12 12.1l7.35-5.6Z',
  resume:
    'M6 2h8.5L20 7.5V21a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm8 1.5V8h4.5L14 3.5ZM8 11h8v1.5H8V11Zm0 3.5h8V16H8v-1.5Zm0 3.5h5V19.5H8V18Z',
};
function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <span className="top-link-icon">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={paths[name]} fill="currentColor" />
      </svg>
    </span>
  );
}
const links = [
  { label: 'GitHub', href: 'https://github.com/Manuith', icon: 'github' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/manith-chhun-14bba4258/',
    icon: 'linkedin',
  },
  { label: 'Email', href: 'mailto:chhunsmanith@gmail.com', icon: 'email' },
] as const;
export function TopLinks() {
  return (
    <nav className="top-links" aria-label="Profile links">
      {links.map((link) => (
        <a
          key={link.label}
          className="top-link"
          href={link.href}
          target={link.icon === 'email' ? undefined : '_blank'}
          rel={link.icon === 'email' ? undefined : 'noreferrer'}
          aria-label={link.label}
          title={link.label}
        >
          <Icon name={link.icon} />
          <span className="top-link-label">{link.label}</span>
        </a>
      ))}
      <button
        type="button"
        className="top-link"
        onClick={(event) => {
          event.currentTarget.focus();
          openSection('resume');
        }}
        aria-label="Resume/CV"
        title="Resume/CV"
        aria-haspopup="dialog"
      >
        <Icon name="resume" />
        <span className="top-link-label">Resume/CV</span>
      </button>
    </nav>
  );
}
