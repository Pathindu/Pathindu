import { useState } from 'react';
import type { AboutSectionData } from '../data/portfolioData';

interface AboutSectionProps {
  about: AboutSectionData;
}

const FALLBACK_REFERENCE_IMAGE = '/reference-placeholder.svg';

export function AboutSection({ about }: AboutSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const hasHighlights = Boolean(about.highlights && about.highlights.length > 0);
  const hasReferences = Boolean(about.references && about.references.length > 0);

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

        {hasReferences && (
          <div className="about-references">
            {about.referencesHeading && (
              <h3 className="about-references-heading">
                {about.referencesHeading}
              </h3>
            )}
            <ul className="about-references-list">
              {about.references!.map((ref) => {
                const trimmedImage = ref.imageUrl?.trim() ?? '';
                const trimmedDescription = ref.description?.trim() ?? '';
                const hasDetails = Boolean(trimmedImage || trimmedDescription);
                const bgImageSrc =
                  trimmedImage && !failedImages[ref.label]
                    ? trimmedImage
                    : FALLBACK_REFERENCE_IMAGE;

                return (
                  <li
                    key={ref.label}
                    className={`about-reference-item${
                      hasDetails ? ' has-details' : ''
                    }`}
                  >
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="about-reference-link"
                      aria-label={`${ref.label} — ${ref.fullName} (opens in new tab)`}
                    >
                      {hasDetails && (
                        <span className="about-reference-bg" aria-hidden="true">
                          <img
                            src={bgImageSrc}
                            alt=""
                            className="about-reference-bg-img"
                            loading="lazy"
                            onError={() => {
                              if (!failedImages[ref.label]) {
                                setFailedImages((prev) => ({
                                  ...prev,
                                  [ref.label]: true,
                                }));
                              }
                            }}
                          />
                        </span>
                      )}

                      <span className="about-reference-header">
                        <span className="about-reference-text">
                          <span className="about-reference-label">
                            {ref.label}
                          </span>
                          <span className="about-reference-fullname">
                            {ref.fullName}
                          </span>
                        </span>
                        <span
                          className="about-reference-arrow"
                          aria-hidden="true"
                        >
                          ↗
                        </span>
                      </span>

                      {hasDetails && (
                        <span className="about-reference-details">
                          <span className="about-reference-details-inner">
                            <span className="about-reference-content">
                              {trimmedDescription && (
                                <span className="about-reference-description">
                                  {trimmedDescription}
                                </span>
                              )}
                            </span>
                          </span>
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
