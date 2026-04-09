import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useSound from '../hooks/useSound';

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const { playSound } = useSound();
  const [logs, setLogs] = useState([
    "> INITIALIZING KAJU_OS_CORE...",
    "> LOADING_MEM_SECTORS...",
    "> SYS_BOOT_LOAD_01"
  ]);

  const bootLogs = [
    "> CONNECTING_TO_DATABASE...",
    "> FETCHING_PROJECT_DATA...",
    "> SYNCHRONIZING_HUD_CORES...",
    "> LOADING_ASSETS: OK",
    "> SYSTEM_READY",
    "> ACCESS_GRANTED"
  ];

  useEffect(() => {
    playSound('startup');
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          playSound('powerOn');
          setTimeout(onComplete, 800);
          return 100;
        }
        
        // Randomize progress increase
        const diff = Math.random() * 15;
        const next = Math.min(prev + diff, 100);
        
        // Add blip sound occasionally
        if (Math.random() > 0.7) playSound('click');
        
        // Add logs based on progress
        if (next > 20 && logs.length < 4) setLogs(l => [...l, bootLogs[0]]);
        if (next > 40 && logs.length < 5) setLogs(l => [...l, bootLogs[1]]);
        if (next > 60 && logs.length < 6) setLogs(l => [...l, bootLogs[2]]);
        if (next > 80 && logs.length < 7) setLogs(l => [...l, bootLogs[3]]);
        if (next === 100 && logs.length < 9) setLogs(l => [...l, bootLogs[4], bootLogs[5]]);

        return next;
      });
    }, 250);

    return () => clearInterval(timer);
  }, [onComplete, logs]);

  return (
    <motion.div 
      exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[200] bg-dark-950 flex flex-col items-center justify-center p-6 font-mono overflow-hidden"
    >
      <div className="max-w-md w-full space-y-12">
        {/* Animated HUD-like Icon */}
        <div className="flex justify-center">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 border-2 border-theme-red/20 rounded-full flex items-center justify-center relative"
          >
            <div className="w-16 h-16 border-t-2 border-theme-red rounded-full" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-2 h-2 bg-theme-red rounded-full animate-pulse" />
            </div>
          </motion.div>
        </div>

        {/* System Logs */}
        <div className="h-32 flex flex-col justify-end space-y-1">
          <AnimatePresence mode="popLayout">
            {logs.slice(-5).map((log, i) => (
              <motion.div 
                key={log}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={`text-[10px] tracking-widest ${log.includes('OK') || log.includes('GRANTED') ? 'text-green-500' : 'text-slate-500'}`}
              >
                {log}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Progress Bar Container */}
        <div className="space-y-3">
          <div className="flex justify-between items-end text-[10px] tracking-[0.3em]">
            <span className="text-theme-red uppercase">Boot_Sequence</span>
            <span className="text-white">{Math.floor(progress)}%</span>
          </div>
          
          <div className="h-1.5 w-full bg-white/5 border border-white/10 relative overflow-hidden">
            <motion.div 
              className="h-full bg-theme-red"
              style={{ width: `${progress}%` }}
            />
            {/* Glossy overlay on bar */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-grid" style={{ backgroundSize: '200% 100%' }} />
          </div>
          
          <div className="flex justify-between text-[8px] text-slate-600 uppercase tracking-widest font-bold">
            <span>MEM: 1042MB</span>
            <span className="animate-pulse">Initializing...</span>
          </div>
        </div>
      </div>

      {/* Background HUD decorations */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 w-20 h-px bg-theme-red/40" />
        <div className="absolute top-10 left-10 w-px h-20 bg-theme-red/40" />
        <div className="absolute bottom-10 right-10 w-20 h-px bg-theme-red/40" />
        <div className="absolute bottom-10 right-10 w-px h-20 bg-theme-red/40" />
      </div>

      {/* Global Scanlines */}
      <div className="absolute inset-0 bg-scanlines opacity-[0.05]" />
    </motion.div>
  );
};

export default Loader;
