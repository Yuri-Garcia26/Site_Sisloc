'use client';

import { useEffect, useRef, useState } from 'react';

const fmt = (n: number) => n.toLocaleString('pt-BR');

/** Conta de 0 até `valor` quando entra na tela. Renderiza o valor final no servidor (bom para SEO e sem JS). */
export function StatCounter({ valor, duracao = 1600 }: { valor: number; duracao?: number }) {
  const ref = useRef<HTMLElement>(null);
  const [texto, setTexto] = useState(fmt(valor));

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setTexto('0');
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min((t - t0) / duracao, 1);
        setTexto(fmt(Math.round(valor * (1 - Math.pow(1 - p, 3)))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [valor, duracao]);

  return <i ref={ref}>{texto}</i>;
}
