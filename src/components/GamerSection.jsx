import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { Target, Shield, Zap, TrendingUp, Gamepad2, Star } from 'lucide-react';

const GamerSection = () => {
  const games = [
    { name: "Euro Truck Simulator 2", rank: "Road Veteran", icon: <Zap className="text-theme-red" />, stats: "Recently Played", progress: 75 },
    { name: "Valorant", rank: "Active", icon: <Target className="text-theme-gold" />, stats: "Competitive FPS", progress: 85 },
    { name: "Chained Together", rank: "Co-op Mode", icon: <Shield className="text-theme-red" />, stats: "Recently Played", progress: 60 },
  ];

  const userIds = [
    { platform: "Discord", id: "kajukatli.", icon: "https://cdn.simpleicons.org/discord/5865F2", filter: "", link: null },
    { platform: "Steam", id: "kajukatli", icon: "https://cdn.simpleicons.org/steam/ffffff", filter: "", link: "https://steamcommunity.com/profiles/76561199416920676/" },
    { platform: "Epic Games", id: "KAJUKATLiii", icon: "https://cdn.simpleicons.org/epicgames/ffffff", filter: "", link: "https://store.epicgames.com/en-US/u/08ff2902b4584eb3aefc35de9ac52637" },
    { platform: "Riot", id: "KAJUKATLI#00000", icon: "https://cdn.simpleicons.org/riotgames/D32936", filter: "", link: null },
    { platform: "Xbox", id: "KAJUKATLIIII", icon: "https://img.icons8.com/?size=100&id=63696&format=png&color=000000", link: null },
  ];

  const steamStats = [
    { label: "Level", value: "11" },
    { label: "Games", value: "6" },
    { label: "Badges", value: "4" },
    { label: "Friends", value: "42" },
  ];

  return (
    <section id="gamer" className="py-24 px-6 max-w-7xl mx-auto reveal">
      <SectionTitle title="Combat log" subtitle="Gaming Achievements & Statistics" />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* User IDs */}
        <div className="lg:col-span-1 space-y-4">
          <div className="p-4 border border-white/10 bg-white/5 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-theme-red" />
            <h4 className="text-[10px] font-mono text-theme-gold uppercase tracking-[0.3em] mb-4">Identification.Vitals</h4>
            <div className="space-y-3">
              {userIds.map((uid, i) => (
                <div key={i} className="flex justify-between items-center border-b border-white/5 pb-2">
                  <div className="flex items-center gap-2">
                    <img src={uid.icon} alt={uid.platform} className="w-3.5 h-3.5 object-contain" />
                    <span className="text-[10px] font-mono text-slate-500 uppercase">{uid.platform}</span>
                  </div>
                  {uid.link ? (
                    <a href={uid.link} target="_blank" rel="noreferrer" className="text-xs font-mono text-theme-gold hover:text-white transition-colors">{uid.id}</a>
                  ) : (
                    <span className="text-xs font-mono text-white">{uid.id}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Steam Stats */}
          <div className="p-4 border border-white/10 bg-white/5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#1b2838]" />
            <h4 className="text-[10px] font-mono text-[#66c0f4] uppercase tracking-[0.3em] mb-3">Steam.Stats</h4>
            <div className="grid grid-cols-2 gap-2">
              {steamStats.map((stat, i) => (
                <div key={i} className="text-center p-2 bg-white/5 border border-white/5">
                  <div className="text-lg font-black text-white">{stat.value}</div>
                  <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 border border-white/10 bg-white/5 flex items-center justify-between">
            <span className="text-[10px] font-mono text-theme-red uppercase tracking-widest">System.Status:</span>
            <span className="text-[10px] font-mono text-green-500 uppercase flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Ready_To_Play
            </span>
          </div>
        </div>

        {/* Game Cards */}
        <motion.div 
          className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6"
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
          {games.map((game, i) => (
            <motion.div 
              key={i} 
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
              }}
              className="relative p-6 border border-white/10 bg-dark-900 group hover:border-theme-gold transition-all duration-300 shine-effect"
            >
              <div className="absolute top-0 right-0 p-2 border-l border-b border-white/10 text-theme-gold/30">
                0{i + 1}
              </div>

              <div className="mb-6 h-12 w-12 flex items-center justify-center border border-white/10 bg-white/5">
                {game.icon}
              </div>

              <h3 className="text-xl font-black uppercase italic tracking-tighter text-white mb-2 group-hover:text-theme-gold transition-colors">
                {game.name}
              </h3>

              <div className="space-y-1 mb-6">
                <div className="text-[10px] font-mono text-theme-red uppercase tracking-widest">Rank: {game.rank}</div>
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Intel: {game.stats}</div>
              </div>

              <div className="h-1 w-full bg-white/5 relative overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${game.progress}%` }}
                  transition={{ duration: 1, delay: i * 0.2 }}
                  className="absolute h-full bg-theme-gold/30"
                />
              </div>
              <div className="text-[9px] font-mono text-slate-600 mt-1 text-right">{game.progress}%</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default GamerSection;
