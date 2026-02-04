import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Target, Users, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const About: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    { icon: <MapPin className="text-wibi-secondary" />, text: t('about.feat1') },
    { icon: <Target className="text-wibi-secondary" />, text: t('about.feat2') },
    { icon: <Users className="text-wibi-secondary" />, text: t('about.feat3') },
    { icon: <CheckCircle2 className="text-wibi-secondary" />, text: t('about.feat4') },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-wibi-primary font-bold uppercase tracking-wider mb-2 text-xs md:text-sm">{t('about.subtitle')}</h4>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-wibi-dark mb-6">
              {t('about.title')}
            </h2>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-6">
              {t('about.desc1')}
            </p>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-8">
              {t('about.desc2')}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-indigo-50/50 rounded-lg border border-indigo-100">
                  {feature.icon}
                  <span className="font-medium text-slate-800 text-sm md:text-base">{feature.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mt-8 lg:mt-0"
          >
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <img 
                src="https://images.unsplash.com/photo-1531973576160-7125cd663d86?q=80&w=2070&auto=format&fit=crop" 
                alt="Morocco Business" 
                className="rounded-2xl shadow-lg w-full h-48 md:h-64 object-cover transform md:translate-y-8"
              />
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
                alt="Tech Team" 
                className="rounded-2xl shadow-lg w-full h-48 md:h-64 object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-indigo-100 to-purple-100 rounded-full blur-3xl opacity-60"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};