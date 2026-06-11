
import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'es';

interface Translations {
  [key: string]: {
    [key: string]: string | any;
  };
}

const translations: Translations = {
  en: {
    nav: { about: 'About', services: 'Services', portfolio: 'Portfolio', process: 'Pipeline', faq: 'FAQ', contact: 'Contact', getStarted: 'Get in Touch' },
    hero: { badge: '3D Production Excellence', title1: 'Where Ideas', title2: 'Becomes Reality.', sub: 'Crafting premium 3D assets, high-fidelity, renderings, and cinematic animations. From sculpting characters to converting game models for 3D printing, we turn polygons into paradise.', explore: 'View Our Portfolio', pipeline: 'Explore Services' },
    process: {
      title: 'Our Pipeline',
      subtitle: 'How we turn ideas into',
      gradient: 'Scalable Realities.',
      step1: 'Concept & Direction',
      step1_summary: 'Understanding your vision, purpose, and goals.',
      step1_desc: 'We analyze your idea, define objectives, and craft a clear creative direction before production begins.',
      step2: '3D Modeling & Sculpting',
      step2_summary: 'Where ideas take shape.',
      step2_desc: 'From characters and creatures to products and environments, we create precise, high-quality 3D assets tailored to your project.',
      step3: 'Texturing & Look Development',
      step3_summary: 'Making models feel alive.',
      step3_desc: 'We apply detailed textures, shaders, and materials to give every asset the right visual identity, style, and realism.',
      step4: 'Optimization & Technical Cleanup',
      step4_summary: 'Ensuring top-tier performance across all platforms.',
      step4_desc: 'Retopology, UVs, texture baking, LODs, and print-ready or game-ready optimization—built for reliability and efficiency.',
      step5: 'Delivery & Integration',
      step5_summary: 'Seamless deployment into your pipeline.',
      step5_desc: 'Whether it\'s animation-ready rigs, print-ready STLs, game assets, or promotional renders, we deliver fully compatible files optimized for your ecosystem.',
    },
    contact: { title: 'Get In Touch', subtitle: 'Start Your', gradient: 'Paradise Journey.', desc: 'Have a vision for a 3D masterpiece? Let\'s talk about how our studio can bring your project to life.', name: 'Full Name', email: 'Email Address', type: 'Project Type', brief: 'Project Brief', send: 'Send Message', success: 'Message Sent Successfully!' }
  },
  es: {
    nav: { about: 'Nosotros', services: 'Servicios', portfolio: 'Portafolio', process: 'Pipeline', faq: 'FAQ', contact: 'Contacto', getStarted: 'Contáctanos' },
    hero: { badge: 'Excelencia en Producción 3D', title1: 'Donde las Ideas', title2: 'Se hace Realidad.', sub: 'Creación de activos 3D premium, renders, de alta fidelidad y animaciones cinematográficas. Desde personajes hasta modelos para impresión 3D.', explore: 'Ver Portafolio', pipeline: 'Explorar Servicios' },
    process: {
      title: 'Nuestro Pipeline',
      subtitle: 'Cómo convertimos ideas en',
      gradient: 'Realidades Escalables.',
      step1: 'Concepto y Dirección',
      step1_summary: 'Comprender su visión, propósito y objetivos.',
      step1_desc: 'Analizamos su idea, definimos objetivos y creamos una dirección creativa clara antes de iniciar la producción.',
      step2: 'Modelado y Esculpido 3D',
      step2_summary: 'Donde las ideas toman forma.',
      step2_desc: 'Desde personajes y criaturas hasta productos y entornos, creamos activos 3D precisos y de alta calidad adaptados a su proyecto.',
      step3: 'Texturizado y Desarrollo Visual',
      step3_summary: 'Dar vida a los modelos.',
      step3_desc: 'Aplicamos texturas, shaders y materiales detallados para dar a cada activo la identidad visual, el estilo y el realismo adecuados.',
      step4: 'Optimización y Limpieza Técnica',
      step4_summary: 'Rendimiento de primer nivel en todas las plataformas.',
      step4_desc: 'Retopología, UVs, texture baking, LODs y optimización lista para impresión o videojuegos—diseñada para fiabilidad y eficiencia.',
      step5: 'Entrega e Integración',
      step5_summary: 'Implementación fluida en su pipeline.',
      step5_desc: 'Ya sean rigs listos para animación, STL para impresión, activos para juegos o renders promocionales, entregamos archivos totalmente compatibles y optimizados para su ecosistema.',
    },
    contact: { title: 'Contáctanos', subtitle: 'Inicia tu', gradient: 'Viaje al Paraíso.', desc: '¿Tienes una visión para una obra maestra 3D? Hablemos de cómo nuestro estudio puede darle vida.', name: 'Nombre Completo', email: 'Correo Electrónico', type: 'Tipo de Proyecto', brief: 'Breve del Proyecto', send: 'Enviar Mensaje', success: '¡Mensaje Enviado con Éxito!' }
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (path: string) => any;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (path: string) => {
    const keys = path.split('.');
    let current: any = translations[language];
    for (const key of keys) {
      if (current[key] === undefined) return path;
      current = current[key];
    }
    return current;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};
