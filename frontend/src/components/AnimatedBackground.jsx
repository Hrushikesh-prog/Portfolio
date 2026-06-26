import React, { useEffect, useRef } from 'react';

// Canvas-based particle background that works in both light and dark mode
function AnimatedBackground({ darkMode }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    // Particles
    const PARTICLE_COUNT = 70;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.8 + 0.4,
      alpha: Math.random() * 0.4 + 0.1,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.02 + Math.random() * 0.02,
      color: Math.random() > 0.5 ? 0 : 1, // 0=emerald 1=cyan
    }));

    // Grid dots
    const GRID_SPACING = 48;
    const gridDots = [];
    for (let x = 0; x < W; x += GRID_SPACING) {
      for (let y = 0; y < H; y += GRID_SPACING) {
        gridDots.push({ x, y, phase: Math.random() * Math.PI * 2 });
      }
    }

    let t = 0;

    function draw() {
      ctx.clearRect(0, 0, W, H);
      const isDark = darkMode;

      // Grid dots
      const gridAlpha = isDark ? 0.12 : 0.06;
      const gridColor = isDark ? '255,255,255' : '15,23,42';
      const pulse = Math.sin(t * 0.008) * 0.5 + 0.5;

      for (const dot of gridDots) {
        const a = gridAlpha * (0.5 + 0.5 * Math.sin(t * 0.005 + dot.phase));
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, 1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${gridColor},${a})`;
        ctx.fill();
      }

      // Particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += p.pulseSpeed;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        const alpha = p.alpha * (0.6 + 0.4 * Math.sin(p.pulse)) * (isDark ? 1 : 0.5);
        const color = p.color === 0 ? '16,185,129' : '6,182,212';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color},${alpha})`;
        ctx.fill();
      }

      // Connection lines between close particles
      const lineThreshold = isDark ? 110 : 80;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < lineThreshold) {
            const a = (1 - dist / lineThreshold) * (isDark ? 0.15 : 0.05);
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(16,185,129,${a})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      t++;
      animRef.current = requestAnimationFrame(draw);
    }

    draw();

    const onResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', onResize);
    };
  }, [darkMode]);

  return (
    <>
      {/* Canvas particle field */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ opacity: darkMode ? 1 : 0.6 }}
      />

      {/* CSS Gradient orbs - fixed position */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Orb 1 - top left */}
        <div
          className="absolute rounded-full blur-[120px]"
          style={{
            width: '50vw',
            height: '50vw',
            top: '-10vw',
            left: '-10vw',
            background: darkMode
              ? 'radial-gradient(circle, rgba(16,185,129,0.09) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)',
            animation: 'orbFloat1 25s ease-in-out infinite',
          }}
        />

        {/* Orb 2 - bottom right */}
        <div
          className="absolute rounded-full blur-[140px]"
          style={{
            width: '45vw',
            height: '45vw',
            bottom: '-8vw',
            right: '-8vw',
            background: darkMode
              ? 'radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 70%)',
            animation: 'orbFloat2 32s ease-in-out infinite 4s',
          }}
        />

        {/* Orb 3 - center */}
        <div
          className="absolute rounded-full blur-[160px]"
          style={{
            width: '40vw',
            height: '40vw',
            top: '30vh',
            left: '30vw',
            background: darkMode
              ? 'radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(139,92,246,0.03) 0%, transparent 70%)',
            animation: 'orbFloat3 40s ease-in-out infinite 2s',
          }}
        />
      </div>
    </>
  );
}

export default AnimatedBackground;
