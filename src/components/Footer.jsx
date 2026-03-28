import { profile, navLinks } from '../data/index.js'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="footer" role="contentinfo">

      {/* Resume CTA strip — checklist #8 */}
      <div className="footer-cta-strip">
        <div className="container footer-cta-inner">
          <div className="footer-cta-text">
            <p className="footer-cta-heading">Available for IT Support &amp; Help Desk roles in Toronto</p>
            <p className="footer-cta-sub mono">Open to full-time, contract, and hybrid opportunities</p>
          </div>
          <div className="footer-cta-actions">
            <a
              href={profile.resumeUrl}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
              download
            >
              Download Résumé ↓
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn-outline">
              Send Email ↗
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bar">
        <div className="container footer-inner">
          <div className="footer-left">
            <button className="footer-logo mono text-accent" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
              KA
            </button>
            <span className="footer-copy">
              © {year} <span className="text-accent">{profile.name}</span> — Built with React + Vite · Deployed on Vercel
            </span>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <button key={link.id} className="footer-link mono" onClick={() => scrollTo(link.id)}>
                {link.label}
              </button>
            ))}
          </nav>

          <div className="footer-social">
            <a href={profile.github}   target="_blank" rel="noopener noreferrer" className="footer-social-link mono">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="footer-social-link mono">LinkedIn</a>
            <a href={`mailto:${profile.email}`} className="footer-social-link mono">Email</a>
          </div>
        </div>
      </div>

    </footer>
  )
}
