import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import './Hero.css';

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.4 + 0.3,
        dx: (Math.random() - 0.5) * 0.35,
        dy: (Math.random() - 0.5) * 0.35,
        a: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(230,57,70,${p.a})`;
        ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };
  const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };

  return (
    <section className="hero" id="home">
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="hero-inner">
        <motion.div className="hero-content" variants={container} initial="hidden" animate="show">
          <motion.div className="hero-eyebrow" variants={fadeUp}>
            <span className="wave">👋</span> Hello, I'm
          </motion.div>
          <motion.h1 variants={fadeUp}>
            <span className="white">MONIKA</span><br />
            <span className="red-glow">MITTAL</span>
          </motion.h1>
          <motion.div className="hero-role-wrap" variants={fadeUp}>
            <TypeAnimation
              sequence={[
                'Full Stack Developer', 2000,
                'MERN Stack Engineer', 2000,
                'Android Developer', 2000,
                'React Developer', 2000,
              ]}
              wrapper="span"
              className="hero-role"
              repeat={Infinity}
            />
          </motion.div>
          <motion.p className="hero-tagline" variants={fadeUp}>
            From <em>Android</em> to <strong>Full Stack</strong> —<br />
            crafting modern, scalable digital experiences<br />using the MERN stack.
          </motion.p>
          <motion.div className="hero-socials" variants={fadeUp}>
            {[
              { href: 'https://github.com/monikamittaldev', icon: <FiGithub/>, label: 'GitHub' },
              { href: 'https://www.linkedin.com/in/monikamittal28', icon: <FiLinkedin/>, label: 'LinkedIn' },
              { href: 'mailto:monikagupta1728@gmail.com', icon: <FiMail/>, label: 'Email' },
            ].map(s => (
              <a key={s.label} className="soc-btn" href={s.href} target="_blank" rel="noreferrer">
                {s.icon} {s.label}
              </a>
            ))}
          </motion.div>
          <motion.div className="hero-btns" variants={fadeUp}>
            <a href="#projects" className="btn-red" onClick={e=>{e.preventDefault();document.getElementById('projects').scrollIntoView({behavior:'smooth'})}}>
              ⚡ View Projects
            </a>
            <a href="/resume.pdf" download className="btn-ghost">⬇ Download CV</a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-panel"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="code-card">
            <div className="code-header">
              <span className="dot r"/><span className="dot y"/><span className="dot g"/>
              <span className="code-fname">developer.js</span>
            </div>
            <pre className="code-body"><code>
{``}<span className="c-blue">const</span> <span className="c-green">developer</span> <span className="c-w">= {'{'}</span>{`
  `}<span className="c-y">name</span><span className="c-w">:</span> <span className="c-r">"Monika Mittal"</span><span className="c-w">,</span>{`
  `}<span className="c-y">role</span><span className="c-w">:</span> <span className="c-r">"Full Stack Dev"</span><span className="c-w">,</span>{`
  `}<span className="c-y">location</span><span className="c-w">:</span> <span className="c-r">"Bathinda, IN"</span><span className="c-w">,</span>{`
  `}<span className="c-y">experience</span><span className="c-w">:</span> <span className="c-p">3</span><span className="c-w">,</span>{`
  `}<span className="c-y">stack</span><span className="c-w">: [</span>{`
    `}<span className="c-r">"React"</span><span className="c-w">,</span> <span className="c-r">"Node.js"</span><span className="c-w">,</span>{`
    `}<span className="c-r">"MongoDB"</span><span className="c-w">,</span> <span className="c-r">"Express"</span>{`
  `}<span className="c-w">],</span>{`
  `}<span className="c-y">available</span><span className="c-w">:</span> <span className="c-green">true</span>{`
`}<span className="c-w">{'}'}</span>
            </code></pre>
          </div>
          <div className="stat-grid">
            {[['3+','Years Exp'],['8+','Projects'],['5','Certs'],['82.9%','MCA Score']].map(([n,l])=>(
              <div className="stat-card" key={l}>
                <div className="stat-num">{n}</div>
                <div className="stat-lbl">{l}</div>
              </div>
            ))}
          </div>
          <div className="quote-box">
            <p>"Code is not just what I write,<br/>it's how I solve problems."</p>
          </div>
          <div className="open-badge"><span className="pulse-dot"/>Open to Work</div>
        </motion.div>
      </div>
    </section>
  );
}
