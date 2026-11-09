'use client';

// Gestão à Vista: abas com gráfico de linha, rosca e barras animados.
// DADOS ILUSTRATIVOS — não são números reais da Sisloc.
// O desenho é imperativo (SVG) para manter a animação fluida entre as abas.
import { useEffect, useRef } from 'react';
import { whenIdle } from '@/lib/when-idle';

type Key = 'loc' | 'man' | 'car' | 'fat';
type Dataset = {
  title: string;
  sub: string;
  fmt: (v: number) => string;
  s: number[];
  k: [string, string, string][];
  dn: string;
  d: [string, number][];
  br: string;
  b: [string, number][];
};

const M = ['Nov', 'Dez', 'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out'];
const DATA: Record<Key, Dataset> = {
  loc: {
    title: 'Taxa de ocupação da frota',
    sub: '% de equipamentos locados · últimos 12 meses',
    fmt: (v) => Math.round(v) + '%',
    s: [71, 73, 72, 76, 78, 77, 80, 82, 81, 84, 86, 87],
    k: [
      ['Ocupação', '87%', '▲ 4,2 p.p.'],
      ['Contratos ativos', '1.248', '▲ 6%'],
      ['Rental rate', '4,8% a.m.', '▲ 0,3'],
    ],
    dn: 'Frota por status',
    d: [
      ['Locado', 62],
      ['Disponível', 23],
      ['Manutenção', 11],
      ['Reservado', 4],
    ],
    br: 'Ocupação por filial',
    b: [
      ['Belo Horizonte', 91],
      ['São Paulo', 86],
      ['Curitiba', 82],
      ['Goiânia', 77],
    ],
  },
  man: {
    title: 'Ordens de manutenção concluídas',
    sub: 'O.M. por mês · últimos 12 meses',
    fmt: (v) => Math.round(v) + ' O.M.',
    s: [38, 42, 40, 47, 45, 51, 49, 55, 53, 58, 60, 62],
    k: [
      ['Concluídas no mês', '62', '▲ 3%'],
      ['Tempo médio', '6,2 h', '▼ 0,8 h'],
      ['Em aberto', '9', ''],
    ],
    dn: 'O.M. por tipo',
    d: [
      ['Preventiva', 58],
      ['Corretiva', 22],
      ['Em campo', 12],
      ['Aguardando peça', 8],
    ],
    br: 'Preventivas no prazo',
    b: [
      ['Linha amarela', 94],
      ['Plataformas', 89],
      ['Geradores', 85],
      ['Andaimes', 80],
    ],
  },
  car: {
    title: 'Inadimplência',
    sub: '% do contas a receber vencido · últimos 12 meses',
    fmt: (v) => v.toFixed(1).replace('.', ',') + '%',
    s: [6.8, 6.5, 6.9, 6.1, 5.8, 5.6, 5.9, 5.2, 4.9, 4.7, 4.4, 4.1],
    k: [
      ['A receber', 'R$ 3,2 mi', ''],
      ['Inadimplência', '4,1%', '▼ 2,7 p.p.'],
      ['Prazo médio', '32 dias', '▼ 4'],
    ],
    dn: 'Carteira por vencimento',
    d: [
      ['A vencer', 71],
      ['Até 30 dias', 18],
      ['31 a 60 dias', 7],
      ['Mais de 60', 4],
    ],
    br: 'Recebido no prazo',
    b: [
      ['Construtoras', 93],
      ['Indústria', 90],
      ['Eventos', 84],
      ['Pessoa física', 76],
    ],
  },
  fat: {
    title: 'Faturamento',
    sub: 'R$ mil por mês · últimos 12 meses',
    fmt: (v) => 'R$ ' + Math.round(v).toLocaleString('pt-BR') + ' mil',
    s: [820, 860, 845, 910, 955, 940, 1010, 1060, 1040, 1110, 1180, 1240],
    k: [
      ['Faturado no mês', 'R$ 1,24 mi', '▲ 5%'],
      ['Ticket médio', 'R$ 2.380', '▲ 3%'],
      ['Em 12 meses', '+51%', ''],
    ],
    dn: 'Receita por origem',
    d: [
      ['Locação', 68],
      ['Vendas', 14],
      ['Serviços', 11],
      ['Transporte', 7],
    ],
    br: 'Meta do mês por filial',
    b: [
      ['Belo Horizonte', 104],
      ['São Paulo', 97],
      ['Curitiba', 92],
      ['Goiânia', 88],
    ],
  },
};
const TABS: [Key, string][] = [
  ['loc', 'Locação'],
  ['man', 'Manutenção'],
  ['car', 'CAR'],
  ['fat', 'Faturamento'],
];
const COLORS = ['#ff7200', '#ffc27a', '#322b2a', '#c9ced8'];
const W = 640,
  H = 270,
  PL = 44,
  PR = 14,
  PT = 16,
  PB = 30;
