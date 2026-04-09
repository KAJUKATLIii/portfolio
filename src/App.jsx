import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useScrollReveal } from './hooks/useScrollReveal';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import GamerSection from './components/GamerSection';
import MusicSection from './components/MusicSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import HUD from './components/HUD';
import Terminal from './components/Terminal';
import Loader from './components/Loader';
import { AnimatePresence } from 'framer-motion';

function App() {
  useScrollReveal();
  const { scrollYProgress } = useScroll();
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollValue, setScrollValue] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => setScrollValue(v));
    
    const handleScroll = () => {
      const sections = ['hero', 'about', 'terminal', 'projects', 'music', 'contact'];
      const scrollPos = window.scrollY + window.innerHeight / 2;

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const offsetTop = el.offsetTop;
          const offsetHeight = el.offsetHeight;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => {
      unsubscribe();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrollYProgress]);

  return (
    <div className={`min-h-screen bg-dark-950 text-white selection:bg-theme-red/30 font-sans relative ${isLoading ? 'h-screen overflow-hidden' : ''}`}>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <Loader key="loader" onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div 
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* HUD & Atmosphere */}
            <HUD activeSection={activeSection} scrollProgress={scrollValue} />
            <div className="vignette" />
            <div className="scanline-move" />

            {/* Scroll Progress Bar (Top) */}
            <motion.div
              className="fixed top-0 left-0 right-0 h-[3px] bg-theme-red origin-left z-[100] drop-shadow-[0_0_8px_rgba(220,38,38,0.8)]"
              style={{ scaleX }}
            />

            {/* Background Effect */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden text-slate-400">
              <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-theme-red/10 rounded-full blur-[120px] animate-pulse" />
              <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-theme-gold/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
              {/* Grid pattern overlay */}
              <div className="absolute inset-0 opacity-[0.03] animate-grid" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 0)', backgroundSize: '40px 40px' }} />
            </div>

            <main className="relative z-10">
              <Hero />
              <About />
              <Terminal />
              <Projects />
              <MusicSection />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
