import { useState } from 'react';
import { Award, GraduationCap, BriefcaseBusiness, ArrowUpRight, X } from 'lucide-react';
import { motion } from 'framer-motion';

const highlights = [
  { kind: 'Education', title: 'B.Sc. Computer Science', organization: 'University Institute of Technology', period: '2021 – 2024', description: 'Completed a Bachelor of Science in Computer Science.', icon: GraduationCap },
  { kind: 'Leadership', title: 'Technical Lead', organization: 'Whiteaurax', period: 'June 2026 – Present', description: 'Leading Python, machine learning, and AI project delivery, including intelligent automation workflows with n8n.', icon: Award },
  { kind: 'Development', title: 'Associate Software Developer', organization: 'WhiteTrack Technologies', period: 'December 2025 – June 2026', description: 'Built Python and machine learning applications, AI agents, automation workflows, and frontend interfaces.', icon: BriefcaseBusiness },
];

export default function Highlights() {
  const [selected, setSelected] = useState(null);
  return <section className="highlights-section" id="highlights">
    <div className="highlights-container">
      <motion.div className="highlights-heading" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <span className="section-label">MILESTONES</span>
        <h2>Achievements &amp; <span>Credentials</span></h2>
        <p>A few milestones from my education and work so far.</p>
      </motion.div>
      <div className="highlights-grid">{highlights.map(({ icon: Icon, ...item }, index) => <motion.article className="highlight-card" key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }}>
        <div className="highlight-card-top"><Icon size={19} /><span>{item.kind}</span><time>{item.period}</time></div>
        <h3>{item.title}</h3><p className="highlight-org">{item.organization}</p><p>{item.description}</p>
        <button onClick={() => setSelected(item)}>View details <ArrowUpRight size={15} /></button>
      </motion.article>)}</div>
      <p className="highlights-note">Professional milestones from my education and experience.</p>
    </div>
    {selected && <div className="highlight-dialog-backdrop" onClick={() => setSelected(null)}>
      <div className="highlight-dialog" role="dialog" aria-modal="true" aria-labelledby="highlight-title" onClick={(event) => event.stopPropagation()}>
        <button className="highlight-dialog-close" onClick={() => setSelected(null)} aria-label="Close details"><X size={20} /></button>
        <span className="section-label">{selected.kind} · {selected.period}</span><h2 id="highlight-title">{selected.title}</h2><h3>{selected.organization}</h3><p>{selected.description}</p>
        <button className="highlight-dialog-action" onClick={() => setSelected(null)}>Close</button>
      </div>
    </div>}
  </section>;
}
