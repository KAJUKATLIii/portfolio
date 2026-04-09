import React, { useState } from 'react';
import SectionTitle from './SectionTitle';
import GlowButton from './GlowButton';
import { Send, Github, Instagram, Youtube } from 'lucide-react';
import { motion } from 'framer-motion';
import useSound from '../hooks/useSound';

const Contact = () => {
  const { playSound } = useSound();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.message || status === 'loading') return;

    setStatus('loading');

    const webhookUrl = import.meta.env.VITE_DISCORD_WEBHOOK_URL;
    
    if (!webhookUrl) {
      alert("Please set up your VITE_DISCORD_WEBHOOK_URL in your .env file!");
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    try {
      const payload = {
        embeds: [{
          title: "New Transmission Received",
          color: 0xff0000, 
          fields: [
            { name: "Identity", value: formData.name, inline: true },
            { name: "Electronic Mail", value: formData.email || "N/A", inline: true },
            { name: "Message Packet", value: formData.message }
          ],
          timestamp: new Date().toISOString()
        }]
      };

      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error("Transmission failed", error);
      setStatus('error');
    }

    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto reveal">
      <SectionTitle title="Direct Uplink" subtitle="Communication Channel .01" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-8">
          <div>
            <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-4 text-white">Transmission.Ready</h3>
            <p className="text-slate-400 font-mono leading-relaxed">
              Initiate a high-priority communication. Whether it's for a collaboration, recruitment, or a technical inquiry, my channels are open for encrypted exchange.
            </p>
          </div>

          <div className="space-y-4 font-mono text-sm uppercase">
            <motion.div 
              className="flex gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.2 }
                }
              }}
            >
              <motion.a 
                variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0, transition: { type: "spring" } } }}
                href="https://github.com/KAJUKATLIii" target="_blank" rel="noreferrer" 
                className="p-3 border border-white/10 bg-white/5 hover:border-theme-red transition-colors"
               >
                <Github size={20} />
              </motion.a>
              <motion.a 
                variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0, transition: { type: "spring" } } }}
                href="https://www.instagram.com/sharon_339955" target="_blank" rel="noreferrer" 
                className="p-3 border border-white/10 bg-white/5 hover:border-theme-gold transition-colors"
                onMouseEnter={() => playSound('hover')}
                onClick={() => playSound('click')}
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a 
                variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0, transition: { type: "spring" } } }}
                href="https://www.youtube.com/@kajukatliiii" target="_blank" rel="noreferrer" 
                className="p-3 border border-white/10 bg-white/5 hover:border-theme-red transition-colors"
              >
                <Youtube size={20} />
              </motion.a>
            </motion.div>
          </div>

          <div className="pt-8 border-t border-white/5 opacity-50">
            <div className="text-[10px] text-theme-gold font-mono uppercase tracking-[0.5em]">System_Encryption_Level: Omega</div>
          </div>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-theme-red uppercase tracking-widest pl-1">Identity.Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
                placeholder="INPUT_TEXT_HERE..."
                className="w-full bg-dark-900 border border-white/10 py-3 px-4 text-white font-mono text-sm focus:border-theme-red focus:outline-none transition-colors placeholder:text-slate-600 rounded-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-theme-red uppercase tracking-widest pl-1">Electronic.Mail</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="ID@DOMAIN.EXE"
                className="w-full bg-dark-900 border border-white/10 py-3 px-4 text-white font-mono text-sm focus:border-theme-gold focus:outline-none transition-colors placeholder:text-slate-600 rounded-none"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-mono text-theme-red uppercase tracking-widest pl-1">Packet.Message</label>
            <textarea
              rows="4"
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              required
              placeholder="COREDATA_ENTRY..."
              className="w-full bg-dark-900 border border-white/10 py-3 px-4 text-white font-mono text-sm focus:border-theme-red focus:outline-none transition-colors placeholder:text-slate-600 rounded-none resize-none"
            ></textarea>
          </div>
          <GlowButton className="w-full" variant={status === 'success' ? 'gold' : 'red'}>
            {status === 'loading' ? 'Encrypting & Transmitting...' : 
             status === 'success' ? 'Transmission Successful' :
             status === 'error' ? 'Transmission Failed' : 'Initiate Transmission'}
          </GlowButton>
        </form>
      </div>
    </section>
  );
};

export default Contact;
