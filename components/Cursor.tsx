
import React, { useState, useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const Cursor: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorText, setCursorText] = useState("");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // High-performance spring: Extremely high stiffness and minimal mass for "zero-lag" feel
  const springConfig = { damping: 40, stiffness: 2500, mass: 0.01 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  // Slightly softer follow for the ring to maintain a premium feel without lag
  const ringConfig = { damping: 50, stiffness: 1800, mass: 0.04 };
  const ringX = useSpring(mouseX, ringConfig);
  const ringY = useSpring(mouseY, ringConfig);

  // Slow decorative glow trail
  const glowConfig = { damping: 50, stiffness: 100, mass: 1 };
  const glowX = useSpring(mouseX, glowConfig);
  const glowY = useSpring(mouseY, glowConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Immediate update to motion values
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest('a, button, .interactive, select, input, textarea');
      
      if (interactive) {
        setIsHovering(true);
        const text = interactive.getAttribute('data-cursor');
        if (text) setCursorText(text);
      } else {
        setIsHovering(false);
        setCursorText("");
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isVisible, mouseX, mouseY]);

  if (typeof window !== 'undefined' && window.innerWidth < 1024) return null;

  return (
    <>
      {/* Outer Glow Trail (Maintains original Violet theme accent) */}
      <motion.div
        className="fixed top-0 left-0 w-[300px] h-[300px] pointer-events-none z-[998] rounded-full opacity-20"
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, rgba(139,92,246,0) 70%)',
          display: isVisible ? 'block' : 'none',
        }}
      />
      
      {/* Interactive Ring - High visibility outline */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 pointer-events-none z-[999] rounded-full border border-black"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
          boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.2)', // Subtle white edge for dark visibility
        }}
        animate={{
          scale: isClicking ? 0.8 : (isHovering ? 2.5 : 1),
          backgroundColor: isHovering ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0)',
          borderColor: isHovering ? 'rgba(139, 92, 246, 0.8)' : 'rgba(0, 0, 0, 0.6)',
        }}
        transition={{ type: 'spring', ...ringConfig }}
      >
        {cursorText && (
          <motion.span 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute top-1/2 left-full ml-8 -translate-y-1/2 text-[9px] font-black uppercase tracking-[0.3em] text-white whitespace-nowrap bg-black px-4 py-2 rounded-xl shadow-2xl border border-white/20 backdrop-blur-md"
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>

      {/* Main Cursor: Black with White Outline (Requested) */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 pointer-events-none z-[1000] rounded-full bg-black border-[1.5px] border-white shadow-lg"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
        }}
        animate={{
          scale: isClicking ? 1.4 : 1
        }}
      />
    </>
  );
};

export default Cursor;
