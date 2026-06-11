
import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const Process: React.FC = () => {
  const { t } = useLanguage();

  const steps = [1, 2, 3, 4, 5].map((n) => ({
    num: String(n).padStart(2, '0'),
    title: t(`process.step${n}`),
    summary: t(`process.step${n}_summary`),
    desc: t(`process.step${n}_desc`),
  }));

  return (
    <div className="container mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-sm font-bold text-violet-500 uppercase tracking-widest mb-4">{t('process.title')}</h2>
        <h3 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tighter">
          {t('process.subtitle')} <br />
          <span className="text-gradient">{t('process.gradient')}</span>
        </h3>
      </div>

      <div className="max-w-3xl mx-auto space-y-14">
        {steps.map((step, idx) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className="relative pl-0 md:pl-4"
          >
            <h4 className="text-xl md:text-2xl font-bold mb-3 tracking-tight">
              <span className="text-violet-400">{step.num}</span>
              <span className="text-white"> — </span>
              <span className="text-gradient">{step.title}</span>
            </h4>
            <p className="text-cyan-400/90 font-semibold text-base md:text-lg mb-3 leading-snug">
              {step.summary}
            </p>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              {step.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Process;
