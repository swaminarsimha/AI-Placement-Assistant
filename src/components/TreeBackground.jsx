import React, { useEffect, useRef } from 'react';

export default function TreeBackground() {
  const canvasRef = useRef(null);

  // Particle physics for falling golden leaves & floating embers over glowing tree
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = (canvas.width = canvas.parentElement?.offsetWidth || 600);
    let height = (canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth || 600;
      height = canvas.height = canvas.parentElement.offsetHeight || window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const leafCount = 30;
    const emberCount = 35;

    // Fiery Golden Leaves
    const leaves = Array.from({ length: leafCount }, () => ({
      x: Math.random() * (width * 0.8) + 15,
      y: Math.random() * (height * 0.6) + 15,
      size: Math.random() * 4.5 + 3,
      speedY: Math.random() * 0.8 + 0.35,
      speedX: Math.random() * 0.5 - 0.25,
      swayFreq: Math.random() * 0.02 + 0.01,
      swayAmp: Math.random() * 1.8 + 0.6,
      angle: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.04,
      opacity: Math.random() * 0.8 + 0.15,
      goldHue: 38 + Math.random() * 14
    }));

    // Floating Embers
    const embers = Array.from({ length: emberCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 1,
      speedY: -(Math.random() * 0.7 + 0.25),
      speedX: (Math.random() - 0.5) * 0.35,
      opacity: Math.random() * 0.8 + 0.15
    }));

    let tick = 0;

    const render = () => {
      tick++;
      ctx.clearRect(0, 0, width, height);

      // 1. Render Floating Embers
      embers.forEach((e) => {
        e.y += e.speedY;
        e.x += e.speedX;
        if (e.y < 0) {
          e.y = height + 10;
          e.x = Math.random() * width;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 230, 110, ${e.opacity})`;
        ctx.shadowColor = '#ffaa00';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.restore();
      });

      // 2. Render Falling Leaves
      leaves.forEach((l) => {
        l.y += l.speedY;
        l.angle += l.rotSpeed;
        l.x += Math.sin(tick * l.swayFreq) * l.swayAmp + l.speedX;

        if (l.y > height - 15 || l.x < -10 || l.x > width + 10) {
          l.y = Math.random() * (height * 0.35) + 15;
          l.x = Math.random() * (width * 0.8) + 15;
        }

        ctx.save();
        ctx.translate(l.x, l.y);
        ctx.rotate(l.angle);

        ctx.beginPath();
        ctx.moveTo(0, -l.size * 1.2);
        ctx.quadraticCurveTo(l.size * 0.9, -l.size * 0.3, 0, l.size * 1.2);
        ctx.quadraticCurveTo(-l.size * 0.9, -l.size * 0.3, 0, -l.size * 1.2);

        ctx.fillStyle = `hsla(${l.goldHue}, 100%, 60%, ${l.opacity})`;
        ctx.shadowColor = '#ff9900';
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <aside 
      aria-label="Golden Tree Foreground Layer"
      className="fixed top-0 left-0 bottom-0 w-[600px] pointer-events-none select-none z-20 transition-all duration-700 opacity-100 animate-slow-breath-exact overflow-hidden"
      style={{
        maskImage: 'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)',
        WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)'
      }}
    >
      {/* Radiant Amber Glow Halo */}
      <div
        className="absolute bottom-0 left-0 rounded-full blur-[90px] pointer-events-none"
        style={{
          width: '500px',
          height: '600px',
          background: 'radial-gradient(circle at 30% 70%, rgba(255, 170, 0, 0.45) 0%, rgba(245, 158, 11, 0.2) 50%, transparent 80%)'
        }}
      />

      {/* Radiant Golden Tree Image Asset - Prominently Visible in Front */}
      <div className="w-full h-full animate-branch-breeze">
        <img
          src="/exact-golden-tree.jpg"
          alt="Golden Energy Tree Background"
          className="w-full h-full object-cover pointer-events-none mix-blend-screen opacity-100"
          style={{
            filter: 'drop-shadow(0 0 25px #ffaa00) drop-shadow(0 0 45px rgba(255,119,0,0.85)) brightness(1.25) contrast(1.2)'
          }}
        />
      </div>

      {/* Dynamic Canvas Physics Layer for Particles & Falling Leaves */}
      <canvas ref={canvasRef} className="absolute inset-0 z-10 w-full h-full" />
    </aside>
  );
}
