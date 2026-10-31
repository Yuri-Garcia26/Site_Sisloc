'use client';

// "Terminal" do hero que digita o que a ISA está fazendo, em loop.
import { useEffect, useState } from 'react';

type Line = { prompt?: boolean; text: string; extra?: string };
const PAIRS: [Line, Line][] = [
  [
    { prompt: true, text: 'ouvindo áudio do vendedor', extra: '(0:07)' },
    { text: 'pedido: visão 360º · Construtora Alfa' },
  ],
  [
    { prompt: true, text: 'consultando Sisloc ERP…' },
    { text: '14 contratos ativos · situação: em dia' },
  ],
  [
    { prompt: true, text: 'buscando obras num raio de 10 km…' },
    { text: '2 obras novas · rota enviada ao GPS' },
  ],
  [{ prompt: true, text: 'montando proposta #2341…' }, { text: 'PDF enviado · registrado no CRM' }],
];

function render(l: Line, typed?: string) {
  const full = l.text + (l.extra ? ' ' + l.extra : '');
  const shown = typed ?? full;
  const done = typed === undefined || typed.length >= full.length;
  if (!done)
    return (
      <>
        {l.prompt ? 'isa › ' : '✓ '}
        {shown}
      </>
    );
  return l.prompt ? (
    <>
      <span className="p">isa ›</span> {l.text}
      {l.extra && (
        <>
          {' '}
          <span className="dim">{l.extra}</span>
        </>
      )}
    </>
  ) : (
    <>
      <span className="ok">✓</span> {l.text}
    </>
  );
}

export default function TerminalTyping() {
  const [lines, setLines] = useState<{ l: Line; typed?: string }[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const timer = window.setTimeout(() =>
        setLines(
          PAIRS.slice(0, 2)
            .flat()
            .map((l) => ({ l })),
        ),
      );
      return () => window.clearTimeout(timer);
    }
    const timers: number[] = [];
    let alive = true,
      n = 0;
    const type = (l: Line, done: () => void) => {
      const full = l.text + (l.extra ? ' ' + l.extra : '');
      let i = 0;
      setLines((prev) => [...prev.slice(-3), { l, typed: '' }]);
      const t = window.setInterval(() => {
        if (!alive) return clearInterval(t);
        i += 2;
        setLines((prev) => {
          const c = [...prev];
          c[c.length - 1] = { l, typed: i >= full.length ? undefined : full.slice(0, i) };
          return c;
        });
        if (i >= full.length) {
          clearInterval(t);
          done();
        }
      }, 22);
      timers.push(t);
    };
    const loop = () => {
      if (!alive) return;
      const [a, b] = PAIRS[n++ % PAIRS.length];
      type(a, () =>
        timers.push(
          window.setTimeout(() => type(b, () => timers.push(window.setTimeout(loop, 1600))), 500),
        ),
      );
    };
    timers.push(window.setTimeout(loop, 1200));
    return () => {
      alive = false;
      timers.forEach((t) => {
        clearInterval(t);
        clearTimeout(t);
      });
    };
  }, []);

  return (
    <div className="term" aria-hidden="true">
      <div className="term-bar">
        <i />
        <i />
        <i />
        <span>isa@sisloc ~ assistente-de-vendas</span>
      </div>
      <div className="term-body">
        {lines.map((x, i) => (
          <div key={i}>{render(x.l, x.typed)}</div>
        ))}
      </div>
    </div>
  );
}
