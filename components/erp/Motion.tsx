'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from './fx';
import s from './ErpPage.module.css';

/** Texto gigante em loop que acelera e inclina conforme a velocidade da rolagem. */
export function KineticMarquee({ text }: { text: string }) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current!;
    if (prefersReducedMotion()) return;
    let x = 0;
    let vel = 0;
    let lastY = window.scrollY;
    let raf = 0;
    let visible = false;
    const loop = () => {
      const y = window.scrollY;
      vel += (y - lastY - vel) * 0.12;
      lastY = y;
      const half = track.scrollWidth / 2;
      x -= 0.6 + Math.abs(vel) * 0.35;
      if (x <= -half) x += half;
      const skew = Math.max(-12, Math.min(12, vel * -0.4));
      track.style.transform = `translate3d(${x}px,0,0) skewX(${skew}deg)`;
      if (visible) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) {
        lastY = window.scrollY;
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(track);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const items = Array.from({ length: 4 }, (_, i) => (
    <span key={i} className={s.kineticItem}>
      {text}
      <i aria-hidden />
    </span>
  ));

  return (
    <div className={s.kinetic} aria-label={text}>
      <div ref={trackRef} className={s.kineticTrack} aria-hidden>
        {items}
        {items}
      </div>
    </div>
  );
}
