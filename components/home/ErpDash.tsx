'use client';

// Painel "ao vivo" no card do ERP, no lugar da foto do notebook: KPIs, linha, rosca e barras que
// passam sozinhos pelos exemplos (Locação, Manutenção, Financeiro, Gerencial). O chip do módulo
// correspondente acende junto, um por vez; passar o mouse num desses chips troca o exemplo.
// Desenho imperativo (SVG) para a linha transformar suavemente de um exemplo para o outro.
import { useEffect, useRef } from 'react';
import { whenIdle } from '@/lib/when-idle';
import { DONUT_COLORS, MONTHS, VIEWS } from './erpDashData';

const W = 400,
  H = 150,
  PL = 6,
  PR = 12,
  PT = 12,
  PB = 22;
const CYCLE_MS = 5200;
const R = 34;
const C = 2 * Math.PI * R;

type Range = { lo: number; hi: number };
const range = (a: number[]): Range => {
  const mn = Math.min(...a),
    mx = Math.max(...a),
    pad = (mx - mn) * 0.3 || 1;
  return { lo: mn - pad, hi: mx + pad * 0.6 };
};
const X = (i: number) => PL + (i * (W - PL - PR)) / 11;
const Y = (v: number, r: Range) => PT + (1 - (v - r.lo) / (r.hi - r.lo)) * (H - PT - PB);
function smooth(pts: number[][]) {
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i],
      p1 = pts[i],
      p2 = pts[i + 1],
      p3 = pts[i + 2] || p2;
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}
const linePaths = (vals: number[], r: Range) => {
  const pts = vals.map((v, i) => [X(i), Y(v, r)]);
  const d = smooth(pts);
  return { d, area: `${d} L${X(11)} ${H - PB} L${X(0)} ${H - PB} Z`, end: pts[11] };
};
const donutSegs = (d: [string, number][]) => {
  let off = 0;
  return d.map(([, v]) => {
    const len = (C * v) / 100,
      o = off;
    off += len;
    return { dash: `${Math.max(0, len - 2).toFixed(1)} ${C.toFixed(1)}`, offset: (-o).toFixed(1) };
  });
};

