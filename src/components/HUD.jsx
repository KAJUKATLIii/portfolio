import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import useSound from '../hooks/useSound';
import { Volume2, VolumeX } from 'lucide-react';

const HUD = ({ activeSection, scrollProgress }) => {
  const [time, setTime] = useState(new Date());
  const [isMuted, setIsMuted] = useState(false);
  const { playSound } = useSound();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Trigger sound on section change
  useEffect(() => {
    if (activeSection) {
      playSound('scan');
    }
  }, [activeSection, playSound]);

  const toggleMute = () => {
    const newMute = !isMuted;
    setIsMuted(newMute);
    window.HUD_MUTE = newMute;
    if (!newMute) playSound('click');
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: '2-digit' 
    }).toUpperCase();
  };

  const sectionMap = {
    'hero': '01',
    'about': '02',
    'terminal': '03',
    'projects': '04',
    'music': '05',
    'contact': '06'
  };

  const sectionNumber = sectionMap[activeSection?.toLowerCase()] || '00';

  return (
    <div className="fixed inset-0 pointer-events-none z-[90] font-mono text-[10px] uppercase tracking-widest text-slate-400">
      {/* Top Left: System Info */}
      <div className="absolute top-8 left-8 flex flex-col gap-1 pointer-events-auto">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-theme-red animate-pulse" />
          <span className="text-white font-bold">KAJU_SYSTEM_v1.0.4</span>
        </div>
        <div className="text-theme-red/60 flex items-center gap-2">
          <span>Status: <span className="text-green-500">OPTIMAL</span></span>
          <button 
            onClick={toggleMute}
            onMouseEnter={() => playSound('hover')}
            className="hover:text-white transition-colors"
            title={isMuted ? "Unmute HUD" : "Mute HUD"}
          >
            {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
          </button>
        </div>
        <div className="w-32 h-[1px] bg-gradient-to-r from-theme-red/40 to-transparent" />
      </div>

      {/* Top Right: Date/Time */}
      <div className="absolute top-8 right-8 text-right flex flex-col gap-1">
        <div className="text-white">{formatDate(time)}</div>
        <div className="text-theme-gold font-bold text-sm tracking-[0.2em]">{formatTime(time)}</div>
        <div className="flex justify-end">
          <div className="w-32 h-[1px] bg-gradient-to-l from-theme-gold/40 to-transparent" />
        </div>
      </div>

      {/* Bottom Left: Active Section */}
      <div className="absolute bottom-8 left-8 flex flex-col gap-2">
        <div className="w-[1px] h-12 bg-gradient-to-t from-theme-red/40 to-transparent mb-1" />
        <div className="flex items-end gap-3">
          <div className="text-[40px] font-black leading-none text-white/5 select-none">
            {sectionNumber}
          </div>
          <div className="pb-1">
            <div className="text-theme-red text-[8px] mb-1">CURRENT_LOCATION</div>
            <motion.div 
              key={activeSection}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-white text-xs font-bold"
            >
              {activeSection?.toUpperCase() || 'INITIALIZING...'}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Right: Scroll Progress */}
      <div className="absolute bottom-8 right-8 text-right">
        <div className="mb-2">
          <div className="text-theme-gold text-[8px] mb-1">VERTICAL_DEPTH</div>
          <div className="text-white text-xl font-bold">
            {Math.round(scrollProgress * 100)}<span className="text-theme-gold/60 text-xs ml-1">%</span>
          </div>
        </div>
        <div className="flex justify-end gap-1">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className={`w-4 h-1 ${i < (scrollProgress * 5) ? 'bg-theme-gold' : 'bg-white/10'}`} 
            />
          ))}
        </div>
      </div>

      {/* Corner Brackets */}
      <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-white/20" />
      <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-white/20" />
      <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-white/20" />
      <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-white/20" />
      
      {/* HUD Scanlines Overlay (Global) */}
      <div className="absolute inset-0 bg-scanlines opacity-[0.03]" />
    </div>
  );
};

export default HUD;
