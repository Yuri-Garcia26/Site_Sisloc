// Formulário "Quero conhecer a ISA": embed oficial do RD Station, o mesmo das demais páginas.
// O id="form-isa-01" é exigido pelos acionadores atuais do GTM e é o form_id do form_submission,
// que só dispara quando o RD confirma a conversão (ver RdForm).
import { RdForm } from '@/components/forms/RdForm';

export default function IsaLeadForm() {
  return (
    <div className="form rv" id="form-isa-01">
      <h3>Quero conhecer a ISA</h3>
      <RdForm formId="form-isa-01" formName="ISA" />
      <p className="legal">
        Ao enviar, você concorda com a{' '}
        <a href="/politica-de-privacidade/" style={{ textDecoration: 'underline' }}>
          Política de Privacidade
        </a>{' '}
        da Sisloc.
      </p>
    </div>
  );
}
