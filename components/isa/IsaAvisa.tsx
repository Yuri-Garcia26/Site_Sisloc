// Seção da ISA AVISA (texto fornecido pela Sisloc).
import AvisaNotifications from './AvisaNotifications';

export default function IsaAvisa() {
  return (
    <section className="avisa grid-bg" id="avisa" aria-labelledby="avisa-title">
      <div className="wrap avisa-grid">
        <div className="rv">
          <span className="eyebrow" data-scramble style={{ color: '#ffb27a' }}>
            ISA AVISA
          </span>
          <h2 id="avisa-title">
            O seu Assessor Executivo Pessoal de{' '}
            <em style={{ color: '#ff9a3c' }}>Alta Performance</em>
          </h2>
          <h3 className="sub">De Notificação para Assessoria de Alta Performance</h3>
          <p>
            A ISA AVISA não é apenas um recurso de disparos automáticos; ela é a{' '}
            <strong>evolução da gestão por exceção</strong>. No mercado de locação, onde cada hora
            de máquina parada ou cada nota fiscal esquecida representa perda direta de margem, a ISA
            AVISA assume o papel de sua Assessora Executiva Pessoal.
          </p>
          <p>
            Ela é a <strong>inteligência que não espera ser questionada</strong>. Enquanto você foca
            na estratégia e no crescimento, ela mantém um olhar atento e incansável sobre os
            indicadores vitais da sua operação, entregando a informação exata, no momento exato,
            para que sua única preocupação seja a tomada de decisão.
          </p>
          <div className="elite">
            <span className="tag">RECURSO DE ELITE E EXCLUSIVIDADE</span>
            <p>
              A ISA AVISA é uma funcionalidade dedicada exclusivamente aos usuários da{' '}
              <strong>ISA Analista de Dados</strong>. Ela potencializa a capacidade analítica que
              você já possui, transformando dados passivos em alertas proativos que garantem a sua
              paz de espírito e a segurança do seu fluxo de caixa.
            </p>
          </div>
          <h3 className="sub">Inteligência sob Medida e Flexibilidade Total</h3>
          <p>Diferente de sistemas de alerta rígidos, a ISA AVISA se molda à sua rotina.</p>
        </div>
        <div className="rv" style={{ '--d': '.15s' } as React.CSSProperties}>
          <AvisaNotifications />
          <span className="tag-illus">Exemplos ilustrativos de alertas</span>
        </div>
      </div>
    </section>
  );
}
