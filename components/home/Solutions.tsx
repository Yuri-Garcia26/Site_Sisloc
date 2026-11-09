// Grade "bento" das soluções. Imagens com next/image (arquivos em public/home/).
import Image from 'next/image';
import { ISA_PATH } from '@/content/navigation';
import { CardToasts, RouteOverlay } from './CardFx';
import ErpDash from './ErpDash';
import IsaChat from './IsaChat';

// Chips que têm exemplo no painel do ERP (índice em VIEWS de erpDashData).
const MOD_VIEW: Record<string, number> = { Locação: 0, Manutenção: 1, Financeiro: 2, Gerencial: 3 };

const MODS = [
  'Fiscal',
  'Financeiro',
  'Controladoria',
  'Suprimentos',
  'Compras',
  'Produção',
  'Comercial',
  'Vendas',
  'Transporte',
  'Gerencial',
  'Locação',
  'Manutenção',
];

export default function Solutions() {
  return (
    <section className="sec" id="solucoes" aria-labelledby="sol-title">
      <div className="wrap">
        <div className="sec-head rv">
          <span className="eyebrow" data-scramble>
            Soluções integradas
          </span>
          <h2 id="sol-title">Conheça todas as soluções integradas da Sisloc</h2>
          <p className="lead">
            Além do Sistema de Gestão (ERP), a Sisloc possui diversos produtos que facilitam o dia a
            dia da sua locadora e ajudam a sua empresa a crescer.
          </p>
        </div>
        <div className="bento">
          <a className="card b-erp rv" href="/solucoes/sisloc-sistema-de-gestao/">
            <span className="kicker">Sistema de Gestão · ERP</span>
            <h3>Tudo que você precisa para sua locação está aqui</h3>
            <p>
              Na Sisloc, você tem um ERP especializado em gestão para locadoras. Não importa o
              tamanho da sua locadora: temos planos que se adaptam ao tamanho da sua empresa e
              crescem junto com você.
            </p>
            <div className="mods" id="mods">
              {MODS.map((m) => (
                <span
                  key={m}
                  data-view={MOD_VIEW[m]}
                  className={MOD_VIEW[m] === 0 ? 'lit' : undefined}
                >
                  {m}
                </span>
              ))}
            </div>
            <span className="more">
              Quero conhecer o Sisloc <span>→</span>
            </span>
            <div className="media">
              <ErpDash />
            </div>
          </a>
          <a
            className="card rv"
            href="/solucoes/forca-de-vendas/"
            style={{ '--d': '.08s' } as React.CSSProperties}
          >
            <span className="kicker">CRM de Vendas</span>
            <h3>Força de Vendas</h3>
            <p>Otimize sua gestão comercial e o desempenho de seus vendedores.</p>
            <div className="funnel pre" id="funnel">
              <div style={{ '--w': '100%' } as React.CSSProperties}>Prospecção · 100%</div>
              <div style={{ '--w': '68%' } as React.CSSProperties}>Oportunidades · 68%</div>
              <div style={{ '--w': '44%' } as React.CSSProperties}>Propostas · 44%</div>
              <div style={{ '--w': '26%' } as React.CSSProperties}>Fechamento</div>
            </div>
            <span className="more">
              Saiba mais <span>→</span>
            </span>
          </a>
          <a
            className="card rv"
            href="/solucoes/gestao-estrategica/"
            style={{ '--d': '.16s' } as React.CSSProperties}
          >
            <span className="kicker">BI e aprovações</span>
            <h3>Gestão Estratégica</h3>
            <p>Acompanhe os resultados na palma da mão e faça aprovações de qualquer lugar.</p>
            <div className="media cfx-media">
              <CardToasts kind="strategic" />
              <Image
                src="/home/phones.webp"
                width={360}
                height={380}
                alt="Aplicativos Gestão à Vista e Sisloc Gerencia em dois celulares"
                style={{ width: 'min(100%, 250px)', height: 'auto' }}
              />
            </div>
            <span className="more">
              Saiba mais <span>→</span>
            </span>
          </a>
          <a className="card rv" href="/solucoes/sisloc-services/">
            <span className="kicker">Equipe de campo</span>
            <h3>Sisloc Services</h3>
            <p>
              Aplicativos para facilitar sua operação: Checklist, Gestão de Rotas, Controle de Parte
              Diária, Manutenção e Devolução.
            </p>
            <div className="media cfx-media">
              <CardToasts kind="services" />
              <Image
                src="/home/services.webp"
                width={560}
                height={316}
                alt="Telas do aplicativo Sisloc Services em vários celulares"
              />
            </div>
            <span className="more">
              Saiba mais <span>→</span>
            </span>
          </a>
          <a
            className="card rv"
            href="/solucoes/sisloc-services/#rotas"
            style={{ '--d': '.08s' } as React.CSSProperties}
          >
            <span className="kicker">Rotas em tempo real</span>
            <h3>Gestão de Rotas</h3>
            <p>
              Programe rotas de remessa, devolução e manutenção externa e acompanhe onde estão seus
              motoristas e técnicos.
            </p>
            <div className="media cfx-media">
              <CardToasts kind="routes" />
              <div className="cfx-map">
                <Image
                  src="/home/map.webp"
                  width={560}
                  height={387}
                  alt="Celular mostrando mapa com rotas e pontos de entrega"
                />
                <RouteOverlay />
              </div>
            </div>
            <span className="more">
              Saiba mais <span>→</span>
            </span>
          </a>
          <a
            className="card b-isa rv"
            href={ISA_PATH}
            style={{ '--d': '.16s' } as React.CSSProperties}
          >
            <span className="kicker">Novidade · Inteligência Artificial</span>
            <h3>ISA, a 1ª IA para locadoras</h3>
            <p>
              Revolucione a sua rotina comercial com uma assistente de vendas que trabalha junto com
              o seu time.
            </p>
            <IsaChat />
            <span className="more">
              Conhecer a ISA <span>→</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
