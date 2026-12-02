'use client';

// Topo do Sisloc Services: a animação do marketing (os 5 celulares entrando) e, quando ela termina,
// o zoom lento do final do vídeo original continua no navegador (o vídeo foi cortado em 2,5 s: zoom lento
// gravado em vídeo fica 'picotado'; em CSS ele sai fluido) e,
// os celulares seguem flutuando devagar (só para cima e para baixo) e os avisos dos módulos se revezam em volta deles,
// dois por vez (um entra enquanto o mais antigo sai). Com "reduzir movimento", fica tudo parado
// com os dois primeiros avisos.
import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { AnimVideo } from './AnimVideo';
import s from './Solucoes.module.css';

type Aviso = {
  label: string;
  value: string;
  ok?: boolean;
  pos: { top?: string; left?: string; right?: string; bottom?: string };
};

// Posições alternando os lados, para os dois avisos visíveis nunca se encostarem.
const AVISOS: Aviso[] = [
  { label: 'Checklist', value: 'Concluído ✓', ok: true, pos: { top: '3%', left: '0%' } },
  { label: 'Rota do dia', value: '6 visitas', ok: true, pos: { bottom: '6%', right: '0%' } },
  { label: 'Ordem de manutenção', value: 'OM 482 aberta', pos: { top: '0%', right: '2%' } },
  { label: 'Remessa', value: 'Entregue na obra ✓', ok: true, pos: { bottom: '8%', left: '1%' } },
  { label: 'Apontamento', value: '8,5 h de uso', pos: { top: '40%', right: '0%' } },
  { label: 'Devolução', value: 'Sem avarias ✓', ok: true, pos: { top: '36%', left: '0%' } },
  { label: 'Mov. de materiais', value: '12 itens', pos: { bottom: '0%', right: '32%' } },
];

const TROCA_MS = 2600;

export function ServicesHeroAnim() {
  const [fim, setFim] = useState(false);
  // o zoom só continua depois do vídeo; a imagem do último quadro (Safari, reduzir movimento) já é o final
  const [zoom, setZoom] = useState(false);
  // aviso mais novo na tela; o anterior continua visível até o próximo entrar
  const [atual, setAtual] = useState(1);

  const terminou = useCallback((video: boolean) => {
    setFim(true);
    setZoom(video);
  }, []);

  useEffect(() => {
    if (!fim || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setAtual((i) => (i + 1) % AVISOS.length), TROCA_MS);
    return () => window.clearInterval(t);
  }, [fim]);

  const anterior = (atual - 1 + AVISOS.length) % AVISOS.length;

  return (
    <figure className={`${s.svHero} ${fim ? s.svVivo : ''}`}>
      <div className={s.svFloat}>
        <div className={`${s.svZoom} ${zoom ? s.svZoomOn : ''}`}>
          <AnimVideo
            className={s.animVideo}
            src="/videos/services-celulares"
            width={1100}
            height={718}
            alt="Telas do aplicativo Sisloc Services em cinco celulares: home, checklist, tela inicial, rotas e inclusão de ordem de manutenção"
            onEnded={terminou}
          />
        </div>
      </div>
      {AVISOS.map((a, i) => (
        <span
          key={a.label}
          className={`${s.motionChip} ${s.svAviso} ${i === atual || i === anterior ? s.svOn : ''}`}
          data-tone={a.ok ? 'ok' : 'plain'}
          style={{ ...a.pos, '--k': i } as CSSProperties}
          aria-hidden
        >
          <small>{a.label}</small>
          <b>{a.value}</b>
        </span>
      ))}
    </figure>
  );
}
