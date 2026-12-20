import type { HeroData, SiteMeta } from '../data/portfolioData';

interface HeroSectionProps {
  siteMeta: SiteMeta;
  hero: HeroData;
}

export function HeroSection({ siteMeta, hero }: HeroSectionProps) {
  const hasPortrait = Boolean(hero.portraitUrl?.trim());
  const resumeUrl = siteMeta.resumeUrl?.trim();

  return (
    <section
      id={hero.id}
      className="hero-section"
      data-section="hero"
      aria-labelledby="hero-heading"
    >
      <div className="hero-inner">
        <div className="hero-content">
          <h1 id="hero-heading" className="hero-name">
            {siteMeta.fullName}
          </h1>
          <p className="hero-role">{siteMeta.role}</p>
          <p className="hero-value-proposition">{hero.valueProposition}</p>

          <div className="hero-actions">
            <a href={hero.primaryCta.href} className="hero-primary-cta">
              {hero.primaryCta.label}
            </a>
            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-resume-link"
              >
                {hero.resumeCtaLabel}
              </a>
            )}
          </div>
        </div>

        {hasPortrait && (
          <div className="hero-portrait-frame">
            <img
              src={hero.portraitUrl}
              alt={hero.portraitAlt ?? siteMeta.fullName}
              className="hero-portrait-img"
              width={400}
              height={480}
              decoding="async"
            />
          </div>
        )}
      </div>
    </section>
  );
}
