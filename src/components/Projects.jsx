import React from 'react';
import SectionTitle from './SectionTitle';
import GlassCard from './GlassCard';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import GlowButton from './GlowButton';

const Projects = () => {
  const projects = [
    {
      id: "01",
      title: "SHARZO",
      description: "A powerful screen mirroring and control application that allows mirroring and recording of Android devices on a Windows PC. Optimized for content creators and mobile gamers.",
      tech: ["Batchfile", "scrcpy", "Android SDK"],
      github: "https://github.com/KAJUKATLIii/SHARZO",
      demo: "https://github.com/KAJUKATLIii/SHARZO"
    },
    {
      id: "02",
      title: "Student Attendance",
      description: "An automated attendance management system utilizing QR code scanning and Discord integration for real-time notification logs.",
      tech: ["Node.js", "JavaScript", "Discord API", "HTML/CSS"],
      github: "https://github.com/KAJUKATLIii/attendance",
      demo: "https://github.com/KAJUKATLIii/attendance"
    },
    {
      id: "03",
      title: "DBS",
      description: "Distribution Management System for optimized logistics, features comprehensive product, vendor, and customer management with automated billing/invoicing.",
      tech: ["PHP", "SQL", "HTML/CSS", "Bootstrap"],
      github: "https://github.com/KAJUKATLIii/dbs",
      demo: "https://github.com/KAJUKATLIii/dbs"
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto reveal">
      <SectionTitle title="Operation History" subtitle="Deployed Projects & Codebases" />
      
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
          }
        }}
      >
        {projects.map((project, index) => (
          <GlassCard 
            key={index} 
            className="group flex flex-col h-full"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
            }}
          >
            <div className="flex justify-between items-start mb-6">
              <span className="text-4xl font-black text-white/5 group-hover:text-theme-red/20 transition-colors font-hud">
                {project.id}
              </span>
              <div className="flex gap-2">
                <a href={project.github} target="_blank" rel="noreferrer" className="p-2 bg-white/5 hover:bg-theme-red/20 border border-white/10 transition-colors">
                  <Github size={18} />
                </a>
                <a href={project.demo} target="_blank" rel="noreferrer" className="p-2 bg-white/5 hover:bg-theme-gold/20 border border-white/10 transition-colors">
                  <ExternalLink size={18} />
                </a>
              </div>
            </div>
            
            <div className="glitch-wrapper mb-4">
              <h3 className="text-2xl font-black uppercase italic tracking-tighter group-hover:text-theme-red transition-colors glitch-text" data-text={project.title}>
                {project.title}
              </h3>
            </div>
            
            <p className="text-slate-400 mb-8 text-sm font-mono flex-grow">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
              {project.tech.map((tag, i) => (
                <span key={i} className="text-[10px] uppercase tracking-widest px-2 py-0.5 border border-white/10 bg-white/5 text-slate-500 font-hud">
                  {tag}
                </span>
              ))}
            </div>
          </GlassCard>
        ))}
      </motion.div>
      
      <div className="mt-16 text-center">
        <GlowButton variant="red" onClick={() => window.open('https://github.com/KAJUKATLIii', '_blank')}>
          Explore Full Archive
        </GlowButton>
      </div>
    </section>
  );
};

export default Projects;
