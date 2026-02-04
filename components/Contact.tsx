import React, { useState } from 'react';
import { Mail, Phone, Globe, Send, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { t, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormState({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Contact Info */}
          <div>
            <h4 className="text-wibi-primary font-bold uppercase tracking-wider mb-2 text-xs md:text-sm">{t('contact.subtitle')}</h4>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-wibi-dark mb-6">
              {t('contact.title')}
            </h2>
            <p className="text-slate-600 mb-10 text-base md:text-lg">
              {t('contact.desc')}
            </p>

            <div className="space-y-6 md:space-y-8 mb-10">
              <div className="flex items-start gap-5 group">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-wibi-primary group-hover:bg-wibi-primary group-hover:text-white transition-colors shadow-sm flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-wibi-dark text-base md:text-lg mb-1">Email</h5>
                  <a href="mailto:contact@wibinet.ma" className="text-slate-600 hover:text-wibi-primary transition-colors text-base md:text-lg break-all">contact@wibinet.ma</a>
                </div>
              </div>
              
              <div className="flex items-start gap-5 group">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-wibi-primary group-hover:bg-wibi-primary group-hover:text-white transition-colors shadow-sm flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-wibi-dark text-base md:text-lg mb-1">WhatsApp / {t('contact.form.phone')}</h5>
                  <a href="tel:+212668299129" className="text-slate-600 hover:text-wibi-primary transition-colors text-base md:text-lg" dir="ltr">+212 668 299129</a>
                </div>
              </div>

              <div className="flex items-start gap-5 group">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-wibi-primary group-hover:bg-wibi-primary group-hover:text-white transition-colors shadow-sm flex-shrink-0">
                  <Globe size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-wibi-dark text-base md:text-lg mb-1">Web</h5>
                  <a href="https://www.wibinet.ma" className="text-slate-600 hover:text-wibi-primary transition-colors text-base md:text-lg">www.wibinet.ma</a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-6 md:p-10 rounded-3xl shadow-xl border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-brand"></div>
            <h3 className="text-2xl font-bold text-wibi-dark mb-6">{t('contact.form.title')}</h3>
            
            {submitted ? (
              <div className="bg-green-50 text-green-700 p-8 rounded-xl text-center border border-green-100">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                  <Send size={32} />
                </div>
                <p className="font-bold text-xl mb-2">{t('contact.form.success')}</p>
                <p className="mb-6">{t('contact.form.thanks')}</p>
                <button onClick={() => setSubmitted(false)} className="text-wibi-primary font-bold hover:underline">{t('contact.form.again')}</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">{t('contact.form.name')}</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-wibi-primary focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">{t('contact.form.phone')}</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formState.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-wibi-primary focus:border-transparent outline-none transition-all"
                      dir="ltr"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">{t('contact.form.email')}</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-wibi-primary focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1">{t('contact.form.subject')}</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-wibi-primary focus:border-transparent outline-none transition-all"
                  >
                    <option value="">...</option>
                    <option value="Devis">Devis</option>
                    <option value="Info">Info</option>
                    <option value="Support">Support</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">{t('contact.form.message')}</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-wibi-primary focus:border-transparent outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full bg-gradient-brand hover:opacity-90 text-white font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-indigo-500/30 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {isSubmitting ? '...' : (
                    <>
                      {t('contact.form.btn')} <ArrowIcon size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};