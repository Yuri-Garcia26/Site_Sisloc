import { SislocNucleo } from './nucleo/SislocNucleo';

// Ecossistema: texto à esquerda e o diagrama do Núcleo Sisloc (ERP no centro, soluções em volta).
// No celular o próprio diagrama vira lista (ver nucleo/SislocNucleo.module.css).
export default function Ecosystem() {
  return (
    <section className="dark slant" aria-labelledby="eco-title">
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
        </div>
        <div className="eco-nucleo rv" style={{ '--d': '.15s' } as React.CSSProperties}>
          <SislocNucleo />
        </div>
      </div>
    </section>
  );
}
