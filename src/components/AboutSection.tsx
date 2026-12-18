import type { AboutSectionData } from '../data/portfolioData';

interface AboutSectionProps {
  about: AboutSectionData;
}

export function AboutSection({ about }: AboutSectionProps) {
  const hasHighlights = Boolean(about.highlights && about.highlights.length > 0);

  return (
    <section
      id={about.id}
      className="about-section"
      data-section="about"
      aria-labelledby="about-heading"
    >
      <div className="about-inner">
        <h2 id="about-heading" className="section-heading">
          {about.heading}
        </h2>

        <div className="about-bio">
          {about.paragraphs.map((paragraph, index) => (
            <p key={index} className="about-paragraph">
              {paragraph}
            </p>
          ))}
        </div>

        {hasHighlights && (
          <div className="about-highlights">
            {about.highlightsHeading && (
              <h3 className="about-highlights-heading">
                {about.highlightsHeading}
              </h3>
            )}
            <ul className="about-highlights-list">
              {about.highlights!.map((item) => (
                <li key={item} className="about-highlight-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
