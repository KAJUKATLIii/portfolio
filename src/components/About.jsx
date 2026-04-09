import React from 'react';
import SectionTitle from './SectionTitle';
import GlassCard from './GlassCard';
import { Code, Gamepad2, Music, Cpu, Globe, Rocket } from 'lucide-react';

const About = () => {
  const skills = [
    { name: "Web Dev", icon: <Code className="text-theme-red" />, desc: "I build clean, fast websites and web apps using modern tech.", tags: ["React", "Node.js", "Vite", "HTML/CSS", "JavaScript", "REST APIs"] },
    { name: "Gaming", icon: <Gamepad2 className="text-theme-gold" />, desc: "Competitive gamer who lives for the thrill of the match.", tags: ["PC", "FPS", "Open World", "RPG", "Valorant", "GTA V"] },
    { name: "Music", icon: <Music className="text-theme-red" />, desc: "Music producer releasing tracks under the name KAJUKATLI.", tags: ["Soul R&B", "Slow & Reverb", "Indie Pop"] },
    { name: "Systems", icon: <Cpu className="text-theme-red" />, desc: "I enjoy building tools and automations that just work.", tags: ["Bots", "Scripts", "APIs", "Discord.js", "Python", "Shell"] },
    { name: "Deployment", icon: <Rocket className="text-theme-gold" />, desc: "I ship projects on cloud servers, and beyond.", tags: ["Vercel", "GitHub", "CI/CD", "Netlify", "Railway", "Docker", "Linux VPS"] },
    { name: "Global", icon: <Globe className="text-theme-red" />, desc: "I design for everyone — responsive, accessible, worldwide.", tags: ["Mobile", "CSS", "UX", "Responsive", "Dark Mode", "Animations"] },
  ];

  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto reveal">
      <SectionTitle title="About Me" subtitle="Sharon — Developer, Gamer & Musician" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
        <div className="lg:col-span-1 space-y-6">
          <GlassCard className="p-8">
            <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-4 text-theme-red flex items-center gap-3">
              <span className="w-8 h-px bg-theme-red"></span>
              Sharon
            </h3>
            <p className="text-slate-400 font-mono leading-relaxed mb-6">
              Hi, I'm Sharon — a developer, gamer, and music producer. I build things for the web, make beats as <span className="text-theme-gold">KAJUKATLI</span>, and spend some time gaming. I love combining creativity with code to make stuff that actually matters.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-[10px] font-mono text-theme-gold uppercase tracking-tighter mb-2">Memory.Usage</div>
              <div className="h-1 w-full bg-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-theme-red w-[85%] animate-pulse" />
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {skills.map((skill, i) => (
            <GlassCard key={i} className="hover:border-theme-gold transition-colors duration-500">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-2 bg-white/5 rounded-none border border-white/10">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-black uppercase italic tracking-tighter">{skill.name}</h3>
              </div>
              <p className="text-sm text-slate-400 font-mono leading-snug mb-4">
                {skill.desc}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {skill.tags.map((tag, j) => (
                  <span key={j} className="text-[9px] uppercase tracking-widest px-2 py-0.5 border border-theme-red/30 bg-theme-red/5 text-theme-red/70 font-hud">
                    {tag}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
