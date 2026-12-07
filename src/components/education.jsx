
import { motion } from 'framer-motion';
import './education.css';

const educationData = [
  {
    degree: 'Bachelor of Science in Computer Science',
    institution: 'University Institute of Technology',
    location: 'Kuravankonam',
    year: '2021 – 2024',
    description:
      'Graduated with a foundation in computer science, programming, software development and computer technologies.',
    tags: ['Computer Science', 'Programming', 'Software Development'],
  },
  {
    degree: 'Higher Secondary Education',
    institution: 'GGHSS Cotton Hill',
    year: '2019 – 2021',
    description: 'Completed higher secondary education at GGHSS Cotton Hill.',
    tags: ['Higher Secondary Education'],
  },
];

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-container">
        <motion.div
          className="education-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">MY ACADEMIC BACKGROUND</span>
          <h2>
            My <span>Education</span>
          </h2>
          <p>
            My academic journey and educational foundation in technology.
          </p>
        </motion.div>

        <div className="education-list">
          {educationData.map((education, index) => (
            <motion.div
              className="education-card"
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="education-icon">
                <span>✦</span>
              </div>

              <div className="education-content">
                <div className="education-top">
                  <span className="education-year">
                    {education.year}
                  </span>
                  <span className="education-status">
                    Graduated
                  </span>
                </div>

                <h3>{education.degree}</h3>

                <h4>{education.institution}</h4>

                {education.location && <p className="education-location">{education.location}</p>}

                <p className="education-description">
                  {education.description}
                </p>

                <div className="education-tags">
                  {education.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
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

export default Education;
