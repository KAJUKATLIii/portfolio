import React from 'react';
import { motion } from 'framer-motion';
import useSound from '../hooks/useSound';

const GlowButton = ({ children, onClick, className = "", variant = "red" }) => {
  const { playSound } = useSound();
  const glowClass = variant === "red" ? "neon-glow-red" : "neon-glow-gold";
  const borderClass = variant === "red" ? "border-theme-red" : "border-theme-gold";
  const textClass = variant === "red" ? "text-theme-red" : "text-theme-gold";

  const handleClick = (e) => {
    playSound('click');
    if (onClick) onClick(e);
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onMouseEnter={() => playSound('hover')}
      onClick={handleClick}
      className={`relative px-8 py-3 bg-transparent border-2 ${borderClass} ${textClass} font-bold uppercase tracking-widest overflow-hidden group transition-all duration-300 ${glowClass} ${className}`}
    >
      <span className="relative z-10 group-hover:text-black transition-colors duration-300">
        {children}
      </span>
      <div className={`absolute inset-0 w-0 h-full ${variant === "red" ? "bg-theme-red" : "bg-theme-gold"} group-hover:w-full transition-all duration-300 z-0`} />
    </motion.button>
  );
};

export default GlowButton;
