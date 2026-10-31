import { brazilOutline, stateCapitals } from '@/content/brazil';

// Projeção simples de longitude/latitude para o viewBox. O contorno é simplificado.
const project = ([lon, lat]: readonly [number, number]) =>
  [((lon + 75) * 10).toFixed(1), ((6 - lat) * 10).toFixed(1)].join(',');

export function BrazilMap() {
  return (
    <svg
      viewBox="0 0 420 410"
      role="img"
      aria-label="Mapa do Brasil com um marcador em cada estado, mostrando a presença da Sisloc em todo o país"
      className="mx-auto w-full max-w-md"
    >
      <polygon
        points={brazilOutline.map(project).join(' ')}
        fill="var(--color-brand-50)"
        stroke="var(--color-brand-300)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {stateCapitals.map((point) => {
        const [x, y] = project(point).split(',');
        return (
          <circle
            key={point.join()}
            cx={x}
            cy={y}
            r="5"
            fill="var(--color-brand-500)"
            stroke="#fff"
            strokeWidth="1.5"
          />
        );
      })}
    </svg>
  );
}
