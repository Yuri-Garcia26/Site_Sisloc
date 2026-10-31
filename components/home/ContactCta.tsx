// CTA final com o gradiente animado em versão escura e o formulário de apresentação.
import HeroGradient from './HeroGradient';
import { PALETTE_CTA_ESCURO } from './palettes';
import LeadForm from './LeadForm';
import WhatsAppLink from './WhatsAppLink';

export default function ContactCta() {
  return (
    <section className="cta" id="contato" aria-labelledby="cta-title">
      <div className="cta-bg" aria-hidden="true">
        <HeroGradient colors={PALETTE_CTA_ESCURO} speed={1.5} />
      </div>
      <div className="wrap cta-grid">
        <div className="rv">
          <span className="eyebrow" data-scramble>
            Fale com a gente
          </span>
          <h2 id="cta-title">
            Esteja entre as maiores e melhores locadoras do Brasil com o <em>Sisloc!</em>
          </h2>
          <p>
            Nossa equipe de especialistas está à sua disposição para guiar a escolha da solução
            ideal para sua locadora, considerando o estágio atual do seu negócio e com foco no
            futuro, trabalhando para viabilizar e acompanhar o crescimento da sua empresa de maneira{' '}
            <strong>sustentável e rentável.</strong>
          </p>
          <div className="wa-row">
            <WhatsAppLink />
            <span className="num">+55 31 99903-9758</span>
          </div>
        </div>
        <LeadForm />
      </div>
    </section>
  );
}
