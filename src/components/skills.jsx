import { motion } from 'framer-motion';
import { Code2, PanelsTopLeft, Sparkles, Workflow, Wrench } from 'lucide-react';
import './skills.css';

const skillGroups = [
  { title: 'Programming', number: '01', icon: Code2, skills: ['Python', 'JavaScript'] },
  { title: 'Frontend', number: '02', icon: PanelsTopLeft, skills: ['HTML', 'CSS', 'React'] },
  { title: 'AI / Machine Learning', number: '03', icon: Sparkles, skills: ['Machine Learning', 'Data Science', 'Generative AI'] },
  { title: 'AI Development', number: '04', icon: Workflow, skills: ['LLM', 'RAG', 'AI Agents', 'n8n'] },
  { title: 'Tools', number: '05', icon: Wrench, skills: ['Git', 'GitHub', 'VS Code'] },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <motion.div className="skills-heading" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
          <span className="section-label">TOOLS OF THE TRADE</span>
          <h2>My technical <span>toolkit</span></h2>
          <p>A focused set of tools for building useful software and AI-powered workflows.</p>
        </motion.div>
        <div className="skills-grid">
          {skillGroups.map(({ icon: Icon, ...group }, index) => (
            <motion.article className={`skills-card skills-card-${index + 1}`} key={group.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.06 }}>
              <div className="skill-card-heading"><span className="skills-number">{group.number}</span><Icon size={18} strokeWidth={1.6} /><span className="skill-card-rule" /></div>
              <h3>{group.title}</h3>
              <div className="skills-tags">{group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
