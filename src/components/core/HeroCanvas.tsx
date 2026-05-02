'use client';

import { useEffect, useRef } from 'react';

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let mouse = { x: -1000, y: -1000 }; // Start far away
    let targetMouse = { x: -1000, y: -1000 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      baseOpacity: number;
      baseX: number;
      baseY: number;
      density: number;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.baseX = this.x;
        this.baseY = this.y;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = Math.random() * 0.4 - 0.2;
        this.baseOpacity = Math.random() * 0.3 + 0.1;
        this.opacity = this.baseOpacity;
        this.density = (Math.random() * 30) + 1;
      }

      update() {
        // Continuous drift
        this.x += this.speedX;
        this.y += this.speedY;

        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        let maxDistance = 300;

        if (distance < maxDistance) {
          // Repulsion zone (very close)
          if (distance < 100) {
            let force = (100 - distance) / 100;
            this.x -= (dx / distance) * force * 10;
            this.y -= (dy / distance) * force * 10;
          } 
          // Attraction zone (medium distance) - pulling them back in
          else {
            let force = (distance - 100) / 200; // 0 at 100, 1 at 300
            let pullStrength = (1 - force) * 0.5;
            this.x += (dx / distance) * pullStrength;
            this.y += (dy / distance) * pullStrength;
          }
          this.opacity = Math.min(1, this.baseOpacity + (1 - distance / maxDistance));
        } else {
          // Slowly drift back to a natural state
          this.opacity = this.baseOpacity;
          
          // Bounce/Wrap boundaries
          if (this.x > canvas!.width) this.x = 0;
          else if (this.x < 0) this.x = canvas!.width;
          if (this.y > canvas!.height) this.y = 0;
          else if (this.y < 0) this.y = canvas!.height;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = `rgba(0, 242, 255, ${this.opacity})`;
        ctx.shadowBlur = this.opacity * 10;
        ctx.shadowColor = 'rgba(0, 242, 255, 0.5)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0; // Reset for performance
      }
    }

    const init = () => {
      particles = [];
      const numberOfParticles = (canvas.width * canvas.height) / 4000; // Increased density
      for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle());
      }
    };

    const drawGrid = () => {
      if (!ctx) return;
      const gridSize = 60;
      ctx.strokeStyle = 'rgba(0, 242, 255, 0.04)';
      ctx.lineWidth = 0.5;

      const offsetX = (mouse.x - canvas.width / 2) / 40;
      const offsetY = (mouse.y - canvas.height / 2) / 40;

      for (let x = (offsetX % gridSize) - gridSize; x < canvas.width + gridSize; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      for (let y = (offsetY % gridSize) - gridSize; y < canvas.height + gridSize; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Stronger Mouse Glow
      const gradient = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 400);
      gradient.addColorStop(0, 'rgba(0, 242, 255, 0.08)');
      gradient.addColorStop(1, 'rgba(0, 242, 255, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    const animate = () => {
      // Smooth mouse transition
      mouse.x += (targetMouse.x - mouse.x) * 0.1;
      mouse.y += (targetMouse.y - mouse.y) * 0.1;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      drawGrid();
      
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      // Interactive lines (only connect if close AND near mouse)
      for (let i = 0; i < particles.length; i++) {
        for (let j = i; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            // Check proximity to mouse to light up connections
            const mdx = mouse.x - particles[i].x;
            const mdy = mouse.y - particles[i].y;
            const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
            
            const lineOpacity = (1 - distance / 100) * (mDist < 300 ? 0.3 : 0.05);
            
            if (lineOpacity > 0.01) {
              ctx.strokeStyle = `rgba(0, 242, 255, ${lineOpacity})`;
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleInput = (e: MouseEvent | TouchEvent) => {
      // Check if we should ignore interaction (e.g., hovering over title)
      const target = e.target as HTMLElement;
      if (target && (target.closest('[data-no-canvas-react]') || target.hasAttribute('data-no-canvas-react'))) {
        targetMouse.x = -1000;
        targetMouse.y = -1000;
        return;
      }

      let x, y;
      if ('touches' in e) {
        x = e.touches[0].clientX;
        y = e.touches[0].clientY;
      } else {
        x = (e as MouseEvent).clientX;
        y = (e as MouseEvent).clientY;
      }
      targetMouse.x = x;
      targetMouse.y = y;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleInput);
    window.addEventListener('touchstart', handleInput);
    window.addEventListener('touchmove', handleInput);

    resize();
    init();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleInput);
      window.removeEventListener('touchstart', handleInput);
      window.removeEventListener('touchmove', handleInput);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none opacity-70"
    />
  );
}
