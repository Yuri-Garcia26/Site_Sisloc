// Sisloc Services (Serviços Operacionais): 5 módulos para a equipe de campo. Conteúdo do site atual,
// no padrão visual das páginas novas. Mantém as âncoras #checklist, #rotas, #manutencao, #diaria e
// #devolucao, usadas pelos links de hoje.
import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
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
import { ReturnCheck } from '@/components/solucoes/visuals';
import { AnimVideo } from '@/components/solucoes/AnimVideo';
import { Motion, RouteFx, type ScreenFx } from '@/components/solucoes/Motion';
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

// Todos os celulares dos módulos aparecem com a mesma largura na tela (px CSS).
const CELULAR = 170;

type Detalhe = {
  id: string;
  t: string;
  p: ReactNode;
  itens: string[];
  chips?: string[];
  /** phone = largura do celular dentro da imagem, em px da imagem (no Rotas, o equivalente do celular deitado) */
  img?: { src: string; w: number; h: number; phone: number; alt: string };
  /** animação em vídeo com fundo transparente no lugar da imagem (AnimVideo) */
  anim?: { src: string; w: number; h: number; alt: string };
  /** pontos que pulsam sobre a imagem (posição em %) */
  dots?: { x: string; y: string }[];
  /** animação do conteúdo da tela (ver ScreenFx em components/solucoes/Motion.tsx) */
  fx?: ScreenFx[];
  overlay?: ReactNode;
  visual?: ReactNode;
};

// Fundos das telas do app (amostrados das imagens), para os blocos que "montam" o conteúdo.
const TELA_ESCURA = '#243034';
const CARTAO = '#f4f5f5';

// Checklist: os cartões entram um a um, o "Sim" é tocado, a foto dispara o flash e a assinatura é desenhada.
const FX_CHECKLIST: ScreenFx[] = [
  { k: 'cover', l: 5.6, t: 26.6, w: 40.8, h: 11.2, c: TELA_ESCURA, d: 0.2 },
  { k: 'ping', x: 42.7, y: 29.5, d: 0.9 },
  { k: 'cover', l: 5.6, t: 38.8, w: 40.8, h: 9.4, c: TELA_ESCURA, d: 1.4 },
  { k: 'ping', x: 26.5, y: 44.8, d: 2 },
  { k: 'cover', l: 5.6, t: 48.8, w: 40.8, h: 23.6, c: TELA_ESCURA, d: 2.6 },
  { k: 'flash', l: 8, t: 52, w: 36.5, h: 19, d: 3.3 },
  // a assinatura fica por baixo do cartão: só começa a ser desenhada depois que ele aparece
  { k: 'cover', l: 14.5, t: 78.5, w: 23, h: 11.5, c: CARTAO, d: 4.6, slow: true },
  { k: 'cover', l: 5.6, t: 73.6, w: 40.8, h: 20, c: TELA_ESCURA, d: 4.1 },
  { k: 'ping', x: 42.3, y: 80.7, d: 6.2 },
];

// Manutenção: o painel conta as ordens, os cartões chegam em sequência e cada um é aberto.
const FX_MANUTENCAO: ScreenFx[] = [
  { k: 'ping', x: 61.7, y: 19.7, d: 0.3 },
  { k: 'cover', l: 33.2, t: 25.2, w: 37.6, h: 8.6, c: '#1b2f36', d: 0.6 },
  { k: 'cover', l: 34.3, t: 39.7, w: 36.2, h: 10.7, c: '#1b2f36', d: 1.4 },
  { k: 'cover', l: 34.3, t: 51.3, w: 36.2, h: 10.5, c: '#1b2f36', d: 2 },
  { k: 'cover', l: 34.3, t: 62.6, w: 36.2, h: 10.7, c: '#1b2f36', d: 2.6 },
  { k: 'ping', x: 68, y: 47, d: 3.6 },
  { k: 'ping', x: 68, y: 58.5, d: 4.4 },
  { k: 'ping', x: 68, y: 70, d: 5.2 },
  { k: 'ping', x: 67.4, y: 73.2, d: 6.2 },
];

