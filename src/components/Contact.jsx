import { profile } from '../data/index.js'
import { useInView } from '../hooks/useInView.js'
import './Contact.css'

// Derived from profile — no hardcoded strings
function getContactItems(p) {
  return [
    { icon: '✉',  label: 'Email',    value: p.email,                              href: `mailto:${p.email}` },
    { icon: 'in', label: 'LinkedIn', value: p.linkedin.replace('https://', ''),   href: p.linkedin },
    { icon: '⌥',  label: 'GitHub',   value: p.github.replace('https://', ''),     href: p.github },
    { icon: '📍', label: 'Location', value: p.location,                           href: null },
  ]
}

export default function Contact() {
  const [ref, inView] = useInView()
  const contactItems  = getContactItems(profile)

  return (
    <section className="section contact-section" id="contact" aria-label="Contact">
      <div className="container" ref={ref}>
        <p className="section-label">07. Contact</p>
        <h2 className="section-heading">Get In <span>Touch</span></h2>

        <div className="contact-layout">

          {/* Left — links */}
          <div className={`contact-left reveal ${inView ? 'is-visible' : ''}`}>
            <p className="contact-intro">
              I'm actively looking for IT Support, Help Desk, and entry-level Systems
              Administration roles in Toronto. Whether you have an opportunity,
              a question, or just want to connect — my inbox is always open.
            </p>

            <div className="contact-items" role="list">
              {contactItems.map((item) => {
                const Tag = item.href ? 'a' : 'div'
                return (
                  <Tag
                    key={item.label}
                    href={item.href ?? undefined}
                    target={item.href && !item.href.startsWith('mailto') ? '_blank' : undefined}
                    rel={item.href && !item.href.startsWith('mailto') ? 'noopener noreferrer' : undefined}
                    className={`contact-item ${!item.href ? 'contact-item-static' : ''}`}
                    role="listitem"
                  >
                    <span className="contact-item-icon" aria-hidden="true">{item.icon}</span>
                    <div className="contact-item-text">
                      <span className="contact-item-label mono">{item.label}</span>
                      <span className="contact-item-value">{item.value}</span>
                    </div>
                    {item.href && !item.href.startsWith('mailto') && (
                      <span className="contact-item-arrow" aria-hidden="true">↗</span>
                    )}
                  </Tag>
                )
              })}
            </div>
          </div>

          {/* Right — CTA card */}
          <div className={`contact-right reveal delay-2 ${inView ? 'is-visible' : ''}`}>
            <div className="contact-cta card card-static">
              <div className="cta-glow" aria-hidden="true" />

              {profile.openToWork && (
                <div className="cta-status">
                  <span className="cta-status-dot" aria-hidden="true" />
                  <span className="mono">Available for work</span>
                </div>
              )}

              <p className="mono text-accent cta-label">// open to opportunities</p>
              <h3 className="cta-heading">Let's work together</h3>
              <p className="cta-body">
                Looking for an IT support or help desk role where I can apply hands-on
                skills in Windows Server, Active Directory, networking, and
                virtualisation — and keep growing toward Network+ and Security+.
              </p>

              <div className="cta-actions">
                <a
                  href={`mailto:${profile.email}`}
                  className="btn btn-primary"
                >
                  Say Hello ↗
                </a>
                <a
                  href={profile.resumeUrl}
                  className="btn btn-outline"
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                >
                  Download Résumé ↓
                </a>
              </div>

              <p className="cta-hint mono">{profile.email}</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
