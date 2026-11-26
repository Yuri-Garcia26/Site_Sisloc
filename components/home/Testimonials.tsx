// Depoimentos (texto idêntico ao site atual). O destaque rotativo é feito em HomeEffects.
import Image from 'next/image';

const TESTIMONIALS_PLAYLIST =
  'https://www.youtube.com/playlist?list=PLGJBHJb7fxDVj3C6tHbMVHq8rO7PzUswb';

const QUOTES = [
  {
    text: 'Sabíamos que, para continuar crescendo, precisávamos cada vez mais de organização. O Sisloc conosco proporcionou a abertura de mais filiais.',
    name: 'Cristiano Zambolini',
    company: 'Conceito Locadora',
    img: '/images/avatar-depoimento-cliente-cristiano-sisloc.webp',
    alt: 'Foto de perfil de Cristiano, cliente usuário do sistema Sisloc',
  },
  {
    text: 'A Sisloc nos mostrou que já tinha expertise naquilo que a gente procurava, com conhecimento e muito tempo de mercado. Optamos pela Sisloc também por ser uma empresa especializada no setor de locação e, na minha opinião, é, sem dúvida, o melhor sistema disponível atualmente.',
    name: 'Daniel Ascari',
    company: 'Big Rental',
    img: '/images/avatar-depoimento-cliente-daniel-sisloc.webp',
    alt: 'Foto de perfil de Daniel, cliente usuário do sistema Sisloc',
  },
  {
    text: 'O Sisloc auxilia na gestão de toda a empresa, nas tomadas de decisão e na implantação dos processos. Temos certeza de que a Sisloc nos ajudou e acompanhou todo o nosso crescimento, por isso está conosco desde sempre.',
    name: 'Bárbara Penido',
    company: 'Original Locações',
    img: '/images/avatar-depoimento-cliente-barbara-sisloc.webp',
    alt: 'Foto de perfil de Bárbara, cliente usuária do sistema Sisloc',
  },
];

export default function Testimonials() {
  return (
    <section className="sec" aria-labelledby="dep-title">
      <div className="wrap">
        <div className="q-head rv">
          <div>
            <span className="eyebrow" data-scramble>
              Cases de sucesso
            </span>
            <h2 id="dep-title" style={{ marginBottom: 6 }}>
              O que dizem nossos <em>clientes</em>
            </h2>
            <p className="lead">Sua locadora pode ser o nosso próximo case de sucesso</p>
          </div>
        </div>
        <div className="quotes" id="quotes">
          {QUOTES.map((q, i) => (
            <figure
              className="quote rv"
              key={q.name}
              style={{ margin: 0, '--d': `${i * 0.1}s` } as React.CSSProperties}
            >
              <blockquote>{q.text}</blockquote>
              <figcaption className="who">
                <Image src={q.img} width={60} height={60} sizes="60px" alt={q.alt} />
                <div>
                  <b>{q.name}</b>
                  <span>{q.company}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="q-more">
          <a className="btn btn-ghost" href={TESTIMONIALS_PLAYLIST} target="_blank" rel="noopener">
            Veja os vídeos de depoimentos{' '}
            <span className="arr" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
