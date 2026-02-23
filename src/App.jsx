import React, { useState, useEffect } from 'react';
import { Menu, ArrowUpRight, X } from 'lucide-react';
import Marquee from 'react-fast-marquee';
import { motion, useScroll, useTransform } from 'framer-motion';
import './App.css';

function RevealText({ text, delay = 0 }) {
  const letters = text.split("");
  return (
    <span style={{ display: 'inline-block', overflow: 'hidden', lineHeight: '0.85', padding: '0.05em 0' }}>
      {letters.map((char, index) => (
        <motion.span
          key={index}
          style={{ display: 'inline-block' }}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: delay + index * 0.05 }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

function RevealLine({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "0px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [theme, setTheme] = useState('light');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const yImage = useTransform(scrollY, [0, 1000], [0, 200]);

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    try {
      const response = await fetch("https://formsubmit.co/ajax/suyashshinde360@gmail.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: "New message from Portfolio!",
        })
      });
      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setFormStatus(''), 5000);
      } else {
        setFormStatus('error');
        setTimeout(() => setFormStatus(''), 5000);
      }
    } catch (error) {
      setFormStatus('error');
      setTimeout(() => setFormStatus(''), 5000);
    }
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="app-wrapper">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-left">
          <button className="menu-btn" aria-label="Menu" onClick={() => setIsMenuOpen(true)}>
            <Menu size={28} strokeWidth={1.5} />
          </button>
        </div>
        <div className="nav-center">
          <a href="#" className="logo">Suyash.</a>
        </div>
        <div className="nav-right">
          <div className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
            <motion.div
              className="toggle-thumb"
              layout
              transition={{ type: "spring", stiffness: 700, damping: 30 }}
            />
          </div>
          <a href="#contact" className="cta-btn">Contact Me</a>
        </div>
      </nav>

      {/* FULLSCREEN MENU OVERLAY */}
      <motion.div
        className="menu-overlay"
        initial={{ y: "-100%" }}
        animate={{ y: isMenuOpen ? "0%" : "-100%" }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="menu-overlay-header">
          <button className="menu-btn" onClick={() => setIsMenuOpen(false)}>
            <X size={32} />
          </button>
        </div>
        <div className="menu-overlay-links">
          <a href="#about" onClick={() => setIsMenuOpen(false)}>ABOUT</a>
          <a href="#experience" onClick={() => setIsMenuOpen(false)}>EXPERIENCE</a>
          <a href="#projects" onClick={() => setIsMenuOpen(false)}>PROJECTS</a>
          <a href="#education" onClick={() => setIsMenuOpen(false)}>EDUCATION</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>CONTACT</a>
        </div>
      </motion.div>

      {/* HERO SECTION */}
      <section className="hero">
        <motion.div
          className="hero-tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          DEVELOPING WEBSITES SINCE — Y:2023
        </motion.div>

        <div className="hero-title-wrapper">
          <div className="hero-title-lines">
            <h1 className="hero-title first-name">
              <RevealText text="SUYASH" />
            </h1>
            <h1 className="hero-title last-name">
              <RevealText text="SHINDE" delay={0.2} />
            </h1>
          </div>

          <div className="hero-image-wrapper">
            <motion.div
              className="hero-image-container"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "clamp(200px, 26vw, 320px)", opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              style={{ y: yImage }}
              drag
              dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
              dragElastic={0.25}
              whileHover={{ cursor: "grab" }}
              whileDrag={{ scale: 1.05, cursor: "grabbing" }}
            >
              <motion.img
                src="/profile.jpg"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1570158268183-d296b2892211?q=80&w=800&auto=format&fit=crop'; }}
                alt="Suyash Shinde"
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                draggable="false"
                style={{ userSelect: 'none', pointerEvents: 'none' }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="marquee-container">
        <Marquee gradient={false} speed={80} autoFill={true}>
          <div className="marquee-text">
            REACT.JS <span className="marquee-star">✦</span>
            NODE.JS <span className="marquee-star">✦</span>
            MONGODB <span className="marquee-star">✦</span>
            EXPRESS <span className="marquee-star">✦</span>
            TYPESCRIPT <span className="marquee-star">✦</span>
            TAILWIND <span className="marquee-star">✦</span>
          </div>
        </Marquee>
      </section>

      {/* ABOUT SUMMARY */}
      <section className="section" id="about">
        <div className="grid-row" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '4rem' }}>
          <div className="grid-label">
            <RevealLine>PROFESSIONAL SUMMARY</RevealLine>
          </div>
          <div className="grid-content huge-text" style={{ textAlign: "justify" }}>
            <RevealLine>
              Results-oriented Full Stack Developer with specialized expertise in the MERN stack (MongoDB, Express.js, React.js, Node.js). Proven track record of enhancing application scalability and boosting administrative efficiency through agile development practices. Passionate about integrating Generative AI into modern web architectures to solve complex user problems.
            </RevealLine>
          </div>
        </div>
      </section>

      {/* SKILLS SET SECTION */}
      <section className="section">
        <div className="grid-row" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '4rem' }}>
          <div className="grid-label">
            <RevealLine>TECHNICAL SKILLS</RevealLine>
          </div>
          <div className="grid-content">
            <div className="experience-item">
              <RevealLine><div className="exp-title">Languages</div></RevealLine>
              <RevealLine><div className="exp-date">JavaScript (ES6+), Java, HTML5, CSS3, TypeScript (Basic)</div></RevealLine>
            </div>
            <div className="experience-item">
              <RevealLine><div className="exp-title">Frontend</div></RevealLine>
              <RevealLine><div className="exp-date">React.js, Redux Toolkit, Bootstrap, Responsive Web Design, Tailwind CSS</div></RevealLine>
            </div>
            <div className="experience-item">
              <RevealLine><div className="exp-title">Backend</div></RevealLine>
              <RevealLine><div className="exp-date">Node.js, Express.js, RESTful APIs, JWT Authentication</div></RevealLine>
            </div>
            <div className="experience-item">
              <RevealLine><div className="exp-title">Databases</div></RevealLine>
              <RevealLine><div className="exp-date">MongoDB, Supabase</div></RevealLine>
            </div>
            <div className="experience-item" style={{ paddingBottom: 0 }}>
              <RevealLine><div className="exp-title">Tools & Methodologies</div></RevealLine>
              <RevealLine><div className="exp-date">Git, GitHub, Postman, Visual Studio Code, Figma, Cursor IDE, Agile, Scrum, SDLC, CI/CD, AI-Assisted Development</div></RevealLine>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section" id="experience">
        <div className="grid-row" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '4rem' }}>
          <div className="grid-label">
            <RevealLine>PROFESSIONAL EXPERIENCE</RevealLine>
          </div>
          <div className="grid-content">
            <div className="experience-item project-exp">
              <div className="exp-header">
                <RevealLine><div className="exp-title">Full Stack Developer Intern</div></RevealLine>
                <RevealLine><div className="exp-date">July 2025 – Jan 2026</div></RevealLine>
              </div>
              <RevealLine><div className="exp-company">Seven Mentor & Training Pvt. Ltd., Pune</div></RevealLine>
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} className="small-desc">
                <ul className="custom-bullets">
                  <li>Developed TeamSync, a comprehensive Employee Management System using the MERN Stack to digitize workforce tracking.</li>
                  <li>Implemented complex backend logic for attendance tracking and payroll calculations, ensuring data accuracy across user roles.</li>
                  <li>Recognized for rapid skill acquisition, quickly adapting to new React patterns and effectively collaborating with the engineering team to meet project milestones.</li>
                </ul>
              </motion.div>
            </div>

            <div className="experience-item project-exp" style={{ borderBottom: 'none', paddingBottom: 0 }}>
              <div className="exp-header">
                <RevealLine><div className="exp-title">Software Developer Intern</div></RevealLine>
                <RevealLine><div className="exp-date">Jan 2025 – Jul 2025</div></RevealLine>
              </div>
              <RevealLine><div className="exp-company">Aaryak Solutions Pvt. Ltd., Ratnagiri</div></RevealLine>
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} className="small-desc">
                <ul className="custom-bullets">
                  <li>Spearheaded development of the Smart Campus Recruitment System, streamlining the hiring process for students and recruiters.</li>
                  <li>Engineered a secure backend using Node.js and Express.js, implementing JWT-based authentication and GridFS resume storage, improving data security and retrieval speeds.</li>
                  <li>Collaborated within a 3-member Agile team to streamline workflows for TPOs and volunteers, resulting in a 25% increase in operational efficiency.</li>
                  <li>Translated complex requirements into deployable software, strictly adhering to the SDLC.</li>
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section" id="projects">
        <div className="grid-row" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '4rem' }}>
          <div className="grid-label">
            <RevealLine>PROJECTS</RevealLine>
          </div>
          <div className="projects-grid">

            <a href="https://mental-wellbeing-app-cf86.vercel.app" target="_blank" rel="noreferrer" className="project-card-wrapper">
              <motion.div
                className="project-card"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                whileHover="hover"
              >
                <div className="project-content">
                  <div className="project-header">
                    <h3 className="project-title">Emergency and Mental Wellbeing System</h3>
                    <motion.div className="arrow-icon" variants={{ hover: { x: 5, y: -5, rotate: 45 } }} transition={{ duration: 0.3 }}>
                      <ArrowUpRight size={32} />
                    </motion.div>
                  </div>
                  <div className="exp-date" style={{ color: '#a1a1a1', marginBottom: '1rem' }}>Oct 2024 – Dec 2024</div>
                  <div className="project-desc">
                    <ul className="custom-bullets">
                      <li>Developed a full-stack wellbeing platform under the Infosys SpringBoard Internship Program.</li>
                      <li>Implemented real-time SOS alerts via WebSockets (Socket.io) to instantly notify emergency contacts.</li>
                      <li>Built persistent data storage modules for exercise tracking and mental wellbeing resources.</li>
                    </ul>
                  </div>
                  <div className="tech-stack">
                    <span className="tech-tag">MongoDB</span>
                    <span className="tech-tag">Express.js</span>
                    <span className="tech-tag">React.js</span>
                    <span className="tech-tag">Node.js</span>
                  </div>
                </div>
              </motion.div>
            </a>

            <a href="https://awaastech.vercel.app" target="_blank" rel="noreferrer" className="project-card-wrapper">
              <motion.div
                className="project-card"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                whileHover="hover"
              >
                <div className="project-content">
                  <div className="project-header">
                    <h3 className="project-title">Housing Society Management System</h3>
                    <motion.div className="arrow-icon" variants={{ hover: { x: 5, y: -5, rotate: 45 } }} transition={{ duration: 0.3 }}>
                      <ArrowUpRight size={32} />
                    </motion.div>
                  </div>
                  <div className="exp-date" style={{ color: '#a1a1a1', marginBottom: '1rem' }}>Sept 2023 – Jan 2024</div>
                  <div className="project-desc">
                    <ul className="custom-bullets">
                      <li>Designed a centralized housing management dashboard handling member registration and maintenance tracking.</li>
                      <li>Improved usability through a responsive UI, boosting admin productivity by 20% using dashboard-driven workflows.</li>
                    </ul>
                  </div>
                  <div className="tech-stack">
                    <span className="tech-tag">MongoDB</span>
                    <span className="tech-tag">Express.js</span>
                    <span className="tech-tag">React.js</span>
                    <span className="tech-tag">Node.js</span>
                  </div>
                </div>
              </motion.div>
            </a>

          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section" id="education">
        <div className="grid-row" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '4rem' }}>
          <div className="grid-label">
            <RevealLine>EDUCATION</RevealLine>
          </div>
          <div className="grid-content">
            <div className="experience-item project-exp">
              <div className="exp-header">
                <RevealLine><div className="exp-title">Master of Computer Applications (MCA)</div></RevealLine>
                <RevealLine><div className="exp-date">Aug 2023 – June 2025</div></RevealLine>
              </div>
              <RevealLine><div className="exp-company">Finolex Academy of Management and Technology, Ratnagiri</div></RevealLine>
              <RevealLine><div className="small-desc">CGPA: 8.35</div></RevealLine>
            </div>

            <div className="experience-item project-exp" style={{ borderBottom: 'none', paddingBottom: 0 }}>
              <div className="exp-header">
                <RevealLine><div className="exp-title">Bachelor of Computer Science</div></RevealLine>
                <RevealLine><div className="exp-date">June 2020 – April 2023</div></RevealLine>
              </div>
              <RevealLine><div className="exp-company">Kankavli College, Sindhudurg</div></RevealLine>
              <RevealLine><div className="small-desc">CGPA: 9.20</div></RevealLine>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATES */}
      <section className="section" id="certificates">
        <div className="grid-row" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '4rem' }}>
          <div className="grid-label">
            <RevealLine>CERTIFICATES</RevealLine>
          </div>
          <div className="grid-content">
            <div className="experience-item project-exp" style={{ borderBottom: 'none', paddingBottom: 0, paddingTop: 0 }}>
              <div className="small-desc">
                <ul className="custom-bullets">
                  <li>MERN Stack Certification – SevenMentor Pvt. Ltd. (Jan 2026)</li>
                  <li>n8n Course: No Code AI Agent Builder – Simplilearn (Aug 2025)</li>
                  <li>Generative AI Software Development – Simplilearn (Jul 2025)</li>
                  <li>Prompt Engineering for Generative AI – LinkedIn Learning (Jul 2024)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="section" id="contact">
        <div className="grid-row" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '4rem' }}>
          <div className="grid-label">
            <RevealLine>CONTACT ME</RevealLine>
          </div>
          <div className="grid-content">
            <form onSubmit={handleFormSubmit} className="contact-form">
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <textarea
                  placeholder="Your Message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="form-input form-textarea"
                ></textarea>
              </div>
              <button type="submit" className="form-submit-btn" disabled={formStatus === 'sending'}>
                {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
              {formStatus === 'success' && <p className="form-msg success">Message sent successfully!</p>}
              {formStatus === 'error' && <p className="form-msg error">Oops! Something went wrong.</p>}
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <motion.div
          className="footer-inner"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="footer-title-wrap">
            <h2 className="footer-title">AVAILABLE FOR WORK</h2>
          </div>
          <div className="footer-links" style={{ flexDirection: 'column', gap: '1.5rem', alignItems: 'center' }}>
            <a href="mailto:suyashshinde360@gmail.com" className="footer-link">suyashshinde360@gmail.com</a>
            <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <a href="https://github.com/SuyashShinde10" target="_blank" rel="noreferrer" className="footer-link">GITHUB</a>
              <a href="https://www.linkedin.com/in/suyash-shinde-9ba15b2b8" target="_blank" rel="noreferrer" className="footer-link">LINKEDIN</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; {new Date().getFullYear()} Suyash Sandip Shinde.</span>
            <span>Pune, Maharashtra</span>
          </div>
        </motion.div>
      </footer>
    </div>
  );
}
