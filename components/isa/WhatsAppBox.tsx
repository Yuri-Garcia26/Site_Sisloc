'use client';

// Caixa no estilo WhatsApp do hero: mostra a conversa da ISA que está em destaque.
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { usePersona } from './PersonaContext';
import { ChatMsg, PERSONAS } from './personas';

const WAVE = Array.from({ length: 24 }, (_, i) => 5 + Math.round(Math.abs(Math.sin(i * 1.9)) * 14));

function hhmm() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function Ticks() {
  return (
    <svg
      width="16"
      height="11"
      viewBox="0 0 16 11"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M1 6l3 3 6-7" />
      <path d="M6 8.5l.8.6 6-7" />
    </svg>
  );
}

function Body({ m }: { m: ChatMsg }) {
  if ('audio' in m) {
    return (
      <div className="aud">
        <span className="pl" />
        <span className="wv">
          {WAVE.map((h, i) => (
            <span key={i} style={{ '--h': `${h}px` } as React.CSSProperties} />
          ))}
        </span>
        <span style={{ fontSize: 11, color: '#aebac1' }}>{m.audio}</span>
      </div>
    );
  }
  const parts = 'bold' in m && m.bold ? m.text.split('{b}') : [m.text];
  const text = (
    <>
      {parts[0]}
      {parts.length > 1 && (
        <>
          <b>{(m as { bold: string }).bold}</b>
          {parts[1]}
        </>
      )}
    </>
  );
  if ('alert' in m && m.alert) {
    return (
      <div className="alert">
        <i>
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="2.4"
          >
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          </svg>
        </i>
        <span>{text}</span>
      </div>
    );
  }
  return text;
}

export default function WhatsAppBox() {
  const { index, run, reduced } = usePersona();
  const [shown, setShown] = useState<{ m: ChatMsg; t: string }[]>([]);
  const [typing, setTyping] = useState(false);
  const p = PERSONAS[index];

  useEffect(() => {
    const timers: number[] = [];
    // A troca de ISA limpa a conversa no tique seguinte: setState direto no efeito renderiza em cascata.
    timers.push(
      window.setTimeout(() => {
        setTyping(false);
        setShown(reduced && run !== 0 ? p.chat.map((m) => ({ m, t: hhmm() })) : []);
      }),
    );
    if (run === 0 || reduced) return () => timers.forEach(clearTimeout);
    let k = 0,
      alive = true;
    const next = () => {
      if (!alive || k >= p.chat.length) return;
      const m = p.chat[k++];
      const add = () => {
        setTyping(false);
        setShown((s) => [...s, { m, t: hhmm() }].slice(-4));
        timers.push(window.setTimeout(next, m.from === 'user' ? 1300 : 1500));
      };
      if (m.from === 'isa') {
        setTyping(true);
        timers.push(window.setTimeout(add, 1100));
      } else add();
    };
    timers.push(window.setTimeout(next));
    return () => {
      alive = false;
      timers.forEach(clearTimeout);
    };
  }, [run, index, reduced, p.chat]);

  return (
    <div className="wa" aria-hidden="true">
      <div className="wa-head">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#aebac1"
          strokeWidth="2"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
        <Image src="/isa/isa-face.webp" width={96} height={96} alt="" />
        <div>
          <b>{p.waName}</b>
          <small className={typing ? 'typing-st' : undefined}>
            {typing ? 'digitando…' : 'online'}
          </small>
        </div>
        <span className="wa-ic">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="2" y="6" width="14" height="12" rx="2" />
            <path d="M16 10l6-3v10l-6-3" />
          </svg>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
          </svg>
        </span>
      </div>
      <div className="wa-body">
        <span className="wa-day">HOJE</span>
        {shown.map(({ m, t }, i) => (
          <div key={`${run}-${i}`} className={`wb ${m.from === 'user' ? 'out' : 'in'}`}>
            <Body m={m} />
            <span className="meta">
              {t}
              {m.from === 'user' && <Ticks />}
            </span>
          </div>
        ))}
        {typing && (
          <div className="wa-typing">
            <i />
            <i />
            <i />
          </div>
        )}
      </div>
      <div className="wa-foot">
        <span className="wa-field">Mensagem</span>
        <span className="wa-mic">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
          </svg>
        </span>
      </div>
    </div>
  );
}
