import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { projects } from '../data/portfolioData';
import './Projects.css';

export default function Projects() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section className="projects-section" id="projects" ref={ref}>
      <div className="projects-inner">
        <div className="sec-tag">portfolio</div>
        <h2 className="sec-h2">Featured <span>Projects</span></h2>
        <p className="sec-sub">Production-grade applications built from scratch — full stack to mobile.</p>

        <div className="proj-grid">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              className="proj-card"
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {p.featured && <div className="featured-badge">⭐ Capstone</div>}
              <div className="proj-cat">{p.cat}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="proj-tech">
                {p.tech.map(t => <span key={t} className="ptag">{t}</span>)}
              </div>
              <div className="proj-links">
                <a href={p.github} target="_blank" rel="noreferrer" className="proj-link">
                  <FiGithub size={14}/> GitHub →
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="github-cta"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <span>View all repositories on</span>
          <a href="https://github.com/monikamittaldev" target="_blank" rel="noreferrer" className="btn-ghost" style={{padding:'8px 18px',fontSize:'.8rem'}}>
            <FiGithub /> github.com/monikamittaldev
          </a>
        </motion.div>
      </div>
    </section>
  );
}
