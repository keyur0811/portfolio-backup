import { useState } from 'react'
import { experience, education, certifications, certRoadmap, softSkills } from '../data/index.js'
import { useInView } from '../hooks/useInView.js'
import './Experience.css'

const statusConfig = {
  completed:   { label: 'Completed',   cls: 'status-done'    },
  'in-progress': { label: 'In Progress', cls: 'status-active'  },
  planned:     { label: 'Planned',     cls: 'status-planned' },
}

export default function Experience() {
  const [active, setActive]       = useState(0)
  const [expRef,   expVisible]    = useInView()
  const [roadRef,  roadVisible]   = useInView()
  const [softRef,  softVisible]   = useInView()
  const [eduRef,   eduVisible]    = useInView()

  return (
    <section className="section experience-section" id="experience" aria-label="Experience, education and certifications">
      <div className="container">
        <p className="section-label">05. Experience</p>
        <h2 className="section-heading">Where I've <span>Worked</span></h2>

        {/* ── Work experience tabs ─────────────────────────── */}
        <div
          ref={expRef}
          className={`exp-layout card card-static reveal ${expVisible ? 'is-visible' : ''}`}
          role="tablist"
          aria-label="Work experience"
        >
          {/* Tab buttons */}
          <div className="exp-tabs">
            {experience.map((job, i) => (
              <button
                key={i}
                role="tab"
                id={`tab-${i}`}
                aria-selected={active === i}
                aria-controls={`panel-${i}`}
                className={`exp-tab ${active === i ? 'active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="exp-tab-company">{job.company}</span>
                <span className="exp-tab-period mono">{job.period}</span>
              </button>
            ))}
          </div>

          {/* Tab panels — all rendered, hidden with aria-hidden + CSS */}
          <div className="exp-content">
            {experience.map((job, i) => (
              <div
                key={i}
                role="tabpanel"
                id={`panel-${i}`}
                aria-labelledby={`tab-${i}`}
                className={`exp-panel ${active === i ? 'active' : ''}`}
                hidden={active !== i}
              >
                <div className="exp-role-row">
                  <h3 className="exp-role">{job.role}</h3>
                  <span className="tag">{job.type}</span>
                </div>
                <p className="exp-company mono text-accent">{job.company}</p>
                <p className="exp-period mono text-muted">{job.period}</p>
                <ul className="exp-bullets" aria-label="Responsibilities">
                  {job.bullets.map((b, j) => (
                    <li key={j}>
                      <span className="bullet-arrow" aria-hidden="true">▸</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ── Certification Roadmap ────────────────────────── */}
        <div className="sub-section">
          <h3 className="sub-heading">Certification Roadmap</h3>
          <p className="sub-desc">
            A clear progression from foundational IT to cloud and security — each cert builds on the last.
          </p>
          <div ref={roadRef} className="roadmap-list">
            {certRoadmap.map((cert, i) => {
              const s = statusConfig[cert.status]
              return (
                <div
                  key={i}
                  className={`roadmap-item reveal delay-${Math.min(i + 1, 5)} ${roadVisible ? 'is-visible' : ''}`}
                >
                  <div className="roadmap-connector" aria-hidden="true">
                    <span className={`roadmap-dot ${s.cls}`}>{cert.badge}</span>
                    {i < certRoadmap.length - 1 && <span className="roadmap-line" />}
                  </div>
                  <div className="roadmap-body card card-static">
                    <div className="roadmap-header">
                      <div>
                        <h4 className="roadmap-name">{cert.name}</h4>
                        <span className="roadmap-issuer mono">{cert.issuer}</span>
                      </div>
                      <div className="roadmap-right">
                        <span className={`roadmap-status ${s.cls}`}>{s.label}</span>
                        <span className="roadmap-date mono">{cert.date}</span>
                      </div>
                    </div>
                    <p className="roadmap-desc">{cert.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Soft Skills ──────────────────────────────────── */}
        <div className="sub-section">
          <h3 className="sub-heading">Transferable Skills</h3>
          <div ref={softRef} className="soft-grid">
            {softSkills.map((skill, i) => (
              <div
                key={i}
                className={`soft-card card reveal delay-${Math.min(i + 1, 4)} ${softVisible ? 'is-visible' : ''}`}
              >
                <span className="soft-icon" aria-hidden="true">{skill.icon}</span>
                <h4 className="soft-title">{skill.title}</h4>
                <p className="soft-desc">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Education ────────────────────────────────────── */}
        <div className="sub-section">
          <h3 className="sub-heading">Education</h3>
          <div ref={eduRef} className="edu-grid">
            {education.map((edu, i) => (
              <div
                key={i}
                className={`card edu-card reveal delay-${i + 1} ${eduVisible ? 'is-visible' : ''}`}
              >
                <div className="edu-degree">{edu.degree}</div>
                <div className="edu-school text-accent">{edu.school}</div>
                <div className="edu-meta">
                  <span className="mono">{edu.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{edu.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Certifications detail ────────────────────────── */}
        {certifications.length > 0 && (
          <div className="sub-section">
            <h3 className="sub-heading">Certifications</h3>
            <div className="cert-list">
              {certifications.map((cert, i) => (
                <div key={i} className="card cert-card">
                  <span className="cert-icon" aria-hidden="true">🏅</span>
                  <div>
                    <div className="cert-name">{cert.name}</div>
                    <div className="cert-meta">
                      <span className="mono cert-issuer">{cert.issuer}</span>
                      <span className="tag tag-teal">{cert.status}</span>
                      <span className="mono cert-expected">Expected: {cert.expected}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  )
}
