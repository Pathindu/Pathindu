import type { ProjectsSectionData } from '../data/portfolioData';

interface ProjectsSectionProps {
  projects: ProjectsSectionData;
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const { id, heading, labels, items } = projects;

  return (
    <section
      id={id}
      className="projects-section"
      data-section="projects"
      aria-labelledby="projects-heading"
    >
      <div className="projects-inner">
        <h2 id="projects-heading" className="section-heading">
          {heading}
        </h2>

        <div className="projects-list">
          {items.map((project) => {
            const hasLiveUrl = Boolean(project.liveUrl?.trim());
            const hasRepoUrl = Boolean(project.repoUrl?.trim());

            return (
              <article
                key={project.id}
                className="project-card"
                data-project-id={project.id}
              >
                <h3 className="project-title">{project.title}</h3>

                <div className="project-detail project-problem">
                  <strong>{labels.problem}:</strong>{' '}
                  <span>{project.problem}</span>
                </div>

                <div className="project-detail project-solution">
                  <strong>{labels.solution}:</strong>{' '}
                  <span>{project.solution}</span>
                </div>

                <div className="project-detail project-stack">
                  <strong>{labels.stack}:</strong>
                  <ul className="project-stack-list">
                    {project.stack.map((tech) => (
                      <li key={tech} className="project-stack-item">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-detail project-outcome">
                  <strong>{labels.outcome}:</strong>{' '}
                  <span>{project.outcome}</span>
                </div>

                {(hasLiveUrl || hasRepoUrl) && (
                  <div className="project-links">
                    {hasLiveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-live-link"
                      >
                        {labels.liveDemo}
                      </a>
                    )}
                    {hasRepoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-repo-link"
                      >
                        {labels.githubRepo}
                      </a>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
