import React from 'react';
import { Quote } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Testimonials: React.FC = () => {
  const { t, dir } = useLanguage();

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl font-bold text-wibi-blue">{t('testi.title')}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 relative">
              <Quote className={`absolute top-6 ${dir === 'rtl' ? 'left-6' : 'right-6'} text-slate-200`} size={40} />
              <p className="text-slate-600 italic mb-6 relative z-10">
                "WIBINET a transformé notre infrastructure téléphonique. La qualité d'appel est parfaite et nous avons réduit nos coûts de 30%. Un partenaire de confiance."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-200 rounded-full overflow-hidden">
                  <img src={`https://picsum.photos/100/100?random=${i}`} alt="Client" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-bold text-wibi-blue text-sm">Directeur IT</p>
                  <p className="text-xs text-slate-500">Entreprise Logistique</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Partners Logos Placeholder */}
        <div className="border-t border-slate-200 pt-10">
          <p className="text-center text-slate-400 text-sm font-semibold uppercase tracking-widest mb-8">{t('testi.trust')}</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale" dir="ltr">
             {/* Using text placeholders for logos to keep it clean without external assets */}
             <span className="text-2xl font-bold text-slate-600">CISCO</span>
             <span className="text-2xl font-bold text-slate-600">YEALINK</span>
             <span className="text-2xl font-bold text-slate-600">3CX</span>
             <span className="text-2xl font-bold text-slate-600">GRANDSTREAM</span>
             <span className="text-2xl font-bold text-slate-600">MICROSOFT</span>
          </div>
        </div>
      </div>
    </section>
  );
};