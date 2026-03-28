import { skills } from '../data/index.js'
import { useInView } from '../hooks/useInView.js'
import './Skills.css'

const categoryIcons = {
  "Operating Systems": "🖥️",
  "Cloud Platforms":   "☁️",
  "Networking":        "🌐",
  "Virtualization":    "⚙️",
  "Tools & Remote":    "🛠️",
  "Hardware":          "🔧",
}

export default function Skills() {
  const [ref, inView] = useInView()

  return (
    <section className="section skills-section" id="skills" aria-label="Technical skills">
      <div className="container">
        <p className="section-label">02. Skills</p>
        <h2 className="section-heading">Technical <span>Expertise</span></h2>

        <div ref={ref} className="skills-grid">
          {Object.entries(skills).map(([category, items], i) => (
            <div
              key={category}
              className={`card skills-card reveal delay-${Math.min(i + 1, 5)} ${inView ? 'is-visible' : ''}`}
            >
              <div className="skills-card-header">
                <span className="skills-icon" aria-hidden="true">
                  {categoryIcons[category] ?? '💡'}
                </span>
                <h3 className="skills-category">{category}</h3>
              </div>
              <div className="skills-tags">
                {items.map((skill) => (
                  <span className="skill-pill" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
