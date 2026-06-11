
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'How do we start a project together?',
    a: 'Getting started is simple. Once you share your idea or objective, we schedule a brief conversation to understand your vision. After that, we outline the approach, align on expectations, and begin production with a clear roadmap.',
  },
  {
    q: 'What information do you need from my side?',
    a: 'Anything that helps communicate your vision is valuable—this can be references, sketches, descriptions, or even a basic idea. We take whatever you have and translate it into a structured creative direction.',
  },
  {
    q: 'How do you handle communication during the project?',
    a: "We keep communication straightforward and consistent. You'll receive updates at key milestones, ensuring transparency and alignment throughout the process. We use the channels that work best for you, whether email, messaging, or scheduled check-ins.",
  },
  {
    q: 'What factors influence the project cost?',
    a: "Pricing is determined by the scope, complexity, and the level of detail required to achieve your desired outcome. Once we understand what you're aiming for, we provide a clear, tailored estimate based on the project's needs.",
  },
  {
    q: 'What determines how long a project will take?',
    a: 'Timelines depend on the scale and complexity of the work. After reviewing the project requirements, we define a realistic schedule and maintain a steady, efficient workflow to deliver high-quality results on time.',
  },
];

const FAQItem: React.FC<{ faq: any, isOpen: boolean, toggle: () => void }> = ({ faq, isOpen, toggle }) => {
  return (
    <div className={`glass rounded-3xl mb-4 overflow-hidden border transition-colors ${isOpen ? 'border-violet-500/50 bg-white/5' : 'border-white/5 hover:border-white/10'}`}>
      <button 
        onClick={toggle}
        className="w-full flex items-center justify-between p-8 text-left"
      >
        <span className="text-lg font-bold text-white tracking-tight">{faq.q}</span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform ${isOpen ? 'rotate-180 bg-violet-600' : 'bg-white/5'}`}>
          <ChevronDown size={18} className={isOpen ? 'text-white' : 'text-gray-400'} />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-8 pb-8 text-gray-400 leading-relaxed border-t border-white/5 pt-4">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="container mx-auto px-6 max-w-4xl">
      <div className="text-center mb-16">
        <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-widest mb-4">Support Hub</h2>
        <h3 className="text-4xl font-bold text-white mb-6">Frequently Asked <span className="text-gradient">Questions.</span></h3>
      </div>
      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <FAQItem 
            key={idx} 
            faq={faq} 
            isOpen={openIndex === idx} 
            toggle={() => setOpenIndex(openIndex === idx ? null : idx)} 
          />
        ))}
      </div>
    </div>
  );
};

export default FAQ;
