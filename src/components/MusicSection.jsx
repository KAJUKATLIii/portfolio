import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import useSound from '../hooks/useSound';

const MusicSection = () => {
  const { playSound } = useSound();
  return (
    <section id="music" className="py-24 px-6 max-w-7xl mx-auto reveal">
      <SectionTitle title="Audio Library" subtitle="Stream my tracks — KAJUKATLI" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
        className="p-8 border border-white/10 relative overflow-hidden bg-white/5 w-full max-w-4xl mx-auto flex flex-col justify-between shine-effect"
      >
        {/* Top Info Header */}
        <div className="flex flex-wrap items-center justify-between mb-6 relative z-10 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-[0.3em]">Live Feed / Spotify</span>
          </div>
          <motion.div 
            className="flex gap-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.15 }
              }
            }}
          >
            {[
              { name: "Spotify", link: "https://open.spotify.com/artist/05WbUMWFoKEvMsNe9mNxN7", icon: "https://cdn.simpleicons.org/spotify/1DB954" },
              { name: "JioSaavn", link: "https://www.jiosaavn.com/artist/kajukatli-songs/v,eC5YfYJJM_", icon: "https://cdn.simpleicons.org/jio/2BC5B4" },
              { name: "Amazon", link: "https://music.amazon.in/artists/B0GH2B778C/kajukatli", icon: "https://img.icons8.com/?size=100&id=3TE5FcLikFfj&format=png&color=000000" },
              { name: "Apple", link: "https://music.apple.com/us/artist/kajukatli/1869692508", icon: "https://cdn.simpleicons.org/applemusic/FA57C1" },
            ].map((s, i) => (
              <motion.a key={i} href={s.link} target="_blank" rel="noreferrer" title={s.name}
                variants={{ hidden: { opacity: 0, scale: 0.5 }, visible: { opacity: 1, scale: 1, transition: { type: "spring" } } }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={() => playSound('hover')}
                onClick={() => playSound('click')}
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-theme-gold/20 transition-colors"
               >
                <img src={s.icon} alt={s.name} className="w-4 h-4 object-contain" />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Embed Container */}
        <div className="w-full relative z-10 flex-1 min-h-[352px]">
          <iframe
            style={{ borderRadius: '12px', border: 'none' }}
            src="https://open.spotify.com/embed/artist/05WbUMWFoKEvMsNe9mNxN7?utm_source=generator&theme=0"
            width="100%"
            height="352"
            allowFullScreen=""
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          ></iframe>
        </div>

        {/* Corner Decorative Elements */}
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-theme-red/30" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-theme-red/30" />
      </motion.div>
    </section>
  );
};

export default MusicSection;

