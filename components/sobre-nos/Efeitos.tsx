'use client';

import { useEffect } from 'react';

/**
 * Efeitos da página (um único componente cliente, o resto é server component):
 *  - [data-reveal="pre"] → "in" quando entra na tela (fade + blur + subida / cortina nas fotos)
 *  - [data-glow]         → brilho laranja que segue o mouse nos cards
 * Respeita prefers-reduced-motion (revela tudo direto).
 */
export function Efeitos() {
  useEffect(() => {
    const pendentes = () =>
      Array.from(document.querySelectorAll<HTMLElement>('[data-reveal="pre"]'));
    const revelar = (el: HTMLElement) => {
      el.dataset.reveal = 'in';
      // depois da entrada, zera o atraso escalonado para o hover responder na hora
      el.addEventListener('transitionend', (ev) => {
        if ((ev as TransitionEvent).propertyName === 'opacity') el.style.setProperty('--d', '0s');
      });
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      pendentes().forEach(revelar);
      return;
    }

    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (!e.isIntersecting) return;
          revelar(e.target as HTMLElement);
          io.unobserve(e.target);
        }),
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );
    pendentes().forEach((el) => io.observe(el));

    // Rede de segurança para rolagem muito rápida / âncoras: revela o que já passou da tela
    let tick = false;
    const onScroll = () => {
      if (tick) return;
      tick = true;
      requestAnimationFrame(() => {
        pendentes().forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
            revelar(el);
            io.unobserve(el);
          }
        });
        tick = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Brilho nos cards
    const onMove = (ev: PointerEvent) => {
      const card = (ev.target as HTMLElement).closest<HTMLElement>('[data-glow]');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${ev.clientX - r.left}px`);
      card.style.setProperty('--my', `${ev.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointermove', onMove);
    };
  }, []);

  return null;
}
