// Sisloc Services (Serviços Operacionais): 5 módulos para a equipe de campo. Conteúdo do site atual,
// no padrão visual das páginas novas. Mantém as âncoras #checklist, #rotas, #manutencao, #diaria e
// #devolucao, usadas pelos links de hoje.
import type { CSSProperties, ReactNode } from 'react';
import {
  Check,
  ClipboardCheck,
  Clock,
  MonitorSmartphone,
  PackageCheck,
  Puzzle,
  Route,
  Smartphone,
  Sparkles,
  TrendingDown,
  Wrench,
} from 'lucide-react';
import { SplitWords, Tilt } from '@/components/erp/fx';
import e from '@/components/erp/ErpPage.module.css';
import HeroGradient from '@/components/home/HeroGradient';
import HomeEffects from '@/components/home/HomeEffects';
import { NotClient } from '@/components/solucoes/NotClient';
import { ProductContact } from '@/components/solucoes/ProductContact';
import { AnimVideo } from '@/components/solucoes/AnimVideo';
import { ServicesHeroAnim } from '@/components/solucoes/ServicesHeroAnim';
import s from '@/components/solucoes/Solucoes.module.css';
import { JsonLd } from '@/components/seo/JsonLd';
import { company } from '@/content/company';
import { pages } from '@/content/seo';
import { SITE_URL } from '@/lib/env';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata = buildMetadata(pages.services);

const d = (i: number) => ({ '--d': `${i * 0.08}s` }) as CSSProperties;

const MODULOS = [
  {
    id: 'checklist',
    icon: ClipboardCheck,
    t: 'Checklist',
    p: 'Agilidade e eficiência para checar e validar todas as informações e condições dos equipamentos e operações.',
  },
  {
    id: 'rotas',
    icon: Route,
    t: 'Gestão de Rotas',
    p: 'Reduza os custos e otimize a logística da sua locadora.',
  },
  {
    id: 'manutencao',
    icon: Wrench,
    t: 'Manutenção',
    p: 'Melhore o controle e execute as manutenções de seus equipamentos em campo.',
  },
  {
    id: 'diaria',
    icon: Clock,
    t: 'Apontamento Parte Diária',
    p: 'Simplifique o controle de seus operadores a partir do apontamento de horas por máquina.',
  },
  {
    id: 'devolucao',
    icon: PackageCheck,
    t: 'Devolução',
    p: 'Controle a devolução dos equipamentos com mais eficiência e agilidade, direto pelo celular.',
  },
];

const DIFERENCIAIS = [
  { icon: Puzzle, t: 'Módulos que podem ser adquiridos separadamente' },
  { icon: Sparkles, t: 'Intuitivo e fácil de usar' },
  { icon: TrendingDown, t: 'Reduza custos, controles manuais e erros operacionais' },
  { icon: MonitorSmartphone, t: 'Aplicativo e Web' },
  { icon: Smartphone, t: 'Compatível com Android e iOS' },
];

type Detalhe = {
  id: string;
  t: string;
  p: ReactNode;
  itens: string[];
  chips?: string[];
  /** motion do marketing com fundo transparente (AnimVideo; gerado por scripts/motion-videos.mjs).
   *  largura = largura máxima na tela, em px, para os celulares dos módulos ficarem do mesmo tamanho */
  anim: { src: string; w: number; h: number; alt: string; largura?: number };
};

