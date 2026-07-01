import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';
import './Contact.css';

const contacts = [
  { icon: <FiMail/>, label: 'Email', value: 'monikagupta1728@gmail.com', href: 'mailto:monikagupta1728@gmail.com' },
  { icon: <FiPhone/>, label: 'Phone', value: '+91 94784 68083', href: 'tel:+919478468083' },
  { icon: <FiGithub/>, label: 'GitHub', value: 'monikamittaldev', href: 'https://github.com/monikamittaldev' },
  { icon: <FiLinkedin/>, label: 'LinkedIn', value: 'monikamittal28', href: 'https://www.linkedin.com/in/monikamittal28' },
];

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name:'', email:'', subject:'', message:'' });
  };

  return (
    <section className="contact-section" id="contact" ref={ref}>
      <div className="contact-inner">
        <div className="sec-tag">get in touch</div>
        <h2 className="sec-h2">Let's <span>Connect</span></h2>

        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55 }}
          >
            <p className="contact-intro">I'm actively looking for full-stack developer opportunities. Based in Bathinda, Punjab — open to remote and hybrid. I respond within 24 hours.</p>
            <div className="ci-list">
              {contacts.map(c => (
                <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className="ci-link">
                  <div className="ci-ico">{c.icon}</div>
                  <div>
                    <div className="ci-lbl">{c.label}</div>
                    <div className="ci-val">{c.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.15 }}
          >
            <div className="cf-title">// <span>send_message</span>()</div>
            {[
              { name:'name', label:'name', type:'text', placeholder:'Your full name' },
              { name:'email', label:'email', type:'email', placeholder:'your@email.com' },
              { name:'subject', label:'subject', type:'text', placeholder:"What's this about?" },
            ].map(f => (
              <div key={f.name} className="cf-row">
                <label>{f.label}</label>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  value={form[f.name]}
                  onChange={e => setForm(p => ({...p, [f.name]: e.target.value}))}
                  required
                />
              </div>
            ))}
            <div className="cf-row">
              <label>message</label>
              <textarea
                placeholder="Your message..."
                value={form.message}
                onChange={e => setForm(p => ({...p, message: e.target.value}))}
                required
              />
            </div>
            <button type="submit" className="cf-submit">
              {sent ? '✅ Message Sent!' : <><FiSend size={14}/> Send Message</>}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
