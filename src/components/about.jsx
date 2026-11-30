
import { motion } from 'framer-motion';
import './About.css';

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* Section Heading */}
        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">ABOUT ME</span>
          <h2>
            More About <span>Me</span>
          </h2>
        </motion.div>

        {/* About Content */}
        <div className="about-content">

          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>
              Passionate about building
              <span> intelligent technology.</span>
            </h3>

            <p>
              I'm a Python and AI Developer passionate about
              creating meaningful digital solutions using
              programming, artificial intelligence and modern
              web technologies.
            </p>

            <p>
              My journey involves developing AI-powered
              applications, exploring machine learning,
              working with language models and building
              user-friendly web applications.
            </p>

            <p>
              I enjoy transforming ideas into practical
              projects, continuously learning new technologies
              and solving real-world problems through code.
            </p>
          </motion.div>

          {/* Highlight Cards */}
          <motion.div
            className="about-highlights"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <div className="about-highlight-card">
              <div className="about-card-icon about-icon-blue">
                &lt;/&gt;
              </div>

              <div>
                <h4>Development</h4>
                <p>
                  Building web applications using Python,
                  Flask, React and databases.
                </p>
              </div>
            </div>

            <div className="about-highlight-card">
              <div className="about-card-icon about-icon-purple">
                AI
              </div>

              <div>
                <h4>Artificial Intelligence</h4>
                <p>
                  Exploring AI, machine learning,
                  NLP, LLMs and intelligent applications.
                </p>
              </div>
            </div>

            <div className="about-highlight-card">
              <div className="about-card-icon about-icon-blue">
                {'{ }'}
              </div>

              <div>
                <h4>Problem Solving</h4>
                <p>
                  Turning challenges into practical
                  solutions through technology.
                </p>
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default About;
