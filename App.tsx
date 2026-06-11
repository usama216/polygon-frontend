
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, Variants } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Team from './components/Team';
import FAQ from './components/FAQ';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import InteractiveBackground from './components/InteractiveBackground';
import { LanguageProvider } from './context/LanguageContext';
import { ContactModalProvider } from './context/ContactModalContext';
import ContactModal from './components/ContactModal';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Global parallax decorative elements
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -800]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const applyCursor = () => {
      if (window.innerWidth >= 1024) {
        document.body.classList.add('custom-cursor');
      } else {
        document.body.classList.remove('custom-cursor');
      }
    };

    applyCursor();
    window.addEventListener('resize', applyCursor);
    return () => {
      document.body.classList.remove('custom-cursor');
      window.removeEventListener('resize', applyCursor);
    };
  }, []);

  // Explicitly typing variants and casting cubic-bezier array to resolve 'number[]' vs 'Easing' mismatch
  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 100, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { 
        duration: 1, 
        ease: [0.22, 1, 0.36, 1] as any 
      } 
    }
  };

  return (
    <LanguageProvider>
      <ContactModalProvider>
      <div ref={containerRef} className="relative min-h-screen overflow-x-hidden bg-[#050505] selection:bg-violet-500/30">
        <InteractiveBackground />
        
        {/* Global Parallax Decorations */}
        <motion.div style={{ y: y1, rotate }} className="fixed top-[20%] right-[-10%] w-96 h-96 bg-violet-600/5 rounded-full blur-[100px] pointer-events-none z-0" />
        <motion.div style={{ y: y2, rotate: -rotate }} className="fixed bottom-[10%] left-[-5%] w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-[120px] pointer-events-none z-0" />

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loader"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
              transition={{ duration: 0.8 }}
              className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505]"
            >
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360],
                  borderRadius: ["10%", "50%", "10%"]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-20 h-20 border-t-2 border-r-2 border-violet-500 rounded-lg shadow-[0_0_40px_rgba(139,92,246,0.3)]"
              />
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-12 text-center"
              >
                <h1 className="text-2xl font-black tracking-[0.5em] text-white uppercase">
                  Polygon Paradise
                </h1>
                <p className="text-violet-500 text-[10px] font-bold tracking-[0.8em] mt-2 uppercase opacity-60">Studio Pipeline Loading</p>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="relative z-10"
            >
              <Cursor />
              <Navbar />
              <ContactModal />
              <main>
                <section id="home">
                  <Hero />
                </section>
                
                <motion.section 
                  id="about" 
                  className="py-32"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-150px" }}
                  variants={sectionVariants}
                >
                  <About />
                </motion.section>

                <motion.section 
                  id="services" 
                  className="py-32 scroll-mt-28 bg-[#080808]/50 backdrop-blur-sm relative overflow-hidden"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-150px" }}
                  variants={sectionVariants}
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-violet-500/20 to-transparent pointer-events-none" />
                  <Services />
                </motion.section>

                <motion.section 
                  id="portfolio" 
                  className="py-32 scroll-mt-28"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-150px" }}
                  variants={sectionVariants}
                >
                  <Portfolio />
                </motion.section>

                <motion.section 
                  id="process" 
                  className="py-32 bg-[#080808]/30 backdrop-blur-sm relative"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-150px" }}
                  variants={sectionVariants}
                >
                  <Process />
                </motion.section>

                <motion.section 
                  id="team" 
                  className="py-32 bg-[#080808]/50 backdrop-blur-sm relative"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-150px" }}
                  variants={sectionVariants}
                >
                  <div className="absolute inset-0 bg-mesh opacity-10 pointer-events-none" />
                  <Team />
                </motion.section>

                <motion.section 
                  id="faq" 
                  className="py-32"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-150px" }}
                  variants={sectionVariants}
                >
                  <FAQ />
                </motion.section>

                <motion.section 
                  id="testimonials" 
                  className="py-32"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-150px" }}
                  variants={sectionVariants}
                >
                  <Testimonials />
                </motion.section>

                <motion.section 
                  id="contact" 
                  className="py-32 bg-[#080808]/50 backdrop-blur-sm"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-150px" }}
                  variants={sectionVariants}
                >
                  <Contact />
                </motion.section>
              </main>
              <Footer />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      </ContactModalProvider>
    </LanguageProvider>
  );
};

export default App;
