import React, { createContext, useState, useContext, ReactNode } from 'react';

type Language = 'fr' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

const translations: Record<string, Record<Language, string>> = {
  // Navbar
  'nav.home': { fr: 'Accueil', ar: 'الرئيسية' },
  'nav.about': { fr: 'À propos', ar: 'من نحن' },
  'nav.services': { fr: 'Expertise', ar: 'مجالات تخصصنا' },
  'nav.products': { fr: 'Équipements', ar: 'التجهيزات' },
  'nav.contact': { fr: 'Contact', ar: 'اتصل بنا' },
  'nav.quote': { fr: 'Demander un devis', ar: 'طلب دراسة مشروع' },
  'nav.consulting': { fr: 'Consulting', ar: 'Consulting' },

  // Hero
  'hero.badge': { fr: 'Leader technologique au Maroc', ar: 'المرجع الأول للحلول التكنولوجية في المغرب' },
  'hero.title1': { fr: 'WIBINET', ar: 'WIBINET' },
  'hero.title2': { fr: 'Votre futur numérique', ar: 'شريككم الاستراتيجي للتحول الرقمي' },
  'hero.subtitle': { 
    fr: 'Solutions VoIP, Vidéosurveillance, Web & Réseaux.', 
    ar: 'حلول متكاملة في الاتصالات، الأنظمة الأمنية، والبنية التحتية الرقمية.' 
  },
  'hero.subtitle2': { 
    fr: "L'expertise digitale au service des entreprises marocaines.", 
    ar: 'نضع خبرتنا التقنية في خدمة نمو وأمان مؤسستكم.' 
  },
  'hero.desc': { 
    fr: 'Nous accompagnons votre transformation digitale avec des solutions sur mesure : de la sécurisation de vos locaux à la création de votre présence web.', 
    ar: 'منذ تأسيسها، تلتزم WIBINET بتقديم أحدث التقنيات العالمية للشركات المغربية. نرافقكم في كل خطوة: من تأمين منشآتكم بأحدث الأنظمة، إلى تطوير بنيتكم التحتية للاتصالات والشبكات.' 
  },
  'hero.btn_services': { fr: 'Nos Solutions', ar: 'اكتشف حلولنا' },
  'hero.scroll': { fr: 'Découvrir', ar: 'اكتشف المزيد' },

  // About
  'about.subtitle': { fr: 'Notre Identité', ar: 'هويتنا' },
  'about.title': { fr: "L'excellence technologique au cœur du Maroc", ar: 'الريادة التكنولوجية والخبرة الميدانية' },
  'about.desc1': { 
    fr: "WIBINET Consulting est une entreprise marocaine dynamique, spécialisée dans l'intégration de solutions technologiques globales.", 
    ar: 'تعتبر WIBINET Consulting شركة رائدة في مجال دمج الحلول التكنولوجية الشاملة. نحن لا نقدم مجرد خدمات، بل نصمم أنظمة بيئية رقمية متكاملة تضمن استمرارية أعمالكم وأمانها.' 
  },
  'about.desc2': { 
    fr: "De Casablanca à Tanger, en passant par Marrakech et Agadir, nous accompagnons les entreprises dans leur transformation digitale. Que ce soit pour installer votre réseau, sécuriser vos locaux par vidéosurveillance, ou développer votre site web, nous sommes votre partenaire unique de confiance.", 
    ar: 'بفضل فريق من المهندسين والتقنيين المعتمدين، نغطي كافة التراب الوطني. من الدار البيضاء إلى طنجة، نرافق المؤسسات الكبرى والشركات الناشئة في تحديث بنيتها التحتية. WIBINET هي الشريك الوحيد الذي يضمن لكم الجودة، الأمان، والاحترافية في آن واحد.' 
  },
  'about.feat1': { fr: 'Expertise Certifiée', ar: 'خبرة معتمدة وموثقة' },
  'about.feat2': { fr: 'Solutions Sur Mesure', ar: 'حلول مفصلة حسب الحاجة' },
  'about.feat3': { fr: 'Support Technique Pro', ar: 'دعم فني احترافي' },
  'about.feat4': { fr: 'Installation & Maintenance', ar: 'تركيب وصيانة شاملة' },

  // Services
  'services.subtitle': { fr: 'Nos Domaines d’Expertise', ar: 'خبراتنا وخدماتنا' },
  'services.title': { fr: 'Des solutions complètes pour', ar: 'منظومة متكاملة لضمان' },
  'services.title_highlight': { fr: 'votre sécurité et votre digital', ar: 'أمنكم وتطوركم الرقمي' },
  'services.desc': { 
    fr: "Inspirés par les standards les plus élevés, nous offrons une gamme intégrée allant de la sécurité électronique aux télécommunications et au développement web.", 
    ar: 'نعتمد على أحدث المعايير الدولية لتقديم باقة خدمات متكاملة، تجمع بين الأمن الإلكتروني الصارم، وحلول الاتصالات الذكية، والتطوير الرقمي المبتكر.' 
  },
  'services.more': { fr: 'Détails de l\'offre', ar: 'تفاصيل الخدمة' },
  'services.cta_title': { fr: 'Un projet d\'envergure ?', ar: 'هل لديكم مشروع ضخم؟' },
  'services.cta_desc': { 
    fr: 'Nos ingénieurs experts sont prêts à concevoir l\'architecture idéale pour votre entreprise.', 
    ar: 'مهندسونا الخبراء مستعدون لدراسة وتصميم البنية التحتية المثالية لمؤسستكم.' 
  },
  'services.cta_btn': { fr: 'Parler à un expert', ar: 'تحدث مع خبير' },

  // Service Items (Copywriting enhanced)
  'srv.voip.title': { fr: 'Téléphonie IP & VoIP', ar: 'نظم الاتصالات والبدالات IP' },
  'srv.voip.desc': { 
    fr: "Optimisez vos coûts et modernisez votre accueil téléphonique avec nos solutions IPBX professionnelles.", 
    ar: 'ارتقِ باتصالات شركتك. حلول بدالات IPBX الحديثة تضمن جودة صوت عالية، خفضاً للتكاليف، وربطاً ذكياً بين فروعكم.' 
  },
  
  'srv.cctv.title': { fr: 'Vidéosurveillance Intelligente', ar: 'المراقبة بالفيديو الذكية' },
  'srv.cctv.desc': { 
    fr: "Systèmes de haute sécurité avec analyse d'image et vision nocturne pour une protection 24/7.", 
    ar: 'حماية لا تنام. أنظمة كاميرات عالية الدقة مع تقنيات الذكاء الاصطناعي والرؤية الليلية لمراقبة ممتلكاتكم على مدار الساعة.' 
  },

  'srv.fire.title': { fr: 'Sécurité Incendie', ar: 'أنظمة إنذار ومكافحة الحريق' },
  'srv.fire.desc': { 
    fr: "Détection précoce et systèmes d'alarme conformes aux normes de sécurité les plus strictes.", 
    ar: 'السلامة أولاً. نجهز منشآتكم بأحدث أجهزة الكشف المبكر والإنذار ضد الحرائق وفقاً لأعلى معايير السلامة المهنية.' 
  },

  'srv.access.title': { fr: "Contrôle d'Accès & Pointage", ar: 'التحكم في الدخول والحضور' },
  'srv.access.desc': { 
    fr: "Gestion sécurisée des flux : biométrie, badges RFID et tourniquets pour entreprises et usines.", 
    ar: 'تحكم كامل في المداخل. حلول متطورة لإدارة الحضور والانصراف والتحكم في الأبواب عبر البصمة، البطاقات الذكية، أو التعرف على الوجه.' 
  },

  'srv.network.title': { fr: 'Infrastructures Réseaux', ar: 'البنية التحتية والشبكات' },
  'srv.network.desc': { 
    fr: "Câblage structuré, fibre optique et baies de brassage pour un réseau rapide et stable.", 
    ar: 'العمود الفقري لمؤسستكم. نقوم بتصميم وتنفيذ شبكات الحاسوب، التمديدات الهيكلية، والألياف البصرية لضمان سرعة واستقرار البيانات.' 
  },

  'srv.sound.title': { fr: 'Sonorisation Professionnelle', ar: 'الأنظمة الصوتية والمرئية' },
  'srv.sound.desc': { 
    fr: "Solutions Public Address et sonorisation d'ambiance pour hôtels, mosquées et salles de conférence.", 
    ar: 'جودة صوت استثنائية. تجهيز قاعات الاجتماعات، الفنادق، والمساجد بأنظمة صوتية احترافية وشاشات عرض تفاعلية.' 
  },

  'srv.web.title': { fr: 'Solutions Web & Digitales', ar: 'التطوير الرقمي والويب' },
  'srv.web.desc': { 
    fr: "Création de sites web vitrines et e-commerce performants pour renforcer votre image de marque.", 
    ar: 'واجهتكم الرقمية. تصميم مواقع ويب وتطبيقات احترافية تعكس هوية شركتكم وتساهم في نمو أعمالكم عبر الإنترنت.' 
  },

  'srv.cloud.title': { fr: 'Cloud & Cybersécurité', ar: 'الحلول السحابية والأمن السيبراني' },
  'srv.cloud.desc': { 
    fr: "Hébergement sécurisé, sauvegarde de données et protection contre les cybermenaces.", 
    ar: 'بياناتكم في أمان. حلول استضافة سحابية، نسخ احتياطي آلي، وحماية متقدمة لشبكتكم من التهديدات الإلكترونية.' 
  },

  // Why Us
  'why.subtitle': { fr: 'Nos Atouts', ar: 'لماذا WIBINET؟' },
  'why.title': { fr: 'Un partenaire de choix pour votre réussite', ar: 'شريك النجاح لمؤسستكم' },
  'why.1.title': { fr: 'Fiabilité Garantie', ar: 'موثوقية عالية' },
  'why.1.desc': { fr: 'Matériel certifié et installations durables.', ar: 'نعتمد فقط على معدات أصلية ومعتمدة لضمان استدامة مشاريعكم.' },
  'why.2.title': { fr: 'Expertise Technique', ar: 'خبرة تقنية عميقة' },
  'why.2.desc': { fr: 'Une équipe d\'ingénieurs qualifiés.', ar: 'فريقنا مكون من مهندسين وتقنيين ذوي كفاءة عالية وخبرة ميدانية.' },
  'why.3.title': { fr: 'Service Après-Vente', ar: 'خدمة ما بعد البيع' },
  'why.3.desc': { fr: 'Intervention rapide et maintenance proactive.', ar: 'لا ينتهي دورنا عند التركيب. نضمن لكم صيانة دورية وتدخلاً سريعاً.' },
  'why.4.title': { fr: 'Rapport Qualité/Prix', ar: 'أفضل استثمار' },
  'why.4.desc': { fr: 'Des solutions premium à des tarifs étudiés.', ar: 'نقدم حلولاً تقنية متطورة بأسعار تنافسية تضمن لكم أفضل عائد على الاستثمار.' },
  'why.5.title': { fr: 'Partenariats Stratégiques', ar: 'شراكات عالمية' },
  'why.5.desc': { fr: 'Distributeur des plus grandes marques.', ar: 'نعمل مباشرة مع كبرى الشركات العالمية (Cisco, Hikvision, Yealink...).' },
  'why.6.title': { fr: 'Innovation', ar: 'ابتكار مستمر' },
  'why.6.desc': { fr: 'Toujours à la pointe de la technologie.', ar: 'نواكب أحدث التطورات التكنولوجية لنضعها بين أيديكم.' },

  // Products
  'prod.subtitle': { fr: 'Catalogue', ar: 'التجهيزات والمعدات' },
  'prod.title': { fr: 'Matériel Professionnel', ar: 'أحدث التجهيزات الاحترافية' },
  'prod.desc': { 
    fr: 'En tant qu\'intégrateur, nous sélectionnons rigoureusement les meilleurs équipements du marché pour garantir la performance de vos installations.', 
    ar: 'بصفتنا شركة دمج أنظمة، نختار بعناية فائقة أفضل المعدات في السوق لضمان أداء وموثوقية منشآتكم.' 
  },
  'prod.btn_cat': { fr: 'Voir nos marques', ar: 'تصفح العلامات التجارية' },
  'prod.btn_pdf': { fr: 'Télécharger la brochure', ar: 'تحميل الكتالوج' },

  // Testimonials
  'testi.title': { fr: 'Témoignages Clients', ar: 'شركاء النجاح' },
  'testi.trust': { fr: 'Ils font confiance à WIBINET', ar: 'يضعون ثقتهم في WIBINET' },

  // Contact
  'contact.subtitle': { fr: 'Parlons de votre projet', ar: 'ابدأ مشروعك الآن' },
  'contact.title': { fr: 'Prêt à moderniser votre entreprise ?', ar: 'هل أنتم مستعدون لتطوير مؤسستكم؟' },
  'contact.desc': { 
    fr: 'Contactez-nous pour une étude gratuite de vos besoins. Nos experts se déplacent pour évaluer votre infrastructure.', 
    ar: 'تواصلوا معنا للحصول على استشارة مجانية. خبراؤنا مستعدون لزيارة موقعكم وتقييم احتياجاتكم بدقة.' 
  },
  'contact.form.title': { fr: 'Formulaire de contact', ar: 'نموذج التواصل' },
  'contact.form.name': { fr: 'Nom complet / Société', ar: 'الاسم الكامل / الشركة' },
  'contact.form.phone': { fr: 'Numéro de téléphone', ar: 'رقم الهاتف' },
  'contact.form.email': { fr: 'Email professionnel', ar: 'البريد الإلكتروني المهني' },
  'contact.form.subject': { fr: 'Nature du projet', ar: 'نوع المشروع' },
  'contact.form.message': { fr: 'Détails de votre demande', ar: 'تفاصيل الطلب' },
  'contact.form.btn': { fr: 'Envoyer la demande', ar: 'إرسال الطلب' },
  'contact.form.success': { fr: 'Demande envoyée avec succès !', ar: 'تم إرسال طلبكم بنجاح!' },
  'contact.form.thanks': { fr: 'Nous vous recontacterons sous 24h.', ar: 'سنتصل بكم في غضون 24 ساعة.' },
  'contact.form.again': { fr: 'Nouvelle demande', ar: 'إرسال طلب جديد' },

  // Footer
  'footer.desc': { 
    fr: 'WIBINET Consulting est votre intégrateur de référence au Maroc pour les solutions de sécurité, réseaux et télécoms. Nous bâtissons l\'infrastructure de demain.', 
    ar: 'WIBINET Consulting هي المرجع الأول في المغرب لدمج حلول الأمن، الشبكات والاتصالات. نحن نبني البنية التحتية للمستقبل.' 
  },
  'footer.links': { fr: 'Navigation', ar: 'روابط سريعة' },
  'footer.services': { fr: 'Pôles d\'activité', ar: 'أقطاب النشاط' },
  'footer.coords': { fr: 'Nous contacter', ar: 'معلومات التواصل' },
  'footer.rights': { fr: 'Tous droits réservés.', ar: 'جميع الحقوق محفوظة.' },
  'footer.slogan': { fr: 'Excellence & Innovation', ar: 'التميز والابتكار' },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar'); // Default to Arabic

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      <div dir={dir} className={language === 'ar' ? 'font-arabic' : 'font-sans'}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};