import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../data/portfolioData';
import './Skills.css';

const techChips = [
  ['⚛️','React'],['🟨','JavaScript'],['💚','Node.js'],['⬛','Express'],
  ['🍃','MongoDB'],['🎨','Tailwind'],['🔴','Redux'],['🤖','Android'],
  ['☕','Java'],['🐘','PHP'],['🐙','Git/GitHub'],['🔑','JWT'],['📮','REST API'],['🔵','Vite'],
];

const catIcons = { Frontend:'⚛️ Frontend', Backend:'🗄️ Backend', Mobile:'📱 Mobile', Tools:'🛠️ Tools' };

function SkillBar({ name, pct, inView }) {
  return (
    <div className="skill-bar">
      <div className="sb-row">
        <span className="sb-name">{name}</span>
        <span className="sb-pct">{pct}%</span>
      </div>
      <div className="sb-track">
        <motion.div
          className="sb-fill"
          initial={{ width: 0 }}
          animate={{ width: inView ? `${pct}%` : 0 }}
          transition={{ duration: 1.1, ease: 'easeOut', delay: 0.2 }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="skills-section" id="skills" ref={ref}>
      <div className="skills-inner">
        <div className="sec-tag">technologies i work with</div>
        <h2 className="sec-h2">Skills &amp; <span>Tech Stack</span></h2>
        <p className="sec-sub">Built from shipping real projects — not just tutorials.</p>

        <div className="skills-cats">
          {Object.entries(skills).map(([cat, items], i) => (
            <motion.div
              className="skill-cat"
              key={cat}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="sc-title">{catIcons[cat]}</div>
              {items.map(s => <SkillBar key={s.name} {...s} inView={inView} />)}
            </motion.div>
          ))}
        </div>

        <div className="tech-chips">
          {techChips.map(([icon, name]) => (
            <motion.div
              key={name}
              className="tech-chip"
              whileHover={{ borderColor: 'var(--red)', color: 'var(--text)', y: -2 }}
            >
              <span>{icon}</span> {name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
