import type { NavigationData, SiteMeta } from '../data/portfolioData';
import type { ThemeMode } from '../App';

interface HeaderProps {
  siteMeta: SiteMeta;
  navigation: NavigationData;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({
  siteMeta,
  navigation,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const isLight = theme === 'light';
  const resumeUrl = siteMeta.resumeUrl?.trim();

  return (
    <header className="site-header" data-section="header">
      <div className="header-inner">
        <a href={navigation.brandHref} className="header-brand">
          {siteMeta.fullName}
        </a>

        <nav className="primary-nav" aria-label={navigation.ariaLabel}>
          <ul className="nav-list">
            {navigation.links.map((link) => (
              <li key={link.href} className="nav-item">
                <a href={link.href} className="nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          {resumeUrl && (
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="header-resume-link"
            >
              {navigation.resumeLabel}
            </a>
          )}
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-pressed={isLight}
            aria-label={
              isLight ? 'Switch to dark mode' : 'Switch to light mode'
            }
            title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {isLight ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            )}
          </button>
          <a href={navigation.cta.href} className="header-cta-link">
            {navigation.cta.label}
          </a>
        </div>
      </div>
    </header>
  );
}
