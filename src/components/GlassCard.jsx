import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = "", variants, ...props }) => {
  return (
    <motion.div
      variants={variants}
      whileHover={{ y: -5 }}
      className={`glass shine-effect p-6 rounded-none border-l-4 border-l-theme-red border-r border-t border-b border-white/10 relative overflow-hidden group ${className}`}
      {...props}
    >
      {/* HUD corner accents */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-theme-gold opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-theme-gold opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative z-10">
        {children}
      </div>
      
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-theme-red/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.div>
  );
};

export default GlassCard;
