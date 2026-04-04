import { motion } from 'framer-motion'
import data from '../../data/cv.json'

export default function Contact() {
  return (
    <section className="contact">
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

      <style jsx>{`
        .contact {
          text-align: center;
          padding-bottom: 200px;
        }

        .section-title {
          font-size: 3rem;
          margin-bottom: 3rem;
          color: var(--accent-color);
        }

        .contact-container {
          max-width: 600px;
          margin: 0 auto;
          padding: 4rem;
        }

        .contact-text {
          font-size: 1.2rem;
          color: var(--text-dim);
          line-height: 1.6;
          margin-bottom: 3rem;
        }

        .contact-links {
          display: flex;
          flex-wrap: wrap;
          gap: 2rem;
          justify-content: center;
          align-items: center;
        }

        .social-link {
          color: var(--text-dim);
          text-decoration: none;
          font-family: var(--font-mono);
          transition: 0.3s;
        }

        .social-link:hover {
          color: var(--accent-color);
        }
      `}</style>
    </section>
  )
}
