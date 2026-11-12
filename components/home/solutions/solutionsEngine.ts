// Motor das animações dos cards Gestão Estratégica e Gestão de Rotas (Home).
// Gestão Estratégica: painel de BI que anima uma vez, ao rolar. Rotas: caminhão percorrendo o mapa.
// Rotas só anima enquanto visível; com "reduzir movimento" mostram o estado final.
// Os IDs e classes (sx-) vêm de stages.ts e de Solutions.tsx.

type Timer = (fn: () => void, ms: number) => void;

export function createSolutions(root: HTMLElement): () => void {
  let dead = false;
  const timers: number[] = [];
  const observers: IntersectionObserver[] = [];
  const later: Timer = (fn, ms) => {
    timers.push(window.setTimeout(() => !dead && fn(), ms));
  };
  const frame = (fn: FrameRequestCallback) => {
    if (!dead) requestAnimationFrame(fn);
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = root) =>
    c.querySelector<T>(s);
  const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = root) => [
    ...c.querySelectorAll<T>(s),
  ];
  const watch = (
    el: Element,
    cb: (on: boolean, o: IntersectionObserver) => void,
    threshold: number,
  ) => {
    const o = new IntersectionObserver((es) => cb(es[0].isIntersecting, o), { threshold });
    o.observe(el);
    observers.push(o);
  };

  // Luz que segue o cursor no card.
  $$('.sx-card').forEach((c) =>
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', `${e.clientX - r.left}px`);
      c.style.setProperty('--my', `${e.clientY - r.top}px`);
    }),
  );

  // Laço que só roda com o card visível: run recebe o timer e chama next() ao terminar a volta.
  function loop(el: Element, run: (t: Timer, next: () => void) => void) {
    let vis = false;
    let busy = false;
    const go = () => {
      if (!vis) {
        busy = false;
        return;
      }
      busy = true;
      run(later, () => later(go, 0));
    };
    watch(
      el,
      (on) => {
        vis = on;
        if (vis && !busy) go();
      },
      0.3,
    );
  }

  function count(el: Element, from: number, to: number, ms: number, fmt: (v: number) => string) {
    const t0 = performance.now();
    const step = (n: number) => {
      const p = Math.min(1, (n - t0) / ms);
      el.textContent = fmt(from + (to - from) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) frame(step);
    };
    step(t0);
  }

  /* ================= Gestão Estratégica (uma vez, ao rolar) ================= */
  const ge = $('#sx-ge');
  if (ge) {
    const clip = $<SVGRectElement>('#sx-geClipR', ge)!;
    const ring = $<SVGCircleElement>('#sx-geRing', ge)!;
    const C = 94.25;
    const setOcc = (p: number) => ring.style.setProperty('--o', (C * (1 - p / 100)).toFixed(2));
    if (reduced) setOcc(87);
    else {
      clip.setAttribute('width', '0');
      setOcc(0);
      $('#sx-geOcc', ge)!.textContent = '0%';
      $('#sx-geV', ge)!.textContent = 'R$ 0,90 mi';
      $('#sx-geAp', ge)!.textContent = '0';
      watch(
        ge,
        (on, o) => {
          if (!on) return;
          o.disconnect();
          const t0 = performance.now();
          const draw = (n: number) => {
            const p = Math.min(1, (n - t0) / 1600);
            clip.setAttribute('width', (300 * (1 - Math.pow(1 - p, 3))).toFixed(1));
            if (p < 1) frame(draw);
          };
          draw(t0);
          count(
            $('#sx-geV', ge)!,
            0.9,
            1.28,
            1600,
            (v) => `R$ ${v.toFixed(2).replace('.', ',')} mi`,
          );
          later(() => {
            setOcc(87);
            count($('#sx-geOcc', ge)!, 0, 87, 1200, (v) => `${Math.round(v)}%`);
            count($('#sx-geAp', ge)!, 0, 16, 1200, (v) => String(Math.round(v)));
          }, 300);
        },
        0.4,
      );
    }
  }

  /* ================= Gestão de Rotas ================= */
  const rt = $('#sx-rt');
  if (rt) {
    const map = $('#sx-map', rt)!;
    const path = $<SVGPathElement>('#sx-rtPath', rt)!;
    const dot = $('#sx-tDot', rt)!;
    const svg = map.querySelector('svg')!;
    const eta = $('#sx-eta', rt)!;
    const etaV = $('#sx-etaV', rt)!;
    const etaS = $('#sx-etaS', rt)!;
    const pinA = $('#sx-pinA', rt)!;
    const pinB = $('#sx-pinB', rt)!;
    const L = path.getTotalLength();
    path.style.setProperty('--L', String(L));
    const place = (len: number) => {
      const pt = path.getPointAtLength(len);
      const m = svg.getScreenCTM();
      if (!m) return;
      const r = map.getBoundingClientRect();
      dot.style.transform = `translate(${pt.x * m.a + m.e - r.left}px,${pt.y * m.d + m.f - r.top}px)`;
    };
    place(0);
    pinA.classList.add('sx-on');
    pinB.classList.add('sx-on');
    if (reduced) {
      path.style.strokeDashoffset = '0';
      place(L * 0.7);
    } else {
      loop(rt, (T, next) => {
        pinA.classList.remove('sx-on');
        pinB.classList.remove('sx-on');
        eta.classList.remove('sx-arrived');
        etaV.textContent = '6 min';
        etaS.textContent = 'Motorista a caminho';
        path.style.strokeDashoffset = String(L);
        place(0);
        T(() => pinA.classList.add('sx-on'), 200);
        T(() => pinB.classList.add('sx-on'), 450);
        T(() => {
          const t0 = performance.now();
          const D = 4200;
          const drive = (n: number) => {
            const p = Math.min(1, (n - t0) / D);
            const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
            path.style.strokeDashoffset = String(L * (1 - e));
            place(L * e);
            const min = Math.max(0, Math.ceil(6 * (1 - e)));
            etaV.textContent = min > 0 ? `${min} min` : 'Chegou';
            if (p < 1) frame(drive);
            else {
              eta.classList.add('sx-arrived');
              etaS.textContent = 'Cliente avisado no WhatsApp';
            }
          };
          drive(t0);
        }, 900);
        T(next, 8000);
      });
    }
  }

  return () => {
    dead = true;
    timers.forEach(clearTimeout);
    observers.forEach((o) => o.disconnect());
  };
}
