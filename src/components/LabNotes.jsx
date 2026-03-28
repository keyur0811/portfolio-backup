import { labNotes } from '../data/index.js'
import { useInView } from '../hooks/useInView.js'
import './LabNotes.css'

export default function LabNotes() {
  const [ref, inView] = useInView()

  return (
    <section className="section lab-notes-section" id="lab-notes" aria-label="Lab notes and writeups">
      <div className="container">
        <p className="section-label">04. Lab Notes</p>
        <h2 className="section-heading">
          Documented <span>Writeups</span>
        </h2>
        <p className="lab-notes-intro">
          Every configuration, fix, and experiment I run in my home lab gets documented.
          Good documentation is a core IT skill — these writeups are my proof of that.
        </p>

        <div ref={ref} className="notes-grid">
          {labNotes.map((note, i) => (
            <a
              key={i}
              href={note.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`note-card card reveal delay-${Math.min(i + 1, 4)} ${inView ? 'is-visible' : ''}`}
              aria-label={`Read writeup: ${note.title}`}
            >
              <div className="note-top">
                <span className="note-date mono">{note.date}</span>
                <ExternalIcon />
              </div>
              <h3 className="note-title">{note.title}</h3>
              <p className="note-summary">{note.summary}</p>
              <div className="note-tags">
                {note.tags.map((t) => (
                  <span className="tag tag-muted" key={t}>{t}</span>
                ))}
              </div>
            </a>
          ))}

          {/* Placeholder card — remove once you have more writeups */}
          <div className="note-card note-card-placeholder card card-static">
            <span className="mono text-accent">// more coming soon</span>
            <p className="text-muted">Add new writeups in <code>src/data/index.js</code> → <code>labNotes</code></p>
          </div>
        </div>
      </div>
    </section>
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
