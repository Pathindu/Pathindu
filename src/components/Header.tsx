import type { NavigationData, SiteMeta } from '../data/portfolioData';

interface HeaderProps {
  siteMeta: SiteMeta;
  navigation: NavigationData;
}

export function Header({ siteMeta, navigation }: HeaderProps) {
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
          <a
            href={siteMeta.resumeUrl}
            download={siteMeta.resumeFileName}
            className="header-resume-link"
          >
            {navigation.resumeLabel}
          </a>
          <a href={navigation.cta.href} className="header-cta-link">
            {navigation.cta.label}
          </a>
        </div>
      </div>
    </header>
  );
}
