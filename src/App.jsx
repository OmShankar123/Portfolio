import { useState, useEffect } from "react";
import data from "./data/cv.json";
import Scene from "./components/canvas/Scene";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";
import Navbar from "./components/sections/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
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

      <Scene />
      <Navbar />

      <main className="content">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <footer className="footer">
        <p>© 2026. Built with ❤️ by {data.personal.name}</p>
      </footer>
    </div>
  );
}

export default App;
