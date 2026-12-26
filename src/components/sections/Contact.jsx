import { motion } from 'framer-motion'
import data from '../../data/cv.json'

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ width: '100%' }}
      >
        <span className="section-label">06 / Contact</span>
        <h2 className="contact-lead">Have a project or role in mind? Let's talk.</h2>
        <p className="contact-open">Open to work in {data.personal.openTo.join(', ')}.</p>
        <div>
          <a href={`mailto:${data.personal.email}`} className="contact-email">{data.personal.email}</a>
          <div className="contact-links">
            {data.personal.socials.map((social, i) => (
              <a key={i} href={social.url} className="social-link" target="_blank" rel="noopener noreferrer">
                {social.platform}
              </a>
            ))}
          </div>
        </div>
      </motion.div>

    </section>
  )
}
