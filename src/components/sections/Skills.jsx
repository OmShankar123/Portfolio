import { motion } from 'framer-motion'
import data from '../../data/cv.json'

const groups = Object.entries(
  data.skills.reduce((acc, s) => {
    (acc[s.category] ||= []).push(s.name)
    return acc
  }, {})
)

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <span className="section-label">02 / Skills</span>
      <h2 className="section-title">Tools I work with</h2>

      <div className="skill-groups">
        {groups.map(([category, names], i) => (
          <motion.div
            key={category}
            className="skill-group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <h3 className="skill-group-title">{category}</h3>
            <div className="tech-tags">
              {names.map((name) => (
                <span key={name} className="tech-tag">{name}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
