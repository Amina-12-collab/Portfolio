
import { motion } from 'framer-motion';
import './footer.css';

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <motion.div
          className="footer-main"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <a href="#home" className="footer-logo">
            AM<span>.</span>
          </a>

          <p>
            Building intelligent applications and meaningful
            digital experiences with Python & AI.
          </p>

          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#education">Education</a>
            <a href="#highlights">Highlights</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-socials">
            <a
              href="https://github.com/Amina-12-collab"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/amina-beevi-s-69b6ba33a/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a href="mailto:aminabeevi561@gmail.com">
              Email ↗
            </a>
          </div>
        </motion.div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Amina. All rights reserved.
          </p>

          <button
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            ↑ <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
