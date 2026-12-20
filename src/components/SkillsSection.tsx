import type { SkillsSectionData } from '../data/portfolioData';

interface SkillsSectionProps {
  skills: SkillsSectionData;
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section
      id={skills.id}
      className="skills-section"
      data-section="skills"
      aria-labelledby="skills-heading"
    >
      <div className="skills-inner">
        <h2 id="skills-heading" className="section-heading">
          {skills.heading}
        </h2>

        <div className="skills-groups">
          {skills.categories.map((group) => (
            <div
              key={group.id}
              className="skill-group"
              data-skill-category={group.id}
            >
              <h3 className="skill-group-heading">{group.category}</h3>
              <ul className="skill-list">
                {group.skills.map((skill) => (
                  <li key={skill} className="skill-item">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
