
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import ContactForm from './ContactForm';
import { useContactModal } from '../context/ContactModalContext';
import { useLanguage } from '../context/LanguageContext';

const ContactModal: React.FC = () => {
  const { isOpen, closeContactModal } = useContactModal();
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeContactModal();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, closeContactModal]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
          <motion.button
            type="button"
            aria-label="Close contact form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeContactModal}
            className="absolute inset-0 bg-black/90"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#050505] rounded-3xl border border-white/10 p-6 sm:p-8 shadow-2xl"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
             
                <h2 id="contact-modal-title" className="text-2xl sm:text-3xl font-bold text-white">
                  {t('contact.subtitle')}{' '}
                  <span className="text-gradient">{t('contact.gradient')}</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeContactModal}
                className="shrink-0 w-10 h-10 rounded-full bg-[#0a0a0a] border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#141414] transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <ContactForm
              className="relative bg-[#0a0a0a] p-6 sm:p-8 rounded-2xl border border-white/10"
              roundedClass="rounded-2xl"
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
