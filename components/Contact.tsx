
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Instagram, Twitter, Linkedin } from 'lucide-react';
import Magnetic from './Magnetic';
import ContactForm from './ContactForm';
import { useLanguage } from '../context/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-widest mb-4">{t('contact.title')}</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
                {t('contact.subtitle')} <span className="text-gradient">{t('contact.gradient')}</span>
              </h3>
              <p className="text-gray-400 text-lg">
                {t('contact.desc')}
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  icon: Mail,
                  label: 'Email Us',
                  value: 'contact@polygonparadise.com',
                  href: 'mailto:contact@polygonparadise.com',
                },
                {
                  icon: MapPin,
                  label: 'Our HQ',
                  value: '55th Avenue, Raiwand Road, Lahore, Pakistan',
                },
                {
                  icon: Phone,
                  label: 'Call Us',
                  value: '+923280574566',
                  href: 'tel:+923280574566',
                },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-6 group">
                  <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-violet-400 group-hover:bg-violet-500 group-hover:text-white transition-all">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">{item.label}</h4>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-white text-lg font-medium hover:text-violet-300 transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-white text-lg font-medium">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-8 flex items-center space-x-4">
              {[Instagram, Twitter, Linkedin].map((Icon, idx) => (
                <Magnetic key={idx} strength={0.3}>
                  <a href="#" className="w-12 h-12 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white hover:bg-violet-600 transition-all">
                    <Icon size={20} />
                  </a>
                </Magnetic>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
