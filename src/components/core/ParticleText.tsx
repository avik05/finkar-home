'use client';

import { useEffect, useRef, useState } from 'react';

interface TextSegment {
  text: string;
  color: string;
  fontFamily: string;
  spacing?: number;
  fontSizeOverride?: number;
  gradientColors?: string[];
}

interface ParticleTextProps {
  segments: TextSegment[];
  fontSize: number;
  className?: string;
}

export default function ParticleText({ segments, fontSize, className = "" }: ParticleTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationFrameId: number;
    let mouse = { x: -2000, y: -2000 };
    let lastMouse = { x: -2000, y: -2000 };

    const getFont = (family: string, size: number) => {
      let resolvedFont = family;
      if (family === 'Outfit') resolvedFont = 'Outfit';
      if (family.includes('Devanagari')) resolvedFont = 'Noto Sans Devanagari';
      return `900 ${size}px ${resolvedFont}, sans-serif`;
    };

    const resize = () => {
      let totalWidth = 0;
      let maxHeight = 0;
      
      segments.forEach((seg) => {
        const size = seg.fontSizeOverride || fontSize;
        ctx.font = getFont(seg.fontFamily, size);
        totalWidth += ctx.measureText(seg.text).width + (seg.spacing || 0);
        maxHeight = Math.max(maxHeight, size);
      });

      const dpr = window.devicePixelRatio || 1;
      const width = totalWidth + 150;
      const height = maxHeight * 1.5; 
      
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      
      ctx.scale(dpr, dpr);
      init();
    };

    class Particle {
      x: number;
      y: number;
      originX: number;
      originY: number;
      color: string;
      size: number;
      vx: number;
      vy: number;
      friction: number;
      ease: number;

      constructor(x: number, y: number, color: string) {
        this.x = x + (Math.random() - 0.5) * 15;
        this.y = y + (Math.random() - 0.5) * 15;
        this.originX = x;
        this.originY = y;
        this.color = color;
        this.size = Math.random() * 1.2 + 0.6;
        this.vx = 0;
        this.vy = 0;
        this.friction = 0.95;
        this.ease = 0.05;
      }

      update() {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // Momentum-based "Wind" instead of circular repulsion
        const mdx = mouse.x - lastMouse.x;
        const mdy = mouse.y - lastMouse.y;
        const mouseSpeed = Math.sqrt(mdx * mdx + mdy * mdy);

        // Interaction radius for the "wind"
        const interactionRadius = 100;
        
        if (distance < interactionRadius) {
          const force = (interactionRadius - distance) / interactionRadius;
          
          // Apply velocity in the direction of mouse movement (Wind Effect)
          // This prevents a static circle from forming because particles move WITH the mouse
          if (mouseSpeed > 0.5) {
            this.vx += mdx * force * 0.4;
            this.vy += mdy * force * 0.4;
          }
          
          // Add a bit of natural dispersal/turbulence
          this.vx += (Math.random() - 0.5) * 2 * force;
          this.vy += (Math.random() - 0.5) * 2 * force;
        }

        this.vx *= this.friction;
        this.vy *= this.friction;
        
        // Slow return for cinematic feel
        this.x += this.vx + (this.originX - this.x) * this.ease;
        this.y += this.vy + (this.originY - this.y) * this.ease;
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x - this.size/2, this.y - this.size/2, this.size, this.size);
      }
    }

    const init = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      
      const dpr = window.devicePixelRatio || 1;
      let currentX = 75;
      const centerY = (canvas.height / dpr) / 2;

      segments.forEach((seg) => {
        const size = seg.fontSizeOverride || fontSize;
        ctx.font = getFont(seg.fontFamily, size);
        
        if (seg.color === 'gradient' && seg.gradientColors) {
          const grad = ctx.createLinearGradient(0, centerY - size/2, 0, centerY + size/2);
          seg.gradientColors.forEach((c, idx) => {
            grad.addColorStop(idx / (seg.gradientColors!.length - 1), c);
          });
          ctx.fillStyle = grad;
        } else {
          ctx.fillStyle = seg.color;
        }
        
        const yOffset = seg.fontFamily.includes('Devanagari') ? size * 0.05 : 0;
        ctx.fillText(seg.text, currentX, centerY + yOffset);
        currentX += ctx.measureText(seg.text).width + (seg.spacing || 0);
      });

      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      particles = [];

      const step = Math.floor(2.2 * dpr); 
      for (let y = 0; y < canvas.height; y += step) {
        for (let x = 0; x < canvas.width; x += step) {
          const index = (y * canvas.width + x) * 4;
          const alpha = data[index + 3];
          if (alpha > 20) {
            const r = data[index];
            const g = data[index + 1];
            const b = data[index + 2];
            particles.push(new Particle(x / dpr, y / dpr, `rgba(${r},${g},${b},${alpha / 255})`));
          }
        }
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }
      lastMouse.x = mouse.x;
      lastMouse.y = mouse.y;
      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -2000;
      mouse.y = -2000;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', resize);

    const timeout = setTimeout(resize, 200);

    animate();

    return () => {
      clearTimeout(timeout);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [segments, fontSize]);

  return (
    <canvas 
      ref={canvasRef} 
      className={`cursor-default block mx-auto max-w-[90vw] md:max-w-none h-auto object-contain ${className}`}
    />
  );
}
