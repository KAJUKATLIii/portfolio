import React from 'react';
import { motion } from 'framer-motion';

const SectionTitle = ({ title, subtitle }) => {
  return (
    <div className="mb-12 relative">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "100px" }}
        viewport={{ once: true }}
        className="h-1 bg-theme-red mb-4"
      />
      <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-2 overflow-hidden flex flex-wrap">
        {title.split('').map((char, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, type: "spring", stiffness: 200 }}
            viewport={{ once: true }}
            className={char === ' ' ? 'w-4' : ''}
          >
            {char}
          </motion.span>
        ))}
      </h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-theme-gold font-mono text-sm uppercase tracking-[0.3em]"
        >
          // {subtitle}
        </motion.p>
      )}
      <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-theme-red to-transparent opacity-50" />
    </div>
  );
};

export default SectionTitle;
