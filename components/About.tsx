
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useMotionTemplate } from 'framer-motion';
import { Layers, Zap, Globe, Cpu } from 'lucide-react';
import Tilt from './Tilt';
import Floating3D from './Floating3D';

const StatCard: React.FC<{ stat: any; idx: number }> = ({ stat, idx }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const spotlight = useMotionTemplate`
    radial-gradient(
      250px circle at ${mouseX}px ${mouseY}px,
      rgba(139, 92, 246, 0.15),
      transparent 80%
    )
  `;

  return (
    <Tilt className="h-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 + idx * 0.1, duration: 0.5 }}
        onMouseMove={handleMouseMove}
        className="glass p-6 rounded-2xl border-l-4 border-violet-500 group relative overflow-hidden transition-all duration-300 hover:border-l-cyan-400 hover:shadow-[0_10px_30px_rgba(139,92,246,0.1)] h-full cursor-none"
        data-cursor="GOAL"
      >
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100 z-0"
          style={{ background: spotlight }}
        />
        
        <div className="relative z-10">
          <div className="text-violet-400 mb-2 group-hover:scale-110 group-hover:text-cyan-400 transition-all duration-500 origin-left">
            <stat.icon size={24} />
          </div>
          <div className="text-2xl font-bold text-white mb-1 tracking-tight group-hover:translate-x-1 transition-transform duration-300">
            {stat.value}
          </div>
          <div className="text-[10px] text-gray-500 uppercase tracking-widest font-black group-hover:text-gray-300 transition-colors duration-300">
            {stat.label}
          </div>
        </div>

        {/* Subtle decorative mesh background for cards */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-violet-500/5 blur-2xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-cyan-500/10 transition-colors" />
      </motion.div>
    </Tilt>
  );
};

const About: React.FC = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yIcon1 = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const yIcon2 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const rotateCard = useTransform(scrollYProgress, [0, 1], [-5, 5]);

  const stats = [
    { label: 'Completed Projects', value: '1,000+', icon: Layers },
    { label: 'Studio Experience', value: '12 Yrs', icon: Zap },
    { label: 'Global Clients', value: '800+', icon: Globe },
    { label: 'Specialized Tools', value: '15+', icon: Cpu },
  ];

  return (
    <div className="container mx-auto px-6 relative" ref={containerRef}>
      {/* Background Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Floating3D type="cube" size={150} color="rgba(139, 92, 246, 0.05)" className="absolute top-0 right-[10%]" />
        <Floating3D type="octahedron" size={100} color="rgba(34, 211, 238, 0.05)" className="absolute bottom-[20%] left-[5%]" />
      </div>

      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative z-10">
            <h2 className="text-sm font-bold text-violet-500 uppercase tracking-widest mb-4">Our Legacy</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight tracking-tighter">
              Precision meets <span className="text-gradient">Imagination.</span>
            </h3>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Polygon Paradise is a full-service 3D art and production studio. Since our inception, we've dedicated ourselves to pushing the boundaries of what's possible in digital space.
            </p>
            <p className="text-gray-400 text-lg mb-12 leading-relaxed">
              Our mission is to provide world-class 3D solutions for industries ranging from high-end gaming and cinema to physical manufacturing through 3D printing.
            </p>

            <div className="grid grid-cols-2 gap-6 md:gap-8">
              {stats.map((stat, idx) => (
                <StatCard key={idx} stat={stat} idx={idx} />
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative aspect-square flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/10 to-cyan-400/10 rounded-full blur-[80px]" />
          
          <div className="relative w-full max-w-md">
            <motion.div
              style={{ rotateZ: rotateCard, transformStyle: 'preserve-3d' }}
              className="glass p-8 rounded-3xl border border-white/20 shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-violet-500/20 rounded-full blur-3xl" />
              <img 
                src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop" 
                alt="3D Studio Art" 
                className="w-full rounded-2xl object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
                <span className="text-white font-bold text-xl uppercase tracking-tighter">The Paradise Pipeline</span>
                <span className="text-gray-400 text-xs italic">Optimized workflow for complex environments.</span>
              </div>
            </motion.div>

            <motion.div
              style={{ y: yIcon1 }}
              className="absolute -top-10 -right-10 glass p-4 rounded-2xl shadow-xl z-20"
            >
              <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center">
                <Cpu className="text-white" />
              </div>
            </motion.div>
            
            <motion.div
              style={{ y: yIcon2 }}
              className="absolute -bottom-10 -left-10 glass p-4 rounded-2xl shadow-xl z-20"
            >
              <div className="w-12 h-12 bg-violet-600 rounded-lg flex items-center justify-center">
                <Layers className="text-white" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
