import { motion } from "framer-motion";
import data from "../../data/cv.json";

export default function About() {
  return (
    <section className="about">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <h2 className="section-title">About Me</h2>
        <div className="about-content glass-card">
          <p>{data.personal.bio}</p>
          <div className="stats">
            <div className="stat">
              <span className="stat-value">2+</span>
              <span className="stat-label">Years Exp</span>
            </div>
            <div className="stat">
              <span className="stat-value">10+</span>
              <span className="stat-label">Apps Built</span>
            </div>
            <div className="stat">
              <span className="stat-value">99%</span>
              <span className="stat-label">Satisfaction</span>
            </div>
          </div>
        </div>
      </motion.div>

      <style jsx>{`
        .section-title {
          font-size: 3rem;
          margin-bottom: 3rem;
          color: var(--accent-color);
        }

        .about-content {
          max-width: 800px;
          line-height: 1.8;
          font-size: 1.1rem;
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
          padding-top: 2rem;
          border-top: 1px solid var(--glass-border);
        }

        .stat-value {
          display: block;
          font-size: 2.5rem;
          font-weight: bold;
          font-family: var(--font-mono);
          color: var(--accent-color);
        }

        .stat-label {
          color: var(--text-dim);
          text-transform: uppercase;
          font-size: 0.8rem;
          letter-spacing: 1px;
        }
      `}</style>
    </section>
  );
}