type Range = { lo: number; hi: number; ticks: number[] };

function niceRange(arr: number[]): Range {
  const mn = Math.min(...arr),
    mx = Math.max(...arr),
    pad = (mx - mn) * 0.25 || 1;
  let lo = mn - pad,
    hi = mx + pad,
    step = Math.pow(10, Math.floor(Math.log10((hi - lo) / 4)));
  for (const m of [1, 2, 2.5, 5, 10])
    if ((hi - lo) / (step * m) <= 5) {
      step *= m;
      break;
    }
  lo = Math.floor(lo / step) * step;
  hi = Math.ceil(hi / step) * step;
  const ticks: number[] = [];
  for (let v = lo; v <= hi + 1e-9; v += step) ticks.push(+v.toFixed(6));
  return { lo, hi, ticks };
}
const X = (i: number) => PL + (i * (W - PL - PR)) / 11;
const Y = (v: number, r: Range) => PT + (1 - (v - r.lo) / (r.hi - r.lo)) * (H - PT - PB);
function smooth(pts: number[][]) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i],
      p1 = pts[i],
      p2 = pts[i + 1],
      p3 = pts[i + 2] || p2;
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

export default function GestaoCharts() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(
    () =>
      whenIdle(() => {
        const el = root.current!;
        const $ = <T extends Element>(s: string) => el.querySelector(s) as T;
        const NS = 'http://www.w3.org/2000/svg';
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const gGrid = $<SVGGElement>('.lc-grid'),
          gPts = $<SVGGElement>('.lc-pts'),
          gX = $<SVGGElement>('.lc-x');
        const line = $<SVGPathElement>('.ln'),
          area = $<SVGPathElement>('.ar'),
          svg = $<SVGSVGElement>('svg.line-chart');
        const tip = $<HTMLDivElement>('.tip'),
          donut = $<SVGSVGElement>('.donut'),
          legend = $<HTMLUListElement>('.legend'),
          bars = $<HTMLDivElement>('.bars');
        let cur = DATA.loc.s.slice(),
          curKey: Key = 'loc',
          anim = 0,
          range = niceRange(DATA.loc.s);

        gX.innerHTML = M.map(
          (m, i) => `<text x="${X(i)}" y="${H - 8}" text-anchor="middle">${m}</text>`,
        ).join('');

        const renderLine = (vals: number[], r: Range) => {
          // Linhas sempre dentro da área do gráfico; os rótulos acompanham a escala durante a transição.
          const n = r.ticks.length,
            ticks: number[] = [];
          for (let k = 0; k < n; k++) ticks.push(r.lo + (k * (r.hi - r.lo)) / (n - 1));
          gGrid.innerHTML = ticks
            .map((t) => {
              const y = Y(t, r).toFixed(1);
              const label =
                curKey === 'car'
                  ? t.toFixed(1).replace('.', ',')
                  : Math.round(t).toLocaleString('pt-BR');
              return `<line class="gl" x1="${PL}" x2="${W - PR}" y1="${y}" y2="${y}"/><text x="${PL - 8}" y="${+y + 4}" text-anchor="end">${label}</text>`;
            })
            .join('');
          const pts = vals.map((v, i) => [X(i), Y(v, r)]);
          const d = smooth(pts);
          line.setAttribute('d', d);
          area.setAttribute('d', `${d} L${X(11)} ${H - PB} L${X(0)} ${H - PB} Z`);
          gPts.innerHTML = `<circle class="pt" r="5" cx="${pts[11][0]}" cy="${pts[11][1]}"/>`;
        };

        const setPanel = (key: Key) => {
          const D = DATA[key];
          curKey = key;
          $('.lc-title').textContent = D.title;
          $('.lc-sub').textContent = D.sub;
          $('.dn-title').textContent = D.dn;
          $('.br-title').textContent = D.br;
          $('.dkpis').innerHTML = D.k
            .map(
              (k) =>
                `<div class="dk"><small>${k[0]}</small><strong>${k[1]}</strong><em>${k[2] || '&nbsp;'}</em></div>`,
            )
            .join('');
          const C = 2 * Math.PI * 46;
          let off = 0;
          const segs = donut.querySelectorAll<SVGCircleElement>('circle.seg');
          D.d.forEach((s, i) => {
            let c = segs[i];
            if (!c) {
              c = document.createElementNS(NS, 'circle');
              c.setAttribute('cx', '60');
              c.setAttribute('cy', '60');
              c.setAttribute('r', '46');
              c.setAttribute('class', 'seg');
              c.setAttribute('stroke', COLORS[i]);
              c.style.strokeDasharray = `0 ${C}`;
              donut.appendChild(c);
            }
            const len = (C * s[1]) / 100,
              o = off;
            off += len;
            requestAnimationFrame(() => {
              c.style.strokeDasharray = `${Math.max(0, len - 2).toFixed(1)} ${C.toFixed(1)}`;
              c.style.strokeDashoffset = (-o).toFixed(1);
            });
          });
          legend.innerHTML = D.d
            .map((s, i) => `<li><i style="background:${COLORS[i]}"></i>${s[0]}<b>${s[1]}%</b></li>`)
            .join('');
          if (!bars.children.length)
            bars.innerHTML = D.b
              .map(
                () =>
                  `<div class="bar"><span></span><div class="t"><div class="f" style="--v:0%"></div></div><b></b></div>`,
              )
              .join('');
          D.b.forEach((b, i) => {
            const row = bars.children[i] as HTMLElement;
            row.children[0].textContent = b[0];
            row.children[2].textContent = b[1] + '%';
            const f = row.querySelector('.f') as HTMLElement;
            requestAnimationFrame(() => f.style.setProperty('--v', Math.min(100, b[1]) + '%'));
          });
          const from = cur.slice(),
            to = D.s,
            // Parte da escala em uso agora: com a aba anterior ainda animando, ela não é a final.
            r0 = range,
            r1 = niceRange(to),
            t0 = performance.now(),
            dur = reduced ? 1 : 750;
          cancelAnimationFrame(anim);
          const step = (now: number) => {
            const p = Math.min(1, (now - t0) / dur),
              e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
            cur = from.map((v, i) => v + (to[i] - v) * e);
            const r =
              p < 1
                ? {
                    lo: r0.lo + (r1.lo - r0.lo) * e,
                    hi: r0.hi + (r1.hi - r0.hi) * e,
                    ticks: r1.ticks,
                  }
                : r1;
            renderLine(cur, r);
            range = r;
            if (p < 1) anim = requestAnimationFrame(step);
          };
          anim = requestAnimationFrame(step);
          $('.dash').setAttribute('aria-labelledby', `tab-${key}`);
        };

        const tabs = Array.from(el.querySelectorAll<HTMLButtonElement>('.tab'));
        const ind = $<HTMLSpanElement>('.tab-ind');
        const moveInd = (t: HTMLElement) => {
          ind.style.left = t.offsetLeft + 'px';
          ind.style.width = t.offsetWidth + 'px';
        };
        const select = (t: HTMLButtonElement) => {
          tabs.forEach((x) => {
            x.setAttribute('aria-selected', 'false');
            x.tabIndex = -1;
          });
          t.setAttribute('aria-selected', 'true');
          t.tabIndex = 0;
          moveInd(t);
          setPanel(t.dataset.k as Key);
        };
        const handlers = tabs.map((t, i) => {
          const click = () => select(t);
          const key = (e: KeyboardEvent) => {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
            const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
            n.focus();
            select(n);
          };
          t.addEventListener('click', click);
          t.addEventListener('keydown', key);
          return () => {
            t.removeEventListener('click', click);
            t.removeEventListener('keydown', key);
          };
        });
        const onResize = () =>
          moveInd(el.querySelector('.tab[aria-selected="true"]') as HTMLElement);
        window.addEventListener('resize', onResize);
        document.fonts?.ready.then(onResize);
        moveInd(tabs[0]);
        setPanel('loc');

        const wrap = $<HTMLDivElement>('.chart-wrap');
        const onMove = (e: MouseEvent) => {
          const r = svg.getBoundingClientRect(),
            sx = ((e.clientX - r.left) / r.width) * W;
          const i = Math.max(0, Math.min(11, Math.round((sx - PL) / ((W - PL - PR) / 11))));
          const x = X(i),
            y = Y(cur[i], range);
          gPts.innerHTML = `<line x1="${x}" x2="${x}" y1="${PT}" y2="${H - PB}" stroke="#e0ddd8" stroke-dasharray="3 4"/><circle class="pt" r="5" cx="${x}" cy="${y}"/>`;
          tip.style.left = (x / W) * r.width + 'px';
          tip.style.top = (y / H) * r.height + 'px';
          tip.textContent = `${M[i]} · ${DATA[curKey].fmt(cur[i])}`;
          tip.style.opacity = '1';
        };
        const onLeave = () => {
          tip.style.opacity = '0';
          renderLine(cur, range);
        };
        svg.addEventListener('mousemove', onMove);
        svg.addEventListener('mouseleave', onLeave);
        void wrap;

        return () => {
          cancelAnimationFrame(anim);
          handlers.forEach((h) => h());
          window.removeEventListener('resize', onResize);
          svg.removeEventListener('mousemove', onMove);
          svg.removeEventListener('mouseleave', onLeave);
        };
      }),
    [],
  );

  return (
    <section className="sec charts-sec" id="graficos" aria-labelledby="gr-title">
      <div className="wrap" ref={root}>
        <div className="charts-head">
          <div className="rv">
            <span className="eyebrow" data-scramble>
              Gestão à Vista
            </span>
            <h2 id="gr-title">
              São mais de <em>100 gráficos</em> para facilitar a sua análise
            </h2>
            <p className="lead">
              O BI e os resultados da sua locadora na palma da mão: indicadores estratégicos de
              maneira prática, rápida e confiável.
            </p>
          </div>
          <div className="tabs rv" role="tablist" aria-label="Indicadores">
            <span className="tab-ind" aria-hidden="true" />
            {TABS.map(([k, label], i) => (
              <button
                key={k}
                className="tab"
                role="tab"
                type="button"
                id={`tab-${k}`}
                data-k={k}
                aria-selected={i === 0}
                tabIndex={i === 0 ? 0 : -1}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="dash rv" role="tabpanel" aria-labelledby="tab-loc">
          <div className="dcard">
            <div className="dkpis" />
            <h3 className="lc-title" id="lcTitle">
              Taxa de ocupação da frota
            </h3>
            <span className="sub lc-sub">% de equipamentos locados · últimos 12 meses</span>
            <div className="chart-wrap">
              <svg
                className="line-chart"
                id="lineChart"
                viewBox="0 0 640 270"
                role="img"
                aria-labelledby="lcTitle"
              >
                <defs>
                  <linearGradient id="areaGrad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#ff7200" stopOpacity=".25" />
                    <stop offset="1" stopColor="#ff7200" stopOpacity="0" />
                  </linearGradient>
                  <clipPath id="lcClip">
                    <rect x="44" y="16" width="582" height="224" />
                  </clipPath>
                </defs>
                <g className="lc-grid" />
                <path className="ar" clipPath="url(#lcClip)" />
                <path className="ln" clipPath="url(#lcClip)" />
                <g className="lc-pts" />
                <g className="lc-x" />
              </svg>
              <div className="tip" id="tip" />
            </div>
          </div>
          <div className="dcard">
            <h3 className="dn-title">Frota por status</h3>
            <span className="sub">Distribuição atual</span>
            <div className="donut-box">
              <svg className="donut" id="donut" viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="46" stroke="#f1efec" />
              </svg>
              <ul className="legend" />
            </div>
            <h3 className="br-title" style={{ marginTop: 22 }}>
              Ocupação por filial
            </h3>
            <div className="bars" />
          </div>
        </div>
        <div className="charts-note">
          <span className="tag-illus">Dados ilustrativos</span>
          <a className="btn btn-ghost" href="/solucoes/gestao-estrategica/">
            Quero saber mais sobre o Gestão à Vista{' '}
            <span className="arr" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
