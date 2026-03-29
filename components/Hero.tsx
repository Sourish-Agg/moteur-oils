import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ArrowRight, ShieldCheck } from 'lucide-react';
import { Page } from '../types';

interface HeroProps {
  onNavigate: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <div className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center justify-center bg-slate-900 pt-32">
      {/* Background Overlay with Parallax Effect */}
      <div 
        className="absolute inset-0 w-full h-full will-change-transform"
        style={{ transform: `translateY(${offset * 0.5}px)` }}
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1615906655593-ad0386982a0f?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-moteur-950/95 via-moteur-900/80 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <motion.div 
          className="max-w-4xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-500/30 bg-accent-500/10 backdrop-blur-md mb-8">
             <ShieldCheck className="w-4 h-4 text-accent-500" />
             <h2 className="text-accent-400 font-semibold tracking-widest uppercase text-xs sm:text-sm">
              Founded in 2018 • Bhiwadi, Rajasthan
            </h2>
          </motion.div>
         
          <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl md:text-8xl font-display font-black text-white leading-[1.1] mb-6 tracking-tight">
            INDIA'S RISING <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 via-accent-500 to-moteur-400">
              LUBRICANT EXPORTER
            </span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="mt-6 text-lg sm:text-xl md:text-2xl text-slate-300 max-w-2xl mb-10 font-light leading-relaxed">
            Combining advanced manufacturing with a strategic network to become India's 3rd largest lubricant exporter. 
            Experience OEM-level quality driven by decades of expertise.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
            <button 
              onClick={() => onNavigate('products')}
              className="group flex items-center justify-center gap-2 px-8 py-4 bg-accent-600 hover:bg-accent-500 text-white font-bold rounded-full transition-all shadow-[0_0_40px_-10px_rgba(234,88,12,0.5)] transform hover:scale-105"
            >
              View Product Portfolio
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 bg-white/5 backdrop-blur-md border border-slate-500/50 hover:border-white hover:bg-white/10 text-slate-200 hover:text-white font-bold rounded-full transition-all text-center"
            >
              Become a Distributor
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        onClick={handleScrollDown}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-white/50 hover:text-white transition-colors cursor-pointer group"
        aria-label="Scroll Down"
      >
        <span className="text-xs tracking-widest uppercase font-semibold">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.button>
    </div>
  );
};

export default Hero;