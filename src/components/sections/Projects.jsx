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
            {project.link && project.link !== "#" && (
              <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
                View Source ↗
              </a>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
