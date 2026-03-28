import { profile, proofPoints } from '../data/index.js'
import './Hero.css'

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero" id="hero" aria-label="Introduction">
      <div className="hero-glow hero-glow-1" aria-hidden="true" />
      <div className="hero-glow hero-glow-2" aria-hidden="true" />

      <div className="container hero-content">

        {/* Greeting + name */}
        <p className="hero-greeting hero-animate ha-1 mono">Hi, I'm</p>
        <h1 className="hero-name hero-animate ha-2">{profile.name}</h1>

        {/* Target roles — checklist #1 */}
        <div className="hero-roles hero-animate ha-3" aria-label="Target roles">
          {profile.targetRoles.map((role, i) => (
            <span key={role} className="hero-role-chip">
              {role}
              {i < profile.targetRoles.length - 1 && <span className="role-sep" aria-hidden="true"> / </span>}
            </span>
          ))}
        </div>

        {/* Value statement — checklist #1 */}
        <p className="hero-value hero-animate ha-4">{profile.valueStatement}</p>

        {/* Tags */}
        <div className="hero-meta hero-animate ha-4" aria-label="Quick facts">
          <span className="tag">📍 {profile.location}</span>
          <span className="tag">🎓 Cloud Computing Graduate</span>
          <span className="tag tag-teal">⚙️ CompTIA A+ — In Progress</span>
          {profile.openToWork && (
            <span className="tag tag-open">✅ Open to Work</span>
          )}
        </div>

        {/* CTAs — checklist #5 & #8: all 4 actions visible */}
        <div className="hero-cta hero-animate ha-5">
          <button className="btn btn-primary" onClick={() => scrollTo('projects')}>
            View Projects ↓
          </button>
          <a
            href={profile.resumeUrl}
            className="btn btn-resume"
            target="_blank"
            rel="noopener noreferrer"
            download
          >
            <DownloadIcon /> Download Résumé
          </a>
          <a
            href={profile.github}
            className="btn btn-outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubIcon /> GitHub
          </a>
          <button className="btn btn-outline" onClick={() => scrollTo('contact')}>
            Contact
          </button>
        </div>

        {/* Social links */}
        <div className="hero-links hero-animate ha-5">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hero-icon-link">
            <LinkedinIcon /><span>LinkedIn</span>
          </a>
          <a href={`mailto:${profile.email}`} className="hero-icon-link">
            <EmailIcon /><span>{profile.email}</span>
          </a>
        </div>

        {/* Proof section — checklist #2 */}
        <div className="hero-proof hero-animate ha-6" aria-label="Key credentials">
          <p className="proof-label mono">// what I've actually done</p>
          <ul className="proof-list">
            {proofPoints.map((p, i) => (
              <li key={i} className="proof-item">
                <span className="proof-icon" aria-hidden="true">{p.icon}</span>
                <span>{p.text}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      <div className="scroll-indicator" aria-hidden="true">
        <div className="scroll-line" />
      </div>
    </section>
  )
}

function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  )
}
function GithubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
    </svg>
  )
}
function LinkedinIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
    </svg>
  )
}
function EmailIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  )
}
