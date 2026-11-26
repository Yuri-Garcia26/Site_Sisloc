import type { CSSProperties } from 'react';
import s from './Solucoes.module.css';

/**
 * Gráficos "ao vivo" por cima da imagem do Gestão à Vista (dashboard-bi-gestao-a-vista-multiplataforma-sisloc,
 * 609x377): blocos brancos saem de cima dos gráficos de linha e de barras (que se desenham da esquerda para a
 * direita) e anéis brancos se desenrolam dos gráficos de rosca (que se preenchem em volta). Tudo em loop,
 * em sequência entre notebook, tablet e celular. Coordenadas em pixels da imagem.
 */
const WIPES: [x: number, y: number, w: number, h: number, d: number][] = [
  [72, 166, 266, 60, 0.2], // notebook · linhas
  [369, 89, 144, 36, 1.1], // tablet · linhas
  [369, 188, 61, 29, 2.4], // tablet · barras
  [479, 191, 66, 20, 1.6], // celular · linhas
];

// Anéis brancos medidos sobre a imagem (centro, raio do meio do anel, espessura com folga).
// half = meia rosca do notebook: o anel cobre só a metade de cima e se desenrola da esquerda para a direita.
// clip = recorte para o anel não pintar a borda do notebook ou a moldura do celular.
type Ring = {
  cx: number;
  cy: number;
  r: number;
  w: number;
  d: number;
  half?: boolean;
  clip?: string;
};
const RINGS: Ring[] = [
  { cx: 127, cy: 269, r: 19, w: 15, d: 0.9, half: true, clip: 'gav-tela-notebook' },
  { cx: 264, cy: 271, r: 20.7, w: 16, d: 1.3, half: true, clip: 'gav-tela-notebook' },
  { cx: 385.5, cy: 156, r: 11.5, w: 12, d: 1.8 },
  { cx: 470, cy: 156.5, r: 12, w: 10.5, d: 2.1, clip: 'gav-sem-celular' },
  { cx: 506, cy: 243, r: 10.5, w: 12, d: 2.6 },
  { cx: 505.5, cy: 290, r: 10.5, w: 12, d: 3 },
];

const delay = (d: number) => ({ '--d': `${d}s` }) as CSSProperties;

export function GavCharts() {
  return (
    <svg className={s.gav} viewBox="0 0 609 377" aria-hidden>
      <defs>
        {/* as meias roscas do notebook terminam na borda de baixo da tela */}
        <clipPath id="gav-tela-notebook">
          <rect x="60" y="230" width="300" height="34" />
        </clipPath>
        {/* a rosca da direita do tablet fica atrás da moldura do celular */}
        <clipPath id="gav-sem-celular">
          <path d="M440 130H520V161H481L476 166V185H440Z" />
        </clipPath>
      </defs>
      {WIPES.map(([x, y, w, h, d]) => (
        <rect
          key={`${x}-${y}`}
          className={s.gavWipe}
          x={x}
          y={y}
          width={w}
          height={h}
          style={delay(d)}
        />
      ))}
      {RINGS.map(({ cx, cy, r, w, d, half, clip }) => (
        <g key={`${cx}-${cy}`} clipPath={clip ? `url(#${clip})` : undefined}>
          <circle
            className={s.gavRing}
            cx={cx}
            cy={cy}
            r={r}
            strokeWidth={w}
            pathLength={half ? 200 : 100}
            transform={`rotate(${half ? 180 : -90} ${cx} ${cy})`}
            style={delay(d)}
          />
        </g>
      ))}
    </svg>
  );
}
