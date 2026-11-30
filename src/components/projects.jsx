
import { useState } from 'react';
import { motion } from 'framer-motion';
import './Projects.css';

const projects = [
  {
    number: '01',
    title: 'AI Document Research Assistant',
    category: 'AI Application',
    description:
      'An intelligent document assistant that helps users analyze documents, extract useful information and generate answers from uploaded content.',
    technologies: ['Python', 'Flask', 'LLM', 'RAG'],
    details:
      'Designed to simplify document research by allowing users to upload documents and interact with their content through intelligent question answering.',
  },
  {
    number: '02',
    title: 'ChatCore AI',
    category: 'AI Chat Application',
    description:
      'An AI-powered conversational application designed to provide interactive responses and assist users with queries.',
    technologies: ['Python', 'Flask', 'LLM', 'API'],
    details:
      'A conversational AI application focused on delivering interactive AI responses through a user-friendly chat interface.',
  },
  {
    number: '03',
    title: 'AI StudyMate',
    category: 'AI Education',
    description:
      'An AI learning assistant designed to support students with study materials, explanations and learning assistance.',
    technologies: ['Python', 'AI', 'Flask', 'NLP'],
    details:
      'An AI-based study companion designed to make learning easier through intelligent educational support and study assistance.',
  },
  {
    number: '04',
    title: 'Student Performance Intelligence',
    category: 'Machine Learning',
    description:
      'A machine learning application that analyzes student performance data and generates insights to support academic improvement.',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Flask'],
    details:
      'Uses data analysis and machine learning techniques to evaluate student performance patterns and provide useful academic insights.',
  },
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        {/* Heading */}
        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">MY WORK</span>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p>
            A collection of applications and intelligent
            solutions built using modern technologies.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="project-card-top">
                <span className="project-number">
                  PROJECT / {project.number}
                </span>

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-visual">
                <div className="project-visual-inner">
                  <span className="project-visual-symbol">
                    {index === 0 && '⌕'}
                    {index === 1 && '◈'}
                    {index === 2 && '✦'}
                    {index === 3 && '⌘'}
                  </span>

                  <span className="project-visual-title">
                    {project.title}
                  </span>

                  <span className="project-visual-caption">
                    PYTHON · AI · DEVELOPMENT
                  </span>
                </div>
              </div>

              <div className="project-card-content">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <button
                  className="project-view-btn"
                  onClick={() => setSelectedProject(project)}
                >
                  View Details <span>↗</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="project-modal-overlay"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="project-modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              ×
            </button>

            <span className="section-label">
              {selectedProject.category}
            </span>

            <h2>{selectedProject.title}</h2>

            <p>{selectedProject.details}</p>

            <div className="project-tech project-modal-tech">
              {selectedProject.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <button
              className="project-modal-close-btn"
              onClick={() => setSelectedProject(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

    </section>
  );
}

export default Projects;
