// Duas seções foto + texto. As fotos se revelam de cima para baixo e têm leve paralaxe (HomeEffects).
// TROCAR pelas fotos originais em alta resolução quando disponíveis (public/home/engineer.webp e mobile.webp).
import Image from 'next/image';

export default function PhotoSplits() {
  return (
    <section className="sec" id="necessidade" aria-labelledby="nec-title">
      <div className="wrap">
        <div className="split">
          <div className="photo-wrap">
            <div className="photo-glow" aria-hidden="true" />
            <div className="photo pre" data-photo>
              <Image
                src="/home/engineer.webp"
                width={1124}
                height={656}
                alt="Gestor de locadora com capacete de segurança fazendo anotações em um galpão de equipamentos"
                data-par="0.05"
                sizes="(min-width: 980px) 540px, 100vw"
              />
              <span className="sweep" />
              <span className="corner br" />
            </div>
            <div className="hud h1" aria-hidden="true">
              <i />
              <b>REMESSA #10482</b> Escavadeira 320 · entregue
            </div>
            <div className="hud h2" aria-hidden="true">
              <b>O.M. 2291</b> Preventiva concluída
            </div>
            <div className="hud h3" aria-hidden="true">
              <i />
              <b>FICHA DE LOCAÇÃO</b> Renovada por 30 dias
            </div>
          </div>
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
            <div className="mini-stats">
              <div>
                <strong>1991</strong>
                <span>desde o começo da história</span>
              </div>
              <div>
                <strong>
                  <span className="cnt" data-to="280">
                    280
                  </span>
                  +
                </strong>
                <span>colaboradores</span>
              </div>
            </div>
          </div>
        </div>
        <div className="split flip">
          <div className="photo-wrap">
            <div className="photo-glow" aria-hidden="true" />
            <div className="photo pre" data-photo>
              <Image
                src="/home/mobile.webp"
                width={956}
                height={580}
                alt="Cliente da Sisloc sorrindo enquanto resolve uma solicitação pelo celular"
                data-par="0.05"
                sizes="(min-width: 980px) 540px, 100vw"
              />
              <span className="sweep" />
            </div>
            <div className="hud h1" aria-hidden="true">
              <i />
              <b>CHAMADO #8841</b> Resolvido em 12 min
            </div>
            <div className="support-card" aria-hidden="true">
              <div className="sc-head">
                <span className="av" />
                Central de Atendimentos<small>online</small>
              </div>
              <div className="msg me">Preciso emitir a NF da remessa de hoje.</div>
              <div className="msg">
                Pronto! Já está liberado no seu Sisloc. Posso ajudar em algo mais?
              </div>
            </div>
          </div>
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
              ilimitados.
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
