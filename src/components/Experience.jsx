import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { experience, education } from '../data/portfolioData';
import './Experience.css';

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section className="exp-section" id="experience" ref={ref}>
      <div className="exp-inner">
        <div className="sec-tag">background</div>
        <h2 className="sec-h2">Experience &amp; <span>Education</span></h2>

        <div className="exp-grid">
          <div>
            <div className="col-tag">// work_experience</div>
            <div className="timeline">
              {experience.map((item, i) => (
                <motion.div
                  key={i}
                  className="tl-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                >
                  <div className="tl-dot" />
                  <div className="tl-date">{item.date}</div>
                  <div className="tl-title">{item.title}</div>
                  <div className="tl-company">{item.company}</div>
                  <ul className="tl-list">
                    {item.points.map((p, j) => <li key={j}>{p}</li>)}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <div className="col-tag">// education</div>
            <div className="edu-cards">
              {education.map((e, i) => (
                <motion.div
                  key={i}
                  className="edu-card"
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  whileHover={{ borderColor: 'var(--border2)' }}
                >
                  <div className="edu-degree">{e.degree}</div>
                  <div className="edu-school">{e.school}</div>
                  <div className="edu-row">
                    <span className="edu-year">{e.year}</span>
                    <span className="edu-pct">{e.pct}</span>
                  </div>
                </motion.div>
              ))}
              <div className="achieve-mini">
                <div className="col-tag" style={{marginBottom:'.8rem'}}>// achievements</div>
                <p>🏆 1st Place — C Programming Competition (2014)</p>
                <p>⭐ Top 3 Academic Ranker — MCA Semesters</p>
                <p>⭐ Top 3 Academic Ranker — BCA Final Year</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
