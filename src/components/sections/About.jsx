import { motion } from "framer-motion";
import data from "../../data/cv.json";

export default function About() {
  return (
    <section className="about" id="about">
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

    </section>
  );
}
