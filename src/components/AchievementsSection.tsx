import { useState, type KeyboardEvent } from 'react';
import type {
  AchievementItem,
  AchievementsSectionData,
  AchievementsTabKey,
} from '../data/portfolioData';

interface AchievementsSectionProps {
  achievements: AchievementsSectionData;
}

const TAB_ORDER: AchievementsTabKey[] = ['achievements', 'certifications'];

interface AchievementCardProps {
  item: AchievementItem;
  previousLabel: string;
  nextLabel: string;
}

function AchievementCard({
  item,
  previousLabel,
  nextLabel,
}: AchievementCardProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const imageCount = item.images.length;
  const currentImage =
    imageCount > 0 ? item.images[imageIndex % imageCount] : null;
  const hasCarousel = imageCount > 1;
  const hasLocation = Boolean(item.location?.trim());
  const hasTags = item.tags.length > 0;

  const handlePrev = () => {
    setImageIndex((prev) => (prev - 1 + imageCount) % imageCount);
  };

  const handleNext = () => {
    setImageIndex((prev) => (prev + 1) % imageCount);
  };

  return (
    <article className="achievement-card" data-achievement-id={item.id}>
      {currentImage && (
        <div className="achievement-media">
          <img
            src={currentImage.src}
            alt={currentImage.alt}
            className="achievement-media-img"
            loading="lazy"
            decoding="async"
          />

          {hasCarousel && (
            <>
              <button
                type="button"
                className="achievement-carousel-btn achievement-carousel-prev"
                onClick={handlePrev}
                aria-label={`${previousLabel} — ${item.title}`}
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                className="achievement-carousel-btn achievement-carousel-next"
                onClick={handleNext}
                aria-label={`${nextLabel} — ${item.title}`}
              >
                <span aria-hidden="true">→</span>
              </button>
              <span className="achievement-carousel-counter" aria-live="polite">
                {(imageIndex % imageCount) + 1} / {imageCount}
              </span>
            </>
          )}
        </div>
      )}

      <div className="achievement-content">
        {item.badge.trim() && (
          <span className="achievement-badge">{item.badge}</span>
        )}

        <div className="achievement-headings">
          <h3 className="achievement-title">{item.title}</h3>
          {item.subtitle.trim() && (
            <p className="achievement-subtitle">{item.subtitle}</p>
          )}
        </div>

        <div className="achievement-meta">
          <span className="achievement-date">{item.date}</span>
          {hasLocation && (
            <>
              <span className="achievement-meta-sep" aria-hidden="true">
                ·
              </span>
              <span className="achievement-location">{item.location}</span>
            </>
          )}
        </div>

        <p className="achievement-description">{item.description}</p>

        {hasTags && (
          <ul className="achievement-tags">
            {item.tags.map((tag) => (
              <li key={tag} className="achievement-tag">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export function AchievementsSection({
  achievements,
}: AchievementsSectionProps) {
  const availableTabs = TAB_ORDER.filter((key) => achievements[key].length > 0);
  const [selectedTab, setSelectedTab] = useState<AchievementsTabKey>(
    () => availableTabs[0] ?? 'achievements'
  );

  if (availableTabs.length === 0) {
    return null;
  }

  const activeTab: AchievementsTabKey = availableTabs.includes(selectedTab)
    ? selectedTab
    : availableTabs[0];

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % availableTabs.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + availableTabs.length) % availableTabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = availableTabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextKey = availableTabs[nextIndex];
      setSelectedTab(nextKey);
      document.getElementById(`achievements-tab-${nextKey}`)?.focus();
    }
  };

  return (
    <section
      id={achievements.id}
      className="achievements-section"
      data-section="achievements"
      aria-labelledby="achievements-heading"
    >
      <div className="achievements-inner">
        <header className="section-header-centered">
          <p className="section-eyebrow">{achievements.eyebrow}</p>
          <h2 id="achievements-heading" className="section-heading">
            {achievements.heading}
          </h2>
        </header>

        <div
          className="section-tablist"
          role="tablist"
          aria-label={achievements.tabListAriaLabel}
        >
          {availableTabs.map((tabKey, index) => {
            const isSelected = tabKey === activeTab;
            return (
              <button
                key={tabKey}
                id={`achievements-tab-${tabKey}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`achievements-panel-${tabKey}`}
                tabIndex={isSelected ? 0 : -1}
                className={`section-tab-btn${isSelected ? ' is-active' : ''}`}
                onClick={() => setSelectedTab(tabKey)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                {achievements.tabs[tabKey]}
              </button>
            );
          })}
        </div>

        {activeTab === 'achievements' && (
          <div
            id="achievements-panel-achievements"
            role="tabpanel"
            aria-labelledby="achievements-tab-achievements"
            className="achievements-list"
          >
            {achievements.achievements.map((item) => (
              <AchievementCard
                key={item.id}
                item={item}
                previousLabel={achievements.labels.previousImage}
                nextLabel={achievements.labels.nextImage}
              />
            ))}
          </div>
        )}

        {activeTab === 'certifications' && (
          <div
            id="achievements-panel-certifications"
            role="tabpanel"
            aria-labelledby="achievements-tab-certifications"
            className="certifications-grid"
          >
            {achievements.certifications.map((cert) => {
              const hasVerifyUrl = Boolean(cert.verifyUrl?.trim());
              return (
                <article
                  key={cert.id}
                  className="certification-card"
                  data-certification-id={cert.id}
                >
                  <div className="certification-preview">
                    <img
                      src={cert.imageUrl}
                      alt={cert.imageAlt}
                      className="certification-preview-img"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="certification-body">
                    <h3 className="certification-title">{cert.title}</h3>
                    <p className="certification-issuer">{cert.issuer}</p>

                    {hasVerifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="certification-verify-link"
                      >
                        <span>{achievements.labels.verifyCertificate}</span>
                        <span
                          className="certification-verify-arrow"
                          aria-hidden="true"
                        >
                          →
                        </span>
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
