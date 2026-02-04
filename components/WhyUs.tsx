import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Users, Headphones, DollarSign, Award, Lightbulb } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const WhyUs: React.FC = () => {
  const { t } = useLanguage();

  const reasons = [
    {
      icon: <ShieldCheck size={32} />,
      title: t('why.1.title'),
      desc: t('why.1.desc')
    },
    {
      icon: <Users size={32} />,
      title: t('why.2.title'),
      desc: t('why.2.desc')
    },
    {
      icon: <Headphones size={32} />,
      title: t('why.3.title'),
      desc: t('why.3.desc')
    },
    {
      icon: <DollarSign size={32} />,
      title: t('why.4.title'),
      desc: t('why.4.desc')
    },
    {
      icon: <Award size={32} />,
      title: t('why.5.title'),
      desc: t('why.5.desc')
    },
    {
      icon: <Lightbulb size={32} />,
      title: t('why.6.title'),
      desc: t('why.6.desc')
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-wibi-dark text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <h4 className="text-indigo-300 font-bold uppercase tracking-wider mb-2 text-xs md:text-sm">{t('why.subtitle')}</h4>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">{t('why.title')}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-wibi-primary to-wibi-secondary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-1 flex flex-col items-center text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-brand text-white mb-6 shadow-lg shadow-indigo-500/20">
                {reason.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{reason.title}</h3>
              <p className="text-indigo-100/80 text-sm leading-relaxed">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};