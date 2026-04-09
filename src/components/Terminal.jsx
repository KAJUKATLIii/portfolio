import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import useSound from '../hooks/useSound';

const Terminal = () => {
  const { playSound } = useSound();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', content: 'KAJU OS [Version 1.0.42]' },
    { type: 'system', content: '(c) 2026 Sharon Babu. All rights reserved.' },
    { type: 'system', content: ' ' },
    { type: 'system', content: 'Type "help" to see available commands.' },
    { type: 'system', content: ' ' }
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      playSound('click');
      const cmd = input.trim().toLowerCase();
      const newHistory = [...history, { type: 'user', content: `sharon@portfolio:~$ ${input}` }];

      switch (cmd) {
        case 'help':
          newHistory.push({ type: 'system', content: 'Available commands: about, projects, skills, contact, clear, whoami, music' });
          break;
        case 'about':
          newHistory.push({ type: 'system', content: 'IDENTITY: Sharon Babu' });
          newHistory.push({ type: 'system', content: 'ROLE: Full Stack Developer / Music Producer / Gamer' });
          newHistory.push({ type: 'system', content: 'MISSION: Building immersive digital experiences with a HUD-first philosophy.' });
          break;
        case 'projects':
          newHistory.push({ type: 'system', content: 'ARCHIVE_INDEX:' });
          newHistory.push({ type: 'system', content: '1. SHARZO - Android Mirroring Utility' });
          newHistory.push({ type: 'system', content: '2. ATTENDANCE_SYS - QR Auth Messenger' });
          newHistory.push({ type: 'system', content: '3. DBS - Enterprise Logistics' });
          break;
        case 'skills':
          newHistory.push({ type: 'system', content: 'TECH_STACK: React, Vite, Node.js, Tailwind, Discord.js, Python' });
          break;
        case 'music':
          newHistory.push({ type: 'system', content: 'ARTIST_ID: KAJUKATLI' });
          newHistory.push({ type: 'system', content: 'GENRE: Soul R&B, Lofi, Indie' });
          break;
        case 'whoami':
          newHistory.push({ type: 'system', content: 'You are a guest user at IP: 127.0.0.1. Access level: READ_ONLY' });
          break;
        case 'contact':
          newHistory.push({ type: 'system', content: 'UPLINK_CHANNELS: github.com/KAJUKATLIii, IG: @sharon_339955' });
          break;
        case 'clear':
          setHistory([]);
          setInput('');
          return;
        case '':
          break;
        default:
          newHistory.push({ type: 'system', content: `Command not found: ${cmd}. Type "help" for a list of commands.` });
      }

      setHistory(newHistory);
      setInput('');
    }
  };

  return (
    <section id="terminal" className="py-24 px-6 max-w-5xl mx-auto reveal">
      <SectionTitle title="System Terminal" subtitle="Direct Command Access" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="w-full bg-black/80 border border-theme-red/30 rounded-lg overflow-hidden shadow-2xl relative"
      >
        {/* Terminal Header */}
        <div className="bg-theme-red/10 border-b border-theme-red/20 px-4 py-2 flex items-center justify-between">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-theme-red/50" />
            <div className="w-3 h-3 rounded-full bg-theme-gold/50" />
            <div className="w-3 h-3 rounded-full bg-green-500/50" />
          </div>
          <div className="text-[10px] font-mono text-theme-red/60 uppercase tracking-widest">
            bash — 80x24
          </div>
        </div>

        {/* Terminal Body */}
        <div 
          ref={scrollRef}
          className="p-6 h-[400px] overflow-y-auto font-mono text-sm space-y-2 scrollbar-hide"
        >
          {history.map((line, i) => (
            <div key={i} className={line.type === 'user' ? 'text-theme-gold' : 'text-slate-300'}>
              {line.content}
            </div>
          ))}
          
          <div className="flex items-center gap-2 text-theme-red">
            <span>sharon@portfolio:~$</span>
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleCommand}
              className="bg-transparent border-none outline-none text-white flex-1 caret-theme-red"
            />
          </div>
        </div>

        {/* CRT Scanline Effect */}
        <div className="absolute inset-0 pointer-events-none bg-scanlines opacity-[0.05]" />
      </motion.div>
    </section>
  );
};

export default Terminal;
