import { useState } from 'react'
import { projects } from '../data/index.js'
import { useInView } from '../hooks/useInView.js'
import './Projects.css'

export default function Projects() {
  const [ref, inView] = useInView()
  // Track which issue/fix rows are expanded
  const [expandedIssues, setExpandedIssues] = useState({})

  const toggleIssues = (projectIdx) =>
    setExpandedIssues(prev => ({ ...prev, [projectIdx]: !prev[projectIdx] }))

  return (
    <section className="section" id="projects" aria-label="Projects">
      <div className="container">
        <p className="section-label">03. Projects</p>
        <h2 className="section-heading">Case Studies — <span>What I Built & Fixed</span></h2>
        <p className="projects-intro">
          Each project is documented as a case study: the problem, the environment,
          what I configured, the issues I ran into, how I fixed them, and the outcome.
          This is how I actually work.
        </p>

        <div ref={ref} className="projects-list">
          {projects.map((project, i) => (
            <article
              key={i}
              className={`project-card card card-static reveal delay-${Math.min(i+1,4)} ${inView ? 'is-visible' : ''} ${project.featured ? 'featured' : ''}`}
            >
              {project.featured && (
                <span className="featured-badge">⭐ Featured Project</span>
              )}

              {/* Header */}
              <div className="project-header">
                <div className="project-header-left">
                  <span className="tag">{project.category}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-date mono">{project.date}</span>
                </div>
                <div className="project-links">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link" aria-label={`View ${project.title} on GitHub`}>
                      <GithubIcon /> View Code ↗
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-link project-link-live">
                      <ExternalIcon /> Live ↗
                    </a>
                  )}
                </div>
              </div>

              {/* Case study grid */}
              <div className="case-study">

                {/* Problem */}
                <div className="cs-block cs-problem">
                  <p className="cs-label mono">🔴 Problem</p>
                  <p className="cs-text">{project.problem}</p>
                </div>

                {/* Environment */}
                <div className="cs-block cs-env">
                  <p className="cs-label mono">🖥️ Environment</p>
                  <p className="cs-text">{project.environment}</p>
                </div>

                {/* What I did */}
                <div className="cs-block cs-did">
                  <p className="cs-label mono">⚙️ What I Configured</p>
                  <ul className="cs-list">
                    {project.whatIDid.map((item, j) => (
                      <li key={j}>
                        <span className="cs-dot" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Issues & fixes */}
                {project.issuesFaced && project.issuesFaced.length > 0 && (
                  <div className="cs-block cs-issues">
                    <button
                      className="cs-issues-toggle"
                      onClick={() => toggleIssues(i)}
                      aria-expanded={!!expandedIssues[i]}
                    >
                      <span className="cs-label mono">🐛 Issues Encountered & Fixed</span>
                      <span className="cs-toggle-icon" aria-hidden="true">
                        {expandedIssues[i] ? '▲' : '▼'}
                      </span>
                    </button>
                    {expandedIssues[i] && (
                      <div className="issues-list">
                        {project.issuesFaced.map((item, j) => (
                          <div key={j} className="issue-row">
                            <div className="issue-col">
                              <span className="issue-badge issue-badge-problem">Issue</span>
                              <p className="issue-text">{item.issue}</p>
                            </div>
                            <div className="issue-arrow" aria-hidden="true">→</div>
                            <div className="issue-col">
                              <span className="issue-badge issue-badge-fix">Fix</span>
                              <p className="issue-text">{item.fix}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Result */}
                <div className="cs-block cs-result">
                  <p className="cs-label mono">✅ Result</p>
                  <p className="cs-text cs-result-text">{project.result}</p>
                </div>

              </div>

              {/* Skills proven */}
              <div className="project-skills-row">
                <span className="skills-proven-label mono">Skills proven:</span>
                <div className="project-tags">
                  {project.skillsProven.map((s) => (
                    <span className="tag" key={s}>{s}</span>
                  ))}
                </div>
              </div>

            </article>
          ))}

          {projects.length < 3 && (
            <div className="project-coming card card-static">
              <span className="mono text-accent">// more projects coming soon</span>
              <p className="text-muted">osTicket help desk lab, AD group policy exercises — in progress.</p>
              <p className="coming-hint mono">Add yours in <code>src/data/index.js → projects</code></p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function GithubIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
    </svg>
  )
}
function ExternalIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  )
}
