import { useState, useEffect } from 'react'
import { navLinks, profile } from '../data/index.js'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleNav = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="nav-inner container">
        {/* Logo */}
        <button className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
          <span className="mono text-accent">KA</span>
          <span className="nav-logo-dot" aria-hidden="true" />
        </button>

        {/* Desktop links — numbers come from index, not hardcoded */}
        <ul className="nav-links" role="list">
          {navLinks.map((link, i) => (
            <li key={link.id}>
              <button onClick={() => handleNav(link.id)} className="nav-link">
                <span className="nav-link-num mono" aria-hidden="true">0{i + 1}.</span>
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <a
              href={profile.resumeUrl}
              className="btn btn-outline nav-resume"
              target="_blank"
              rel="noopener noreferrer"
            >
              Résumé
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className={`hamburger ${open ? 'open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? 'open' : ''}`}
        aria-hidden={!open}
      >
        {navLinks.map((link, i) => (
          <button key={link.id} onClick={() => handleNav(link.id)} className="mobile-link">
            <span className="mono text-accent" aria-hidden="true">0{i + 1}. </span>
            {link.label}
          </button>
        ))}
        <a
          href={profile.resumeUrl}
          className="btn btn-outline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Résumé ↗
        </a>
      </div>
    </nav>
  )
}
