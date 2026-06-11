
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ChevronRight, Play } from 'lucide-react';
import Magnetic from './Magnetic';
import { useLanguage } from '../context/LanguageContext';
import { scrollToSection } from '../lib/scroll';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const { t } = useLanguage();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  const yText = useTransform(scrollY, [0, 500], [0, 60]);
  const yBg = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const rotateX = useTransform(springY, [-500, 500], [20, -20]);
  const rotateY = useTransform(springX, [-500, 500], [-20, 20]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    mouseX.set(clientX - window.innerWidth / 2);
    mouseY.set(clientY - window.innerHeight / 2);
  };

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="relative z-10 min-h-[calc(100vh+180px)] flex items-center justify-center pt-[110px] pb-32 overflow-hidden"
    >
      <motion.div style={{ y: yBg, opacity }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-[800px] h-[800px] bg-violet-600/10 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[120px] animate-pulse delay-700" />
      </motion.div>

      {/* Central 3D Interactive Core */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <motion.div
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="relative w-[500px] h-[500px]"
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute inset-0 border border-violet-500/20 rounded-[40px] glass"
              animate={{ 
                rotateZ: i * 60,
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 10 + i * 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{
                transform: `translateZ(${i * 50}px)`,
                boxShadow: `0 0 50px rgba(139, 92, 246, ${0.1 - i * 0.03})`
              }}
            />
          ))}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-violet-500/20 blur-[60px] rounded-full"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          style={{ y: yText }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center px-4 py-2 rounded-full glass border border-white/10 text-violet-400 text-xs font-bold uppercase tracking-widest mb-8"
          >
            <span className="relative flex h-2 w-2 mr-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
            </span>
            {t('hero.badge')}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-9xl font-extrabold text-white leading-[1] mb-8 tracking-tighter"
          >
            {t('hero.title1')} <br /> 
            <span className="text-gradient">{t('hero.title2')}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            {t('hero.sub')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Magnetic strength={0.2}>
              <a
                href="#portfolio"
                data-cursor="EXPLORE"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('portfolio');
                }}
                className="group relative px-10 py-5 bg-white text-black font-bold rounded-2xl flex items-center transition-all shadow-[0_20px_40px_rgba(255,255,255,0.1)] overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative z-10 group-hover:text-white transition-colors">{t('hero.explore')}</span>
                <ChevronRight className="relative z-10 ml-2 group-hover:translate-x-1 group-hover:text-white transition-all" size={20} />
              </a>
            </Magnetic>
            
            <Magnetic strength={0.2}>
              <a
                href="#services"
                data-cursor="PIPELINE"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('services');
                }}
                className="group glass px-10 py-5 text-white font-bold rounded-2xl flex items-center transition-all hover:bg-white/10"
              >
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mr-4 group-hover:bg-violet-500 transition-colors">
                  <Play size={16} fill="currentColor" />
                </div>
                {t('hero.pipeline')}
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#050505] to-transparent" />
    </section>
  );
};

export default Hero;
