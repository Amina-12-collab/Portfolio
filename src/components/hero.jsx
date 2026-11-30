
import { motion } from 'framer-motion';
import aminaPhoto from '../assets/amina.jpg.jpeg';
import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg-glow hero-bg-glow-one"></div>
      <div className="hero-bg-glow hero-bg-glow-two"></div>

      <div className="hero-container">

        {/* LEFT CONTENT */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="hero-intro">HELLO, I'M</p>

          <h1 className="hero-name">AMINA</h1>

          <h2 className="hero-role">
            Beyond Code.
            <br />
            <span>Into Intelligence.</span>
          </h2>

          <p className="hero-description">
            Python developer passionate about intelligent
            automation, machine learning and building
            technology that makes a difference.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="hero-primary-btn">
              Explore My Work <span>↗</span>
            </a>

            <a href="#contact" className="hero-secondary-btn">
              Let's Connect
            </a>
          </div>

          {/* GITHUB AND LINKEDIN */}
          <div className="hero-socials">

            <a
              href="https://github.com/Amina-12-collab"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="www.linkedin.com/in/amina-beevi-s-69b6ba33a"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>

          </div>

          <div className="hero-tech-stack">
            <span>PYTHON</span>
            <span>ARTIFICIAL INTELLIGENCE</span>
            <span>MACHINE LEARNING</span>
            <span>REACT</span>
          </div>

        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >

          <div className="hero-ai-glow"></div>

          {/* ORBIT RINGS */}
          <div className="hero-orbit hero-orbit-one"></div>
          <div className="hero-orbit hero-orbit-two"></div>
          <div className="hero-orbit hero-orbit-three"></div>

          {/* YOUR PHOTO */}
          <motion.div
            className="hero-portrait-frame"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <img
              src={aminaPhoto}
              alt="Amina"
              className="hero-portrait"
            />

            <div className="portrait-overlay"></div>
          </motion.div>

          {/* AI FLOATING CARD */}
          <motion.div
            className="hero-float-card ai-float-card"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          >
            <div className="float-icon purple-icon">✦</div>

            <div>
              <strong>Artificial Intelligence</strong>
              <small>Building Smart Solutions</small>
            </div>
          </motion.div>

          {/* PYTHON FLOATING CARD */}
          <motion.div
            className="hero-float-card python-float-card"
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
            }}
          >
            <div className="float-icon blue-icon">Py</div>

            <div>
              <strong>Python Developer</strong>
              <small>Code · Create · Innovate</small>
            </div>
          </motion.div>

          {/* PARTICLES */}
          <div className="hero-particle particle-one"></div>
          <div className="hero-particle particle-two"></div>
          <div className="hero-particle particle-three"></div>

          {/* VISUAL LABEL */}
          <div className="hero-visual-caption">
            <span></span>
            INNOVATION THROUGH TECHNOLOGY
          </div>

        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}
      <a href="#about" className="hero-scroll">
        <span className="scroll-mouse"></span>
        Scroll to explore
      </a>

    </section>
  );
}

export default Hero;
