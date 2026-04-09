import React from 'react';
import { Github, Instagram, Youtube, Music, Disc } from 'lucide-react';

const Footer = () => {
  const socials = [
    { icon: <Github size={20} />, link: "https://github.com/KAJUKATLIii", color: "hover:text-white" },
    { icon: <Instagram size={20} />, link: "https://instagram.com/sharon_339955", color: "hover:text-theme-red" },
    { icon: <Youtube size={20} />, link: "https://youtube.com/@kajukatliiii", color: "hover:text-theme-red" },
    { icon: <Music size={20} />, link: "https://open.spotify.com/artist/05WbUMWFoKEvMsNe9mNxN7", color: "hover:text-theme-gold" },
    { icon: <Disc size={20} />, link: "https://open.spotify.com/artist/05WbUMWFoKEvMsNe9mNxN7", color: "hover:text-theme-red" },
  ];

  return (
    <footer className="py-12 border-t border-white/5 relative z-10 bg-dark-950">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <div className="text-xl font-black bg-gradient-to-r from-theme-red to-theme-gold bg-clip-text text-transparent italic mb-2">
            SHARON
          </div>
          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            © 2026 Grid_Core // All Rights Reserved
          </p>
        </div>

        <div className="flex gap-6">
          {socials.map((social, i) => (
            <a
              key={i}
              href={social.link}
              className={`p-3 border border-white/5 bg-white/5 text-slate-400 ${social.color} transition-all duration-300 hover:neon-glow-red`}
            >
              {social.icon}
            </a>
          ))}
        </div>

        <div className="text-[10px] font-mono text-slate-600 uppercase">
          Build: v1.0.42-Alpha
        </div>
      </div>
    </footer>
  );
};

export default Footer;
