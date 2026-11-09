// Bloco final de contato com o gradiente escuro do site, a ISA digitando e o formulário.
import Image from 'next/image';
import HeroGradient from '@/components/home/HeroGradient';
import { PALETTE_CTA_ESCURO } from '@/components/home/palettes';
import WhatsAppLink from '@/components/home/WhatsAppLink';
import IsaCtaTyping from './IsaCtaTyping';
import IsaLeadForm from './IsaLeadForm';

export default function IsaContact() {
  return (
    <section className="cta" id="contato" aria-labelledby="cta-title">
      <div className="cta-bg" aria-hidden="true">
        <HeroGradient colors={PALETTE_CTA_ESCURO} speed={1.5} />
      </div>
      <div className="wrap cta-grid">
        <div className="rv">
          <span className="eyebrow" data-scramble>
            Ative sua assistente
          </span>
          <h2 id="cta-title">
            Coloque as <em>ISAs</em> para trabalhar com o seu time
          </h2>
          <p>
            Fale com o nosso time comercial, agende uma demonstração sem compromisso e veja a ISA
            funcionando com a realidade da sua locadora.
          </p>
          <div className="isa-mini">
            <Image src="/isa/isa-face.webp" width={96} height={96} alt="" />
            <p>
              <b>ISA:</b> <IsaCtaTyping />
            </p>
          </div>
          <div className="wa-row">
            <WhatsAppLink location="cta_isa" message="Quero conhecer a ISA" />
          </div>
        </div>
        <IsaLeadForm />
      </div>
    </section>
  );
}
