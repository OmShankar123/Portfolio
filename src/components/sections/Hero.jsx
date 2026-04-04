import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import data from '../../data/cv.json'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <motion.div
        className="hero-content glass-hero"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <span className="accent-text">Hello, I'm</span>
        <h1 className="hero-title">{data.personal.name}</h1>
        <h2 className="hero-role">{data.personal.role}</h2>
        <p className="hero-bio">{data.personal.bio}</p>
        
        <div className="cta-container">
          <a 
            href="#projects" 
            className="btn primary"
            onClick={(e) => {
              e.preventDefault();
              const el = document.querySelector('#projects');
              if (el) {
                const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
                window.scrollTo({ top, behavior: 'smooth' });
              }
            }}
          >
            View Projects
          </a>
          <Link to="/resume" className="btn secondary">Get Resume</Link>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <div className="arrow">
          <span></span>
          <span></span>
        </div>
      </motion.div>

    </section>
  )
}
