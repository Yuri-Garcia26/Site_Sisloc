// "Família ISA": as 3 ISAs lado a lado (textos fornecidos pela Sisloc).
import Image from 'next/image';

const FAM = [
  {
    num: 'ISA 01 · VENDAS',
    t: 'ISA Assistente de Vendas',
    p: 'Sua parceira para impulsionar oportunidades, acompanhar negociações e fechar mais contratos com confiança.',
    img: '/isa/isa-vendas.webp',
    href: '#demo',
    more: 'Ver em ação',
  },
  {
    num: 'ISA 02 · DADOS',
    t: 'ISA Analista de Dados',
    p: 'Transforma dados em insights valiosos para apoiar decisões, otimizar recursos e gerar resultados.',
    img: '/isa/isa-analista.webp',
    href: '#contato',
    more: 'Quero conhecer',
  },
  {
    num: 'ISA 03 · AVISA',
    t: 'ISA AVISA',
    p: 'O seu Assessor Executivo Pessoal de Alta Performance: alertas proativos sobre os indicadores vitais da sua operação.',
    img: '/isa/isa-avisa.webp',
    href: '#avisa',
    more: 'Conhecer a ISA AVISA',
    exclusive: true,
  },
];

export default function IsaFamily() {
  return (
    <section className="sec" id="familia" aria-labelledby="fam-title" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <div className="sec-head rv">
          <span className="eyebrow" data-scramble>
            Família ISA
          </span>
          <h2 id="fam-title">
            Três inteligências, <em>um time completo</em> para a sua locadora
          </h2>
          <p className="lead">
            Cada ISA cuida de uma parte da operação. Juntas, elas cobrem a venda, a análise e o
            acompanhamento do que não pode passar despercebido.
          </p>
        </div>
        <div className="family">
          {FAM.map((f, i) => (
            <a
              key={f.t}
              className="fam rv"
              href={f.href}
              style={{ '--d': `${i * 0.08}s` } as React.CSSProperties}
            >
              <div className="fam-art" aria-hidden="true">
                <Image src={f.img} width={822} height={1069} alt="" sizes="250px" />
              </div>
              <span className="num">{f.num}</span>
              <h3>{f.t}</h3>
              <p>{f.p}</p>
              {f.exclusive && (
                <span className="excl">EXCLUSIVO · USUÁRIOS DA ISA ANALISTA DE DADOS</span>
              )}
              <span className="more">
                {f.more} <span aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
