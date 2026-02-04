import React from 'react';
import { Facebook, Linkedin, Twitter, Instagram, Mail, Phone, Globe, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

// Reusing the logo icon for footer
const WibinetLogoIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M50 5 L95 38 L78 92 H22 L5 38 L50 5Z" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
    <path d="M50 5 L78 92 M50 5 L22 92 M95 38 L22 92 M5 38 L78 92 M5 38 L95 38" stroke="currentColor" strokeWidth="3" strokeOpacity="0.6" />
  </svg>
);

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-wibi-dark text-white pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 mb-12">
          
          {/* Brand & About */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 text-white">
                <WibinetLogoIcon className="w-full h-full" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-2xl tracking-tight leading-none">{t('hero.title1')}</span>
                <span className="font-sans text-xs tracking-widest uppercase text-indigo-300">{t('nav.consulting')}</span>
              </div>
            </div>
            <p className="text-indigo-200/80 text-sm leading-relaxed mb-8 max-w-md">
              {t('footer.desc')}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-indigo-200 hover:bg-wibi-primary hover:text-white transition-all"><Linkedin size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-indigo-200 hover:bg-wibi-primary hover:text-white transition-all"><Facebook size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-indigo-200 hover:bg-wibi-primary hover:text-white transition-all"><Twitter size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-indigo-200 hover:bg-wibi-primary hover:text-white transition-all"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <h4 className="font-heading font-bold text-xl mb-8 text-white border-b border-white/10 pb-4 inline-block w-full">{t('footer.coords')}</h4>
            <ul className="space-y-6 text-indigo-100">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-wibi-secondary group-hover:bg-wibi-primary group-hover:text-white transition-colors flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="block text-xs text-indigo-300 uppercase tracking-wider font-semibold mb-1">Email</span>
                  <a href="mailto:contact@wibinet.ma" className="hover:text-white transition-colors text-lg">contact@wibinet.ma</a>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-wibi-secondary group-hover:bg-wibi-primary group-hover:text-white transition-colors flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="block text-xs text-indigo-300 uppercase tracking-wider font-semibold mb-1">WhatsApp</span>
                  <a href="tel:+212668299129" className="hover:text-white transition-colors text-lg" dir="ltr">+212 668 299129</a>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-wibi-secondary group-hover:bg-wibi-primary group-hover:text-white transition-colors flex-shrink-0">
                  <Globe size={20} />
                </div>
                <div>
                  <span className="block text-xs text-indigo-300 uppercase tracking-wider font-semibold mb-1">Web</span>
                  <a href="https://www.wibinet.ma" className="hover:text-white transition-colors text-lg">www.wibinet.ma</a>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-wibi-secondary group-hover:bg-wibi-primary group-hover:text-white transition-colors flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="block text-xs text-indigo-300 uppercase tracking-wider font-semibold mb-1">Adresse</span>
                  <span className="text-lg">Casablanca, Maroc</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-indigo-200/50 text-xs">
          <p>&copy; {new Date().getFullYear()} WIBINET Consulting. {t('footer.rights')}</p>
          <p>{t('footer.slogan')}</p>
        </div>
      </div>
    </footer>
  );
};