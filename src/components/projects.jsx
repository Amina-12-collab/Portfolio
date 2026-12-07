import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2 } from 'lucide-react';
import './projects.css';

const github = 'https://github.com/Amina-12-collab';
const projects = [
  {
    number: '01', slug: 'rag', title: 'AI Document Research Assistant', category: 'Retrieval & AI',
    description: 'A Python document workflow for preprocessing and extracting information from PDFs, paired with retrieval-augmented question answering.',
    technologies: ['Python', 'RAG', 'PDF Processing'], details: 'The public RAG_AI repository includes the Python app and separate PDF extraction and preprocessing modules.',
    repository: `${github}/RAG_AI`, visual: 'Documents, made searchable',
  },
  {
    number: '02', slug: 'study', title: 'AI StudyMate', category: 'AI Education',
    description: 'An AI learning assistant built around study content, quizzes, assessments, and study planning, with document question answering workflows.',
    technologies: ['AI Agents', 'n8n', 'PDF Q&A'], details: 'The public N8naiagent repository contains StudyMate PDF processing, content, quiz, assessment, and study-planner workflow files.',
    repository: `${github}/N8naiagent`, visual: 'A more guided way to study',
  },
  {
    number: '03', slug: 'prediction', title: 'Student Performance Prediction', category: 'Machine Learning',
    description: 'A machine learning project exploring student performance using study hours, attendance, previous marks, and related academic factors.',
    technologies: ['Python', 'Machine Learning', 'EDA'], details: 'The project work includes preprocessing, exploratory analysis, feature selection, and model training and evaluation. Its public repository page currently has no files published.',
    repository: `${github}/student-performance-prediction`, visual: 'Signals in student data',
  },
  {
    number: '04', slug: 'meeting', title: 'AI Meeting Summarizer', category: 'AI Application',
    description: 'A Python application with separate transcription and summarisation modules for turning meeting audio into a concise written recap.',
    technologies: ['Python', 'Transcription', 'Summarisation'], details: 'The public repository includes an app, transcription and summarisation modules, and a browser-based interface.',
    repository: `${github}/ai-meeting-summarizer`, visual: 'From conversation to clarity',
  },
  {
    number: '05', slug: 'chatcore', title: 'ChatCore AI', category: 'AI Application',
    description: 'An AI-powered conversational application designed to provide interactive responses through a straightforward chat experience.',
    technologies: ['Python', 'Flask', 'LLM'], details: 'This project appears in the existing portfolio. A dedicated public repository or live demo was not identified, so the link goes to the GitHub profile.',
    repository: github, visual: 'A focused conversational interface', profileOnly: true,
  },
  {
    number: '06', slug: 'customer-support', title: 'AI Customer Support Agent', category: 'AI Automation',
    description: 'An AI-powered customer support chatbot that automates customer interactions and provides intelligent responses through n8n workflows.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'n8n', 'AI Language Model', 'Webhooks'],
    details: 'Features include AI-powered customer query handling, automated responses, an interactive chatbot interface, n8n workflow automation, and webhook-based communication.',
    repository: `${github}/AI-Customer-Support-Agent`, primaryLabel: 'GitHub', image: '/images/ai-support-chat-preview.svg', liveDemo: '',
  },
];
const filters = ['All', ...new Set([...projects.map((project) => project.category), ...projects.flatMap((project) => project.technologies)])];

function Projects() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const visibleProjects = filter === 'All' ? projects : projects.filter((project) => project.category === filter || project.technologies.includes(filter));

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <motion.div className="projects-heading" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="section-label">SELECTED WORK</span>
          <h2>Built to make <span>things clearer.</span></h2>
          <p>AI applications, learning workflows, and machine learning work from my portfolio and public repositories.</p>
        </motion.div>
        <div className="project-filters" aria-label="Filter projects">
          {filters.map((item) => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}
        </div>
        <div className="projects-list">
          {visibleProjects.map((project, index) => (
            <motion.article className={`project-row${project.image ? ' project-row-with-preview' : ''}`} key={project.slug} layout initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.32, delay: index * 0.035 }}>
              <span className="project-row-number">{project.number}</span>
              <div className="project-row-main">
                <div className="project-card-meta"><span>{project.category}</span></div>
                <h3>{project.title}</h3><p>{project.description}</p>
              </div>
              {project.image ? <div className="project-row-preview"><img src={project.image} alt="Illustrative preview of a customer support chat interface" loading="lazy" /></div> : <div className="project-row-stack"><span className="project-row-label">TECHNOLOGIES</span><div className="project-tech">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div>}
              {project.image && <div className="project-row-feature-tags"><span className="project-row-label">TECHNOLOGIES</span><div className="project-tech">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div>}
              <div className="project-actions">
                <a href={project.repository} target="_blank" rel="noopener noreferrer" aria-label={`${project.profileOnly ? 'View GitHub profile for' : 'View source repository for'} ${project.title}`}><Code2 size={15} /> {project.primaryLabel || (project.profileOnly ? 'GitHub' : 'Source')} <ArrowUpRight size={14} /></a>
                {project.image && (project.liveDemo ? <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={14} /></a> : <button type="button" disabled title="A live demo link has not been provided">Live demo</button>)}
                <button onClick={() => setSelectedProject(project)} aria-label={`View details for ${project.title}`}>Details</button>
              </div>
              <span className="project-demo-note">Live demo not listed</span>
            </motion.article>
          ))}
        </div>
      </div>
      {selectedProject && <div className="project-modal-overlay" onClick={() => setSelectedProject(null)}>
        <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" onClick={(event) => event.stopPropagation()}>
          <button className="project-modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details">×</button>
          <span className="section-label">{selectedProject.category}</span><h2 id="project-dialog-title">{selectedProject.title}</h2><p>{selectedProject.details}</p>
          <div className="project-tech project-modal-tech">{selectedProject.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
          <a className="project-modal-source" href={selectedProject.repository} target="_blank" rel="noopener noreferrer"><Code2 size={16} /> {selectedProject.profileOnly ? 'View GitHub profile' : 'View source repository'} <ArrowUpRight size={14} /></a>
        </div>
      </div>}
    </section>
  );
}

export default Projects;
