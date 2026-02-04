import React from 'react';
import { ArrowRight, Download, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Products: React.FC = () => {
  const { t, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <section id="products" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-50 to-indigo-50/30 rounded-3xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center order-2 lg:order-1">
            <h4 className="text-wibi-primary font-bold uppercase tracking-wider mb-2 text-xs md:text-sm">{t('prod.subtitle')}</h4>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-wibi-dark mb-6">
              {t('prod.title')}
            </h2>
            <p className="text-slate-600 text-base md:text-lg mb-6">
              {t('prod.desc')}
            </p>
            <ul className="space-y-3 mb-8">
              {[
                'Vidéosurveillance (Hikvision, Dahua)', 
                'Détection Incendie & Alarmes',
                'Contrôle d\'accès & Biométrie (ZKTeco)',
                'Téléphonie IP (Yealink, Cisco)',
                'Sonorisation & Public Address',
                'Infrastructures Réseaux & Baies'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-slate-700 font-medium text-sm md:text-base">
                  <span className="w-1.5 h-1.5 bg-wibi-secondary rounded-full flex-shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-wibi-primary hover:bg-wibi-secondary text-white px-8 py-3.5 rounded-lg font-bold transition-colors inline-flex items-center justify-center gap-2 shadow-lg hover:shadow-indigo-500/30 w-full sm:w-auto">
                {t('prod.btn_cat')}
                <ArrowIcon size={20} />
              </button>
              <button className="bg-white hover:bg-slate-50 text-wibi-dark border border-slate-200 px-8 py-3.5 rounded-lg font-bold transition-colors inline-flex items-center justify-center gap-2 w-full sm:w-auto">
                <Download size={20} />
                {t('prod.btn_pdf')}
              </button>
            </div>
          </div>
          <div className="lg:w-1/2 relative min-h-[250px] md:min-h-[400px] order-1 lg:order-2">
            <img 
              src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2074&auto=format&fit=crop" 
              alt="Tech Equipment" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-transparent to-slate-50/50 lg:to-slate-50"></div>
          </div>
        </div>
      </div>
    </section>
  );
};