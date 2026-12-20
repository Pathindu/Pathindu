import { useState, type KeyboardEvent } from 'react';
import type {
  JourneySectionData,
  JourneyTabKey,
  TimelineEntry,
} from '../data/portfolioData';

interface JourneySectionProps {
  journey: JourneySectionData;
}

const TAB_ORDER: JourneyTabKey[] = ['experience', 'education', 'volunteering'];

export function JourneySection({ journey }: JourneySectionProps) {
  const availableTabs = TAB_ORDER.filter((key) => journey[key].length > 0);
  const [selectedTab, setSelectedTab] = useState<JourneyTabKey>(
    () => availableTabs[0] ?? 'experience'
  );

  if (availableTabs.length === 0) {
    return null;
  }

  const activeTab: JourneyTabKey = availableTabs.includes(selectedTab)
    ? selectedTab
    : availableTabs[0];
  const entries: TimelineEntry[] = journey[activeTab];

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
      document.getElementById(`journey-tab-${nextKey}`)?.focus();
    }
  };

  return (
    <section
      id={journey.id}
      className="journey-section"
      data-section="journey"
      aria-labelledby="journey-heading"
    >
      <div className="journey-inner">
        <header className="section-header-centered">
          <p className="section-eyebrow">{journey.eyebrow}</p>
          <h2 id="journey-heading" className="section-heading">
            {journey.heading}
          </h2>
        </header>

        <div
          className="section-tablist"
          role="tablist"
          aria-label={journey.tabListAriaLabel}
        >
          {availableTabs.map((tabKey, index) => {
            const isSelected = tabKey === activeTab;
            return (
              <button
                key={tabKey}
                id={`journey-tab-${tabKey}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`journey-panel-${tabKey}`}
                tabIndex={isSelected ? 0 : -1}
                className={`section-tab-btn${isSelected ? ' is-active' : ''}`}
                onClick={() => setSelectedTab(tabKey)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                {journey.tabs[tabKey]}
              </button>
            );
          })}
        </div>

        <div
          id={`journey-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`journey-tab-${activeTab}`}
          className="journey-panel"
        >
          <ol className="journey-timeline">
            {entries.map((entry) => {
              const hasDetails = Boolean(entry.details?.trim());
              return (
                <li key={entry.id} className="journey-item">
                  <span className="journey-dot" aria-hidden="true" />
                  <article className="journey-card">
                    <p className="journey-period">{entry.period}</p>
                    <h3 className="journey-title">{entry.title}</h3>
                    <p className="journey-organization">{entry.organization}</p>
                    {hasDetails && (
                      <p className="journey-details">{entry.details}</p>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
