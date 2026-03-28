import { profile, navLinks } from '../data/index.js'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-inner">
        <div className="footer-left">
          <button
            className="footer-logo mono text-accent"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
          >
            KA
          </button>
          <span className="footer-copy">
            © {year} <span className="text-accent">{profile.name}</span> — Designed &amp; Built with React + Vite
          </span>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          {navLinks.map((link) => (
            <button
              key={link.id}
              className="footer-link mono"
              onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
    </footer>
  )
}
