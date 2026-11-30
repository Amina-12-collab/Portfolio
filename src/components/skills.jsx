
import { motion } from 'framer-motion';
import './Skills.css';

const skillGroups = [
  {
    title: 'Programming & Web',
    number: '01',
    skills: ['Python', 'JavaScript', 'React', 'HTML', 'CSS', 'Flask'],
  },
  {
    title: 'AI & Machine Learning',
    number: '02',
    skills: ['Machine Learning', 'NLP', 'Generative AI', 'LLMs', 'RAG'],
  },
  {
    title: 'Data & Libraries',
    number: '03',
    skills: ['Pandas', 'NumPy', 'Scikit-learn', 'Data Analysis'],
  },
  {
    title: 'Tools & Database',
    number: '04',
    skills: ['SQL', 'SQLite', 'ChromaDB', 'Git', 'n8n'],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        {/* Heading */}
        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">MY TOOLKIT</span>

          <h2>
            Technical <span>Skills</span>
          </h2>

          <p>
            Technologies and tools I use to build
            applications, AI solutions and digital experiences.
          </p>
        </motion.div>

        {/* Skill Cards */}
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <motion.div
              className="skills-card"
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="skills-card-top">
                <span className="skills-number">{group.number}</span>
                <div className="skills-line"></div>
              </div>

              <h3>{group.title}</h3>

              <div className="skills-tags">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
