import { motion } from 'framer-motion'
import data from '../../data/cv.json'

export default function Details() {
  return (
    <section id="details" className="details">
      <span className="section-label">05 / Details</span>
      <h2 className="section-title">Education &amp; more</h2>

      <motion.div
        className="details-grid"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div>
          <h3 className="details-heading">Education</h3>
          {data.education.map((edu, i) => (
            <div key={i} className="details-item">
              <strong>{edu.school}</strong>
              <span>{edu.degree}{edu.note ? ` (${edu.note})` : ''} · {edu.year}</span>
            </div>
          ))}
        </div>

        {data.achievements && (
          <div>
            <h3 className="details-heading">Achievements</h3>
            {data.achievements.map((a, i) => (
              <div key={i} className="details-item"><span>{a}</span></div>
            ))}
          </div>
        )}

        {data.languages && (
          <div>
            <h3 className="details-heading">Languages</h3>
            <div className="details-item"><span>{data.languages.join(', ')}</span></div>
          </div>
        )}
      </motion.div>
    </section>
  )
}
