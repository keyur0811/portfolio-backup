import { projects } from '../data/index.js'
import { useInView } from '../hooks/useInView.js'
import './Projects.css'

export default function Projects() {
  const [ref, inView] = useInView()

  return (
    <section className="section" id="projects" aria-label="Projects">
      <div className="container">
        <p className="section-label">03. Projects</p>
        <h2 className="section-heading">Things I've <span>Built</span></h2>

        <div ref={ref} className="projects-list">
          {projects.map((project, i) => (
            <article
              key={i}
              className={`project-card card card-static reveal delay-${Math.min(i + 1, 4)} ${inView ? 'is-visible' : ''} ${project.featured ? 'featured' : ''}`}
            >
              {project.featured && (
                <span className="featured-badge" aria-label="Featured project">⭐ Featured</span>
              )}

              <div className="project-header">
                <div className="project-header-left">
                  <span className="tag">{project.category}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-date mono">{project.date}</span>
                </div>
                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <GithubIcon />
                      GitHub ↗
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link project-link-live"
                      aria-label={`Live demo of ${project.title}`}
                    >
                      <ExternalIcon />
                      Live ↗
                    </a>
                  )}
                </div>
              </div>

              <p className="project-description">{project.description}</p>

              <div className="project-highlights">
                <p className="highlights-label mono">Key highlights</p>
                <ul>
                  {project.highlights.map((h, j) => (
                    <li key={j}>
                      <span className="highlight-dot" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span className="tag tag-muted" key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}

          {/* Coming soon — only shown if projects array has < 3 items */}
          {projects.length < 3 && (
            <div className="project-coming card card-static">
              <span className="mono text-accent" aria-label="Coming soon">
                // more projects coming soon
              </span>
              <p className="text-muted">
                osTicket help desk lab, AWS networking exercises, and more — in progress.
              </p>
              <p className="coming-hint mono">
                ← Add yours in <code>src/data/index.js</code>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function GithubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  )
}
function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}
