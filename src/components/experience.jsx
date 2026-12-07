
import { motion } from 'framer-motion';
import './experience.css';

const experiences = [
  {
    role: 'Technical Lead',
    company: 'Whiteaurax',
    period: 'June 2026 – Present',
    description:
      'Leading end-to-end Python, machine learning, and AI projects, designing automation workflows with n8n, and coordinating planning, task allocation, development, and delivery.',
    skills: ['Python', 'Machine Learning', 'AI', 'n8n', 'Project Leadership'],
  },
  {
    role: 'Associate Software Developer',
    company: 'WhiteTrack Technologies',
    period: 'December 2025 – June 2026',
    description:
      'Built Python applications and machine learning models for prediction, classification, and data analysis. Developed AI agents and n8n workflows, with frontend interfaces in HTML, CSS, and JavaScript.',
    skills: ['Python', 'Machine Learning', 'AI Agents', 'n8n', 'JavaScript'],
  },
  {
    role: 'Junior Technical Trainer',
    company: 'WhiteTrack Technologies',
    period: 'June 2025 – December 2025',
    description:
      'Delivered Python training with hands-on coding exercises, helped students strengthen programming logic and problem-solving, and prepared course materials and assignments.',
    skills: ['Python', 'SQL', 'HTML', 'Teaching'],
  },
];

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        <motion.div
          className="experience-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">CAREER JOURNEY</span>
          <h2>
            My <span>Experience</span>
          </h2>
          <p>
            My professional journey in software development,
            artificial intelligence and technical training.
          </p>
        </motion.div>

        <div className="experience-timeline">

          {experiences.map((experience, index) => (
            <motion.div
              className="experience-card"
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="experience-timeline-dot"></div>

              <div className="experience-card-inner">

                <div className="experience-top">
                  <div>
                    <h3>{experience.role}</h3>
                    <h4>{experience.company}</h4>
                  </div>

                  <span className="experience-period">
                    {experience.period}
                  </span>
                </div>

                <p className="experience-description">
                  {experience.description}
                </p>

                <div className="experience-skills">
                  {experience.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Experience;
