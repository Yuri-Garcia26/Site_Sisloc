// Duas seções foto + texto. As fotos se revelam em círculo e têm leve paralaxe (HomeEffects).
import { PhotoShowcase } from '@/components/ui/PhotoShowcase';

export default function PhotoSplits() {
  return (
    <section className="sec" id="necessidade" aria-labelledby="nec-title">
      <div className="wrap">
        <div className="split">
          <PhotoShowcase
            src="/images/gestor-locadora-acessando-sistema-celular-estoque.jpg"
            alt="Gestor de locadora com capacete e colete utiliza aplicativo no celular em galpão de equipamentos"
            focus="50% 12%"
            notes={[
              { tag: 'Remessa #10482', text: 'Escavadeira 320 · entregue' },
              { tag: 'O.M. 2291', text: 'Preventiva concluída' },
              { tag: 'Ficha de locação', text: 'Renovada por 30 dias' },
            ]}
          />
          <div className="rv">
            <span className="eyebrow" data-scramble>
              35+ anos de rental
            </span>
            <h2 id="nec-title">
              Nós conhecemos profundamente a sua <em>necessidade</em>
            </h2>
            <p>
              Sisloc é muito mais do que ter apenas um software de gestão na sua locadora, é ter a{' '}
              <strong>
                experiência e a garantia de quem atua exclusivamente no segmento do rental
                brasileiro
              </strong>{' '}
              há mais de 35 anos. Estamos continuamente pesquisando, visitando e estudando cada
              detalhe das operações e os desafios das locadoras de todo o País.
            </p>
            <p>
              Na prática, acumulamos uma vasta experiência no mercado de locação e{' '}
              <strong>aprendemos continuamente com nossos clientes.</strong> Esse conhecimento é
              utilizado para atualizarmos nossas soluções, com o objetivo de oferecer o que existe
              de <strong>mais moderno em gestão e tecnologia</strong> para a sua locadora.
            </p>
          </div>
        </div>
        <div className="split flip">
          <PhotoShowcase
            src="/images/atendimento-consultivo-parceria-locadora-sisloc.jpg"
            alt="Especialista e gestor de locadora apertam as mãos em galpão de equipamentos durante atendimento consultivo"
            focus="65% 40%"
            notes={[
              { tag: 'Chamado #8841', text: 'Resolvido em 12 min' },
              { tag: 'Central de Atendimentos', text: 'Chamados ilimitados' },
              { tag: 'WhatsApp', text: 'Suporte também pelo WhatsApp' },
            ]}
          />
          <div className="rv">
            <span className="eyebrow" data-scramble>
              Suporte humano e ágil
            </span>
            <h2>
              O atendimento ao cliente é a nossa <em>prioridade</em>
            </h2>
            <p>
              Temos um dos <strong>atendimentos mais bem avaliados</strong> entre as empresas de
              sistema de gestão do Brasil. Prezamos por um atendimento humano e ágil e, para tanto,
              o cliente Sisloc tem à sua disposição uma Central de Atendimentos com chamados
              ilimitados, também pelo <strong>WhatsApp</strong>.
            </p>
            <p>
              Nossa equipe de suporte é <strong>altamente qualificada</strong> e está sempre pronta
              para responder rapidamente todas as solicitações.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
