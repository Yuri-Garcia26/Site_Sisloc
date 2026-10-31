// Hero da página da ISA (escuro, "holográfico"). O <h1> é o único da página e o elemento LCP.
import NeuralCanvas from './NeuralCanvas';
import IsaStage from './IsaStage';
import TerminalTyping from './TerminalTyping';

const W1 = ['A', 'IA', 'para', 'quem', 'vive'];
const W2 = ['a', 'rotina', 'comercial'];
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
            <b>NOVO · IA</b>ISA, a assistente de vendas da Sisloc
          </span>
          <h1 id="isa-title">
            {W1.map(word)}
            <em>{W2.map(word)}</em>
            {W3.map(word)}
          </h1>
          <p className="lead">
            A ISA é a <strong>1ª Inteligência Artificial para locadoras</strong>: uma consultora
            comercial que trabalha no seu WhatsApp, conectada aos dados do Sisloc. Menos burocracia
            para o vendedor, mais autonomia em campo.
          </p>
          <div className="ctas">
            <a className="btn btn-primary mag" href="#contato">
              Quero conhecer a ISA
            </a>
            <a className="btn btn-ghost" href="#demo">
              Ver a ISA em ação{' '}
              <span className="arr" aria-hidden="true">
                →
              </span>
            </a>
          </div>
          <TerminalTyping />
        </div>
        <IsaStage />
      </div>
    </section>
  );
}
