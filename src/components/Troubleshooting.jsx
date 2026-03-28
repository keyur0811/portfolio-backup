import { useState } from 'react'
import { troubleshootingCases } from '../data/index.js'
import { useInView } from '../hooks/useInView.js'
import './Troubleshooting.css'

export default function Troubleshooting() {
  const [active, setActive] = useState(0)
  const [ref, inView] = useInView()

  return (
    <section className="section troubleshooting-section" id="troubleshooting" aria-label="Troubleshooting experience">
      <div className="container">
        <p className="section-label">04. Troubleshooting</p>
        <h2 className="section-heading">Problems I've <span>Diagnosed & Fixed</span></h2>
        <p className="ts-intro">
          IT support is 90% troubleshooting. Here are real issues I encountered in my home lab —
          what went wrong, the steps I took to diagnose, and how I resolved each one.
        </p>

        <div ref={ref} className={`ts-layout reveal ${inView ? 'is-visible' : ''}`}>

          {/* Sidebar — case list */}
          <div className="ts-sidebar" role="tablist" aria-label="Troubleshooting cases">
            {troubleshootingCases.map((c, i) => (
              <button
                key={i}
                role="tab"
                id={`ts-tab-${i}`}
                aria-selected={active === i}
                aria-controls={`ts-panel-${i}`}
                className={`ts-tab ${active === i ? 'active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="ts-tab-icon" aria-hidden="true">{c.icon}</span>
                <span className="ts-tab-title">{c.title}</span>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <div className="ts-detail">
            {troubleshootingCases.map((c, i) => (
              <div
                key={i}
                role="tabpanel"
                id={`ts-panel-${i}`}
                aria-labelledby={`ts-tab-${i}`}
                hidden={active !== i}
                className="ts-panel"
              >
                <div className="ts-panel-header">
                  <span className="ts-panel-icon" aria-hidden="true">{c.icon}</span>
                  <h3 className="ts-panel-title">{c.title}</h3>
                </div>

                {/* Scenario */}
                <div className="ts-block">
                  <p className="ts-block-label mono">🔴 Scenario</p>
                  <p className="ts-block-text">{c.scenario}</p>
                </div>

                {/* Steps */}
                <div className="ts-block">
                  <p className="ts-block-label mono">🔍 Diagnostic Steps</p>
                  <ol className="ts-steps">
                    {c.steps.map((step, j) => (
                      <li key={j}>
                        <span className="ts-step-num" aria-hidden="true">{j + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Result */}
                <div className="ts-block ts-block-result">
                  <p className="ts-block-label mono">✅ Result</p>
                  <p className="ts-block-text ts-result-text">{c.result}</p>
                </div>

                {/* Tools */}
                <div className="ts-tools">
                  <span className="ts-tools-label mono">Tools used:</span>
                  <div className="ts-tools-list">
                    {c.tools.map((tool) => (
                      <span key={tool} className="tag tag-muted">{tool}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
