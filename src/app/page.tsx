'use client';

import Navbar from "@/components/navigation/Navbar";
import HeroCanvas from "@/components/core/HeroCanvas";
import WorldExplorer from "@/components/core/WorldExplorer";
import Magnetic from "@/components/core/Magnetic";
import ParticleText from "@/components/core/ParticleText";
import MetricsCounter from "@/components/core/MetricsCounter";
import Timeline from "@/components/core/Timeline";
import { ArrowDown, ChevronRight, Globe, Zap, Lock, Sparkles, Cpu, Activity, FastForward, Mail, Download } from "lucide-react";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionTemplate, useMotionValue } from "framer-motion";
import { useRef, useState } from "react";
import TiltCard from "@/components/core/TiltCard";
import GlitchText from "@/components/core/GlitchText";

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
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-tight">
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
                  download 
                  className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[#00F2FF]/10 text-[#00F2FF] border border-[#00F2FF]/30 rounded-full font-bold uppercase tracking-wider text-sm overflow-hidden cursor-hover transition-all hover:bg-[#00F2FF]/20 hover:border-[#00F2FF]/60 hover:shadow-[0_0_20px_rgba(0,242,255,0.3)]"
                >
                  <span className="relative z-10">Download CV</span>
                  <Download className="w-4 h-4 relative z-10 group-hover:translate-y-1 transition-transform" />
                  <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-[#00F2FF]/10 to-transparent -translate-x-[150%] group-hover:animate-[shimmer_1.5s_infinite]" />
                </a>
              </div>
            </div>

            {/* Right Column: Skills */}
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {
                    title: "Finance & Analysis",
                    skills: ["Equity Research", "Financial Modelling", "Portfolio Analytics", "Risk & Return"],
                    color: "#00FF7F",
                    icon: Zap
                  },
                  {
                    title: "Tech & Dev",
                    skills: ["Next.js & React", "Supabase & SQL", "Tailwind CSS", "AI-Assisted Coding"],
                    color: "#00F2FF",
                    icon: Cpu
                  },
                  {
                    title: "Data & Analytics",
                    skills: ["Excel (Advanced)", "Power BI & Query", "Python (Beginner)", "Tally Prime"],
                    color: "#7000FF",
                    icon: Activity
                  },
                  {
                    title: "AI & Automation",
                    skills: ["Prompt Engineering", "n8n Workflow", "RAG Basics", "AI for Finance"],
                    color: "#FF0055",
                    icon: Sparkles
                  }
                ].map((category, idx) => (
                  <TiltCard key={idx} className="h-full">
                    <motion.div 
                      onMouseEnter={() => setSpotlightColor(`${category.color}25`)}
                      onMouseLeave={() => setSpotlightColor("rgba(0, 242, 255, 0.15)")}
                      variants={fadeInUp}
                      className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/[0.07] transition-all group h-full cursor-pointer"
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <category.icon className="w-5 h-5" style={{ color: category.color }} />
                        <h4 className="text-sm font-black uppercase tracking-widest text-white/90">{category.title}</h4>
                      </div>
                      <ul className="space-y-3">
                        {category.skills.map((skill, i) => (
                          <li key={i} className="flex items-center gap-3 text-xs text-white/40 group-hover:text-white/60 transition-colors font-medium">
                            <div className="w-1 h-1 rounded-full" style={{ backgroundColor: category.color }} />
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </TiltCard>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <Timeline />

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
            <h2 className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tighter uppercase leading-none mb-8 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/10">
              Let's Build<br />Something
            </h2>
            <div className="flex justify-center gap-6">
              <Link 
                href="mailto:avik.dm284018@greatlakes.edu.in"
                className="group relative px-8 py-4 bg-[#00F2FF]/10 text-[#00F2FF] border border-[#00F2FF]/30 rounded-full font-bold uppercase tracking-wider text-sm overflow-hidden cursor-hover transition-all hover:bg-[#00F2FF]/20 hover:border-[#00F2FF]/60"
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
