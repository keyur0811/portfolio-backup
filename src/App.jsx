import Navbar     from './components/Navbar.jsx'
import Hero       from './components/Hero.jsx'
import About      from './components/About.jsx'
import Skills     from './components/Skills.jsx'
import Projects   from './components/Projects.jsx'
import LabNotes   from './components/LabNotes.jsx'
import Experience from './components/Experience.jsx'
import Contact    from './components/Contact.jsx'
import Footer     from './components/Footer.jsx'

/**
 * App.jsx — assembles all sections.
 *
 * To add a new section:
 *   1. Create the component in src/components/
 *   2. Import it here
 *   3. Add it below in the desired order
 *   4. Add a matching entry in src/data/index.js → navLinks
 */
export default function App() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />      {/* id="about"      */}
        <Skills />     {/* id="skills"     */}
        <Projects />   {/* id="projects"   */}
        <LabNotes />   {/* id="lab-notes"  */}
        <Experience /> {/* id="experience" */}
        <Contact />    {/* id="contact"    */}
      </main>
      <Footer />
    </>
  )
}
