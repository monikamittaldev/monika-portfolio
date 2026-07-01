import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import './Footer.css';

const links = ['home','about','skills','certificates','projects','experience','contact'];

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="fb-logo">MM<span>DEV</span></div>
          <p>MERN Full Stack Developer & Android Engineer — building beautiful, scalable web experiences from Bathinda, Punjab.</p>
        </div>
        <div className="footer-links-col">
          <div className="footer-col-title">Quick Links</div>
          <ul>
            {links.map(l => (
              <li key={l}><button onClick={() => scrollTo(l)}>{l}</button></li>
            ))}
          </ul>
        </div>
        <div className="footer-connect-col">
          <div className="footer-col-title">Connect</div>
          <div className="footer-socials">
            {[
              { href:'https://github.com/monikamittaldev', icon:<FiGithub/>, label:'GitHub' },
              { href:'https://www.linkedin.com/in/monikamittal28', icon:<FiLinkedin/>, label:'LinkedIn' },
              { href:'mailto:monikagupta1728@gmail.com', icon:<FiMail/>, label:'Email' },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="fsoc" title={s.label}>{s.icon}</a>
            ))}
          </div>
          <a href="/resume.pdf" download className="btn-red" style={{fontSize:'.78rem',padding:'9px 16px',marginTop:'1rem',display:'inline-flex'}}>
            ⬇ Download CV
          </a>
        </div>
      </div>
      <div className="footer-divider"/>
      <div className="footer-bottom">
        <p>© 2026 Monika Mittal. All rights reserved.</p>
        <p>Built with <span style={{color:'var(--red)'}}>♥</span> · Bathinda, Punjab</p>
      </div>
    </footer>
  );
}
