import { profile, aboutStats, aboutParagraphs } from '../data/index.js'
import { useInView } from '../hooks/useInView.js'
import './About.css'

export default function About() {
  const [textRef, textVisible]  = useInView()
  const [termRef, termVisible]  = useInView()

  return (
    <section className="section about-section" id="about" aria-label="About me">
      <div className="container about-layout">

        {/* Left: text */}
        <div ref={textRef} className={`about-text reveal ${textVisible ? 'is-visible' : ''}`}>
          <p className="section-label">01. About Me</p>
          <h2 className="section-heading">
            A little bit <span>about me</span>
          </h2>

          {aboutParagraphs.map((para, i) => (
            <p className="about-body" key={i}>{para}</p>
          ))}

          <div className="about-stats">
            {aboutStats.map((s) => (
              <div className="stat-card" key={s.label}>
                <span className="stat-value mono">{s.value}</span>
                <span className="stat-sub">{s.sub}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: terminal */}
        <div ref={termRef} className={`about-visual reveal delay-2 ${termVisible ? 'is-visible' : ''}`}>
          <div className="terminal-card card card-static" role="img" aria-label="Terminal showing Keyur's profile">
            <div className="terminal-bar">
              <span className="t-dot t-red"    aria-hidden="true" />
              <span className="t-dot t-yellow" aria-hidden="true" />
              <span className="t-dot t-green"  aria-hidden="true" />
              <span className="t-title mono">keyur@homelab:~$</span>
            </div>
            <div className="terminal-body mono">
              <TermLine cmd="whoami" />
              <TermOut>{profile.name.toLowerCase().replace(' ', '_')}</TermOut>

              <TermLine cmd="cat roles.txt" />
              <TermOut>IT Support Engineer</TermOut>
              <TermOut>Cloud Practitioner</TermOut>
              <TermOut>Home Lab Builder</TermOut>

              <TermLine cmd="cat location.txt" />
              <TermOut>{profile.location} 🍁</TermOut>

              <TermLine cmd="cat status.txt" />
              <TermOut>
                {profile.openToWork
                  ? <><span className="text-accent">Open to work</span> ✓</>
                  : 'Not currently available'}
              </TermOut>

              <TermLine cmd="ls certifications/" />
              <TermOut>cloud-computing.cert</TermOut>
              <TermOut>
                comptia-a+.cert{' '}
                <span className="term-badge">[in-progress]</span>
              </TermOut>

              <TermLine cmd="uptime homelab" />
              <TermOut>proxmox-vms: <span className="text-accent">running</span></TermOut>

              <TermLine cmd="" blink />
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

function TermLine({ cmd, blink }) {
  return (
    <div className="term-line">
      <span className="term-prompt" aria-hidden="true">$</span>
      <span className="term-cmd">{cmd}</span>
      {blink && <span className="cursor" aria-hidden="true">█</span>}
    </div>
  )
}
function TermOut({ children }) {
  return <div className="term-out">{children}</div>
}
