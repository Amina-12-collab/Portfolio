
import Navbar from './components/Navbar.jsx';
import Hero from './components/hero.jsx';
import About from './components/about.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/experience.jsx';
import Education from './components/education.jsx';
import Contact from './components/contact.jsx';
import Footer from './components/footer.jsx';

function App() {
  return (
    <div className="portfolio">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
