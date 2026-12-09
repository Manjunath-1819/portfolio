import { ExternalLink, Github, Info } from 'lucide-react';
import { projects } from '../data/portfolioData';

export default function Projects() {
  const hasSampleProjects = projects.some((project) => project.isSampleIdea);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Portfolio</span>
          <h2 className="section-title">My Projects</h2>
          <p className="section-subtitle">
            Featured web development work built with clean, responsive UI and modern frontend tools.
          </p>
        </div>

        {hasSampleProjects && (
          <div className="sample-notice" role="note">
            <Info size={18} style={{ flexShrink: 0, color: '#60a5fa' }} />
            <span>
              These cards represent <strong>sample project ideas</strong> and editable placeholders.
              Replace them in <code>src/data/portfolioData.js</code> as you complete your projects.
            </span>
          </div>
        )}

        <div className={`projects-grid${projects.length === 1 ? ' projects-single' : ''}`}>
          {projects.map((project) => {
            const isInternalLive = project.liveUrl.startsWith('#');
            return (
              <article key={project.id} className="card project-card">
                <div className="project-image-wrap">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="project-image"
                    loading="lazy"
                  />
                  {project.isSampleIdea && (
                    <span className="project-sample-badge">Sample Project Idea</span>
                  )}
                </div>

                <div className="project-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>

                  <div className="project-tech">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="project-tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label={`${project.title} GitHub repository`}
                    >
                      <Github size={16} />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={project.liveUrl}
                      target={isInternalLive ? undefined : '_blank'}
                      rel={isInternalLive ? undefined : 'noopener noreferrer'}
                      className="project-link"
                      aria-label={`${project.title} Live Demo`}
                    >
                      <ExternalLink size={16} />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
