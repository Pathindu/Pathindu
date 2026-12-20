import { useEffect } from 'react';
import {
  aboutSectionData,
  contactFooterData,
  heroData,
  navigationData,
  projectsSectionData,
  siteMeta,
  skillsSectionData,
} from './data/portfolioData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { BlackHoleBackground } from './components/BlackHoleBackground';

export function App() {
  useEffect(() => {
    document.title = siteMeta.pageTitle;
  }, []);

  return (
    <>
      <BlackHoleBackground />
      <div className="portfolio-app" data-section="app">
        <Header siteMeta={siteMeta} navigation={navigationData} />

        <main className="portfolio-main" data-section="main">
          <HeroSection siteMeta={siteMeta} hero={heroData} />
          <ProjectsSection projects={projectsSectionData} />
          <SkillsSection skills={skillsSectionData} />
          <AboutSection about={aboutSectionData} />
        </main>

        <ContactFooter siteMeta={siteMeta} contactFooter={contactFooterData} />
      </div>
    </>
  );
}

export default App;
