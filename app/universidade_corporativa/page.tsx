// Universidade Corporativa (Sisloc Academy): conteúdo da página do site antigo
// (sisloc.com/universidade_corporativa/), no padrão visual das páginas novas, no mesmo endereço.
// A plataforma de cursos continua no site próprio da Academy.
import type { CSSProperties } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { SplitWords, Tilt } from '@/components/erp/fx';
import e from '@/components/erp/ErpPage.module.css';
import HeroGradient from '@/components/home/HeroGradient';
import HomeEffects from '@/components/home/HomeEffects';
import { NotClient } from '@/components/solucoes/NotClient';
import s from '@/components/solucoes/Solucoes.module.css';
import { JsonLd } from '@/components/seo/JsonLd';
import { company, externalLinks } from '@/content/company';
import { pages } from '@/content/seo';
import { SITE_URL } from '@/lib/env';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata = buildMetadata(pages.universidade);

const d = (i: number) => ({ '--d': `${i * 0.07}s` }) as CSSProperties;

const NUMEROS = [
  { n: '+300', t: 'vídeos' },
  { n: '100%', t: 'online' },
  { n: '+3.000', t: 'certificados emitidos' },
  { n: 'Gratuito', t: 'para clientes Sisloc' },
];

const academySchema = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Sisloc Academy',
  description:
    'Plataforma EAD com treinamentos sobre os recursos do Sisloc, gratuita para clientes Sisloc.',
  url: `${SITE_URL}${pages.universidade.path}`,
  sameAs: [externalLinks.academy],
  parentOrganization: { '@type': 'Organization', name: company.name, url: `${SITE_URL}/` },
};

export default function UniversidadeCorporativaPage() {
  return (
    <>
      <JsonLd data={academySchema} />
      <JsonLd
        data={breadcrumbSchema([
          { label: 'Início', href: '/' },
          { label: 'Universidade Corporativa', href: pages.universidade.path },
        ])}
      />

      <section className={`hero ${e.hero}`} aria-labelledby="uc-title">
        <div className="hero-bg" aria-hidden="true">
          <HeroGradient />
        </div>
        <div className={`wrap hero-body ${e.heroBody}`}>
          <div>
            <span className={`eyebrow ${e.heroEyebrow}`}>Universidade Corporativa</span>
            <h1 className={e.heroTitle} id="uc-title">
              <SplitWords>Sisloc</SplitWords>{' '}
              <em>
                <SplitWords delay={0.15}>Academy</SplitWords>
              </em>
            </h1>
            <p className="lead">
              Cliente Sisloc tem um ambiente exclusivo para aprender tudo sobre o nosso sistema e
              tirar dúvidas sobre seu uso.
            </p>
            <div className="ctas">
              <a className="btn btn-primary mag" href={externalLinks.academyLogin}>
                Acessar
              </a>
              <a className="btn btn-ghost" href={pages.cursos.path}>
                Solicitar Inscrição <span className="arr">→</span>
              </a>
            </div>
          </div>
          <div className={s.heroVis}>
            <Image
              src="/images/academy-plataforma-ead-notebook-sisloc.webp"
              width={579}
              height={484}
              alt="Plataforma EAD da Universidade Corporativa Sisloc aberta em um notebook, com os treinamentos disponíveis"
              className={s.heroImg}
              sizes="(min-width: 980px) 580px, 100vw"
              priority
            />
          </div>
        </div>
      </section>

      <section className={`sec ${s.soft}`} aria-labelledby="conheca-title">
        <div className="wrap">
          <div className={`sec-head ${s.center} rv`}>
            <span className="eyebrow" data-scramble>
              Plataforma EAD
            </span>
            <h2 id="conheca-title">
              Conheça a <em>Sisloc Academy</em>
            </h2>
            <p className="lead">
              A Sisloc Academy é uma plataforma (EAD) com treinamentos de qualidade, que prepara sua
              equipe para conhecer os recursos do Sisloc, gerando capacitação, eficiência e muito
              conhecimento.
            </p>
          </div>
          <div className={s.academyStats}>
            {NUMEROS.map(({ n, t }, i) => (
              <Tilt key={t} className="rv" style={d(i)} max={6}>
                <div className={`card ${s.academyStat}`}>
                  <b>{n}</b>
                  <span>{t}</span>
                </div>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="capacitacao-title">
        <div className={`wrap ${s.split}`}>
          <div className={`${s.academyPhoto} rv`}>
            <Image
              src="/images/academy-capacitacao-colaborador-estudando-sisloc.webp"
              width={474}
              height={298}
              alt="Colaborador sorrindo enquanto assiste a um treinamento online no notebook"
              sizes="(min-width: 980px) 560px, 100vw"
            />
          </div>
          <div className="rv" style={d(2)}>
            <span className="eyebrow" data-scramble>
              Equipe atualizada
            </span>
            <h2 id="capacitacao-title">
              Mais capacitação e <em>treinamento</em>
            </h2>
            <p className="lead">
              Com a Sisloc Academy, o seu time está sempre atualizado sobre todas as novidades do
              nosso sistema.
            </p>
            <p className="lead">
              Novos funcionários são treinados de forma online e conseguem aprender sobre o Sisloc
              de maneira ágil e intuitiva.
            </p>
            <div className={`ctas ${s.btnGap}`}>
              <a className="btn btn-primary" href={externalLinks.academyLogin}>
                Acessar a Academy
              </a>
              <a className="btn btn-ghost" href={pages.cursos.path}>
                Conferir os cursos disponíveis <ArrowRight size={16} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </section>

      <NotClient label="Quero conhecer o Sisloc" />
      <HomeEffects />
    </>
  );
}
