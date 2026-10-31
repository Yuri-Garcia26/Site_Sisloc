'use client';
// Mensagens da ISA digitadas no bloco de contato.
import { useEffect, useState } from 'react';

const MSGS = [
  'Estou pronta para ajudar o seu time a vender mais.',
  'Posso mostrar a visão 360º de um cliente seu na demonstração.',
  'Me conta: quantos vendedores trabalham em campo na sua locadora?',
];

export default function IsaCtaTyping() {
  const [txt, setTxt] = useState(MSGS[0]);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers: number[] = [];
    let n = 1,
      alive = true;
    const next = () => {
      if (!alive) return;
      const s = MSGS[n++ % MSGS.length];
      let i = 0;
      const t = window.setInterval(() => {
        i++;
        setTxt(s.slice(0, i));
        if (i >= s.length) {
          clearInterval(t);
          timers.push(window.setTimeout(next, 3600));
        }
      }, 30);
      timers.push(t);
    };
    timers.push(window.setTimeout(next, 5000));
    return () => {
      alive = false;
      timers.forEach((t) => {
        clearInterval(t);
        clearTimeout(t);
      });
    };
  }, []);
  return <span className="caret">{txt}</span>;
}
