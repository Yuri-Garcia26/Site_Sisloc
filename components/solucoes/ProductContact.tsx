// Contato no fim das páginas de produto: texto + WhatsApp à esquerda e o formulário RD à direita,
// com id próprio por página (form_submission identifica de onde veio o lead).
import type { ReactNode } from 'react';
import { RdForm } from '@/components/forms/RdForm';
import HeroGradient from '@/components/home/HeroGradient';
import { PALETTE_CTA_ESCURO } from '@/components/home/palettes';
import WhatsAppLink from '@/components/home/WhatsAppLink';

export function ProductContact({
  title,
  formId,
  formName,
  waLocation,
  waMessage,
}: {
  title: ReactNode;
  formId: string;
  formName: string;
  waLocation: string;
  waMessage: string;
}) {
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
          <h2 id="cta-title">{title}</h2>
          <p>Preencha o formulário e nós entramos em contato com você.</p>
          <p>Se preferir, pode chamar a gente no WhatsApp.</p>
          <div className="wa-row">
            <WhatsAppLink location={waLocation} message={waMessage} />
          </div>
        </div>
        <div className="form rv" id={formId} style={{ '--d': '.18s' } as React.CSSProperties}>
          <h3>Solicite agora uma apresentação</h3>
          <RdForm formId={formId} formName={formName} />
          <p className="legal">
            Ao enviar, você concorda com a{' '}
            <a href="/politica-de-privacidade/" style={{ textDecoration: 'underline' }}>
              Política de Privacidade
            </a>{' '}
            da Sisloc.
          </p>
        </div>
      </div>
    </section>
  );
}
