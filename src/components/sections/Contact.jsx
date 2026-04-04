import { motion } from 'framer-motion'
import data from '../../data/cv.json'

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{ width: '100%' }}
      >
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-container glass-card">
          <p className="contact-text">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <div className="contact-links">
            {data.personal.socials.map((social, i) => (
              <a key={i} href={social.url} className="social-link" target="_blank" rel="noopener noreferrer">
                {social.platform}
              </a>
            ))}
            <a href={`mailto:${data.personal.email}`} className="btn primary">
              Email Me
            </a>
          </div>
        </div>
      </motion.div>

    </section>
  )
}
