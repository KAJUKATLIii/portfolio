import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import GlowButton from './GlowButton';

const Hero = () => {
  const [tagline, setTagline] = useState('');
  const fullTagline = "Developer • Gamer • Musician";
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullTagline.length) {
      const timeout = setTimeout(() => {
        setTagline((prev) => prev + fullTagline[index]);
        setIndex((prev) => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center pt-20 px-6 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10"
      >
        <div className="mb-6 inline-block py-1 px-3 border border-theme-red/30 bg-theme-red/5 font-mono text-[10px] uppercase tracking-[0.4em] text-theme-red">
          System.Initialize(Status: Online)
        </div>

        <h1 className="text-6xl md:text-9xl font-black mb-4 tracking-tighter uppercase italic leading-none drop-shadow-2xl">
          <div className="glitch-wrapper">
             <span className="glitch-text inline-block" data-text="Sharon">Sharon</span>
          </div>
          <br />
          <div className="glitch-wrapper">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-theme-red to-theme-gold drop-shadow-[0_0_15px_rgba(220,38,38,0.5)] glitch-text inline-block" data-text="BABU">BABU</span>
          </div>
        </h1>

        <div className="h-8 mb-12 flex justify-center">
          <div className="glitch-wrapper">
            <p className="text-xl md:text-2xl text-slate-400 hover:text-white transition-colors duration-300 font-mono tracking-wider glitch-text inline-block cursor-default" data-text={tagline}>
              {tagline}
              <span className="inline-block w-2 h-6 bg-theme-red ml-1 animate-pulse" />
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <GlowButton variant="red" onClick={() => scrollToSection('projects')}>
            View Projects
          </GlowButton>
          <GlowButton variant="gold" onClick={() => scrollToSection('music')}>
            Listen to Music
          </GlowButton>
        </div>
      </motion.div>

      {/* Decorative HUD Elements */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 hidden lg:block opacity-20 pointer-events-none">
        <div className="flex flex-col gap-4 font-mono text-[10px] text-theme-gold">
          <div>[X] SECTOR_01</div>
          <div>[X] SECTOR_02</div>
          <div>[ ] SECTOR_03</div>
          <div className="h-[200px] w-[1px] bg-gradient-to-b from-theme-gold to-transparent ml-2" />
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-[1px] h-12 bg-gradient-to-b from-theme-red to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
