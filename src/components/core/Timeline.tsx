'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const timelineData = [
  {
    year: '2020',
    role: 'Class 10 (Secondary)',
    company: 'Kendriya Vidyalaya Ballygunge (CBSE) • 87.40%',
    description: 'Developed a strong foundational interest in analytical and quantitative subjects.',
  },
  {
    year: '2022',
    role: 'Class 12 (Higher Secondary)',
    company: 'Kendriya Vidyalaya Ballygunge (CBSE) • 80.80%',
    description: 'Deepened focus on commerce and mathematics, laying the groundwork for a career in finance.',
  },
  {
    year: '2022 - 2025',
    role: 'B.Com (Hons) in Accounting & Finance',
    company: 'The Heritage College, University of Calcutta • 7.932 CGPA',
    description: 'Explored core financial disciplines, honed analytical skills, and began building technology projects.',
  },
  {
    year: '2025',
    role: 'CAT 2025',
    company: '95 Percentile',
    description: 'Prepared for and conquered one of the most competitive management entrance exams, securing a pathway to top-tier business education.',
  },
  {
    year: '2024 - Present',
    role: 'Founder & Lead Developer',
    company: 'FinKar Ecosystem',
    description: 'Built a full-stack production personal finance platform featuring net worth aggregation, XIRR analytics, and AI assistance. Also launched FinKar News, Games, and Tools.',
  },
  {
    year: '2026 - 2028',
    role: 'PGDM',
    company: 'Great Lakes Institute of Management, Chennai',
    description: 'Pursuing Post Graduate Diploma in Management. Focusing on Finance and Analytics, combining business acumen with deep technical expertise.',
  }
];

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="timeline" className="py-32 relative z-10" ref={containerRef}>
      <div className="max-w-4xl mx-auto px-6 relative">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black tracking-tighter uppercase"
          >
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F2FF] to-[#00F2FF]/50">Journey</span>
          </motion.h2>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2 rounded-full overflow-hidden">
            <motion.div 
              className="absolute top-0 w-full bg-gradient-to-b from-[#00F2FF] via-[#00F2FF]/50 to-transparent" 
              style={{ height: lineHeight }}
            />
          </div>

          {/* Timeline Items */}
          <div className="space-y-24">
            {timelineData.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className={`relative flex items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col`}>
                  
                  {/* Timeline Dot */}
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.2 }}
                    className="absolute left-[20px] md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#030303] border-2 border-[#00F2FF] z-10 shadow-[0_0_10px_rgba(0,242,255,0.5)]"
                  />

                  {/* Content Box */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                    <motion.div 
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="group p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-white/10 transition-colors cursor-hover relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-[#00F2FF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <div className="relative z-10">
                        <span className="inline-block py-1 px-3 rounded-full bg-[#00F2FF]/10 text-[#00F2FF] text-xs font-bold tracking-wider mb-4 border border-[#00F2FF]/20">
                          {item.year}
                        </span>
                        <h3 className="text-2xl font-bold text-white mb-1">{item.role}</h3>
                        <h4 className="text-lg font-medium text-white/50 mb-4">{item.company}</h4>
                        <p className="text-white/60 leading-relaxed text-sm">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
