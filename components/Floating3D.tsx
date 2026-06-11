
import React from 'react';
import { motion } from 'framer-motion';

interface Floating3DProps {
  type: 'cube' | 'pyramid' | 'ring' | 'octahedron';
  size?: number;
  color?: string;
  className?: string;
}

const Floating3D: React.FC<Floating3DProps> = ({ type, size = 100, color = "rgba(139, 92, 246, 0.5)", className = "" }) => {
  const cubeFaces = [
    { rotateY: 0, translateZ: size / 2 },
    { rotateY: 90, translateZ: size / 2 },
    { rotateY: 180, translateZ: size / 2 },
    { rotateY: -90, translateZ: size / 2 },
    { rotateX: 90, translateZ: size / 2 },
    { rotateX: -90, translateZ: size / 2 },
  ];

  return (
    <div 
      className={`relative pointer-events-none ${className}`} 
      style={{ width: size, height: size, perspective: '1000px' }}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{
          rotateX: [0, 360],
          rotateY: [0, 360],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        {type === 'cube' && cubeFaces.map((face, i) => (
          <div
            key={i}
            className="absolute inset-0 border border-white/20 glass"
            style={{
              transform: `rotateX(${face.rotateX || 0}deg) rotateY(${face.rotateY || 0}deg) translateZ(${face.translateZ}px)`,
              background: `linear-gradient(135deg, ${color}, transparent)`,
              backfaceVisibility: 'visible',
            }}
          />
        ))}
        
        {type === 'pyramid' && [0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute inset-0 border border-white/20 glass"
            style={{
              width: 0,
              height: 0,
              borderLeft: `${size / 2}px solid transparent`,
              borderRight: `${size / 2}px solid transparent`,
              borderBottom: `${size}px solid ${color}`,
              transformOrigin: '50% 100%',
              transform: `rotateY(${i * 90}deg) rotateX(30deg) translateZ(0px)`,
              opacity: 0.6
            }}
          />
        ))}

        {type === 'ring' && (
          <div 
            className="absolute inset-0 rounded-full border-[10px]"
            style={{ 
              borderColor: color, 
              boxShadow: `0 0 20px ${color}`,
              transform: 'rotateX(80deg)'
            }}
          />
        )}

        {type === 'octahedron' && (
          <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
            <div className="absolute inset-0 border border-white/20 glass" style={{ transform: 'rotateX(45deg) rotateY(45deg)', background: color }} />
            <div className="absolute inset-0 border border-white/20 glass" style={{ transform: 'rotateX(-45deg) rotateY(-45deg)', background: color }} />
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Floating3D;
