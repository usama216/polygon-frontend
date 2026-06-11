
import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useMotionTemplate, Variants, useSpring, useTransform, MotionValue } from 'framer-motion';
import { 
  Box, 
  Paintbrush, 
  Camera, 
  Waves, 
  Printer, 
  Gamepad, 
  FileCode, 
  Workflow, 
  Diamond 
} from 'lucide-react';
import Tilt from './Tilt';

const services = [
  { title: '3D Modeling', description: 'Bespoke characters, props, architectural products, and vast environments.', icon: Box, color: 'from-blue-500 to-cyan-400', shadow: 'rgba(59, 130, 246, 0.5)' },
  { title: 'High-detail Sculpting', description: 'Hyper-realistic digital sculpting for organic forms and intricate details.', icon: Diamond, color: 'from-purple-500 to-violet-400', shadow: 'rgba(168, 85, 247, 0.5)' },
  { title: 'Texturing & Shading', description: 'PBR workflows ensuring physically accurate surfaces and materials.', icon: Paintbrush, color: 'from-pink-500 to-rose-400', shadow: 'rgba(236, 72, 153, 0.5)' },
  { title: 'CGI Rendering', description: 'Stunning high-fidelity visual renders for marketing and design.', icon: Camera, color: 'from-orange-500 to-amber-400', shadow: 'rgba(245, 158, 11, 0.5)' },
  { title: '3D Animation', description: 'Bringing life to models through keyframe and motion capture animation.', icon: Workflow, color: 'from-emerald-500 to-teal-400', shadow: 'rgba(16, 185, 129, 0.5)' },
  { title: 'VFX', description: 'Dynamic visual effects, simulations, and cinematic compositing.', icon: Waves, color: 'from-indigo-500 to-blue-400', shadow: 'rgba(79, 70, 229, 0.5)' },
  { title: 'Print-Ready Models', description: 'Manifold, water-tight models optimized for high-end 3D printing.', icon: Printer, color: 'from-red-500 to-orange-400', shadow: 'rgba(239, 68, 68, 0.5)' },
  { title: 'Game Model Conversion', description: 'Transforming complex game assets into printable or optimized files.', icon: Gamepad, color: 'from-lime-500 to-green-400', shadow: 'rgba(132, 204, 22, 0.5)' },
  { title: '3MD File Creation', description: 'Expertise in proprietary 3MD formats and specific pipeline data.', icon: FileCode, color: 'from-yellow-500 to-amber-500', shadow: 'rgba(234, 179, 8, 0.5)' }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as any
    }
  }
};

