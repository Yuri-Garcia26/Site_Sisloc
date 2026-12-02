'use client';

// Efeitos específicos da página da ISA (os gerais vêm de HomeEffects):
// tarefas antigas riscadas na seção "rotina" e pacotes de dados correndo entre as etapas.
import { useEffect } from 'react';
import { whenIdle } from '@/lib/when-idle';

export default function IsaEffects() {
  useEffect(
    () =>
      whenIdle(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const swaps = document.getElementById('swaps');
        const adv = document.getElementById('adv');
        const pipe = document.getElementById('pipe');
        const anims: Animation[] = [];
        if (reduced) {
          swaps?.classList.add('static');
          adv?.classList.add('static');
          return;
        }

        const startPipe = () => {
          const svg = pipe?.querySelector('svg.pipe-svg') as SVGSVGElement | null;
          if (!pipe || !svg || getComputedStyle(svg).display === 'none') return;
          const NS = 'http://www.w3.org/2000/svg';
          const nodes = Array.from(pipe.querySelectorAll<HTMLElement>('.pnode'));
          const box = pipe.getBoundingClientRect();
          svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
          svg.innerHTML = '';
          for (let i = 0; i < nodes.length - 1; i++) {
            const a = nodes[i].getBoundingClientRect(),
              b = nodes[i + 1].getBoundingClientRect();
            const x1 = a.right - box.left,
              x2 = b.left - box.left,
              y = a.top - box.top + 46;
            const p = document.createElementNS(NS, 'path');
            p.setAttribute('d', `M${x1 - 4} ${y} L${x2 + 4} ${y}`);
            svg.appendChild(p);
            for (let k = 0; k < 2; k++) {
              const c = document.createElementNS(NS, 'circle');
              c.setAttribute('r', '4');
              c.setAttribute('class', 'pk');
              c.setAttribute('cy', String(y));
              svg.appendChild(c);
              anims.push(
                c.animate(
                  [
                    { transform: `translateX(${x1 - 4}px)`, opacity: 0 },
                    { opacity: 1, offset: 0.2 },
                    { opacity: 1, offset: 0.8 },
                    { transform: `translateX(${x2 + 4}px)`, opacity: 0 },
                  ],
                  {
                    duration: 1600,
                    delay: i * 400 + k * 800,
                    iterations: Infinity,
                    easing: 'ease-in-out',
                  },
                ),
              );
            }
          }
        };

        // Destaque escuro alternando entre as etapas do "Como a ISA trabalha".
        let timer = 0;
        const startHighlight = () => {
          const nodes = Array.from(pipe?.querySelectorAll<HTMLElement>('.pnode') ?? []);
          if (nodes.length < 2) return;
          let cur = Math.max(
            0,
            nodes.findIndex((n) => n.classList.contains('core-n')),
          );
          timer = window.setInterval(() => {
            nodes[cur].classList.remove('core-n');
            cur = (cur + 1) % nodes.length;
            nodes[cur].classList.add('core-n');
          }, 2600);
        };

        const io = new IntersectionObserver(
          (es) =>
            es.forEach((e) => {
              if (!e.isIntersecting) return;
              if (e.target === swaps) swaps?.classList.add('go');
              if (e.target === pipe) {
                startPipe();
                startHighlight();
              }
              io.unobserve(e.target);
            }),
          { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
        );
        [swaps, pipe].forEach((el) => el && io.observe(el));
        // Ícones das vantagens desenham quando cada card recebe a classe "in" (HomeEffects).
        return () => {
          io.disconnect();
          window.clearInterval(timer);
          anims.forEach((a) => a.cancel());
        };
      }),
    [],
  );
  return null;
}
