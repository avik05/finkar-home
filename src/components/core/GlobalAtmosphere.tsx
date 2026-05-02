'use client';

import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function GlobalAtmosphere() {
  const [mousePosition, setMousePosition] = useState({ x: -1000, y: -1000 });
  
  const springConfig = { damping: 30, stiffness: 100 };
  const x = useSpring(-1000, springConfig);
  const y = useSpring(-1000, springConfig);

  useEffect(() => {
    const handleInput = (e: MouseEvent | TouchEvent) => {
      let clientX, clientY;
      if ('touches' in e) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else {
        clientX = (e as MouseEvent).clientX;
        clientY = (e as MouseEvent).clientY;
      }
      x.set(clientX);
      y.set(clientY);
    };

    window.addEventListener('mousemove', handleInput);
    window.addEventListener('touchstart', handleInput);
    window.addEventListener('touchmove', handleInput);

    return () => {
      window.removeEventListener('mousemove', handleInput);
      window.removeEventListener('touchstart', handleInput);
      window.removeEventListener('touchmove', handleInput);
    };
  }, [x, y]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {/* Primary Atmospheric Glow */}
      <motion.div 
        style={{ x, y }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00F2FF]/[0.08] rounded-full blur-[100px]"
      />
      
      {/* Secondary Distant Glow */}
      <motion.div 
        style={{ 
          x: useSpring(x, { damping: 40, stiffness: 50 }), 
          y: useSpring(y, { damping: 40, stiffness: 50 }) 
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[#7000FF]/[0.05] rounded-full blur-[150px]"
      />
    </div>
  );
}