// Mesma ordem do site atual.
const DETALHES: Detalhe[] = [
  {
    id: 'checklist',
    t: 'Checklist',
    p: 'Faça a vistoria dos equipamentos antes da locação e compare no momento da devolução se eles permanecem nas mesmas condições, resguardando sua locadora em casos de avaria.',
    itens: [
      'Registros fotográficos',
      'Campos de textos customizados',
      'Informações de não-conformidade',
      'Levantamento de avarias',
    ],
    anim: {
      src: '/videos/services-checklist-chamadas',
      w: 1080,
      h: 722,
      alt: 'Checklist do Sisloc Services: registre detalhes, fale pra escrever, personalize os campos, insira fotos do equipamento, colete as assinaturas e envie os dados para o e-mail do cliente',
    },
  },
  {
    id: 'manutencao',
    t: 'Manutenção',
    p: 'Sua equipe externa terá autonomia para abrir e executar manutenções em campo, sejam preventivas ou corretivas.',
    itens: [
      'Acesso ao almoxarifado móvel de peças, vinculado a cada mecânico/técnico',
      'Abertura da ordem de manutenção através de QRCode',
    ],
    anim: {
      src: '/videos/services-manutencao',
      w: 848,
      h: 1042,
      largura: 380,
      alt: 'Tela de Manutenção do Sisloc Services: as ordens preventivas e corretivas chegam e cada uma é aberta',
    },
  },
  {
    id: 'rotas',
    t: 'Rotas',
    p: 'Gerenciamento e controle das rotas comerciais e operacionais da sua locadora.',
    chips: ['Remessa', 'Devolução', 'Manutenção externa'],
    itens: [
      'Programe rotas de atendimento para sua equipe externa',
      'Saiba o tempo médio de deslocamento e onde estão seus motoristas e técnicos',
      'Acompanhe em tempo real os deslocamentos e otimize a sua operação.',
    ],
    anim: {
      src: '/videos/services-rotas',
      w: 1280,
      h: 792,
      largura: 520,
      alt: 'Celular com o mapa de rotas do Sisloc Services: os pontos de atendimento aparecem e a rota liga um ao outro',
    },
  },
  {
    id: 'diaria',
    t: 'Apontamento Parte Diária',
    p: 'Simplifique o controle de seus operadores a partir do apontamento de horas por máquina, facilitando o faturamento de contratos.',
    itens: [
      'Hora de início, intervalo e fim das operações',
      'Eventos, que poderão resultar em cobranças na ficha de locação do cliente',
      'Assinaturas dos responsáveis na obra',
    ],
    anim: {
      src: '/videos/services-diaria',
      w: 1116,
      h: 1064,
      largura: 500,
      alt: 'Apontamento Parte Diária do Sisloc Services, indicado para locadoras de máquinas pesadas com operador: o operador preenche a observação, salva e aparece "Apontado com sucesso"',
    },
  },
  {
    id: 'devolucao',
    t: 'Devolução',
    p: 'Controle a devolução dos equipamentos com mais eficiência e agilidade, direto pelo celular.',
    itens: [
      'Crie checklists de equipamentos e vincule-os aos checklists operacionais de devolução de forma integrada e intuitiva.',
      'Defina permissões de acesso em cada processo da devolução e garanta a segurança e precisão das operações.',
      'Integre a recepção de equipamentos à roteirização das atividades por rotas, garantindo controle total das devoluções e disponibilidade dos produtos.',
    ],
    anim: {
      src: '/videos/services-devolucao',
      w: 1050,
      h: 986,
      largura: 500,
      alt: 'Devolução no Sisloc Services: checklist do equipamento, fotos e avarias registradas, assinatura do responsável e equipamento disponível',
    },
  },
];

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Sisloc Services',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Android, iOS, Web',
  description: pages.services.description,
  url: `${SITE_URL}${pages.services.path}`,
  publisher: { '@type': 'Organization', name: company.name, url: `${SITE_URL}/` },
  featureList: MODULOS.map((m) => m.t),
};

