import { motion } from 'framer-motion'
import data from '../../data/cv.json'

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <span className="section-label">04 / Projects</span>
      <h2 className="section-title">Selected work</h2>

      <div className="projects-grid">
        {data.projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-row"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
            <div>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.description}</p>
            <div className="tech-tags">
              {project.tech.map((t, i) => (
                <span key={i} className="tech-tag">{t}</span>
              ))}
            </div>
            {project.link && project.link !== "#" && (
              <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
                View project ↗
              </a>
            )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
