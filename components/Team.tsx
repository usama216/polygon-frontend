
import React from 'react';
import { motion, Variants } from 'framer-motion';

const team = [
  {
    name: 'Arslan Mehmood',
    role: 'Co Founder, Head of 3D Printing',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Zeeshan Mehmood',
    role: 'Co Founder, Senior 3D Generalist',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Ameer Hamza',
    role: 'Senior 3D Generalist',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Abdul Rehman',
    role: 'Senior 3D Artist',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Abdul Mohmin',
    role: 'Senior 3D Artist',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Mufeez Arif',
    role: 'Senior Animator',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Amanullah Tariq',
    role: 'Junior 3D Artist',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Ikram Ishaq',
    role: 'Junior 3D Artist',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'M. Bilal',
    role: 'Junior 3D Artist',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop',
  },
];

const teamRows = [team.slice(0, 2), team.slice(2, 6), team.slice(6, 9)];

const memberVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const TeamCard: React.FC<{ member: (typeof team)[0] }> = ({ member }) => (
  <motion.div
    variants={memberVariants}
    className="w-[220px] sm:w-[250px] md:w-[280px] group"
  >
    <div className="rounded-2xl border border-violet-500/40 overflow-hidden bg-[#0a0a0a] transition-all duration-300 hover:border-violet-500/70 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]">
      <div className="aspect-[3/4] overflow-hidden relative">
        <img
          src={member.image}
          alt={member.name}
          loading="lazy"
          className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
        />
      </div>
      <div className="px-4 py-5 text-center border-t border-violet-500/20 min-h-[92px] flex flex-col items-center justify-center">
        <h4 className="text-white font-bold text-sm md:text-base leading-tight group-hover:text-violet-300 transition-colors">
          {member.name}
        </h4>
        <p className="text-gray-400 text-xs mt-2 leading-snug">{member.role}</p>
      </div>
    </div>
  </motion.div>
);

const Team: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-white text-center mb-16 tracking-tight"
      >
        9 People for Now
      </motion.h3>

      <div className="space-y-8 md:space-y-10">
        {teamRows.map((row, rowIdx) => (
          <motion.div
            key={rowIdx}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ staggerChildren: 0.1, delayChildren: rowIdx * 0.05 }}
            className="flex flex-wrap justify-center gap-6 md:gap-8"
          >
            {row.map((member) => (
              <TeamCard key={member.name} member={member} />
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Team;
