import { sections } from '../sections';

export function SiteHeader({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((word) => word.charAt(0))
    .join('');

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <a className="site-brand" href={import.meta.env.BASE_URL}>
          <span className="site-brand-mark" aria-hidden="true">
            {initials}
          </span>
          {name}
        </a>
        <nav aria-label="Main navigation">
          <ul className="site-nav">
            {Object.values(sections).map(({ id, navLabel }) => (
              <li key={id}>
                <a href={'#' + id}>{navLabel}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
