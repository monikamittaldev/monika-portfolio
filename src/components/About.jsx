import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './About.css';

const journey = [
  { icon: '🤖', name: 'Android\nDeveloper' },
  { icon: '☕', name: 'Java\nKotlin' },
  { icon: '🐘', name: 'PHP\nDevelopment' },
  { icon: '⚛️', name: 'React\nDevelopment' },
  { icon: '💚', name: 'Node.js\nExpress' },
  { icon: '🍃', name: 'MongoDB\nMERN Stack' },
];

const focuses = [
  'Building scalable MERN stack applications',
  'Improving System Design & DSA skills',
  'Creating clean & maintainable code',
  'Learning new technologies every day',
  'Sharing knowledge & growing together',
];

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const fade = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

  return (
    <section className="about-section" id="about" ref={ref}>
      <div className="about-inner">
        <div className="sec-tag">about me</div>
        <h2 className="sec-h2">My <span>Journey</span></h2>

        <div className="about-grid">
          <motion.div variants={fade} initial="hidden" animate={inView ? 'show' : 'hidden'}>
            <div className="about-text">
              <p>Hi, I'm Monika Mittal, a Full Stack Developer with 3+ years of professional experience building Android and web applications. I specialize in creating responsive, scalable and user-friendly applications using modern technologies.</p>
              <p>My journey started with Android development at RedLizard Studioz, evolved through educational tech at Smartedge Education, and in 2026 I made a deliberate pivot to the MERN stack through Internshala's Full Stack Development programme.</p>
              <p>I love turning ideas into real-world digital products — from database schema design to polished React UIs.</p>
            </div>
            <div className="focus-title">🚀 Currently focused on</div>
            <ul className="focus-list">
              {focuses.map(f => <li key={f}>{f}</li>)}
            </ul>
          </motion.div>

          <motion.div variants={fade} initial="hidden" animate={inView ? 'show' : 'hidden'} transition={{ delay: 0.2 }}>
            <div className="journey-label">⚡ Tech Evolution</div>
            <div className="journey-steps">
              {journey.map((s, i) => (
                <div key={s.icon} className="journey-item">
                  <motion.div
                    className="j-icon"
                    whileHover={{ scale: 1.15, borderColor: 'var(--red)' }}
                  >{s.icon}</motion.div>
                  <div className="j-name">{s.name}</div>
                  {i < journey.length - 1 && <div className="j-arrow">→</div>}
                </div>
              ))}
            </div>
            <div className="achieve-box">
              <div className="achieve-tag">// achievement unlocked</div>
              <p>🏆 1st Place — C Programming Competition (2014)</p>
              <p>⭐ Top 3 Academic Ranker — MCA Semesters</p>
              <p>⭐ Top 3 Academic Ranker — BCA Final Year</p>
              <p>🎓 MCA, Chitkara University — 82.9%</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
