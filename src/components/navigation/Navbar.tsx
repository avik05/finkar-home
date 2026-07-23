'use client';

import { motion } from 'framer-motion';
import { Shield, Newspaper, Gamepad2, Layers, Wrench } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  const navItems = [
    { name: 'Dashboard', icon: Shield, href: 'https://getfinkar.com' },
    { name: 'News', icon: Newspaper, href: 'https://news.getfinkar.com' },
    { name: 'Games', icon: Gamepad2, href: 'https://games.getfinkar.com' },
    { name: 'Tools', icon: Wrench, href: 'https://tools.getfinkar.com' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 3.2, duration: 0.8, ease: 'easeOut' }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 glass-morphism rounded-full flex items-center gap-8"
    >
      <Link href="#about" className="flex items-center gap-2 group">
        <div className="w-8 h-8 bg-[#00F2FF] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,242,255,0.5)] group-hover:scale-110 transition-transform">
          <Layers className="w-5 h-5 text-[#030303]" />
        </div>
        <span className="font-bold tracking-tighter text-lg bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">
          AVIK
        </span>
      </Link>

      <div className="h-4 w-[1px] bg-white/10" />

      <div className="flex items-center gap-6">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            target="_blank"
            className="flex items-center gap-2 text-sm font-medium text-white/60 hover:text-[#00F2FF] transition-colors group"
          >
            <item.icon className="w-4 h-4 group-hover:animate-pulse" />
            {item.name}
          </Link>
        ))}
      </div>
    </motion.nav>
  );
}