export default function ErpDash() {
  const root = useRef<HTMLDivElement>(null);
  const v0 = VIEWS[0];
  const r0 = range(v0.s);
  const l0 = linePaths(v0.s, r0);
  const s0 = donutSegs(v0.d);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    return whenIdle(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const $ = <T extends Element = HTMLElement>(s: string) => el.querySelector(s) as T;
      const $$ = <T extends Element = HTMLElement>(s: string) =>
        Array.from(el.querySelectorAll<T>(s));
      const card = el.closest('.b-erp');
      const chips = Array.from(card?.querySelectorAll<HTMLElement>('#mods [data-view]') ?? []);
      const line = $<SVGPathElement>('.ed-ln'),
        area = $<SVGPathElement>('.ed-ar'),
        dot = $<SVGGElement>('.ed-dot');
      let cur = v0.s.slice(),
        curR = r0,
        idx = 0,
        anim = 0,
        timer = 0,
        visible = false,
        paused = false;

      const draw = (vals: number[], r: Range) => {
        const p = linePaths(vals, r);
        line.setAttribute('d', p.d);
        area.setAttribute('d', p.area);
        dot.setAttribute('transform', `translate(${p.end[0].toFixed(1)} ${p.end[1].toFixed(1)})`);
      };

      const show = (i: number) => {
        idx = i;
        const v = VIEWS[i];
        el.dataset.view = String(i);
        chips.forEach((c) => c.classList.toggle('lit', Number(c.dataset.view) === i));
        $('.ed-mod').textContent = v.mod;
        $('.ed-title').textContent = v.title;
        $('.ed-sub').textContent = v.sub;
        $('.ed-dn').textContent = v.dn;
        $('.ed-br').textContent = v.br;
        $$('.ed-kpi').forEach((k, j) => {
          k.children[0].textContent = v.k[j][0];
          k.children[1].textContent = v.k[j][1];
          k.children[2].textContent = v.k[j][2] || ' ';
          k.classList.remove('swap');
          void (k as HTMLElement).offsetWidth;
          k.classList.add('swap');
        });
        donutSegs(v.d).forEach((s, j) => {
          const c = $$<SVGCircleElement>('.ed-seg')[j];
          c.style.strokeDasharray = s.dash;
          c.style.strokeDashoffset = s.offset;
        });
        $$('.ed-leg li').forEach((li, j) => {
          li.children[1].textContent = v.d[j][0];
          li.children[2].textContent = v.d[j][1] + '%';
        });
        $$('.ed-bar').forEach((b, j) => {
          b.children[0].textContent = v.b[j][0];
          (b.querySelector('.ed-f') as HTMLElement).style.setProperty(
            '--v',
            Math.min(100, v.b[j][1]) + '%',
          );
          b.children[2].textContent = v.b[j][1] + '%';
        });
        const toast = $('.ed-toast');
        toast.classList.remove('on');
        void toast.offsetWidth;
        $('.ed-toast-t').textContent = v.toast;
        toast.classList.add('on');

        const from = cur.slice(),
          fromR = curR,
          toR = range(v.s),
          t0 = performance.now(),
          dur = reduced ? 1 : 900;
        cancelAnimationFrame(anim);
        const step = (now: number) => {
          const p = Math.min(1, (now - t0) / dur),
            e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          cur = from.map((x, k) => x + (v.s[k] - x) * e);
          curR = { lo: fromR.lo + (toR.lo - fromR.lo) * e, hi: fromR.hi + (toR.hi - fromR.hi) * e };
          draw(cur, curR);
          if (p < 1) anim = requestAnimationFrame(step);
        };
        anim = requestAnimationFrame(step);
        restartProgress();
      };

      // A barra de progresso mostra quando o próximo exemplo entra.
      const prog = $('.ed-prog i');
      const restartProgress = () => {
        prog.style.animation = 'none';
        void prog.offsetWidth;
        prog.style.animation = '';
        el.classList.toggle('playing', visible && !paused && !reduced);
      };
      const schedule = () => {
        clearInterval(timer);
        el.classList.toggle('playing', visible && !paused && !reduced);
        if (!visible || paused || reduced) return;
        timer = window.setInterval(() => show((idx + 1) % VIEWS.length), CYCLE_MS);
      };

      const io = new IntersectionObserver(([e]) => {
        const was = visible;
        visible = e.isIntersecting;
        if (visible && !was) {
          show(idx);
          schedule();
        } else if (!visible) schedule();
      });
      io.observe(el);

      // Só o mouse pausa: no toque, o "enter" emulado não tem "leave" e o painel pararia de vez.
      const enterCard = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        paused = true;
        schedule();
      };
      const leaveCard = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        paused = false;
        restartProgress();
        schedule();
      };
      card?.addEventListener('pointerenter', enterCard as EventListener);
      card?.addEventListener('pointerleave', leaveCard as EventListener);
      const chipHandlers = chips.map((c) => {
        const h = () => {
          const i = Number(c.dataset.view);
          if (i !== idx) show(i);
        };
        c.addEventListener('mouseenter', h);
        return () => c.removeEventListener('mouseenter', h);
      });
      chips[0]?.classList.add('lit');

      return () => {
        io.disconnect();
        clearInterval(timer);
        cancelAnimationFrame(anim);
        card?.removeEventListener('pointerenter', enterCard as EventListener);
        card?.removeEventListener('pointerleave', leaveCard as EventListener);
        chipHandlers.forEach((h) => h());
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- dados estáticos; roda uma vez
  }, []);

  const gridYs = [0, 1, 2, 3].map((k) => PT + (k * (H - PT - PB)) / 3);

  return (
    <div
      className="edash"
      ref={root}
      data-view="0"
      role="img"
      aria-label="Painel ilustrativo do Sisloc com indicadores de locação, manutenção, financeiro e faturamento"
    >
      <div className="ed-glow" aria-hidden="true" />
      <div className="ed-win" aria-hidden="true">
        <div className="ed-top">
          <span className="ed-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="ed-app">
            Sisloc · <b className="ed-mod">{v0.mod}</b>
          </span>
          <span className="ed-live">
            <i />
            ao vivo
          </span>
        </div>
        <span className="ed-prog">
          <i />
        </span>
        <div className="ed-body">
          <div className="ed-kpis">
            {v0.k.map((k) => (
              <div className="ed-kpi" key={k[0]}>
                <small>{k[0]}</small>
                <strong>{k[1]}</strong>
                <em>{k[2] || ' '}</em>
              </div>
            ))}
          </div>
          <div className="ed-grid">
            <div className="ed-panel">
              <b className="ed-title">{v0.title}</b>
              <small className="ed-sub">{v0.sub}</small>
              <svg className="ed-line" viewBox={`0 0 ${W} ${H}`}>
                <defs>
                  <linearGradient id="edArea" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#ff7200" stopOpacity=".32" />
                    <stop offset="1" stopColor="#ff7200" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {gridYs.map((y) => (
                  <line key={y} className="ed-gl" x1={PL} x2={W - PR} y1={y} y2={y} />
                ))}
                <path className="ed-ar" d={l0.area} />
                <path className="ed-ln" d={l0.d} />
                <g className="ed-dot" transform={`translate(${l0.end[0]} ${l0.end[1]})`}>
                  <circle className="ed-ping" r="5" />
                  <circle className="ed-pt" r="4.5" />
                </g>
                {MONTHS.map((m, i) =>
                  i % 2 === 1 ? null : (
                    <text key={m} x={X(i)} y={H - 6} textAnchor="middle">
                      {m}
                    </text>
                  ),
                )}
              </svg>
            </div>
            <div className="ed-panel">
              <b className="ed-dn">{v0.dn}</b>
              <div className="ed-donut">
                <svg viewBox="0 0 90 90">
                  <circle cx="45" cy="45" r={R} className="ed-track" />
                  {s0.map((s, i) => (
                    <circle
                      key={i}
                      className="ed-seg"
                      cx="45"
                      cy="45"
                      r={R}
                      stroke={DONUT_COLORS[i]}
                      style={{ strokeDasharray: s.dash, strokeDashoffset: s.offset }}
                    />
                  ))}
                </svg>
                <ul className="ed-leg">
                  {v0.d.map(([n, v], i) => (
                    <li key={i}>
                      <i style={{ background: DONUT_COLORS[i] }} />
                      <span>{n}</span>
                      <b>{v}%</b>
                    </li>
                  ))}
                </ul>
              </div>
              <b className="ed-br">{v0.br}</b>
              <div className="ed-bars">
                {v0.b.map(([n, v]) => (
                  <div className="ed-bar" key={n}>
                    <span>{n}</span>
                    <span className="ed-t">
                      <span className="ed-f" style={{ '--v': `${v}%` } as React.CSSProperties} />
                    </span>
                    <b>{v}%</b>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="ed-toast on" aria-hidden="true">
        <span className="ed-check">
          <svg width="14" height="14" viewBox="0 0 24 24">
            <path
              d="M5 12.5l4.5 4.5L19 7.5"
              stroke="#fff"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="ed-toast-t">{v0.toast}</span>
      </div>
    </div>
  );
}
