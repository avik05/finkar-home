'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView, useAnimation, useSpring } from 'framer-motion';

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const springValue = useSpring(0, {
    damping: 50,
    stiffness: 100,
  });

  useEffect(() => {
    if (inView) {
      springValue.set(value);
    }
  }, [inView, value, springValue]);

  useEffect(() => {
    return springValue.onChange((latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat('en-US').format(Math.floor(latest));
      }
    });
  }, [springValue]);

  return <span ref={ref}>0</span>;
}

const stats = [
  { label: 'Products Built', value: 4, suffix: '' },
  { label: 'Finance Tools', value: 20, suffix: '+' },
  { label: 'Months Experience', value: 12, suffix: '+' },
  { label: 'Cups of Coffee', value: 500, suffix: '+' },
];

export default function MetricsCounter() {
  return (
    <section className="py-24 relative z-10 border-t border-white/5 bg-gradient-to-b from-[#030303] to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center justify-center text-center p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors group cursor-hover"
            >
              <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 mb-2 font-mono group-hover:scale-110 transition-transform duration-300">
                <AnimatedNumber value={stat.value} />
                <span className="text-[#00F2FF]">{stat.suffix}</span>
              </div>
              <div className="text-sm text-white/50 uppercase tracking-widest font-semibold">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
