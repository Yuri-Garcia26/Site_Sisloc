// Mapa do Brasil em pontos (contorno real, Natural Earth) com a sede em BH e arcos para as 26
// outras capitais e o DF: um selo por estado.
// Renderizado no servidor; a animação dos arcos é feita em HomeEffects.
import BR from '@/content/brazil.json';

type BrazilData = { dots: number[][]; cities: Record<string, number[]> };
const data = BR as BrazilData;

function seeded() {
  let seed = 7;
  return () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

// Selos do símbolo oficial: na sede e nas capitais, onde surgem quando o arco chega (HomeEffects).
const HQ_LOGO_SIZE = 24;
const CITY_LOGO_SIZE = 11;

function MapLogo({
  x,
  y,
  size,
  className,
}: {
  x: number;
  y: number;
  size: number;
  className: string;
}) {
  return (
    <image
      className={className}
      href="/logos/sisloc-selo.png"
      x={x - size / 2}
      y={y - size / 2}
      width={size}
      height={size}
    />
  );
}

export default function BrazilMap() {
  const rnd = seeded();
  const hq = data.cities['Belo Horizonte'];
  const cities = Object.entries(data.cities);

  // Um traço único para os pontos parados: 973 elementos pesavam no HTML e no layout da Home.
  let staticDots = '';
  const hotDots: { x: number; y: number; delay: string }[] = [];
  for (const [x, y] of data.dots) {
    if (rnd() < 0.09) hotDots.push({ x, y, delay: `${(rnd() * 3).toFixed(2)}s` });
    else staticDots += `M${x} ${y}h0`;
  }

  return (
    <section className="dark slant grid-bg" id="mapa" aria-labelledby="map-title">
      <div className="wrap map-grid">
        <div className="rv">
          <span className="eyebrow" data-scramble>
            Presença nacional
          </span>
          <h2 id="map-title">
            Estamos presentes em <em>todo o Brasil</em>
          </h2>
          <p className="lead">
            São mais de 1.600 empresas, em mais de 420 cidades e em todos os estados do Brasil.
          </p>
          <div className="map-stats">
            <div>
              <strong>
                <span className="cnt" data-to="1600">
                  1600
                </span>
                +
              </strong>
              <span>empresas clientes</span>
            </div>
            <div>
              <strong>
                <span className="cnt" data-to="420">
                  420
                </span>
                +
              </strong>
              <span>cidades atendidas</span>
            </div>
            <div>
              <strong>
                <span className="cnt" data-to="27">
                  27
                </span>
              </strong>
              <span>estados e DF</span>
            </div>
          </div>
          <a className="btn btn-primary mag" href="#contato">
            Solicite uma apresentação
          </a>
        </div>
        <div className="rv" style={{ '--d': '.15s' } as React.CSSProperties}>
          <svg
            id="brazil"
            viewBox="-10 -10 414 414"
            role="img"
            aria-label="Mapa do Brasil com cidades atendidas pela Sisloc e a sede em Belo Horizonte"
          >
            <defs>
              <linearGradient id="arcGrad" x1="0" x2="1">
                <stop offset="0" stopColor="#fff" stopOpacity=".9" />
                <stop offset="1" stopColor="#ff7200" stopOpacity=".9" />
              </linearGradient>
            </defs>
            <g>
              <path className="d-base" d={staticDots} />
              {hotDots.map((dot) => (
                <circle
                  key={`${dot.x}-${dot.y}`}
                  className="d hot"
                  cx={dot.x}
                  cy={dot.y}
                  r={2.1}
                  style={{ animationDelay: dot.delay }}
                />
              ))}
            </g>
            <g className="arcs">
              {cities
                .filter(([n]) => n !== 'Belo Horizonte')
                .map(([name, c]) => {
                  const mx = (hq[0] + c[0]) / 2,
                    my = Math.min(hq[1], c[1]) - Math.hypot(c[0] - hq[0], c[1] - hq[1]) * 0.28;
                  return (
                    <path
                      key={name}
                      className="arc"
                      d={`M${hq[0]} ${hq[1]} Q${mx} ${my} ${c[0]} ${c[1]}`}
                    />
                  );
                })}
            </g>
            <g>
              {cities.map(([name, c], i) => {
                const isHQ = name === 'Belo Horizonte';
                return (
                  <g key={name}>
                    <circle
                      className="ring2"
                      cx={c[0]}
                      cy={c[1]}
                      r={isHQ ? 9 : 3}
                      style={{ animationDelay: `${((i * 0.17) % 2.6).toFixed(2)}s` }}
                    />
                    {isHQ ? (
                      <MapLogo x={c[0]} y={c[1]} size={HQ_LOGO_SIZE} className="hq-logo" />
                    ) : (
                      <>
                        <circle className="city" cx={c[0]} cy={c[1]} r={2.6} />
                        <MapLogo x={c[0]} y={c[1]} size={CITY_LOGO_SIZE} className="city-logo" />
                      </>
                    )}
                  </g>
                );
              })}
              {/* Abaixo e à esquerda da sede, com fundo, para não ficar sobre os selos das capitais. */}
              <rect
                className="hq-tag"
                x={hq[0] - 138}
                y={hq[1] + 11}
                width={124}
                height={14}
                rx={7}
              />
              <text x={hq[0] - 76} y={hq[1] + 21} textAnchor="middle">
                BELO HORIZONTE · SEDE
              </text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
