
import React, { useRef, useEffect } from 'react';

const InteractiveBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', resize);
    resize();

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Grid configuration
    const spacing = 50;
    const rows = Math.ceil(height / spacing) + 1;
    const cols = Math.ceil(width / spacing) + 1;
    const revealRadius = 350;

    const animate = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.2)'; 
      ctx.fillStyle = 'rgba(139, 92, 246, 0.6)';
      ctx.lineWidth = 0.5;

      const t = time * 0.0008;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * spacing;
          const y = r * spacing;

          // Wave offset for more organic feel
          const waveX = Math.sin(t + (x * 0.01)) * 3;
          const waveY = Math.cos(t + (y * 0.01)) * 3;
          
          const px = x + waveX;
          const py = y + waveY;

          // Distance to mouse for interaction
          const dx = px - mouseRef.current.x;
          const dy = py - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          let opacity = 0;
          let pullX = 0;
          let pullY = 0;

          if (dist < revealRadius) {
            opacity = Math.pow(1 - dist / revealRadius, 2);
            // Gentle pull towards cursor
            const pullStrength = opacity * 15;
            pullX = (dx / dist) * -pullStrength;
            pullY = (dy / dist) * -pullStrength;
          }

          if (opacity > 0) {
            ctx.globalAlpha = opacity;
            
            const finalX = px + pullX;
            const finalY = py + pullY;

            // Draw Dots
            ctx.beginPath();
            ctx.arc(finalX, finalY, 1.2, 0, Math.PI * 2);
            ctx.fill();

            // Connecting Lines
            if (c < cols - 1) {
              const nx = (c + 1) * spacing + Math.sin(t + ((c + 1) * spacing * 0.01)) * 3;
              const ny = r * spacing + Math.cos(t + (y * 0.01)) * 3;
              const ndx = nx - mouseRef.current.x;
              const ndy = ny - mouseRef.current.y;
              const ndist = Math.sqrt(ndx * ndx + ndy * ndy);
              const nOpacity = Math.pow(Math.max(0, 1 - ndist / revealRadius), 2);
              const nPullStrength = nOpacity * 15;
              
              ctx.beginPath();
              ctx.moveTo(finalX, finalY);
              ctx.lineTo(nx + (ndx / ndist) * -nPullStrength, ny + (ndy / ndist) * -nPullStrength);
              ctx.stroke();
            }
            if (r < rows - 1) {
              const bx = c * spacing + Math.sin(t + (x * 0.01)) * 3;
              const by = (r + 1) * spacing + Math.cos(t + ((r + 1) * spacing * 0.01)) * 3;
              const bdx = bx - mouseRef.current.x;
              const bdy = by - mouseRef.current.y;
              const bdist = Math.sqrt(bdx * bdx + bdy * bdy);
              const bOpacity = Math.pow(Math.max(0, 1 - bdist / revealRadius), 2);
              const bPullStrength = bOpacity * 15;

              ctx.beginPath();
              ctx.moveTo(finalX, finalY);
              ctx.lineTo(bx + (bdx / bdist) * -bPullStrength, by + (bdy / bdist) * -bPullStrength);
              ctx.stroke();
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate(0);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1]"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default InteractiveBackground;
