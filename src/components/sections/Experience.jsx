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
        <span className="section-label">03 / Experience</span>
        <h2 className="section-title">Where I've worked</h2>
        
        <div>
          {data.experience.map((exp, i) => (
            <motion.div 
              key={i} 
              className="exp-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="exp-info">
                <span className="exp-duration">{exp.duration}</span>
                <span className="exp-location">{exp.location}</span>
              </div>
              <div>
                <h3 className="exp-title">{exp.position}</h3>
                <span className="exp-company">{exp.company}</span>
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
