
import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Marcus Thorne",
    role: "Lead Game Designer",
    content: "The attention to detail in their character sculpting is unmatched. Polygon Paradise didn't just model our hero; they breathed life into them.",
    avatar: "https://picsum.photos/seed/t1/100/100"
  },
  {
    name: "Elena Vance",
    role: "Studio Director",
    content: "We had a tight deadline for a VFX-heavy cinematic. The team delivered ahead of schedule with quality that exceeded our wildest expectations.",
    avatar: "https://picsum.photos/seed/t2/100/100"
  },
  {
    name: "David Chen",
    role: "Product Manager",
    content: "Their CGI renderings for our hardware launch were so realistic that we used them for the primary marketing campaign instead of photography.",
    avatar: "https://picsum.photos/seed/t3/100/100"
  }
];

const Testimonials: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-sm font-bold text-violet-500 uppercase tracking-widest mb-4">Testimonials</h2>
        <h3 className="text-4xl font-bold text-white mb-6">Trusted by the <span className="text-gradient">Best.</span></h3>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className="glass p-10 rounded-3xl relative"
          >
            <Quote className="absolute top-8 right-8 text-white/5 w-16 h-16" />
            <div className="flex items-center mb-8">
              <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full border-2 border-violet-500 mr-4" />
              <div>
                <h4 className="text-white font-bold">{t.name}</h4>
                <p className="text-violet-400 text-xs font-medium uppercase tracking-widest">{t.role}</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed italic">
              "{t.content}"
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
