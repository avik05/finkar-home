'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, LucideIcon, Sparkles } from 'lucide-react';
import Link from 'next/link';
import React, { useRef } from 'react';

interface ProductCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  color: string;
  features: string[];
}

export default function ProductCard({ title, description, icon: Icon, href, color, features }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { damping: 20, stiffness: 150 });
  const mouseYSpring = useSpring(y, { damping: 20, stiffness: 150 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);
  
  // Parallax for inner elements
  const innerX = useTransform(mouseXSpring, [-0.5, 0.5], ['-20px', '20px']);
  const innerY = useTransform(mouseYSpring, [-0.5, 0.5], ['-20px', '20px']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);

    // Set CSS variables for radial gradient
    cardRef.current.style.setProperty('--mouse-x', `${mouseX}px`);
    cardRef.current.style.setProperty('--mouse-y', `${mouseY}px`);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="relative w-full max-w-sm h-[500px] rounded-[32px] group cursor-pointer perspective-1000"
    >
      {/* Dynamic Border Glow */}
      <div 
        className="absolute -inset-[1px] rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
        style={{
          background: `conic-gradient(from 0deg at 50% 50%, transparent, ${color}, transparent)`,
          animation: 'rotate-gradient 4s linear infinite',
        }}
      />
      
      {/* Background Layer */}
      <div className="absolute inset-0 glass-morphism rounded-[32px] overflow-hidden border border-white/5 z-10">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 opacity-20">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, ${color}20 1px, transparent 0)`,
              backgroundSize: '24px 24px',
            }}
          />
        </div>

        {/* Hover Spotlight */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 pointer-events-none"
          style={{
            background: `radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), ${color}15, transparent 80%)`,
          }}
        />

        {/* Content Container */}
        <div className="relative h-full p-10 flex flex-col justify-between z-30">
          <motion.div style={{ x: innerX, y: innerY, translateZ: '60px' }}>
            <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-2xl relative group-hover:scale-110 transition-transform duration-500"
              style={{ 
                background: `linear-gradient(135deg, ${color}30, ${color}10)`,
                border: `1px solid ${color}40`,
                boxShadow: `0 0 30px ${color}20`
              }}
            >
              <Icon className="w-8 h-8" style={{ color }} />
              {/* Floating Sparkle on Icon */}
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.2, 0.8] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-1 -right-1"
              >
                <Sparkles className="w-4 h-4" style={{ color }} />
              </motion.div>
            </div>

            <h3 className="text-4xl font-black mb-4 tracking-tighter text-white group-hover:text-glow transition-all duration-500" style={{ '--glow-color': color } as any}>
              {title}
            </h3>
            <p className="text-white/50 text-sm leading-relaxed mb-8 font-light">
              {description}
            </p>

            <div className="space-y-4">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white/30 group-hover:text-white/70 transition-colors">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color, boxShadow: `0 0 10px ${color}` }} />
                  {feature}
                </div>
              ))}
            </div>
          </motion.div>

          <Link 
            href={href} 
            target="_blank"
            className="group/btn relative mt-8 py-5 px-8 rounded-2xl flex items-center justify-center gap-3 font-black overflow-hidden transition-all duration-300 translate-z-[40px] border border-white/10 hover:border-transparent"
          >
            <span className="relative z-10 text-[10px] tracking-[0.3em] uppercase text-white group-hover/btn:text-[#030303] transition-colors duration-300">
              Launch Engine
            </span>
            <ExternalLink className="w-4 h-4 relative z-10 text-white group-hover/btn:text-[#030303] transition-colors duration-300" />
            
            {/* Liquid Fill Effect */}
            <div 
              className="absolute inset-0 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-[0.22,1,0.36,1] z-0"
              style={{ backgroundColor: color }}
            />
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes rotate-gradient {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </motion.div>
  );
}
