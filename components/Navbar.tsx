import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

// Custom Logo Icon Component
const WibinetLogoIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M50 5 L95 38 L78 92 H22 L5 38 L50 5Z" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
    <path d="M50 5 L78 92 M50 5 L22 92 M95 38 L22 92 M5 38 L78 92 M5 38 L95 38" stroke="currentColor" strokeWidth="3" strokeOpacity="0.6" />
  </svg>
);

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t, language, setLanguage, dir } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), href: '#hero' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.products'), href: '#products' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'fr' ? 'ar' : 'fr');
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
          : 'bg-transparent py-4 md:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group relative z-50">
          <div className={`w-9 h-9 md:w-10 md:h-10 flex items-center justify-center transition-colors ${isScrolled || isMobileMenuOpen ? 'text-wibi-primary' : 'text-white'}`}>
             <WibinetLogoIcon className="w-full h-full" />
          </div>
          <div className="flex flex-col">
            <span className={`font-heading font-bold text-lg md:text-xl tracking-tight leading-none ${isScrolled || isMobileMenuOpen ? 'text-wibi-dark' : 'text-white'}`}>
              {t('hero.title1')}
            </span>
            <span className={`font-sans text-[9px] md:text-[10px] tracking-widest uppercase ${isScrolled || isMobileMenuOpen ? 'text-wibi-secondary' : 'text-indigo-200'}`}>
              {t('nav.consulting')}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-wibi-secondary ${
                isScrolled ? 'text-slate-700' : 'text-slate-200'
              }`}
            >
              {link.name}
            </a>
          ))}
          
          {/* Language Switcher */}
          <button 
            onClick={toggleLanguage}
            className={`flex items-center gap-1 px-3 py-1 rounded-full border transition-all ${
              isScrolled 
                ? 'border-slate-200 text-slate-700 hover:bg-slate-50' 
                : 'border-white/30 text-white hover:bg-white/10'
            }`}
          >
            <Globe size={14} />
            <span className="text-xs font-bold">{language === 'fr' ? 'AR' : 'FR'}</span>
          </button>

          <a
            href="#contact"
            className="flex items-center gap-2 bg-gradient-brand hover:opacity-90 text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-lg hover:shadow-indigo-500/30 transform hover:-translate-y-0.5"
          >
            <Phone size={16} />
            <span>{t('nav.quote')}</span>
          </a>
        </div>

        {/* Mobile Menu Button & Lang Switcher */}
        <div className="flex items-center gap-4 md:hidden relative z-50">
          <button 
            onClick={toggleLanguage}
            className={`flex items-center gap-1 px-2 py-1 rounded border transition-all ${
              isScrolled || isMobileMenuOpen
                ? 'border-slate-200 text-slate-700' 
                : 'border-white/30 text-white'
            }`}
          >
            <span className="text-xs font-bold">{language === 'fr' ? 'AR' : 'FR'}</span>
          </button>

          <button
            className="p-2 -mr-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X size={28} className="text-wibi-dark" />
            ) : (
              <Menu size={28} className={isScrolled ? 'text-wibi-dark' : 'text-white'} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white fixed inset-0 z-40 pt-24 px-6 overflow-y-auto"
          >
            <div className="flex flex-col space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-800 font-heading font-bold text-2xl border-b border-slate-100 pb-4 active:text-wibi-primary"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="#contact"
                  className="w-full flex items-center justify-center gap-2 bg-gradient-brand text-white py-4 rounded-xl font-bold shadow-lg text-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Phone size={20} />
                  {t('nav.quote')}
                </a>
              </div>
              
              <div className="pt-8 text-center text-slate-400 text-sm" dir="ltr">
                <p>Wibinet Consulting Maroc</p>
                <p>+212 668 299129</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};