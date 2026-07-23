'use client';

import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { ExternalLink, ChevronRight, Zap, Shield, Gamepad2, Wrench } from 'lucide-react';
import Link from 'next/link';

const WORLDS = [
  {
    id: 'dashboard',
    title: 'Finकर Dashboard',
    description: 'Track your entire financial life in one place. Net worth, assets, and liabilities, updated in real-time.',
    images: ['/images/dashboard.png'],
    color: '#00F2FF',
    icon: Shield,
    href: 'https://getfinkar.com',
    stats: ['Portfolio Tracking', 'Asset Allocation', 'Net Worth Analysis']
  },
  {
    id: 'news',
    title: 'Finकर News',
    description: 'The smartest way to stay ahead of the markets. Real-time news and data signals for the modern investor.',
    images: ['/images/news_1.png', '/images/news_2.png'],
    color: '#7000FF',
    icon: Zap,
    href: 'https://news.getfinkar.com',
    stats: ['Market Heatmaps', 'Sentiment Analysis', 'Daily Briefing']
  },
  {
    id: 'games',
    title: 'Finकर Games',
    description: 'Learn high-level finance through interactive strategy games. From managing the central bank to mastering balance sheets.',
    images: ['/images/games_1.png', '/images/games_2.png'],
    color: '#00FF7F',
    icon: Gamepad2,
    href: 'https://games.getfinkar.com',
    stats: ['Central Bank Sim', 'Valuation Engine', 'Strategic Duel']
  },
  {
    id: 'tools',
    title: 'Finकर Tools',
    description: 'A suite of advanced financial utilities and calculators for precise decision making and quantitative analysis.',
    images: ['/images/tools_1.png', '/images/tools_2.png'],
    color: '#FF0055',
    icon: Wrench,
    href: 'https://tools.getfinkar.com',
    stats: ['Calculators', 'Quant Utilities', 'Analytics']
  }
];

export default function WorldExplorer() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative w-full py-5 md:py-10 space-y-40 md:space-y-80">
      {WORLDS.map((world, index) => (
        <WorldSection key={world.id} world={world} index={index} />
      ))}
    </div>
  );
}

function WorldSection({ world, index }: { world: typeof WORLDS[0], index: number }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [15, 0, -15]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  // Image rotation logic
  useEffect(() => {
    if (world.images.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % world.images.length);
    }, 4000); // Rotate every 4 seconds

    return () => clearInterval(interval);
  }, [world.images]);

  // Helper to render stylized title
  const renderTitle = (title: string) => {
    if (title.startsWith('Finकर')) {
      const rest = title.replace('Finकर', '');
      return (
        <span className="flex items-center">
          <span className="text-white font-black font-sans">Fin</span>
          <span className="text-[#00FF7F] font-black font-hindi ml-[-2px]">कर</span>
          <span className="ml-4">{rest}</span>
        </span>
      );
    }
    return title;
  };

  return (
    <motion.div
      ref={sectionRef}
      style={{ opacity, scale, y }}
      className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center"
    >
      {/* Text Content */}
      <div className={`order-2 ${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'} space-y-8`}>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-500"
              style={{ backgroundColor: `${world.color}10`, borderColor: `${world.color}30` }}
            >
              <world.icon className="w-6 h-6" style={{ color: world.color }} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/30">Module 0{index + 1}</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
            {renderTitle(world.title)}
          </h2>
          <p className="text-xl md:text-2xl text-white/40 font-light leading-relaxed tracking-tight">
            {world.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {world.stats.map((stat) => (
            <div key={stat} className="flex items-center gap-3">
              <div className="w-1 h-1 rounded-full" style={{ backgroundColor: world.color }} />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">{stat}</span>
            </div>
          ))}
        </div>

        <div className="pt-8">
          <Link
            href={world.href}
            target="_blank"
            className="group relative inline-flex items-center gap-4 px-10 py-5 bg-white text-black font-black rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95 uppercase text-xs tracking-[0.3em]"
          >
            <span className="relative z-10 flex items-center gap-3">
              Launch Portal <ExternalLink className="w-4 h-4" />
            </span>
            <div
              className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.22,1,0.36,1]"
              style={{ backgroundColor: world.color }}
            />
          </Link>
        </div>
      </div>

      {/* 3D Window View */}
      <motion.div
        style={{ rotateX, transformStyle: 'preserve-3d' }}
        className={`order-1 ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'} relative perspective-2000`}
      >
        <div
          className="relative aspect-[16/10] rounded-[32px] overflow-hidden border border-white/10 shadow-2xl group"
          style={{ boxShadow: `0 0 80px ${world.color}10` }}
        >
          {/* Glass Overlay for Depth */}
          <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/5 z-10 pointer-events-none" />

          {/* The Website Image(s) with smooth transition */}
          <div className="relative w-full h-full">
            <AnimatePresence mode="wait">
              <motion.img
                key={world.images[currentImageIndex]}
                src={world.images[currentImageIndex]}
                alt={world.title}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 1, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
          </div>

          {/* Interactive UI Overlays */}
          <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/40 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center animate-pulse">
                <world.icon className="w-8 h-8 text-white" />
              </div>
              <span className="text-white font-black uppercase tracking-[0.5em] text-[10px]">Active Session</span>
            </div>
          </div>

          {/* Glowing Border Path */}
          <div
            className="absolute -inset-[1px] rounded-[32px] opacity-20 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none"
            style={{ border: `1px solid ${world.color}` }}
          />
        </div>

        {/* Decorative Floating Elements behind the window */}
        <div
          className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-[100px] opacity-10"
          style={{ backgroundColor: world.color }}
        />
        <div
          className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full blur-[100px] opacity-10"
          style={{ backgroundColor: world.color }}
        />
      </motion.div>
    </motion.div>
  );
}