export default function SislocServicesPage() {
  return (
    <>
      <JsonLd data={softwareSchema} />
      <JsonLd
        data={breadcrumbSchema([
          { label: 'Início', href: '/' },
          { label: 'Soluções', href: '/solucoes/' },
          { label: 'Sisloc Services', href: pages.services.path },
        ])}
      />

      <section className={`hero ${e.hero}`} aria-labelledby="sv-title">
        <div className="hero-bg" aria-hidden="true">
          <HeroGradient />
        </div>
        <div className={`wrap hero-body ${e.heroBody} ${s.heroWide}`}>
          <div>
            <span className={`eyebrow ${e.heroEyebrow}`}>Serviços operacionais</span>
            <h1 className={e.heroTitle} id="sv-title">
              <SplitWords>Sisloc</SplitWords>{' '}
              <em>
                <SplitWords delay={0.15}>Services</SplitWords>
              </em>
            </h1>
            <p className="lead">
              Garanta que sua equipe de campo execute suas atividades operacionais com praticidade e
              flexibilidade, onde quer que estejam
            </p>
            <div className="ctas">
              <a className="btn btn-primary mag" href="#contato">
                Fale com um especialista
              </a>
              <a className="btn btn-ghost" href="#modulos">
                Ver os 5 módulos <span className="arr">→</span>
              </a>
            </div>
          </div>
          <div className={s.heroVis}>
            {/* animação do marketing; depois do fim, celulares flutuando e avisos se revezando */}
            <ServicesHeroAnim />
          </div>
        </div>
      </section>

      {/* 5 módulos */}
      <section className={`sec ${s.soft}`} id="modulos" aria-labelledby="modulos-title">
        <div className="wrap">
          <div className={`sec-head ${s.center} rv`}>
            <span className="eyebrow" data-scramble>
              Funcionalidades
            </span>
            <h2 id="modulos-title">
              5 soluções integradas para facilitar o dia a dia da sua <em>equipe de campo</em>
            </h2>
            <p className="lead">
              Conheça os 5 módulos do Sisloc Services que irão trazer praticidade e eficiência para
              o seu time operacional.
            </p>
          </div>
          <div className={s.mods5}>
            {MODULOS.map(({ id, icon: Icon, t, p }, i) => (
              <Tilt key={id} className="rv" style={d(i)} max={6}>
                <a className={`card ${s.mod5}`} href={`#${id}`}>
                  <span className={s.featIc}>
                    <Icon size={22} strokeWidth={1.8} aria-hidden />
                  </span>
                  <h3>{t}</h3>
                  <p>{p}</p>
                  <span className="more">
                    Saiba mais <span>→</span>
                  </span>
                </a>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* Solução definitiva */}
      <section className="sec" aria-labelledby="definitiva-title">
        <div className={`wrap ${s.split}`}>
          <div className={`${s.shot} rv`} data-glow>
            {/* animação do marketing: os atalhos da tela inicial aparecem um a um */}
            <AnimVideo
              className={s.animModulos}
              src="/videos/services-modulos"
              width={336}
              height={720}
              alt="Tela inicial do Sisloc Services com os atalhos de Checklist, Ordem de Manutenção, Rotas, Movimentação Interna de Materiais, Apontamento de Máquina e Remessa"
            />
          </div>
          <div className="rv" style={d(2)}>
            <span className="eyebrow" data-scramble>
              Feito para o campo
            </span>
            <h2 id="definitiva-title">
              A solução definitiva para a sua <em>equipe operacional</em>
            </h2>
            <ul className={`${s.adv} ${s.advTwo}`} style={{ marginTop: 24 }}>
              {DIFERENCIAIS.map(({ icon: Icon, t }) => (
                <li key={t}>
                  <span className={s.benefitIc}>
                    <Icon size={20} aria-hidden />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Detalhe de cada módulo */}
      <section className={`sec ${s.soft}`} aria-labelledby="detalhes-title">
        <div className="wrap">
          <div className={`sec-head ${s.center} rv`}>
            <span className="eyebrow" data-scramble>
              Módulo a módulo
            </span>
            <h2 id="detalhes-title">
              Como cada módulo ajuda a sua <em>equipe operacional</em>
            </h2>
          </div>
          {DETALHES.map((m) => (
            <article
              key={m.id}
              id={m.id}
              className={`${s.modRow} ${s.anchor}`}
              aria-labelledby={`${m.id}-title`}
            >
              <div className="rv">
                <span className="eyebrow">Módulo</span>
                <h2 id={`${m.id}-title`}>{m.t}</h2>
                <p className="lead">{m.p}</p>
                {m.chips && (
                  <>
                    <p style={{ margin: '14px 0 0', fontWeight: 600 }}>Aplicável à:</p>
                    <ul className={s.chips}>
                      {m.chips.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </>
                )}
                <ul className={s.ticks}>
                  {m.itens.map((t) => (
                    <li key={t}>
                      <Check size={18} strokeWidth={3} aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
                <a className="btn btn-primary" href="#contato" style={{ marginTop: 26 }}>
                  Quero saber mais
                </a>
              </div>
              <div className={`${s.shot} ${s.modShot} rv`} data-glow style={d(2)}>
                <AnimVideo
                  className={m.anim.largura ? s.animMod : s.animChecklist}
                  style={
                    m.anim.largura ? ({ '--w': `${m.anim.largura}px` } as CSSProperties) : undefined
                  }
                  src={m.anim.src}
                  width={m.anim.w}
                  height={m.anim.h}
                  alt={m.anim.alt}
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      <ProductContact
        title={
          <>
            Quer saber mais sobre o <em>Sisloc Services?</em>
          </>
        }
        formId="form-services-apresentacao"
        formName="Sisloc Services"
        waLocation="cta_services"
        waMessage="Quero conhecer o Sisloc Services"
      />
      <NotClient />
      <HomeEffects />
    </>
  );
}
