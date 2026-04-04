import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import data from '../../data/cv.json'

export default function Hero() {
  return (
    <section className="hero">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <span className="accent-text">Hello, I'm</span>
        <h1 className="hero-title">{data.personal.name}</h1>
        <h2 className="hero-role">{data.personal.role}</h2>
        <p className="hero-bio">{data.personal.bio}</p>
        
        <div className="cta-container">
          <a href="#projects" className="btn primary">View Projects</a>
          <Link to="/resume" className="btn secondary">Get Resume</Link>
        </div>
      </motion.div>

      <style jsx>{`
        .hero {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          text-align: left;
        }

        .accent-text {
          color: var(--accent-color);
          font-family: var(--font-mono);
          margin-bottom: 1rem;
          display: block;
        }

        .hero-title {
          font-size: clamp(3rem, 10vw, 6rem);
          line-height: 1;
        }

        .hero-role {
          font-size: clamp(1.5rem, 5vw, 2.5rem);
          color: var(--text-dim);
          margin-top: 1rem;
        }

        .hero-bio {
          max-width: 600px;
          margin-top: 2rem;
          font-size: 1.2rem;
          color: var(--text-dim);
        }

        .cta-container {
          display: flex;
          gap: 1.5rem;
          margin-top: 3rem;
        }

        .btn {
          padding: 1rem 2.5rem;
          border-radius: 8px;
          text-decoration: none;
          font-family: var(--font-mono);
          font-weight: bold;
          transition: 0.3s;
        }

        .btn.primary {
          background: var(--accent-color);
          color: var(--bg-color);
        }

        .btn.primary:hover {
          background: #fff;
          box-shadow: 0 0 30px var(--accent-color);
        }

        .btn.secondary {
          border: 1px solid var(--accent-color);
          color: var(--accent-color);
        }
      `}</style>
    </section>
  )
}
