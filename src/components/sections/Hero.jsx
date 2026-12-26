import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import data from '../../data/cv.json'
import Typewriter from '../ui/Typewriter'
import CodeCard from '../ui/CodeCard'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <span className="hero-status">Open to work · {data.personal.openTo.join(', ')}</span>
        <h1 className="hero-title" aria-label={data.personal.name}>
          {data.personal.name.split(' ').map((word, i) => (
            <span key={i} className="word-mask" aria-hidden="true">
              <motion.span
                className="word"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>
        <h2 className="hero-role">
          <Typewriter words={[data.personal.role, 'React & Next.js Developer', 'AI-assisted Builder']} />
        </h2>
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
      <CodeCard />
    </section>
  )
}
