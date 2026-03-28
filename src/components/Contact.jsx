import { profile } from '../data/index.js'
import { useInView } from '../hooks/useInView.js'
import './Contact.css'

const contactItems = [
  {
    icon: '✉',
    label: 'Email',
    value: 'keyurambekar@gmail.com',
    href: `mailto:${profile.email}`,
  },
  {
    icon: 'in',
    label: 'LinkedIn',
    value: 'linkedin.com/in/keyurambekar',
    href: profile.linkedin,
  },
  {
    icon: '⌥',
    label: 'GitHub',
    value: 'github.com/keyur0811',
    href: profile.github,
  },
  {
    icon: '⌖',
    label: 'Location',
    value: profile.location,
    href: null,
  },
]

export default function Contact() {
  const [ref, inView] = useInView()

  return (
    <section className="section contact-section" id="contact" aria-label="Contact">
      <div className="container" ref={ref}>
        <p className="section-label">06. Contact</p>
        <h2 className="section-heading">Get In <span>Touch</span></h2>

        <div className="contact-layout">
          {/* Left */}
          <div className={`contact-left reveal ${inView ? 'is-visible' : ''}`}>
            <p className="contact-intro">
              I'm actively looking for IT Support, Help Desk, Cloud, or entry-level
              Systems Administration roles in Toronto. Whether you have an
              opportunity, a question, or just want to connect — my inbox is open.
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
                  </Tag>
                )
              })}
            </div>
          </div>

          {/* Right — CTA card */}
          <div className={`contact-right reveal delay-2 ${inView ? 'is-visible' : ''}`}>
            <div className="contact-cta card card-static">
              <div className="cta-glow" aria-hidden="true" />
              <p className="mono text-accent cta-label">// open to opportunities</p>
              <h3 className="cta-heading">Let's work together</h3>
              <p className="cta-body">
                Looking for an IT support or cloud role where I can apply skills in
                virtualization, networking, and system administration — and keep
                growing toward Network+ and Security+.
              </p>

              <div className="cta-actions">
                <a href={`mailto:${profile.email}`} className="btn btn-primary">
                  Say Hello ↗
                </a>
                <a
                  href={profile.resumeUrl}
                  className="btn btn-outline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download Résumé
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
