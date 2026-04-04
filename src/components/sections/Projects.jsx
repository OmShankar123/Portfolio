import { motion } from 'framer-motion'
import data from '../../data/cv.json'

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        Featured Projects
      </motion.h2>

      <div className="projects-grid">
        {data.projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-card glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
          >
            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.description}</p>
            <div className="tech-tags">
              {project.tech.map((t, i) => (
                <span key={i} className="tech-tag">{t}</span>
              ))}
            </div>
            <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
              View Source ↗
            </a>
          </motion.div>
        ))}
      </div>

      <style jsx>{`
        .projects {
          background: rgba(0,0,0,0.3);
        }

        .section-title {
          font-size: 3rem;
          margin-bottom: 4rem;
          color: var(--accent-color);
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .project-title {
            margin-bottom: 1rem;
            color: #fff;
            font-size: 1.5rem;
        }

        .project-desc {
          color: var(--text-dim);
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .tech-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 2rem;
        }

        .tech-tag {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          background: var(--accent-alt);
          color: #fff;
          padding: 0.25rem 0.75rem;
          border-radius: 4px;
        }

        .project-link {
          color: var(--accent-color);
          text-decoration: none;
          font-family: var(--font-mono);
          font-weight: bold;
          font-size: 0.9rem;
        }

        .project-link:hover {
          text-decoration: underline;
        }
      `}</style>
    </section>
  )
}
