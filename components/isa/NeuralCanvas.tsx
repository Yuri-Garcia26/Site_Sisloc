'use client';

// Rede neural animada do fundo do hero: pontos que se conectam, reagem ao mouse e trocam "pulsos" de dados.
// Canvas 2D leve; pausa fora da tela e respeita prefers-reduced-motion.
import { useEffect, useRef } from 'react';

type P = { x: number; y: number; vx: number; vy: number; r: number; hot: boolean };

export default function NeuralCanvas({ id = 'neural' }: { id?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = window.innerWidth < 760;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const N = mobile ? 38 : 80;
    let W = 0,
      H = 0,
      raf = 0,
      vis = true;
    const mouse = { x: -999, y: -999 };
    const size = () => {
      const r = c.getBoundingClientRect();
      W = r.width;
      H = r.height;
      c.width = W * dpr;
      c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const pts: P[] = Array.from({ length: N }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6,
      hot: Math.random() < 0.14,
    }));
    const pulses: { a: P; b: P; t: number }[] = [];
    const host = c.parentElement as HTMLElement;
    const onMove = (e: MouseEvent) => {
      const r = c.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -999;
    };

    const frame = () => {
      ctx.clearRect(0, 0, W, H);
      const D = mobile ? 110 : 140;
      for (let i = 0; i < N; i++) {
        const p = pts[i];
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
          const dx = mouse.x - p.x,
            dy = mouse.y - p.y;
          if (Math.hypot(dx, dy) < 160) {
            p.x += dx * 0.006;
            p.y += dy * 0.006;
          }
        }
        for (let j = i + 1; j < N; j++) {
          const q = pts[j],
            d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < D) {
            ctx.strokeStyle = `rgba(255,114,0,${(0.22 * (1 - d / D)).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
            if (!reduced && Math.random() < 0.0008 && pulses.length < 14)
              pulses.push({ a: p, b: q, t: 0 });
          }
        }
        const md = Math.hypot(mouse.x - p.x, mouse.y - p.y);
        if (md < 160) {
          ctx.strokeStyle = `rgba(255,194,122,${(0.35 * (1 - md / 160)).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
        ctx.fillStyle = p.hot ? 'rgba(255,114,0,.95)' : 'rgba(255,255,255,.55)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.hot ? p.r + 1 : p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let k = pulses.length - 1; k >= 0; k--) {
        const s = pulses[k];
        s.t += 0.025;
        if (s.t >= 1) {
          pulses.splice(k, 1);
          continue;
        }
        const x = s.a.x + (s.b.x - s.a.x) * s.t,
          y = s.a.y + (s.b.y - s.a.y) * s.t;
        ctx.fillStyle = '#ffc27a';
        ctx.shadowColor = '#ff7200';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      raf = !reduced && vis && !document.hidden ? requestAnimationFrame(frame) : 0;
    };

    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      if (vis && !raf) frame();
    });
    io.observe(c);
    const onVis = () => {
      if (!document.hidden && vis && !raf) frame();
    };
    window.addEventListener('resize', size);
    host.addEventListener('mousemove', onMove);
    host.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVis);
    frame();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', size);
      host.removeEventListener('mousemove', onMove);
      host.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas id={id} className="neural-canvas" ref={ref} aria-hidden="true" />;
}
