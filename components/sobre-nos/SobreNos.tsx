import Image from 'next/image';
import type { CSSProperties } from 'react';
import s from './sobre-nos.module.css';
import { HeroVideo } from './HeroVideo';
import { Efeitos } from './Efeitos';
import HomeEffects from '@/components/home/HomeEffects';
import { cta, citacao, historia, midia, missaoVisao, sislocker, valores } from './conteudo';

const d = (seg: number) => ({ '--d': `${seg}s` }) as CSSProperties;

/** Página "Sobre Nós" completa. Server component; só HeroVideo, StatCounter e Efeitos rodam no cliente. */
export function SobreNos() {
  return (
    <div className={s.page}>
      <Efeitos />
      <HomeEffects />
      <HeroVideo />

      {/* HISTÓRIA */}
      <section
        className={`${s.section} ${s.historia}`}
        id="historia"
        aria-labelledby="historia-title"
      >
        <div className={`wrap ${s.grid}`}>
          <div>
            <span className={`eyebrow ${s.rv}`} data-reveal="pre" data-scramble>
              {historia.eyebrow}
            </span>
            <h2 id="historia-title" className={s.rv} data-reveal="pre" style={d(0.06)}>
              {historia.titulo}
            </h2>
            <p className={`${s.lead} ${s.rv}`} data-reveal="pre" style={d(0.12)}>
              {historia.paragrafos[0]}
            </p>
            <p className={s.rv} data-reveal="pre" style={d(0.18)}>
              {historia.paragrafos[1]}
            </p>
            <p className={s.rv} data-reveal="pre" style={d(0.24)}>
              <strong>{historia.destaque}</strong>
            </p>
            <div className={`${s.ano} ${s.rv}`} data-reveal="pre" style={d(0.3)}>
              <b>{historia.ano}</b>
              <span>{historia.anoTexto}</span>
            </div>
          </div>
          <div className={s.mosaico}>
            {historia.fotos.map((f, i) => (
              <figure
                className={s.photo}
                data-reveal="pre"
                key={f.src}
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                <Image src={f.src} alt={f.alt} fill sizes="(max-width: 960px) 50vw, 300px" />
                {f.legenda && <figcaption>{f.legenda}</figcaption>}
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CITAÇÃO */}
      <section
        className={`${s.section} ${s.citacao}`}
        style={{ backgroundImage: `url(${midia.citacaoFundo})` }}
      >
        <div className="wrap">
          <blockquote className={s.rv} data-reveal="pre">
            {citacao.antes}
            <em>{citacao.destaque}</em>
          </blockquote>
          <cite className={s.rv} data-reveal="pre" style={d(0.15)}>
            {citacao.autor}
          </cite>
        </div>
      </section>

      {/* MISSÃO E VISÃO */}
      <section className={`${s.section} ${s.mv}`}>
        <div className="wrap">
          <div className={s.grid}>
            <figure className={s.photo} data-reveal="pre">
              <Image
                src={missaoVisao.foto.src}
                alt={missaoVisao.foto.alt}
                fill
                sizes="(max-width: 960px) 100vw, 380px"
              />
            </figure>
            <div className={`${s.card} ${s.rv}`} data-reveal="pre" data-glow style={d(0.1)}>
              <span className={s.num}>01 · MISSÃO</span>
              <h3>Nossa Missão</h3>
              <p>{missaoVisao.missao}</p>
            </div>
            <div
              className={`${s.card} ${s.escuro} ${s.rv}`}
              data-reveal="pre"
              data-glow
              style={d(0.2)}
            >
              <span className={s.num}>02 · VISÃO</span>
              <h3>Nossa Visão</h3>
              <p>{missaoVisao.visao}</p>
            </div>
          </div>
        </div>
      </section>

      {/* VALORES */}
      <section className={s.section}>
        <div className="wrap">
          <div className={s.valoresHead}>
            <div>
              <span className={`eyebrow ${s.rv}`} data-reveal="pre" data-scramble>
                {valores.eyebrow}
              </span>
              <h2 className={s.rv} data-reveal="pre" style={{ ...d(0.06), marginBottom: 0 }}>
                {valores.titulo}
              </h2>
            </div>
            <p className={s.rv} data-reveal="pre" style={d(0.12)}>
              {valores.texto}
            </p>
          </div>
          <div className={s.valores}>
            {valores.itens.map((v, i) => (
              <article
                className={`${s.valor} ${s.rv}`}
                data-reveal="pre"
                key={v.titulo}
                style={d(i < 3 ? i * 0.08 : (i - 3) * 0.08)}
              >
                <Image src={v.img} alt="" fill sizes="(max-width: 960px) 100vw, 600px" />
                <span className={s.n}>{String(i + 1).padStart(2, '0')}</span>
                <h3>{v.titulo}</h3>
                <p>{v.texto}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SEJA UM SISLOCKER */}
      <section className={`${s.section} ${s.sislocker}`}>
        <div className={s.grid}>
          <div className={s.txt}>
            <span className={`eyebrow ${s.rv}`} data-reveal="pre" data-scramble>
              {sislocker.eyebrow}
            </span>
            <h2 className={s.rv} data-reveal="pre" style={d(0.06)}>
              Seja um <span>#sislocker</span>
            </h2>
            <p className={s.rv} data-reveal="pre" style={d(0.12)}>
              {sislocker.texto}
            </p>
            <div className={s.rv} data-reveal="pre" style={d(0.18)}>
              <a className="btn btn-primary" href={sislocker.href} target="_blank" rel="noopener">
                {sislocker.botao} <span className="arr">→</span>
              </a>
            </div>
          </div>
          <div className={s.img}>
            <Image
              src={sislocker.foto.src}
              alt={sislocker.foto.alt}
              fill
              sizes="(max-width: 960px) 100vw, 55vw"
            />
            <span className={s.tag}>#sislocker</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`${s.section} ${s.cta}`}>
        <div className={`wrap ${s.grid}`}>
          <div className={s.txt}>
            <span className={`eyebrow ${s.rv}`} data-reveal="pre" data-scramble>
              {cta.eyebrow}
            </span>
            <h2 className={s.rv} data-reveal="pre" style={d(0.06)}>
              {cta.titulo}
            </h2>
            <p className={s.rv} data-reveal="pre" style={d(0.12)}>
              {cta.texto}
            </p>
            <div className={s.rv} data-reveal="pre" style={d(0.18)}>
              <a className={`btn ${s.btnBranco}`} href={cta.href}>
                {cta.botao} <span className="arr">→</span>
              </a>
            </div>
          </div>
          <div className={s.img}>
            <Image src={cta.foto.src} alt={cta.foto.alt} fill sizes="45vw" />
          </div>
        </div>
      </section>
    </div>
  );
}
