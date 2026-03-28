import Navbar          from './components/Navbar.jsx'
import Hero            from './components/Hero.jsx'
import About           from './components/About.jsx'
import Skills          from './components/Skills.jsx'
import Projects        from './components/Projects.jsx'
import Troubleshooting from './components/Troubleshooting.jsx'
import LabNotes        from './components/LabNotes.jsx'
import Experience      from './components/Experience.jsx'
import Contact         from './components/Contact.jsx'
import Footer          from './components/Footer.jsx'

/**
 * App.jsx — controls section order.
 *
 * To add a new section:
 *   1. Create src/components/MySection.jsx + .css
 *   2. Import it here
 *   3. Place <MySection /> in the order you want
 *   4. Add { label: "My Section", id: "my-section" } to navLinks in src/data/index.js
 *
 * To remove a section: delete the import + JSX line + navLinks entry.
 * To reorder: drag the JSX lines up or down.
 */
export default function App() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />            {/* id="hero"            */}
        <About />           {/* id="about"           */}
        <Skills />          {/* id="skills"          */}
        <Projects />        {/* id="projects"        */}
        <Troubleshooting /> {/* id="troubleshooting" */}
        <LabNotes />        {/* id="lab-notes"       */}
        <Experience />      {/* id="experience"      */}
        <Contact />         {/* id="contact"         */}
      </main>
      <Footer />
    </>
  )
}
