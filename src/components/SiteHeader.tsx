import { useCopy, useLanguage, type Language } from '../language';
import { sections } from '../sections';

export function SiteHeader({
  name,
  onLanguageChange,
}: {
  name: string;
  onLanguageChange: (language: Language) => void;
}) {
  const copy = useCopy();
  const next = useLanguage() === 'en' ? 'fr' : 'en';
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
        <nav aria-label={copy.navigation}>
          <ul className="site-nav">
            {Object.values(sections).map(({ id }) => (
              <li key={id}>
                <a href={'#' + id}>{copy[id]}</a>
              </li>
            ))}
            <li>
              <button
                type="button"
                className="link-button language-switch"
                lang={next === 'fr' ? 'fr-CA' : 'en'}
                onClick={() => onLanguageChange(next)}
              >
                {next === 'fr' ? 'Français' : 'English'}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
