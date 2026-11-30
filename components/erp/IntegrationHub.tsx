'use client';

import { useEffect, useRef } from 'react';
import {
  ChartColumn,
  CodeXml,
  MessagesSquare,
  PenLine,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { INTEGRACOES } from './data';
import s from './ErpPage.module.css';

const ICONS: Record<string, LucideIcon> = {
  Autentique: PenLine,
  DataValid: ShieldCheck,
  'Power BI': ChartColumn,
  Chatloc: MessagesSquare,
  'APIs Sisloc': CodeXml,
};

type Pt = [number, number];
const qb = (p0: Pt, p1: Pt, p2: Pt, t: number): Pt => {
  const u = 1 - t;
  return [
    u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
    u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
  ];
};

/**
 * Órbita 3D: o "S" do Sisloc no centro e as integrações girando numa elipse inclinada
 * (as de trás ficam menores e desfocadas), com partículas indo e voltando pelas linhas.
 * Passar o mouse numa integração desacelera a órbita até parar e destaca a conexão.
 */
export function IntegrationHub() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chipRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    const cv = canvasRef.current;
    const ctx = cv?.getContext('2d');
    if (!root || !cv || !ctx) return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const chips = chipRefs.current.map((el) => ({
      el,
      p: Math.random(),
      back: Math.random(),
      x: 0,
      y: 0,
      depth: 0,
    }));
    const n = chips.length;
    let w = 0;
    let h = 0;
    let rot = -Math.PI / 2 + Math.PI / n;
    let speed = 1;
    let target = 1;
    let hover = -1;
    let focus = 0;
    let lastSwap = 0;
    let raf = 0;
    let visible = false;

    const fit = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const setFocus = (i: number) => {
      focus = i;
      chips.forEach((c, j) => c.el?.classList.toggle(s.orbitChipOn, j === i));
    };

    const draw = (now: number, animate: boolean) => {
      if (animate) {
        speed += (target - speed) * 0.06;
        rot += 0.0026 * speed;
      }
      const cx = w / 2;
      const cy = h * 0.48;
      const rx = Math.min(w * 0.4, 430);
      const ry = rx * 0.32;
      ctx.clearRect(0, 0, w, h);

      // anéis pontilhados
      ctx.save();
      ctx.setLineDash([2, 7]);
      ctx.lineWidth = 1.2;
      for (const [k, a] of [
        [1, 0.5],
        [0.66, 0.35],
        [1.24, 0.22],
      ]) {
        ctx.strokeStyle = `rgba(255,114,0,${a * 0.5})`;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx * k, ry * k, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      chips.forEach((c, i) => {
        const a = rot + (i / n) * Math.PI * 2;
        c.x = cx + rx * Math.cos(a);
        c.y = cy + ry * Math.sin(a);
        c.depth = (Math.sin(a) + 1) / 2;
      });

      // linhas e partículas, de trás para frente
      [...chips]
        .sort((a, b) => a.depth - b.depth)
        .forEach((c) => {
          const on = chips.indexOf(c) === focus;
          // começa na borda do "S", para a linha não aparecer pelas frestas do símbolo
          const ang = Math.atan2(c.y - cy, c.x - cx);
          const p0: Pt = [cx + Math.cos(ang) * 62, cy + Math.sin(ang) * 66];
          const p2: Pt = [c.x, c.y];
          const p1: Pt = [(p0[0] + c.x) / 2, Math.min(p0[1], c.y) - 60];

          const al = (0.18 + c.depth * 0.35) * (on ? 2 : 1);
          const g = ctx.createLinearGradient(p0[0], p0[1], c.x, c.y);
          g.addColorStop(0, `rgba(255,114,0,${al})`);
          g.addColorStop(1, `rgba(255,114,0,${al * 0.3})`);
          ctx.strokeStyle = g;
          ctx.lineWidth = on ? 2 : 1.2;
          ctx.beginPath();
          ctx.moveTo(...p0);
          ctx.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]);
          ctx.stroke();
          if (!animate) return;

          // ida: cometa com rastro
          c.p = (c.p + 0.006 * (on ? 1.6 : 1)) % 1;
          for (let k = 0; k < 14; k++) {
            const t = c.p - k * 0.012;
            if (t < 0) break;
            const [x, y] = qb(p0, p1, p2, t);
            ctx.fillStyle = `rgba(255,${120 + k * 6},${k * 8},${(1 - k / 14) * (0.5 + c.depth * 0.5)})`;
            ctx.beginPath();
            ctx.arc(x, y, (on ? 3.4 : 2.6) * (1 - k / 18), 0, 7);
            ctx.fill();
          }
          // volta: ponto de resposta
          c.back = (c.back + 0.0045) % 1;
          const [bx, by] = qb(p0, p1, p2, 1 - c.back);
          ctx.fillStyle = `rgba(255,170,90,${0.35 + c.depth * 0.4})`;
          ctx.beginPath();
          ctx.arc(bx, by, 2, 0, 7);
          ctx.fill();
        });

      chips.forEach((c) => {
        if (!c.el) return;
        const sc = 0.74 + c.depth * 0.34;
        c.el.style.transform = `translate(${c.x}px, ${c.y}px) translate(-50%, -50%) scale(${sc})`;
        c.el.style.opacity = (0.42 + c.depth * 0.58).toFixed(3);
        c.el.style.filter = `blur(${((1 - c.depth) * 1.6).toFixed(2)}px)`;
        c.el.style.zIndex = c.depth > 0.5 ? '30' : '10';
      });

      if (animate && hover < 0 && now - lastSwap > 3600) {
        lastSwap = now;
        setFocus((focus + 1) % n);
      }
    };

    const loop = (now: number) => {
      draw(now, true);
      raf = requestAnimationFrame(loop);
    };
    const play = () => {
      if (reduced || raf || !visible) return;
      lastSwap = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const pause = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const enter = (i: number) => () => {
      hover = i;
      target = 0;
      setFocus(i);
      if (reduced) draw(0, false);
    };
    const leave = () => {
      hover = -1;
      target = 1;
    };
    const offs = chips.map((c, i) => {
      const onEnter = enter(i);
      c.el?.addEventListener('mouseenter', onEnter);
      c.el?.addEventListener('mouseleave', leave);
      return () => {
        c.el?.removeEventListener('mouseenter', onEnter);
        c.el?.removeEventListener('mouseleave', leave);
      };
    });

    fit();
    setFocus(0);
    draw(0, false);

    const ro = new ResizeObserver(() => {
      fit();
      draw(performance.now(), false);
    });
    ro.observe(root);

    // só anima quando a seção está na tela
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) play();
      else pause();
    });
    io.observe(root);

    return () => {
      pause();
      ro.disconnect();
      io.disconnect();
      offs.forEach((off) => off());
    };
  }, []);

  return (
    <div ref={rootRef} className={`${s.hub} rv pre`} aria-hidden>
      <canvas ref={canvasRef} className={s.orbitCanvas} />

      <span className={s.orbitCore}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logos/sisloc-simbolo.svg" width={96} height={115} alt="" aria-hidden="true" />
      </span>

      {INTEGRACOES.map((it, i) => {
        const Icon = ICONS[it.parceiro] ?? CodeXml;
        return (
          <span
            key={it.parceiro}
            ref={(el) => {
              chipRefs.current[i] = el;
            }}
            className={s.orbitChip}
          >
            <span className={s.orbitIcon}>
              <Icon size={18} strokeWidth={2} />
            </span>
            {it.parceiro}
          </span>
        );
      })}
    </div>
  );
}