// Parte diária: o operador preenche a observação, salva e aparece "Apontado com sucesso".
const FX_DIARIA: ScreenFx[] = [
  { k: 'cover', l: 37.9, t: 67.4, w: 20.5, h: 3.4, c: '#ffffff', d: 0.6, slow: true },
  { k: 'ping', x: 67, y: 80.5, d: 2.8 },
  { k: 'cover', l: 41.8, t: 28.7, w: 27.2, h: 7.6, c: '#151e21', d: 3.4 },
  { k: 'ping', x: 72.4, y: 42, d: 5 },
];

// Rotas: o veículo segue a linha azul do mapa e os pinos dos atendimentos pulsam.
const ROTA = (
  <RouteFx
    w={620}
    h={428}
    path="M127 206 C160 200 190 196 225 190 S300 192 340 193 S372 191 387 196"
    pins={[
      [152, 186],
      [230, 97],
      [281, 250],
      [386, 62],
      [387, 200],
      [451, 127],
    ]}
  />
);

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
    dots: [
      { x: '56%', y: '28.8%' },
      { x: '56%', y: '34.9%' },
      { x: '56%', y: '44.6%' },
      { x: '56%', y: '59.8%' },
      { x: '56%', y: '80.5%' },
      { x: '56%', y: '90.5%' },
    ],
    fx: FX_CHECKLIST,
    anim: {
      src: '/videos/services-checklist-chamadas',
      w: 1080,
      h: 722,
      alt: 'Checklist do Sisloc Services: registre detalhes, fale pra escrever, personalize os campos, insira fotos do equipamento, colete as assinaturas e envie os dados para o e-mail do cliente',
    },
    img: {
      src: '/images/services-checklist.webp',
      w: 402,
      phone: 195,
      h: 410,
      alt: 'Tela do Checklist do Sisloc Services com estado do equipamento, foto e assinatura do responsável',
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
    fx: FX_MANUTENCAO,
    img: {
      src: '/images/services-manutencao.webp',
      w: 460,
      phone: 207,
      h: 519,
      alt: 'Tela de Manutenção do Sisloc Services com ordens preventivas e corretivas',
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
    overlay: ROTA,
    img: {
      src: '/images/services-rotas.webp',
      w: 620,
      phone: 262,
      h: 428,
      alt: 'Celular com o mapa de rotas do Sisloc Services e os pontos de atendimento marcados',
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
    fx: FX_DIARIA,
    img: {
      src: '/images/services-diaria.webp',
      w: 433,
      phone: 185,
      h: 477,
      alt: 'Tela de Apontamento Parte Diária do Sisloc Services com horários da máquina',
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
    visual: <ReturnCheck />,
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
            {/* animação do marketing (os 5 celulares entram); still: sem flutuar, o vídeo já se move */}
            <Motion
              still
              className={s.motionHero}
              chips={[
                { label: 'Checklist', value: 'Concluído ✓', tone: 'ok', top: '4%', left: '2%' },
                { label: 'Rota do dia', value: '6 visitas', tone: 'ok', bottom: '6%', right: '2%' },
              ]}
            >
              <AnimVideo
                className={s.animVideo}
                src="/videos/services-celulares"
                width={1100}
                height={718}
                alt="Telas do aplicativo Sisloc Services em cinco celulares: home, checklist, tela inicial, rotas e inclusão de ordem de manutenção"
              />
            </Motion>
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
              <div
                className={`${s.shot} ${s.modShot} ${m.img ? '' : s.shotCompact} rv`}
                data-glow
                style={d(2)}
              >
                {m.anim ? (
                  <AnimVideo
                    className={s.animChecklist}
                    src={m.anim.src}
                    width={m.anim.w}
                    height={m.anim.h}
                    alt={m.anim.alt}
                  />
                ) : m.img ? (
                  <Motion still className={s.motionMod} dots={m.dots} fx={m.fx} overlay={m.overlay}>
                    <Image
                      src={m.img.src}
                      width={m.img.w}
                      height={m.img.h}
                      alt={m.img.alt}
                      sizes="(min-width: 980px) 440px, 90vw"
                      className={s.modImg}
                      style={
                        { '--w': Math.round((m.img.w * CELULAR) / m.img.phone) } as CSSProperties
                      }
                    />
                  </Motion>
                ) : (
                  m.visual
                )}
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
