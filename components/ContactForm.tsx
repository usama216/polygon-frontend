
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, Loader2 } from 'lucide-react';
import Magnetic from './Magnetic';
import { useLanguage } from '../context/LanguageContext';

interface ContactFormProps {
  className?: string;
  roundedClass?: string;
}

const ContactForm: React.FC<ContactFormProps> = ({
  className = 'relative glass p-10 rounded-[40px] border border-white/10',
  roundedClass = 'rounded-[40px]',
}) => {
  const { t } = useLanguage();
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setStatus('success');
    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className={`absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/40 backdrop-blur-xl ${roundedClass} text-center p-8`}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 10, stiffness: 100 }}
              className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 mb-6"
            >
              <CheckCircle2 size={48} />
            </motion.div>
            <h4 className="text-2xl font-bold text-white mb-2">{t('contact.success')}</h4>
            <p className="text-gray-400">Our studio lead will reach out within 24 hours.</p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">
              {t('contact.name')}
            </label>
            <input
              required
              type="text"
              placeholder="John Doe"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-violet-500 transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">
              {t('contact.email')}
            </label>
            <input
              required
              type="email"
              placeholder="john@example.com"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-violet-500 transition-all"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">
            {t('contact.type')}
          </label>
          <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-violet-500 transition-all appearance-none cursor-pointer">
            <option className="bg-[#050505]">3D Modeling & Sculpting</option>
            <option className="bg-[#050505]">CGI Rendering</option>
            <option className="bg-[#050505]">3D Print Optimization</option>
            <option className="bg-[#050505]">Animation & VFX</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">
            {t('contact.brief')}
          </label>
          <textarea
            required
            rows={4}
            placeholder="Tell us about your vision..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-violet-500 transition-all resize-none"
          />
        </div>

        <Magnetic strength={0.1}>
          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full group relative py-5 bg-violet-600 text-white font-bold rounded-2xl flex items-center justify-center transition-all hover:bg-violet-700 active:scale-95 shadow-xl shadow-violet-900/20 overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'loading' ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>
                <span className="relative z-10 mr-3">{t('contact.send')}</span>
                <Send
                  size={20}
                  className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </>
            )}
          </button>
        </Magnetic>
      </form>
    </div>
  );
};

export default ContactForm;
