
import { motion } from 'framer-motion';
import './Experience.css';

const experiences = [
  {
    role: 'Technical Lead',
    company: 'WhiteauraX',
    period: 'Present',
    description:
      'Leading technical training activities, monitoring student progress, coordinating batch activities and guiding students through technical learning and projects.',
    skills: ['Technical Mentoring', 'AI', 'Python', 'Project Guidance'],
  },
  {
    role: 'Associate Software Developer',
    company: 'White Track Technologies',
    period: 'Development Experience',
    description:
      'Worked on web applications, AI-based projects and software development using Python, Flask, machine learning and modern development tools.',
    skills: ['Python', 'Flask', 'AI', 'Web Development'],
  },
  {
    role: 'Junior Technical Trainer',
    company: 'White Track Technologies',
    period: 'Technical Training',
    description:
      'Delivered technical sessions, prepared learning materials, conducted practical coding sessions and supported students in understanding programming concepts.',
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
