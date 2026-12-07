
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2, Link } from 'lucide-react';
import ThreeHero from './ThreeHero.jsx';
import aminaPhoto from '../assets/amina.jpg.jpeg';
import './hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="hero-intro"><span /> PYTHON &amp; AI DEVELOPER</p>

          <h1 className="hero-name">Amina<br /><span>Beevi S.</span></h1>

          <h2 className="hero-role">
            Python AI Developer<br />
            <span>Thoughtful software. Intelligent by design.</span>
          </h2>

          <p className="hero-description">
            I create practical digital experiences with Python, machine learning, and modern web technologies—turning complex ideas into useful tools.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="hero-primary-btn">
              View Projects <ArrowUpRight size={16} />
            </a>

            <a href="#contact" className="hero-secondary-btn">
              Contact Me <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="hero-socials">

            <a
              href="https://github.com/Amina-12-collab"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Code2 size={17} /> GitHub <ArrowUpRight size={13} />
            </a>

            <a
              href="https://www.linkedin.com/in/amina-beevi-s-69b6ba33a/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Link size={17} /> LinkedIn <ArrowUpRight size={13} />
            </a>

          </div>

          <div className="hero-tech-stack">
            <span>PYTHON</span>
            <span>ARTIFICIAL INTELLIGENCE</span>
            <span>MACHINE LEARNING</span>
            <span>REACT</span>
          </div>

        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >

          <ThreeHero />
          <motion.div
            className="hero-portrait-frame"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src={aminaPhoto}
              alt="Amina"
              className="hero-portrait"
            />

            <div className="portrait-caption">
              <strong>Amina Beevi S</strong>
              <span>Python · AI · Machine Learning</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <a href="#about" className="hero-scroll">
        <span>SCROLL TO EXPLORE</span> <ArrowDown size={14} />
      </a>

    </section>
  );
}

export default Hero;
