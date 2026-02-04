import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, ArrowLeft, ChevronLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

// Moroccan Geometric Pattern (Zellige-inspired)
const MoroccanPattern = () => (
  <svg className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none" width="100%" height="100%">
    <defs>
      <pattern id="zellige-hero" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
        <path d="M30 0 L60 30 L30 60 L0 30 Z" fill="none" stroke="currentColor" strokeWidth="1"/>
        <circle cx="30" cy="30" r="10" fill="none" stroke="currentColor" strokeWidth="1"/>
        <path d="M30 10 L50 30 L30 50 L10 30 Z" fill="currentColor" className="text-white"/>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#zellige-hero)" />
  </svg>
);

export const Hero: React.FC = () => {
  const { t, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const ChevronIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;

  return (
    <section id="hero" className="relative min-h-[100svh] flex items-center justify-center overflow-hidden py-20 md:py-0">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
          alt="Digital Future Background"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay matching brand colors */}
        <div className="absolute inset-0 bg-gradient-to-r from-wibi-dark/95 via-wibi-primary/85 to-wibi-secondary/70 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/20" />
        
        {/* Moroccan Touch Pattern */}
        <div className="absolute inset-0 text-white">
          <MoroccanPattern />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-start w-full pt-16 md:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto md:mx-0"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-indigo-200 text-xs md:text-sm font-semibold mb-6 md:mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-wibi-accent animate-pulse"></span>
            {t('hero.badge')}
          </div>
          
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4 md:mb-6">
            {t('hero.title1')} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-200 via-white to-indigo-200">
              {t('hero.title2')}
            </span>
          </h1>
          
          <h2 className="text-lg sm:text-xl md:text-2xl text-indigo-100 font-medium mb-6 md:mb-8 leading-relaxed">
            {t('hero.subtitle')} <br className="hidden md:block"/>
            <span className="text-indigo-200/80 text-base md:text-lg block mt-2">{t('hero.subtitle2')}</span>
          </h2>

          <p className="text-base md:text-lg text-slate-300 mb-8 md:mb-10 max-w-2xl mx-auto md:mx-0 leading-relaxed">
            {t('hero.desc')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start w-full sm:w-auto">
            <a
              href="#services"
              className="group flex items-center justify-center gap-2 bg-white text-wibi-primary hover:bg-indigo-50 px-6 py-3.5 md:px-8 md:py-4 rounded-lg font-bold text-base md:text-lg transition-all shadow-lg hover:shadow-white/20 w-full sm:w-auto"
            >
              {t('hero.btn_services')}
              <ArrowIcon className={`transition-transform ${dir === 'rtl' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} size={20} />
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 bg-transparent border-2 border-white/30 hover:bg-white/10 text-white px-6 py-3.5 md:px-8 md:py-4 rounded-lg font-bold text-base md:text-lg transition-all backdrop-blur-sm w-full sm:w-auto"
            >
              {t('nav.quote')}
              <ChevronIcon size={20} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex-col items-center gap-2 text-white/50 hidden md:flex"
      >
        <span className="text-xs uppercase tracking-widest">{t('hero.scroll')}</span>
        <div className="w-0.5 h-12 bg-gradient-to-b from-wibi-accent to-transparent"></div>
      </motion.div>
    </section>
  );
};