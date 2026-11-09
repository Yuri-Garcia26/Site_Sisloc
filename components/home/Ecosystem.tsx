import Image from 'next/image';

// Ecossistema: núcleo ERP no centro, módulos e soluções em volta, com "dados fluindo" pelas linhas.
// No celular vira duas listas de chips. O destaque que passa de nó em nó é feito em HomeEffects.
const INNER = [
  'Gestão de ativos imobilizados',
  'Gestão de faturamento',
  'Gestão de suprimentos',
  'Gestão financeira',
  'Movimentação contábil',
];
const OUTER = ['Força de Vendas', 'Gestão Estratégica', 'Sisloc Services', 'ISA · IA'];

type Node = { label: string; x: number; y: number; d: string; prod: boolean; delay: number };

function buildNodes(): Node[] {
  const nodes: Node[] = [];
  const add = (label: string, ang: number, rad: number, prod: boolean, k: number) => {
    const x = 300 + Math.cos(ang) * rad,
      y = 300 + Math.sin(ang) * rad;
    const mx = (300 + x) / 2 + (y - 300) * 0.18,
      my = (300 + y) / 2 - (x - 300) * 0.18;
    nodes.push({
      label,
      x,
      y,
      prod,
      delay: -((k * 0.37) % 2),
      d: `M300 300 Q${mx.toFixed(1)} ${my.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`,
    });
  };
  INNER.forEach((l, i) => add(l, -Math.PI / 2 + (i * 2 * Math.PI) / 5, 172, false, i));
  OUTER.forEach((l, i) => add(l, -Math.PI / 4 + (i * Math.PI) / 2, 285, true, i + 5));
  return nodes;
}

export default function Ecosystem() {
  const nodes = buildNodes();
  return (
    <section className="dark slant grid-bg" aria-labelledby="eco-title">
      <div className="wrap eco">
        <div className="rv">
          <span className="eyebrow" data-scramble>
            Ecossistema Sisloc
          </span>
          <h2 id="eco-title">
            A solução <em>mais completa</em> para a gestão da sua locadora
          </h2>
          <p className="lead">
            A Sisloc possui o <strong>ecossistema mais completo para gestão de locadoras</strong> de
            bens móveis do Brasil. São diversas soluções, que vão muito além do ERP, desenvolvidas
            especialmente para suprir as necessidades do seu negócio.
          </p>
          <p className="lead">
            Atendemos locadoras de todos os portes e grupos de equipamentos, de Norte a Sul do
            Brasil. Nossos diferentes produtos possuem planos que são projetados para se ajustar a{' '}
            <strong>cada perfil de locadora</strong>, evoluindo junto com a sua empresa.
          </p>
          <div className="eco-list" style={{ marginTop: 28 }}>
            <span className="label">Dentro do ERP</span>
            <div className="group">
              {INNER.map((l) => (
                <span className="node" key={l}>
                  <i />
                  {l}
                </span>
              ))}
            </div>
            <span className="label">Soluções integradas</span>
            <div className="group">
              {OUTER.map((l) => (
                <span className="node prod" key={l}>
                  <i />
                  {l}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div
          className="hub rv"
          id="hub"
          aria-hidden="true"
          style={{ '--d': '.15s' } as React.CSSProperties}
        >
          <svg className="links" viewBox="0 0 600 600">
            <defs>
              <linearGradient id="flowGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ffc27a" />
                <stop offset="1" stopColor="#ff7200" />
              </linearGradient>
            </defs>
            {nodes.map((n) => (
              <g key={n.label}>
                <path className="base" d={n.d} />
                <path className="flow" d={n.d} style={{ animationDelay: `${n.delay}s` }} />
              </g>
            ))}
          </svg>
          <div className="ring r1" />
          <div className="ring r2" />
          <div className="core">
            <div>
              <small>NÚCLEO</small>
              <Image src="/logos/sisloc-branco.svg" alt="Sisloc" width={90} height={26} />
              ERP
            </div>
          </div>
          {nodes.map((n) => (
            <span
              key={n.label}
              className={`node hub-node${n.prod ? ' prod' : ''}`}
              style={{ left: `${n.x / 6}%`, top: `${n.y / 6}%` }}
            >
              <i />
              {n.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
