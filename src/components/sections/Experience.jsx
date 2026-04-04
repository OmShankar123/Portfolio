import { motion } from 'framer-motion'
import data from '../../data/cv.json'

export default function Experience() {
  return (
    <section className="experience" id="experience">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="section-title">Professional Experience</h2>
        
        <div className="timeline">
          {data.experience.map((exp, i) => (
            <motion.div 
              key={i} 
              className="timeline-item"
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-card">
                <div className="exp-header">
                  <div>
                    <h3 className="exp-title">{exp.position}</h3>
                    <span className="exp-company">{exp.company}</span>
                  </div>
                  <div className="exp-info">
                    <span className="exp-duration">{exp.duration}</span>
                    <span className="exp-location">{exp.location}</span>
                  </div>
                </div>
                <p className="exp-desc">{exp.description}</p>
                <ul className="exp-highlights">
                  {exp.highlights.map((hl, j) => (
                    <li key={j}>{hl}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

    </section>
  )
}
