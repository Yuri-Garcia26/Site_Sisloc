// Formulário de apresentação: embed oficial do RD Station (formulario-padrao-todas-as-paginas).
// O RdForm carrega o script ao se aproximar da tela, preenche as UTMs e dispara form_submission
// só quando o RD confirma a conversão.
import { RdForm } from '@/components/forms/RdForm';

export default function LeadForm() {
  return (
    <div
      className="form rv"
      id="form-home-apresentacao"
      style={{ '--d': '.12s' } as React.CSSProperties}
    >
      <h3>Solicite agora uma apresentação do Sisloc</h3>
      <RdForm formId="form-home-apresentacao" formName="Home" />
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
