'use client';

import Navbar from "@/components/navigation/Navbar";
import HeroCanvas from "@/components/core/HeroCanvas";
import WorldExplorer from "@/components/core/WorldExplorer";
import Magnetic from "@/components/core/Magnetic";
import ParticleText from "@/components/core/ParticleText";
import MetricsCounter from "@/components/core/MetricsCounter";
import Timeline from "@/components/core/Timeline";
import { ArrowDown, ChevronRight, Globe, Zap, Lock, Sparkles, Cpu, Activity, FastForward, Mail, Download, FolderGit2, Award, GraduationCap, Trophy, Briefcase, BadgeCheck, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionTemplate, useMotionValue, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import TiltCard from "@/components/core/TiltCard";
import GlitchText from "@/components/core/GlitchText";

export default function Home() {
  const containerRef = useRef(null);
  const [activeCvTab, setActiveCvTab] = useState<'projects' | 'certifications' | 'achievements' | 'education'>('projects');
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

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [spotlightColor, setSpotlightColor] = useState("rgba(0, 242, 255, 0.15)");

  function handleMouseMove(currentTarget: React.MouseEvent) {
    const target = currentTarget.currentTarget as HTMLElement;
    const { left, top } = target.getBoundingClientRect();
    mouseX.set(currentTarget.clientX - left);
    mouseY.set(currentTarget.clientY - top);
  }

  const backgroundStyle = useMotionTemplate`
    radial-gradient(
      600px circle at ${mouseX}px ${mouseY}px,
      ${spotlightColor},
      transparent 80%
    )
  `;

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


          </motion.div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-5 text-white/50"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] font-black">Scroll</span>
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </motion.section>

      {/* Metrics Section */}
      <MetricsCounter />

      {/* About Section */}
      <section 
        id="about" 
        onMouseMove={handleMouseMove}
        className="relative py-24 md:py-40 bg-[#050505] border-t border-white/5 z-20 overflow-hidden"
      >
        {/* Mouse Tracking Spotlight */}
        <motion.div 
          className="absolute inset-0 pointer-events-none z-0" 
          style={{ background: backgroundStyle }} 
        />
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center"
          >
            {/* Left Column: Image & Intro */}
            <div className="lg:col-span-5 space-y-8">
              <Magnetic strength={0.2}>
                <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-[#00F2FF]/30 shadow-[0_0_30px_rgba(0,242,255,0.15)] mx-auto lg:mx-0 group cursor-crosshair">
                  <img src="/images/profile.jpg" alt="Avik Majumdar" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] pointer-events-none" />
                </div>
              </Magnetic>
              
              <div className="space-y-4 text-center lg:text-left">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter uppercase leading-tight">
                  <GlitchText text="Avik Majumdar" />
                </h2>
                <div className="flex items-center justify-center lg:justify-start gap-4 flex-wrap">
                  <div className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] font-black uppercase tracking-widest text-white/50">PGDM '26-28 GLIM</div>
                  <div className="px-4 py-1.5 rounded-full border border-[#00FF7F]/30 bg-[#00FF7F]/10 text-[10px] font-black uppercase tracking-widest text-[#00FF7F]">NISM Certified</div>
                </div>
              </div>
              
              <div className="space-y-6 text-white/60 font-light leading-relaxed text-center lg:text-left">
                <p>
                  PGDM student at <span className="text-white font-medium">Great Lakes Institute of Management</span>, with a B.Com (Hons.) in Accounting & Finance from the University of Calcutta. 
                </p>
                <p>
                  Built and launched <span className="text-[#00FF7F] font-medium">Finकर</span>, a live personal finance platform for young Indian investors, reflecting a deep commitment to making financial decision-making accessible and data-driven. Targeting analyst roles in equity research and financial strategy.
                </p>
              </div>

              {/* Social Links */}
              <div className="flex items-center justify-center lg:justify-start gap-4 pt-4">
                <Link href="https://github.com/avik05" target="_blank" className="p-3 rounded-full bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all group">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/60 group-hover:text-white transition-colors"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                </Link>
                <Link href="https://www.linkedin.com/in/avik0508/" target="_blank" className="p-3 rounded-full bg-white/5 border border-white/10 hover:border-[#00F2FF]/30 hover:bg-[#00F2FF]/10 transition-all group">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/60 group-hover:text-[#00F2FF] transition-colors"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </Link>
                <Link href="mailto:avik.dm284018@greatlakes.edu.in" className="p-3 rounded-full bg-white/5 border border-white/10 hover:border-[#00FF7F]/30 hover:bg-[#00FF7F]/10 transition-all cursor-hover group">
                  <Mail className="w-5 h-5 text-white/60 group-hover:text-[#00FF7F] transition-colors" />
                </Link>
              </div>

              {/* Resume Download */}
              <div className="pt-8 flex justify-center lg:justify-start">
                <a 
                  href="/Avik_Majumdar_Resume.pdf" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-full md:w-auto justify-center inline-flex items-center gap-3 px-8 py-4 bg-[#00F2FF]/10 text-[#00F2FF] border border-[#00F2FF]/30 rounded-full font-bold uppercase tracking-wider text-sm overflow-hidden cursor-hover transition-all hover:bg-[#00F2FF]/20 hover:border-[#00F2FF]/60 hover:shadow-[0_0_20px_rgba(0,242,255,0.3)]"
                >
                  <span className="relative z-10">Download CV</span>
                  <Download className="w-4 h-4 relative z-10 group-hover:translate-y-1 transition-transform" />
                  <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-[#00F2FF]/10 to-transparent -translate-x-[150%] group-hover:animate-[shimmer_1.5s_infinite]" />
                </a>
              </div>
            </div>

            {/* Right Column: CV Highlights Showcase */}
            <div className="lg:col-span-7">
              <TiltCard className="w-full">
                <div className="p-6 md:p-8 rounded-3xl bg-[#090D14]/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] relative overflow-hidden group">
                  {/* Subtle Top Glow */}
                  <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-[#00F2FF]/50 to-transparent" />
                  
                  {/* Header & Tabs */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#00FF7F] animate-pulse shadow-[0_0_8px_#00FF7F]" />
                      <span className="text-xs font-black uppercase tracking-[0.2em] text-white/90">Curriculum Vitae</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/40">DM284018</span>
                    </div>

                    {/* Interactive Tab Selectors */}
                    <div className="flex items-center gap-1.5 p-1 bg-white/[0.04] border border-white/10 rounded-2xl overflow-x-auto scrollbar-none">
                      {[
                        { id: 'projects', label: 'Projects', icon: FolderGit2, color: '#00F2FF' },
                        { id: 'certifications', label: 'Certificates', icon: Award, color: '#00FF7F' },
                        { id: 'achievements', label: 'Awards & Roles', icon: Trophy, color: '#FFD700' },
                        { id: 'education', label: 'Education', icon: GraduationCap, color: '#7000FF' },
                      ].map((tab) => {
                        const Icon = tab.icon;
                        const isActive = activeCvTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            onClick={() => {
                              setActiveCvTab(tab.id as any);
                              setSpotlightColor(`${tab.color}25`);
                            }}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                              isActive 
                                ? 'bg-white/10 text-white border border-white/20 shadow-[0_0_12px_rgba(255,255,255,0.1)]' 
                                : 'text-white/40 hover:text-white/80 hover:bg-white/5'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" style={{ color: isActive ? tab.color : 'currentColor' }} />
                            <span>{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Tab Content Panels */}
                  <div className="pt-6 min-h-[360px]">
                    <AnimatePresence mode="wait">
                      {activeCvTab === 'projects' && (
                        <motion.div
                          key="projects"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-4"
                        >
                          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#00F2FF]/30 hover:bg-white/[0.05] transition-all group/item">
                            <div className="flex items-start justify-between gap-3 mb-1.5">
                              <h4 className="text-sm font-bold text-white group-hover/item:text-[#00F2FF] transition-colors">
                                Comparative Financial Analysis: Kalyan Jewellers, TBZ & Peers
                              </h4>
                              <span className="text-[10px] font-mono text-[#00F2FF] px-2 py-0.5 rounded bg-[#00F2FF]/10 whitespace-nowrap border border-[#00F2FF]/20">2026</span>
                            </div>
                            <div className="text-xs font-mono text-white/50 mb-2">FADM Group Project | GLIM Chennai</div>
                            <p className="text-xs text-white/60 leading-relaxed">
                              Compiled 5-year financial data and conducted comprehensive liquidity, profitability, and leverage ratio analysis across jewellery sector leaders. Tracked market announcements, shareholding dynamics, and stock price reactions.
                            </p>
                          </div>

                          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#00FF7F]/30 hover:bg-white/[0.05] transition-all group/item">
                            <div className="flex items-start justify-between gap-3 mb-1.5">
                              <h4 className="text-sm font-bold text-white group-hover/item:text-[#00FF7F] transition-colors">
                                FinKar Personal Finance Operating System
                              </h4>
                              <span className="text-[10px] font-mono text-[#00FF7F] px-2 py-0.5 rounded bg-[#00FF7F]/10 whitespace-nowrap border border-[#00FF7F]/20">2026</span>
                            </div>
                            <div className="text-xs font-mono text-white/50 mb-2">PWA | Next.js • Supabase • Vercel</div>
                            <p className="text-xs text-white/60 leading-relaxed">
                              Engineered net-worth aggregation, SIP automation with catch-up logic, and XIRR mutual fund analytics for young Indian investors. Features a 365-day transaction heatmap, goal tracking, and AI financial assistant.
                            </p>
                          </div>

                          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#7000FF]/30 hover:bg-white/[0.05] transition-all group/item">
                            <div className="flex items-start justify-between gap-3 mb-1.5">
                              <h4 className="text-sm font-bold text-white group-hover/item:text-[#a855f7] transition-colors">
                                FinKar News, 12 Finance Games & 20 Financial Tools
                              </h4>
                              <span className="text-[10px] font-mono text-[#a855f7] px-2 py-0.5 rounded bg-[#7000FF]/10 whitespace-nowrap border border-[#7000FF]/20">2026</span>
                            </div>
                            <div className="text-xs font-mono text-white/50 mb-2">Live Automated Ecosystem</div>
                            <p className="text-xs text-white/60 leading-relaxed">
                              Automated ad-free financial news pipeline refreshing every 5 minutes. Developed 12 original games and 20 valuation, DCF, and portfolio planning calculators for finance learners.
                            </p>
                          </div>

                          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/20 hover:bg-white/[0.05] transition-all group/item">
                            <div className="flex items-start justify-between gap-3 mb-1.5">
                              <h4 className="text-sm font-bold text-white group-hover/item:text-white transition-colors">
                                Strategic & Financial Analysis of Formula 1 (Liberty Media)
                              </h4>
                              <span className="text-[10px] font-mono text-white/40 px-2 py-0.5 rounded bg-white/5 whitespace-nowrap border border-white/10">2025</span>
                            </div>
                            <div className="text-xs font-mono text-white/50 mb-2">Undergraduate Thesis | Univ. of Calcutta</div>
                            <p className="text-xs text-white/60 leading-relaxed">
                              Evaluated Formula 1&apos;s commercial turnaround post-acquisition, analyzing broadcasting economics, cost cap regulations, and global franchise revenue diversification.
                            </p>
                          </div>
                        </motion.div>
                      )}

                      {activeCvTab === 'certifications' && (
                        <motion.div
                          key="certifications"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-6"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {[
                              { title: 'AI for Finance (Level 1 & 2)', issuer: 'CA Monk', year: '2026', color: '#00FF7F' },
                              { title: 'Research Analyst (Series-XV)', issuer: 'NISM Certified', year: '2025', color: '#00F2FF' },
                              { title: 'Google Data Analytics', issuer: 'Google / Coursera', year: '2023', color: '#FFD700' },
                              { title: 'Investment Banking Program', issuer: 'J.P. Morgan', year: '2023', color: '#7000FF' },
                            ].map((cert, idx) => (
                              <div key={idx} className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/20 hover:bg-white/[0.06] transition-all">
                                <div className="flex items-center gap-2 mb-2">
                                  <BadgeCheck className="w-4 h-4" style={{ color: cert.color }} />
                                  <span className="text-[10px] font-mono text-white/40">{cert.year}</span>
                                </div>
                                <h5 className="text-xs font-bold text-white mb-1">{cert.title}</h5>
                                <div className="text-[11px] font-medium" style={{ color: cert.color }}>{cert.issuer}</div>
                              </div>
                            ))}
                          </div>

                          {/* Core Skills Chips */}
                          <div className="pt-2">
                            <h5 className="text-[11px] font-black uppercase tracking-widest text-white/50 mb-3">Key Technical Competencies</h5>
                            <div className="flex flex-wrap gap-2">
                              {[
                                'Financial Statements Analysis',
                                'Data Visualisation (Tableau)',
                                'MS Excel (Advanced)',
                                'AI-Assisted Analytics & Automation',
                                'Market Research & Valuation',
                                'Team Coordination'
                              ].map((skill, i) => (
                                <span key={i} className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white/80 font-medium hover:border-[#00FF7F]/40 hover:text-[#00FF7F] transition-all cursor-default">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {activeCvTab === 'achievements' && (
                        <motion.div
                          key="achievements"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-4"
                        >
                          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#FFD700]/30 hover:bg-white/[0.05] transition-all">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <div className="flex items-center gap-2">
                                <Trophy className="w-4 h-4 text-[#FFD700]" />
                                <h4 className="text-sm font-bold text-white">Winner, GLIM Ideathon</h4>
                              </div>
                              <span className="text-[10px] font-mono text-[#FFD700] px-2 py-0.5 rounded bg-[#FFD700]/10 border border-[#FFD700]/20">2026</span>
                            </div>
                            <div className="text-xs text-white/50 font-mono mb-1.5">Great Lakes Institute of Management</div>
                            <p className="text-xs text-white/60">
                              Recognized for strategic clarity and deep market understanding while pitching BiteCalc during Orientation Week.
                            </p>
                          </div>

                          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#00F2FF]/30 hover:bg-white/[0.05] transition-all">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <div className="flex items-center gap-2">
                                <Briefcase className="w-4 h-4 text-[#00F2FF]" />
                                <h4 className="text-sm font-bold text-white">Course Coordinator (CoCo), FADM</h4>
                              </div>
                              <span className="text-[10px] font-mono text-[#00F2FF] px-2 py-0.5 rounded bg-[#00F2FF]/10 border border-[#00F2FF]/20">2026</span>
                            </div>
                            <div className="text-xs text-white/50 font-mono mb-1.5">PGDM Section 4 | Great Lakes Institute of Management</div>
                            <p className="text-xs text-white/60">
                              Single point of contact between faculty and a cohort of 90 students for academic scheduling, case material circulation, and query resolution.
                            </p>
                          </div>

                          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/20 hover:bg-white/[0.05] transition-all">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <div className="flex items-center gap-2">
                                <Award className="w-4 h-4 text-[#00FF7F]" />
                                <h4 className="text-sm font-bold text-white">First Runner-up, Ad Filmmaking</h4>
                              </div>
                              <span className="text-[10px] font-mono text-white/40 px-2 py-0.5 rounded bg-white/5 border border-white/10">2023</span>
                            </div>
                            <div className="text-xs text-white/50 font-mono mb-1.5">Managedia 2023</div>
                            <p className="text-xs text-white/60">
                              Recognized for storytelling, creativity, and execution in a competitive advertising filmmaking showcase.
                            </p>
                          </div>

                          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/20 hover:bg-white/[0.05] transition-all">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-[#a855f7]" />
                                <h4 className="text-sm font-bold text-white">Active Member, Debate Club</h4>
                              </div>
                              <span className="text-[10px] font-mono text-white/40 px-2 py-0.5 rounded bg-white/5 border border-white/10">2022–25</span>
                            </div>
                            <div className="text-xs text-white/50 font-mono mb-1.5">The Heritage College, Kolkata</div>
                            <p className="text-xs text-white/60">
                              Organized and coordinated club events over a 3-year tenure with consistent contributions to event planning.
                            </p>
                          </div>
                        </motion.div>
                      )}

                      {activeCvTab === 'education' && (
                        <motion.div
                          key="education"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-3"
                        >
                          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#00FF7F]/30 hover:bg-white/[0.05] transition-all">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <div>
                                <h4 className="text-sm font-bold text-white">PGDM</h4>
                                <div className="text-xs text-[#00FF7F] font-medium">Great Lakes Institute of Management, Chennai</div>
                              </div>
                              <div className="text-right">
                                <span className="text-[10px] font-mono text-[#00FF7F] px-2 py-0.5 rounded bg-[#00FF7F]/10 border border-[#00FF7F]/20">Pursuing (2028)</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#00F2FF]/30 hover:bg-white/[0.05] transition-all">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <div>
                                <h4 className="text-sm font-bold text-white">B. Com. (Honours) in Accounting & Finance</h4>
                                <div className="text-xs text-[#00F2FF] font-medium">The Heritage College, University of Calcutta</div>
                              </div>
                              <div className="text-right">
                                <span className="text-[10px] font-mono text-white/80 px-2 py-0.5 rounded bg-white/5 border border-white/10">7.93 / 10 CGPA</span>
                                <div className="text-[10px] font-mono text-white/40 mt-1">2022–2025</div>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                              <div className="text-xs font-bold text-white mb-0.5">12th Standard</div>
                              <div className="text-[11px] text-white/50 mb-2">Kendriya Vidyalaya Ballyganje</div>
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-mono text-[#00FF7F] font-bold">80.80%</span>
                                <span className="font-mono text-white/40 text-[10px]">2022</span>
                              </div>
                            </div>

                            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                              <div className="text-xs font-bold text-white mb-0.5">10th Standard</div>
                              <div className="text-[11px] text-white/50 mb-2">Kendriya Vidyalaya Ballyganje</div>
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-mono text-[#00F2FF] font-bold">87.40%</span>
                                <span className="font-mono text-white/40 text-[10px]">2020</span>
                              </div>
                            </div>
                          </div>

                          {/* Languages */}
                          <div className="pt-2 flex items-center gap-3">
                            <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Languages:</span>
                            <div className="flex gap-2">
                              {['English', 'Hindi', 'Bengali'].map((lang, idx) => (
                                <span key={idx} className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/70">
                                  {lang}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </TiltCard>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section (Commented out per request - easily re-enabled) */}
      {/* <Timeline /> */}

      {/* World Explorer Section */}
      <section id="projects" className="relative py-10 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <WorldExplorer />
        </div>
      </section>

      {/* Parallax Footer Reveal */}
      <footer className="relative h-[80vh] bg-transparent" style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}>
        <div className="fixed bottom-0 h-[80vh] w-full bg-[#030303] border-t border-white/5 flex flex-col items-center justify-center -z-10">
          <div className="text-center px-6">
            <h2 className="text-5xl md:text-8xl lg:text-[10rem] font-black tracking-tighter uppercase leading-none mb-8 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/10">
              Let's Build<br />Something
            </h2>
            <div className="flex justify-center gap-6">
              <Link 
                href="mailto:avik.dm284018@greatlakes.edu.in"
                className="group w-full sm:w-auto justify-center relative px-8 py-4 bg-[#00F2FF]/10 text-[#00F2FF] border border-[#00F2FF]/30 rounded-full font-bold uppercase tracking-wider text-sm overflow-hidden cursor-hover transition-all hover:bg-[#00F2FF]/20 hover:border-[#00F2FF]/60"
              >
                <span className="relative z-10">Get In Touch</span>
                <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-[#00F2FF]/10 to-transparent -translate-x-[150%] group-hover:animate-[shimmer_1.5s_infinite]" />
              </Link>
            </div>
            <div className="mt-20 flex flex-col md:flex-row items-center justify-between w-full max-w-4xl mx-auto text-white/30 text-sm font-medium border-t border-white/5 pt-8">
              <p>© {new Date().getFullYear()} Avik Majumdar. All rights reserved.</p>
              <div className="flex gap-6 mt-4 md:mt-0">
                <Link href="https://github.com/avik05" target="_blank" className="hover:text-white transition-colors cursor-hover">GitHub</Link>
                <Link href="https://www.linkedin.com/in/avik0508/" target="_blank" className="hover:text-white transition-colors cursor-hover">LinkedIn</Link>
                <Link href="https://getfinkar.com" target="_blank" className="hover:text-white transition-colors cursor-hover">Finkar</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
