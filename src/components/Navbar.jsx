import { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import './Navbar.css';

const links = ['home','about','skills','certificates','projects','experience','contact'];

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = links.map(id => document.getElementById(id)).filter(Boolean);
      let cur = 'home';
      sections.forEach(s => { if (window.scrollY >= s.offsetTop - 90) cur = s.id; });
      setActive(cur);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <a href="#home" className="nav-logo" onClick={e => { e.preventDefault(); scrollTo('home'); }}>
        <div className="logo-badge">
          <span>MM</span>
          <span className="logo-sub">DEV</span>
        </div>
        <span className="nav-name">Monika <span>Mittal</span></span>
      </a>

      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {links.map(l => (
          <li key={l}>
            <button
              className={active === l ? 'active' : ''}
              onClick={() => scrollTo(l)}
            >
              {l}
            </button>
          </li>
        ))}
      </ul>

      <div className="nav-right">
        <a href="/resume.pdf" download className="nav-hire">⬇ Resume</a>
        <button className="menu-btn" onClick={() => setMenuOpen(o => !o)}>
          {menuOpen ? <FiX size={22}/> : <FiMenu size={22}/>}
        </button>
      </div>
    </nav>
  );
}
