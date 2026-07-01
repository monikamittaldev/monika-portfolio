import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiExternalLink, FiDownload, FiX } from 'react-icons/fi';
import { certificates } from '../data/portfolioData';
import './Certificates.css';

function CertModal({ cert, onClose }) {
  return (
    <AnimatePresence>
      <motion.div className="modal-overlay" onClick={onClose}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <motion.div className="modal-box" onClick={e => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.88, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.88 }}
          transition={{ duration: 0.28 }}>
          <div className="modal-header">
            <span className="modal-icon">{cert.icon}</span>
            <div>
              <div className="modal-name">{cert.name}</div>
              <div className="modal-issuer">{cert.issuer}</div>
            </div>
            <button className="modal-close" onClick={onClose}><FiX size={20}/></button>
          </div>
          <div className="modal-body">
            <iframe src={cert.pdf} title={cert.name} className="cert-iframe" />
          </div>
          <div className="modal-footer">
            <a href={cert.pdf} download className="btn-red" style={{fontSize:'.8rem',padding:'9px 18px'}}>
              <FiDownload /> Download PDF
            </a>
            <a href={cert.verifyUrl} target="_blank" rel="noreferrer" className="btn-ghost" style={{fontSize:'.8rem',padding:'9px 18px'}}>
              <FiExternalLink /> Verify Certificate
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Certificates() {
  const [selected, setSelected] = useState(null);
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section className="certs-section" id="certificates" ref={ref}>
      <div className="certs-inner">
        <div className="sec-tag">credentials</div>
        <h2 className="sec-h2">Internshala <span>Certifications</span></h2>
        <p className="sec-sub">5 module certifications completed as part of the Full Stack Development programme, Jan 2026 – Jun 2026. Signed by Sarvesh Agrawal, Founder & CEO, Internshala.</p>

        <div className="cert-grid">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.id}
              className="cert-card"
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5, borderColor: 'var(--red)' }}
            >
              <div className="cert-top">
                <div className="cert-icon-ring">{cert.icon}</div>
                <div className="cert-name">{cert.name}</div>
                <div className="cert-issuer">{cert.issuer}</div>
              </div>
              <div className="cert-bottom">
                <div className="cert-meta">
                  <span className="cert-date">📅 {cert.date}</span>
                  <span className="cert-no">No: {cert.certNo}</span>
                </div>
                <p className="cert-desc">{cert.desc}</p>
                <div className="cert-tags">
                  {cert.tags.map(t => <span key={t} className="ctag">{t}</span>)}
                </div>
                <div className="cert-footer">
                  <div className="cert-verified">✅ Verified</div>
                  <div className="cert-actions">
                    <button className="cert-view-btn" onClick={() => setSelected(cert)}>
                      View PDF
                    </button>
                    <a href={cert.verifyUrl} target="_blank" rel="noreferrer" className="cert-verify-link">
                      Verify <FiExternalLink size={11}/>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="resume-banner"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
        >
          <div>
            <div className="rb-title">📄 Download Full Resume</div>
            <div className="rb-sub">Monika Mittal · Full Stack Developer · PDF</div>
          </div>
          <a href="/resume.pdf" download className="btn-red">⬇ Download CV</a>
        </motion.div>
      </div>

      {selected && <CertModal cert={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
