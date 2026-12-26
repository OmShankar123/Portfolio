import { useState, useEffect } from "react";
import data from "./data/cv.json";
import Scene from "./components/canvas/Scene";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Details from "./components/sections/Details";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";
import Navbar from "./components/sections/Navbar";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import ScrollProgress from "./components/ui/ScrollProgress";
import Marquee from "./components/ui/Marquee";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <div className="app-container">
      <AnimatePresence>
        {loading && (
          <motion.div
            className="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="loader-content">
              <h1>{data.personal.name}</h1>
              <div className="progress-bar">
                <motion.div
                  className="progress-fill"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.5 }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ScrollProgress />
      <Scene />
      <Navbar />

      <main className="content">
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Details />
        <Contact />
      </main>

      <footer className="footer">
        <span>© 2026 {data.personal.name}</span>
        <span>{data.personal.location}</span>
      </footer>
    </div>
    </MotionConfig>
  );
}

export default App;
