'use client';

// Efeitos de rolagem e interação da Home, num único componente sem dependências:
// revelação ao rolar, texto "decodificando" nos eyebrows, contadores, paralaxe das imagens,
// brilho que segue o mouse nos cards, botões magnéticos, módulos do ERP acendendo,
// destaque rotativo no ecossistema e nos depoimentos, funil e arcos do mapa.
// Tudo respeita prefers-reduced-motion. Conteúdo acima da dobra nunca fica escondido.
import { useEffect } from 'react';
import { whenIdle } from '@/lib/when-idle';

const ARC_DURATION_MS = 4200;
const ARC_STAGGER_MS = 620;
const ARC_ARRIVAL = 0.45;
// A curva de easing faz o arco chegar antes do fim do trecho: o logo acompanha esse ponto.
const ARC_EASED_ARRIVAL = 0.7;

export default function HomeEffects() {
  useEffect(
    () =>
      whenIdle(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const fine = window.matchMedia('(pointer: fine)').matches;
        const cleanups: (() => void)[] = [];
        const intervals: number[] = [];
        const qs = <T extends Element = HTMLElement>(s: string) =>
          Array.from(document.querySelectorAll<T>(s));

        // Texto decodificando
        const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/+';
        const scramble = (el: HTMLElement) => {
          if (reduced || el.dataset.done) return;
          el.dataset.done = '1';
          const final = el.textContent || '',
            total = 18;
          let f = 0;
          const t = window.setInterval(() => {
            f++;
            let out = '';
            for (let i = 0; i < final.length; i++)
              out +=
                i < (final.length * f) / total || final[i] === ' '
                  ? final[i]
                  : CH[Math.floor(Math.random() * CH.length)];
            el.textContent = out;
            if (f >= total) {
              clearInterval(t);
              el.textContent = final;
            }
          }, 34);
          intervals.push(t);
        };
        // Contadores
        const countUp = (el: HTMLElement) => {
          if (el.dataset.done || reduced) return;
          el.dataset.done = '1';
          const to = Number(el.dataset.to),
            t0 = performance.now(),
            dur = 1400;
          const step = (n: number) => {
            const p = Math.min(1, (n - t0) / dur);
            el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        };

        // Destaques que começam quando a parte entra na tela
        let started: Record<string, boolean> = {};
        const once = (k: string, fn: () => void) => {
          if (!started[k]) {
            started[k] = true;
            fn();
          }
        };
        const litMods = () => {
          if (reduced) return;
          const s = qs('#mods span');
          let i = 0;
          intervals.push(
            window.setInterval(() => {
              s.forEach((x) => x.classList.remove('lit'));
              s[i % s.length].classList.add('lit');
              s[(i + 5) % s.length].classList.add('lit');
              i++;
            }, 900),
          );
        };
        const hubPulse = () => {
          if (reduced) return;
          const n = qs('.hub-node');
          let k = 0;
          intervals.push(
            window.setInterval(() => {
              n.forEach((x) => x.classList.remove('on'));
              n[k % n.length]?.classList.add('on');
              k++;
            }, 1100),
          );
        };
        const rotateQuotes = () => {
          const q = qs('.quote');
          let i = 0;
          q[0]?.classList.add('on');
          if (reduced) return;
          intervals.push(
            window.setInterval(() => {
              q.forEach((x) => x.classList.remove('on'));
              i = (i + 1) % q.length;
              q[i].classList.add('on');
            }, 4000),
          );
        };
        const arcs = () => {
          const logos = qs<SVGImageElement>('#brazil .city-logo');
          qs<SVGPathElement>('#brazil .arc').forEach((a, k) => {
            const L = a.getTotalLength();
            a.style.strokeDasharray = String(L);
            a.style.strokeDashoffset = reduced ? '0' : String(L);
            if (reduced) return;
            const delay = k * ARC_STAGGER_MS;
            a.animate(
              [
                { strokeDashoffset: L, opacity: 1 },
                { strokeDashoffset: 0, opacity: 1, offset: ARC_ARRIVAL },
                { strokeDashoffset: 0, opacity: 0.25 },
              ],
              {
                duration: ARC_DURATION_MS,
                delay,
                iterations: Infinity,
                easing: 'cubic-bezier(.2,.7,.2,1)',
              },
            );
            // Os arcos seguem a ordem das capitais, depois da sede: o logo da capital k acompanha o arco k.
            logos[k]?.animate(
              [
                { opacity: 0, transform: 'scale(.2)' },
                { opacity: 1, transform: 'scale(1.5)', offset: 0.6 },
                { opacity: 1, transform: 'scale(1)' },
              ],
              {
                duration: 560,
                delay: delay + ARC_DURATION_MS * ARC_ARRIVAL * ARC_EASED_ARRIVAL,
                fill: 'both',
                easing: 'ease-out',
              },
            );
          });
        };

        const show = (el: HTMLElement) => {
          el.classList.remove('pre');
          el.classList.add('in');
          el.querySelectorAll<HTMLElement>('[data-scramble]').forEach(scramble);
          if (el.hasAttribute('data-scramble')) scramble(el);
          el.querySelectorAll<HTMLElement>('.cnt').forEach(countUp);
          if (el.classList.contains('split')) {
            const ph = el.querySelector('[data-photo]');
            ph?.classList.remove('pre');
            ph?.classList.add('in');
          }
          if (el.id === 'funnel') el.classList.remove('pre');
          if (el.id === 'mods') once('mods', litMods);
          if (el.id === 'hub') once('hub', hubPulse);
          if (el.id === 'quotes') once('quotes', rotateQuotes);
          if (el.id === 'brazil') once('arcs', arcs);
        };

        const targets = qs('.rv, .split, .stats, #funnel, #mods, #quotes, #brazil, #hub');
        if ('IntersectionObserver' in window && !reduced) {
          const io = new IntersectionObserver(
            (es) =>
              es.forEach((e) => {
                if (e.isIntersecting) {
                  show(e.target as HTMLElement);
                  io.unobserve(e.target);
                }
              }),
            { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
          );
          // Lê todas as posições antes de mudar classes: intercalar leitura e escrita força um layout
          // completo a cada elemento.
          const fold = window.innerHeight * 0.92;
          const below = targets.map((el) => el.getBoundingClientRect().top > fold);
          targets.forEach((el, i) => {
            if (below[i] && el.classList.contains('rv')) el.classList.add('pre');
            io.observe(el);
          });
          cleanups.push(() => io.disconnect());
        } else {
          targets.forEach(show);
        }
        const heroT = window.setTimeout(() => qs('.hero [data-scramble]').forEach(scramble), 300);

        // Paralaxe das imagens marcadas com data-par
        const par = qs('[data-par]');
        let ticking = false;
        const onScroll = () => {
          if (ticking || reduced) return;
          ticking = true;
          requestAnimationFrame(() => {
            par.forEach((el) => {
              const r = (el.parentElement as HTMLElement).getBoundingClientRect();
              if (r.bottom < 0 || r.top > window.innerHeight) return;
              const c = r.top + r.height / 2 - window.innerHeight / 2;
              el.style.transform = `translate3d(0,${(c * parseFloat(el.dataset.par || '0')).toFixed(1)}px,0)`;
            });
            ticking = false;
          });
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        cleanups.push(() => window.removeEventListener('scroll', onScroll));

        // Brilho nos cards e botões magnéticos (só mouse)
        if (fine) {
          qs('.card').forEach((c) => {
            const m = (e: MouseEvent) => {
              const r = c.getBoundingClientRect();
              c.style.setProperty('--mx', `${e.clientX - r.left}px`);
              c.style.setProperty('--my', `${e.clientY - r.top}px`);
            };
            c.addEventListener('mousemove', m);
            cleanups.push(() => c.removeEventListener('mousemove', m));
          });
          if (!reduced)
            qs('.mag').forEach((b) => {
              const m = (e: MouseEvent) => {
                const r = b.getBoundingClientRect();
                b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
              };
              const l = () => {
                b.style.transform = '';
              };
              b.addEventListener('mousemove', m);
              b.addEventListener('mouseleave', l);
              cleanups.push(() => {
                b.removeEventListener('mousemove', m);
                b.removeEventListener('mouseleave', l);
              });
            });
        }

        return () => {
          cleanups.forEach((c) => c());
          intervals.forEach(clearInterval);
          clearTimeout(heroT);
          started = {};
        };
      }),
    [],
  );

  return null;
}
