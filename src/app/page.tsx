'use client';

import Navbar from "@/components/navigation/Navbar";
import HeroCanvas from "@/components/core/HeroCanvas";
import WorldExplorer from "@/components/core/WorldExplorer";
import Magnetic from "@/components/core/Magnetic";
import ParticleText from "@/components/core/ParticleText";
import { ArrowDown, ChevronRight, Globe, Zap, Lock, Sparkles, Cpu, Activity, FastForward } from "lucide-react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }
  };

  return (
    <div ref={containerRef} className="relative min-h-screen selection:bg-[#00F2FF]/30 overflow-hidden">
      {/* Cinematic Intro Animation - Aperture Reveal */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 1.2, ease: [0.85, 0, 0.15, 1], delay: 1 }}
        className="fixed inset-0 z-[100] bg-[#030303] origin-top border-b border-white/5 flex items-end justify-center pb-10"
      >
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1, times: [0, 0.5, 1] }}
          className="relative z-10 font-mono text-[10px] uppercase tracking-[0.5em] text-white/40"
        >
          Initializing Finkar Core...
        </motion.span>
      </motion.div>
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 1.2, ease: [0.85, 0, 0.15, 1], delay: 1 }}
        className="fixed inset-0 z-[100] bg-[#030303] origin-bottom border-t border-white/5 flex items-start justify-center pt-10"
      >
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
      </motion.div>
      
      {/* Chromatic Flash Effect */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.5, 0] }}
        transition={{ duration: 0.8, times: [0, 0.5, 1], delay: 0.4 }}
        className="fixed inset-0 z-[101] bg-[#00F2FF]/10 pointer-events-none mix-blend-overlay"
      />

      <Navbar />
      <HeroCanvas />

      {/* Hero Section */}
      <motion.section 
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative h-screen flex flex-col items-center justify-center px-4 overflow-hidden pt-40"
      >
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 text-center space-y-8 w-full overflow-visible"
        >

          
          <div 
            className="flex flex-wrap justify-center items-center w-full overflow-visible"
            data-no-canvas-react
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 1.5 }}
              className="w-full"
            >
              <ParticleText 
                fontSize={typeof window !== 'undefined' && window.innerWidth < 768 ? 120 : 350}
                segments={[
                  { text: "Fin", color: "#FFFFFF", fontFamily: "Outfit", spacing: 20 },
                  { 
                    text: "कर", 
                    color: "#00FF7F", 
                    fontFamily: "Noto Sans Devanagari",
                    spacing: typeof window !== 'undefined' && window.innerWidth < 768 ? 30 : 60,
                    fontSizeOverride: typeof window !== 'undefined' && window.innerWidth < 768 ? 150 : 420
                  }
                ]}
              />
            </motion.div>
          </div>
          


          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.7, duration: 1 }}
            className="flex flex-wrap justify-center gap-8 pt-10"
          >

            <Magnetic strength={0.2}>
              <Link href="#products" className="px-12 py-6 glass text-white font-black rounded-2xl border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all flex items-center justify-center gap-4 uppercase text-xs tracking-[0.3em] group">
                MANIFESTO
                <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Link>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-5 text-white/10"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] font-black">Scroll to Sync</span>
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </motion.section>

      {/* World Explorer Section (Integrated View Mode) */}
      <section id="products" className="relative py-10 md:py-20">
        <div className="max-w-7xl mx-auto px-4">

        </div>

        <WorldExplorer />
      </section>

      {/* Advanced Tech Section */}
      <section className="relative py-48 md:py-64 overflow-hidden bg-[#050505] border-y border-white/5">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="h-full w-full" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '100px 100px' }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-24 relative z-10">
          {[
            { icon: Globe, title: "Real-Time Sync", desc: "Instantly synchronize your financial data across all devices and linked accounts.", color: "#00F2FF" },
            { icon: Activity, title: "Global Access", desc: "Access your dashboard and news portal from anywhere with high-performance infrastructure.", color: "#7000FF" },
            { icon: Lock, title: "Secure Vault", desc: "Industry-standard encryption and security protocols to protect your personal information.", color: "#00FF7F" }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="flex flex-col items-center text-center space-y-8 group"
            >
              <div 
                className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-all duration-500"
                style={{ boxShadow: `0 0 40px ${item.color}10` }}
              >
                <item.icon className="w-10 h-10 text-white/20 group-hover:text-white transition-colors" style={{ color: item.color }} />
              </div>
              <div className="space-y-4">
                <h4 className="text-2xl font-black uppercase tracking-[0.3em] text-white/90">{item.title}</h4>
                <p className="text-sm text-white/30 leading-relaxed font-light group-hover:text-white/60 transition-colors">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-48 md:py-72 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto space-y-16"
        >
          <div className="space-y-6">
            <h2 className="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-[0.8] mb-4">
              TAKE <br /> <span className="text-[#00F2FF]">CONTROL.</span>
            </h2>
            <p className="text-white/20 text-xl md:text-3xl font-light tracking-tight max-w-2xl mx-auto">
              Your entire financial universe, consolidated into one high-performance interface.
            </p>
          </div>
          
          <div className="flex justify-center">
            <Magnetic strength={0.3}>
              <Link href="https://getfinkar.com" className="group relative px-16 py-8 bg-white text-black font-black rounded-[32px] overflow-hidden hover:scale-110 transition-all duration-500 flex items-center gap-6 text-sm tracking-[0.4em] uppercase shadow-[0_0_60px_rgba(255,255,255,0.2)]">
                <span className="relative z-10">OPEN DASHBOARD</span>
                <FastForward className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                <div className="absolute inset-0 bg-[#00F2FF] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.22,1,0.36,1]" />
              </Link>
            </Magnetic>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative py-32 px-4 border-t border-white/5 bg-[#030303] z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-20">
          <div className="space-y-8">
            <div className="text-4xl font-black tracking-tighter">
              <span className="text-white font-sans">Fin</span><span className="text-[#00FF7F] font-hindi">कर</span>
            </div>
            <p className="text-white/20 max-w-xs text-sm font-light leading-relaxed">
              The high-fidelity portal for precision finance, real-time intelligence, and strategic gaming.
            </p>
            <div className="flex gap-6 items-center">
              <div className="flex gap-2 items-center">
                <div className="w-2 h-2 rounded-full bg-[#00F2FF] animate-pulse" />
                <span className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-black">Core Sync: Active</span>
              </div>
              <div className="w-px h-4 bg-white/10" />
              <div className="flex gap-2 items-center">
                <div className="w-2 h-2 rounded-full bg-[#00FF7F] animate-pulse" />
                <span className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-black">Network: Stable</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16 md:gap-32">
            <div className="space-y-6">
              <h5 className="text-[10px] uppercase tracking-[0.4em] text-[#00F2FF] font-black">Ecosystem</h5>
              <div className="flex flex-col gap-4 text-xs font-medium text-white/40">
                <Link href="https://getfinkar.com" className="hover:text-white transition-colors">Dashboard</Link>
                <Link href="https://news.getfinkar.com" className="hover:text-white transition-colors">News Portal</Link>
                <Link href="https://games.getfinkar.com" className="hover:text-white transition-colors">Battle Arena</Link>
              </div>
            </div>
            <div className="space-y-6">
              <h5 className="text-[10px] uppercase tracking-[0.4em] text-[#7000FF] font-black">Network</h5>
              <div className="flex flex-col gap-4 text-xs font-medium text-white/40">
                <Link href="#" className="hover:text-white transition-colors">Documentation</Link>
                <Link href="#" className="hover:text-white transition-colors">API Sync</Link>
                <Link href="#" className="hover:text-white transition-colors">Status</Link>
              </div>
            </div>
            <div className="space-y-6">
              <h5 className="text-[10px] uppercase tracking-[0.4em] text-[#00FF7F] font-black">Company</h5>
              <div className="flex flex-col gap-4 text-xs font-medium text-white/40">
                <Link href="#" className="hover:text-white transition-colors">Manifesto</Link>
                <Link href="#" className="hover:text-white transition-colors">Terms</Link>
                <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
              </div>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-[10px] uppercase tracking-[0.3em] text-white/10 font-mono">
            EST. 2026 // DESIGNED BY FINKAR ELITE // ALL RIGHTS RESERVED
          </div>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.3em] text-white/10 font-mono">
            <span>Lat: 28.6139° N</span>
            <span>Lon: 77.2090° E</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
