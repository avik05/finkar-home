'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Newspaper, Gamepad2, Layers, Wrench, User, Clock, Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'About me', icon: User, href: '#about' },
    { name: 'Timeline', icon: Clock, href: '#timeline' },
    { name: 'Dashboard', icon: Shield, href: 'https://getfinkar.com' },
    { name: 'News', icon: Newspaper, href: 'https://news.getfinkar.com' },
    { name: 'Games', icon: Gamepad2, href: 'https://games.getfinkar.com' },
    { name: 'Tools', icon: Wrench, href: 'https://tools.getfinkar.com' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 3.2, duration: 0.8, ease: 'easeOut' }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-[60] px-4 md:px-6 py-3 glass-morphism rounded-full flex items-center justify-between w-[90vw] md:w-auto md:gap-8 shadow-2xl"
      >
        <Link href="#about" className="flex items-center group">
          <Image 
            src="/images/finkar_brand.png" 
            alt="Logo" 
            width={80} 
            height={24}
            priority
            className="group-hover:scale-110 transition-transform object-contain"
          />
        </Link>

        <div className="hidden md:block h-4 w-[1px] bg-white/10" />

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              target={item.href.startsWith('#') ? undefined : "_blank"}
              className="flex items-center gap-2 text-sm font-medium text-white/60 hover:text-[#00F2FF] transition-colors group whitespace-nowrap"
            >
              <item.icon className="w-4 h-4 group-hover:animate-pulse" />
              {item.name}
            </Link>
          ))}
        </div>

        <button 
          className="md:hidden text-white/60 hover:text-white p-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 w-[90vw] glass-morphism border border-white/10 rounded-2xl p-4 z-50 flex flex-col gap-2 md:hidden shadow-2xl"
          >
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                target={item.href.startsWith('#') ? undefined : "_blank"}
                className="flex items-center gap-4 text-base font-medium text-white/80 hover:text-[#00F2FF] hover:bg-white/5 transition-colors p-3 rounded-xl"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#00F2FF]">
                  <item.icon className="w-5 h-5" />
                </div>
                {item.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
