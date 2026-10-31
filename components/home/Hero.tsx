// Hero da Home. Configuração aprovada: Âmbar suave · feixes de luz · velocidade 3×.
// O <h1> é o único da página e o elemento LCP.
import HeroGradient from './HeroGradient';
import HeroPanel from './HeroPanel';

const WORDS_1 = ['Software', '#1', 'de'];
const WORDS_2 = ['Gestão', 'para', 'Locadoras'];

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <HeroGradient speed={3} />
        <div className="beams">
          <span className="beam" />
          <span className="beam" />
          <span className="beam" />
        </div>
      </div>
      <div className="wrap hero-body">
        <div>
          <span className="eyebrow" data-scramble="hero">
            Sisloc ERP
          </span>
          <h1 id="hero-title">
            {WORDS_1.map((w, i) => (
              <span key={w}>
                <span className="w" style={{ animationDelay: `${i * 0.07}s` }}>
                  {w}
                </span>{' '}
              </span>
            ))}
            <em>
              {WORDS_2.map((w, i) => (
                <span key={w}>
                  <span className="w" style={{ animationDelay: `${(i + 3) * 0.07}s` }}>
                    {w}
                  </span>
                  {i < WORDS_2.length - 1 ? ' ' : ''}
                </span>
              ))}
            </em>
          </h1>
          <p className="lead">
            Sisloc é o sistema mais completo para gestão de locadoras de bens móveis e equipamentos
            do Brasil, <strong>agora impulsionado pela ISA</strong>, a 1ª Inteligência Artificial do
            setor.
          </p>
          <div className="ctas">
            <a className="btn btn-primary mag" href="#contato">
              Solicite uma apresentação
            </a>
            <a className="btn btn-ghost" href="#solucoes">
              Conheça as soluções{' '}
              <span className="arr" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>
        <HeroPanel />
      </div>
    </section>
  );
}
