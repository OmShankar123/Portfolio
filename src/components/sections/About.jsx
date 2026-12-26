import { motion } from "framer-motion";
import data from "../../data/cv.json";
import Counter from "../ui/Counter";

export default function About() {
  return (
    <section className="about" id="about">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <span className="section-label">01 / About</span>
        <h2 className="section-title">Building mobile apps that hold up in production.</h2>
        <div className="about-grid">
          <p className="about-text">{data.personal.bio}</p>
          <div className="stats">
            <div className="stat">
              <span className="stat-value"><Counter value="3+" /></span>
              <span className="stat-label">Years of experience</span>
            </div>
            <div className="stat">
              <span className="stat-value"><Counter value="10+" /></span>
              <span className="stat-label">Apps shipped</span>
            </div>
            <div className="stat">
              <span className="stat-value"><Counter value="1" /></span>
              <span className="stat-label">NPM package published</span>
            </div>
          </div>
        </div>
      </motion.div>

    </section>
  );
}
