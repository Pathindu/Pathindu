import { useEffect, useState } from 'react';
import {
  aboutSectionData,
  achievementsSectionData,
  contactFooterData,
  heroData,
  journeySectionData,
  navigationData,
  projectsSectionData,
  siteMeta,
  skillsSectionData,
} from './data/portfolioData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { JourneySection } from './components/JourneySection';
import { AchievementsSection } from './components/AchievementsSection';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { BlackHoleBackground } from './components/BlackHoleBackground';

export type ThemeMode = 'dark' | 'light';

const THEME_STORAGE_KEY = 'theme';

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.dataset.theme;
    if (attr === 'light' || attr === 'dark') {
      return attr;
    }
  }
  if (typeof window !== 'undefined') {
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') {
        return stored;
      }
    } catch {
      // Ignore storage access errors
    }
    if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
  }
  return 'dark';
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    document.title = siteMeta.pageTitle;
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      <BlackHoleBackground theme={theme} />
      <div className="portfolio-app" data-section="app">
        <Header
          siteMeta={siteMeta}
          navigation={navigationData}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <main className="portfolio-main" data-section="main">
          <HeroSection siteMeta={siteMeta} hero={heroData} />
          <ProjectsSection projects={projectsSectionData} />
          <SkillsSection skills={skillsSectionData} />
          <JourneySection journey={journeySectionData} />
          <AchievementsSection achievements={achievementsSectionData} />
          <AboutSection about={aboutSectionData} />
        </main>

        <ContactFooter siteMeta={siteMeta} contactFooter={contactFooterData} />
      </div>
    </>
  );
}

export default App;
