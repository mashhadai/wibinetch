import React from 'react';
import { motion } from 'framer-motion';
import { PhoneCall, Network, Cloud, Globe, Camera, ArrowRight, ArrowLeft, Check, Flame, ScanFace, Speaker } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  image: string;
  delay: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, image, delay }) => {
  const { t, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-slate-100 transition-all duration-300 flex flex-col h-full"
    >
      {/* Image Header */}
      <div className="relative h-48 md:h-56 overflow-hidden">
        <div className="absolute inset-0 bg-wibi-dark/20 group-hover:bg-wibi-dark/10 transition-colors z-10"></div>
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className={`absolute bottom-4 ${dir === 'rtl' ? 'right-4' : 'left-4'} z-20 w-10 h-10 md:w-12 md:h-12 bg-white/90 backdrop-blur-md rounded-xl flex items-center justify-center text-wibi-primary shadow-lg`}>
          {icon}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8 flex flex-col flex-grow">
        <h3 className="font-heading text-xl md:text-2xl font-bold text-wibi-dark mb-3 group-hover:text-wibi-primary transition-colors">{title}</h3>
        <p className="text-slate-600 text-sm mb-6 leading-relaxed">
          {description}
        </p>
        
        <div className="mt-auto">
          <div className="w-full h-px bg-slate-100 mb-6"></div>
          <a href="#contact" className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-slate-50 text-wibi-dark font-bold text-sm hover:bg-wibi-primary hover:text-white transition-all duration-300 group-hover:shadow-md">
            {t('services.more')} <ArrowIcon size={16} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export const Services: React.FC = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: <PhoneCall size={24} />,
      title: t('srv.voip.title'),
      description: t('srv.voip.desc'),
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2032&auto=format&fit=crop"
    },
    {
      icon: <Camera size={24} />,
      title: t('srv.cctv.title'),
      description: t('srv.cctv.desc'),
      image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=2070&auto=format&fit=crop"
    },
    {
      icon: <Flame size={24} />,
      title: t('srv.fire.title'),
      description: t('srv.fire.desc'),
      image: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?q=80&w=2069&auto=format&fit=crop"
    },
    {
      icon: <ScanFace size={24} />,
      title: t('srv.access.title'),
      description: t('srv.access.desc'),
      image: "https://images.unsplash.com/photo-1625314887424-9f190599bd56?q=80&w=2070&auto=format&fit=crop"
    },
    {
      icon: <Network size={24} />,
      title: t('srv.network.title'),
      description: t('srv.network.desc'),
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=2070&auto=format&fit=crop"
    },
    {
      icon: <Speaker size={24} />,
      title: t('srv.sound.title'),
      description: t('srv.sound.desc'),
      image: "https://images.unsplash.com/photo-1516280440614-6697288d5d38?q=80&w=2070&auto=format&fit=crop"
    },
    {
      icon: <Globe size={24} />,
      title: t('srv.web.title'),
      description: t('srv.web.desc'),
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
    },
    {
      icon: <Cloud size={24} />,
      title: t('srv.cloud.title'),
      description: t('srv.cloud.desc'),
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
    }
  ];

  return (
    <section id="services" className="py-16 md:py-24 bg-slate-50 relative overflow-hidden">
      {/* Moroccan Pattern Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="zellige-services" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="40" height="40" fill="none" />
            <path d="M20 0 L40 20 L20 40 L0 20 Z" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#zellige-services)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
          <h4 className="text-wibi-primary font-bold uppercase tracking-wider mb-3 text-xs md:text-sm">{t('services.subtitle')}</h4>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-wibi-dark mb-6">
            {t('services.title')} <br/>
            <span className="text-transparent bg-clip-text bg-gradient-brand">{t('services.title_highlight')}</span>
          </h2>
          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            {t('services.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
          {services.map((service, index) => (
            <ServiceCard 
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              image={service.image}
              delay={index * 0.1}
            />
          ))}
          
          {/* Call to Action Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-gradient-brand rounded-2xl p-8 flex flex-col justify-center items-center text-center text-white shadow-xl relative overflow-hidden min-h-[300px]"
          >
            <div className="absolute inset-0 opacity-10">
               <svg width="100%" height="100%">
                <pattern id="zellige-cta" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
                  <circle cx="15" cy="15" r="10" fill="none" stroke="currentColor" strokeWidth="1"/>
                </pattern>
                <rect width="100%" height="100%" fill="url(#zellige-cta)" />
              </svg>
            </div>
            <h3 className="font-heading text-2xl font-bold mb-4 relative z-10">{t('services.cta_title')}</h3>
            <p className="text-indigo-100 mb-8 relative z-10">
              {t('services.cta_desc')}
            </p>
            <a 
              href="#contact" 
              className="bg-white text-wibi-primary px-8 py-3 rounded-lg font-bold hover:bg-indigo-50 transition-colors shadow-lg relative z-10 w-full sm:w-auto"
            >
              {t('services.cta_btn')}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
