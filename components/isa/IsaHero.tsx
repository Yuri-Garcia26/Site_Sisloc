// Hero da página da ISA (grafite, "holográfico"), agora com as 3 ISAs alternando.
// O <h1> é o único da página e o elemento LCP.
import NeuralCanvas from './NeuralCanvas';
import PersonaProvider from './PersonaContext';
import IsaStage from './IsaStage';
import WhatsAppBox from './WhatsAppBox';

const W1 = ['A', 'IA', 'para', 'quem', 'vive'];
const W2 = ['a', 'rotina'];
const W3 = ['de', 'uma', 'locadora'];

export default function IsaHero() {
  let k = 0;
  const word = (w: string) => (
    <span key={`${w}-${k}`}>
      <span className="w" style={{ animationDelay: `${(k++ * 0.06).toFixed(2)}s` }}>
        {w}
      </span>{' '}
    </span>
  );
  return (
    <section className="ihero" aria-labelledby="isa-title">
      <NeuralCanvas />
      <div className="blob b1" aria-hidden="true" />
      <div className="blob b2" aria-hidden="true" />
      <PersonaProvider>
        <div className="wrap ihero-body">
          <div>
            <nav className="breadcrumb" aria-label="Você está em">
              <a href="/">Início</a>
              <span aria-hidden="true">/</span>
              <a href="/solucoes/">Soluções</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">ISA</span>
            </nav>
            <span className="chip-ai">
              <b>FAMÍLIA ISA</b>3 inteligências artificiais da Sisloc
            </span>
            <h1 id="isa-title">
              {W1.map(word)}
              <em>{W2.map(word)}</em>
              {W3.map(word)}
            </h1>
            <p className="lead">
              Conheça a <strong>família ISA</strong>, a 1ª Inteligência Artificial para locadoras:
              uma assistente de vendas, uma analista de dados e uma assessora que avisa antes de
              você perguntar. Todas no seu WhatsApp, conectadas aos dados do Sisloc.
            </p>
            <div className="ctas">
              <a className="btn btn-primary mag" href="#contato">
                Quero conhecer a ISA
              </a>
              <a className="btn btn-ghost" href="#familia">
                Conhecer as 3 ISAs{' '}
                <span className="arr" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
            <WhatsAppBox />
          </div>
          <IsaStage />
        </div>
      </PersonaProvider>
    </section>
  );
}