const VolumetricIcon: React.FC<{ 
  Icon: any, 
  colorClass: string, 
  shadowColor: string,
  mouseX: MotionValue<number>,
  mouseY: MotionValue<number>,
  isHovered: boolean
}> = ({ Icon, colorClass, shadowColor, mouseX, mouseY, isHovered }) => {
  // Smoothing for the reactive movement and rotation
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  // Map mouse position to rotation values (-20 to 20 degrees)
  const rotateX = useTransform(springY, [0, 400], [20, -20]);
  const rotateY = useTransform(springX, [0, 400], [-20, 20]);
  
  // Magnetic pull effect: icon shifts toward cursor
  // 200 is roughly the center of the card tracking area
  const translateX = useTransform(springX, [0, 400], [-15, 15]);
  const translateY = useTransform(springY, [0, 400], [-15, 15]);

  return (
    <div className="relative w-20 h-20 mb-10 group/icon" style={{ perspective: '1200px' }}>
      <motion.div
        className="relative w-full h-full"
        style={{ 
          transformStyle: 'preserve-3d',
          rotateX,
          rotateY,
          x: translateX,
          y: translateY
        }}
        animate={{
          scale: isHovered ? 1.15 : 1
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {/* Core Volumetric Container */}
        <motion.div
          className="relative w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{
            y: isHovered ? [0, -5, 0] : [0, -3, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {/* Depth Layers for Volumetric look */}
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={`absolute inset-0 rounded-2xl border border-white/5 flex items-center justify-center ${i === 5 ? `bg-gradient-to-br ${colorClass} shadow-2xl` : 'bg-white/5 backdrop-blur-[1px]'}`}
              style={{ 
                transform: `translateZ(${i * 4 - 10}px)`,
                opacity: i === 5 ? 1 : 0.3 + (i * 0.1)
              }}
            >
              {i === 5 && (
                <Icon 
                  className="text-white w-10 h-10 drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]" 
                  strokeWidth={1.5} 
                />
              )}
            </div>
          ))}

          {/* Inner Glow within 3D Space */}
          <motion.div 
            className="absolute inset-0 rounded-full blur-2xl opacity-30"
            style={{ 
              backgroundColor: shadowColor,
              transform: 'translateZ(15px)' 
            }}
            animate={{ 
              opacity: isHovered ? [0.4, 0.7, 0.4] : [0.2, 0.4, 0.2],
              scale: isHovered ? [1.1, 1.3, 1.1] : [1, 1.1, 1]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </motion.div>

        {/* Dynamic Floor Shadow reacting to hover height */}
        <motion.div 
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-16 h-4 bg-black/50 blur-lg rounded-full"
          style={{ transform: 'rotateX(90deg) translateZ(-45px)' }}
          animate={{
            scale: isHovered ? 0.8 : 1,
            opacity: isHovered ? 0.3 : 0.5
          }}
        />
      </motion.div>
    </div>
  );
};

const ServiceCard: React.FC<{ service: any, index: number }> = ({ service }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useMotionValue(200);
  const mouseY = useMotionValue(200);

  function handleMouseMove(e: React.MouseEvent) {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
    if (!isHovered) setIsHovered(true);
  }

  function handleMouseLeave() {
    mouseX.set(200);
    mouseY.set(200);
    setIsHovered(false);
  }

  const spotlight = useMotionTemplate`
    radial-gradient(
      600px circle at ${mouseX}px ${mouseY}px,
      rgba(139, 92, 246, 0.15),
      transparent 80%
    )
  `;

  return (
    <motion.div variants={cardVariants} className="h-full" ref={cardRef}>
      <Tilt className="h-full">
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="group glass p-8 rounded-[40px] relative overflow-hidden h-full border border-white/5 hover:border-white/20 transition-all duration-500 hover:shadow-2xl hover:shadow-violet-500/10"
        >
          <motion.div
            className="pointer-events-none absolute -inset-px rounded-[40px] opacity-0 transition duration-300 group-hover:opacity-100"
            style={{ background: spotlight }}
          />
          
          <div className="relative z-10 flex flex-col h-full">
            <VolumetricIcon 
              Icon={service.icon} 
              colorClass={service.color} 
              shadowColor={service.shadow} 
              mouseX={mouseX}
              mouseY={mouseY}
              isHovered={isHovered}
            />

            <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-violet-400 transition-colors tracking-tight">
              {service.title}
            </h4>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-grow">
              {service.description}
            </p>

            <motion.div 
              whileHover={{ x: 5 }}
              className="flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-violet-400 opacity-60 group-hover:opacity-100 transition-all cursor-pointer"
            >
              View Pipeline Architecture <Box size={14} className="ml-2" />
            </motion.div>
          </div>
        </motion.div>
      </Tilt>
    </motion.div>
  );
};

const Services: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="text-center mb-24">

        <motion.h3 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-7xl font-black text-white mb-6 tracking-tighter"
        >
          Our <br className="hidden md:block" /> 
          <span className="text-gradient">Services</span>
        </motion.h3>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed font-medium"
        >
          Our pipeline is more than just modeling. We engineer interactive digital assets 
          that respond to the observer, bridging the gap between flat media and spatial computing.
        </motion.p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
      >
        {services.map((service, index) => (
          <ServiceCard key={index} service={service} index={index} />
        ))}
      </motion.div>
    </div>
  );
};

export default Services;
