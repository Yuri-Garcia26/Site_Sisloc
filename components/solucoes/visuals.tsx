'use client';

// Ilustrações animadas das páginas de produto (dados fictícios, sem telas reais do sistema):
// funil do Força de Vendas, painel do Gestão à Vista, aprovações do Sisloc Gerencia e a vistoria
// de devolução do Services. Cada uma só anima com a ilustração na tela e para com "reduzir movimento".
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Check, CircleCheck, FileSignature, ShoppingCart, Wallet } from 'lucide-react';
import s from './Solucoes.module.css';

/** Barra de status do celular: hora à esquerda, sinal e bateria à direita, com a "ilha" no meio. */
export function PhoneStatus({ dark }: { dark?: boolean }) {
  return (
    <div className={s.status} data-dark={dark || undefined}>
      <span>9:41</span>
      <i className={s.island} />
      <span className={s.statusIc}>
        <svg viewBox="0 0 18 12" width="17" height="11">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 26 12" width="24" height="11">
          <rect
            x="0.5"
            y="0.5"
            width="22"
            height="11"
            rx="3"
            fill="none"
            stroke="currentColor"
            opacity=".45"
          />
          <rect x="2.5" y="2.5" width="16" height="7" rx="1.6" />
          <rect x="24" y="4" width="1.6" height="4" rx=".8" opacity=".45" />
        </svg>
      </span>
    </div>
  );
}

/** Índice que avança a cada `ms` enquanto o elemento está visível. */
function useCycle(n: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.3 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!on || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setI((v) => (v + 1) % n), ms);
    return () => clearTimeout(t);
  }, [i, on, n, ms]);
  return [ref, i, on] as const;
}

const DEALS = [
  { cli: 'Construtora Alfa', etapa: 'Proposta assinada', valor: 'R$ 18.400' },
  { cli: 'Obras Ribeiro', etapa: 'Oportunidade criada', valor: 'R$ 7.900' },
  { cli: 'Engemix Locações', etapa: 'Proposta enviada', valor: 'R$ 12.300' },
];

/** Força de Vendas: funil com as 4 etapas e um negócio avançando. */
export function CrmPipeline() {
  const [ref, i, on] = useCycle(DEALS.length, 2800);
  const deal = DEALS[i];
  return (
    <div ref={ref} className={`${s.vis} ${s.crm}`} data-on={on || undefined} aria-hidden="true">
      <div className={s.visHead}>
        <b>Funil de vendas</b>
        <span className={s.live}>
          <i /> este mês
        </span>
      </div>
      <ul className={s.crmFunnel}>
        {[
          ['Prospecção', 128, '100%'],
          ['Oportunidades', 86, '76%'],
          ['Propostas', 54, '54%'],
          ['Fechamento', 31, '34%'],
        ].map(([t, n, w], k) => (
          <li key={t} style={{ '--w': w, '--k': k } as CSSProperties}>
            <span>{t}</span>
            <b>{n}</b>
          </li>
        ))}
      </ul>
      <div className={s.crmKpis}>
        <span>
          <small>Conversão</small>
          <b>24%</b>
        </span>
        <span>
          <small>Propostas digitais</small>
          <b>100%</b>
        </span>
      </div>
      <div key={i} className={s.toast}>
        <span className={s.toastIc}>
          <FileSignature size={16} />
        </span>
        <span>
          <b>{deal.etapa}</b>
          <small>
            {deal.cli} · {deal.valor}
          </small>
        </span>
      </div>
    </div>
  );
}

/** Gestão à Vista: ocupação, faturamento por mês e um aviso de aprovação do Gerencia. */
export function BiDashboard() {
  const [ref, i, on] = useCycle(3, 2600);
  const bars = [38, 52, 46, 64, 58, 76, 88];
  const avisos = [
    { t: 'Pedido de compra aprovado', d: 'R$ 12.400 · agora mesmo' },
    { t: 'Contas a pagar liberadas', d: '6 títulos · R$ 31.900' },
    { t: 'Solicitação de compra aprovada', d: 'Peças de reposição' },
  ];
  return (
    <div ref={ref} className={`${s.vis} ${s.bi}`} data-on={on || undefined} aria-hidden="true">
      <div className={s.visHead}>
        <b>Gestão à Vista</b>
        <span className={s.live}>
          <i /> ao vivo
        </span>
      </div>
      <div className={s.biRow}>
        <div className={s.biRing}>
          <svg viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="32" />
            <circle cx="40" cy="40" r="32" className={s.biRingOn} pathLength={100} />
          </svg>
          <span>
            <b>87%</b>
            <small>Ocupação</small>
          </span>
        </div>
        <div className={s.biBars}>
          <small>Faturamento · 7 meses</small>
          <div>
            {bars.map((h, k) => (
              <i key={k} style={{ '--h': `${h}%`, '--k': k } as CSSProperties} />
            ))}
          </div>
        </div>
      </div>
      <div className={s.biKpis}>
        {[
          ['Contratos ativos', '1.248'],
          ['Rental rate', '6,1%'],
          ['Inadimplência', '2,4%'],
        ].map(([t, v]) => (
          <span key={t}>
            <small>{t}</small>
            <b>{v}</b>
          </span>
        ))}
      </div>
      <div key={i} className={s.toast}>
        <span className={`${s.toastIc} ${s.toastOk}`}>
          <Check size={16} strokeWidth={3} />
        </span>
        <span>
          <b>{avisos[i].t}</b>
          <small>{avisos[i].d}</small>
        </span>
      </div>
    </div>
  );
}

const PENDENTES = [
  { icon: ShoppingCart, t: 'Solicitação de compra', d: 'Peças · Filial Contagem', v: 'R$ 3.250' },
  { icon: ShoppingCart, t: 'Pedido de compra', d: 'Fornecedor Hidrotec', v: 'R$ 12.400' },
  { icon: Wallet, t: 'Contas a pagar', d: '6 títulos vencendo hoje', v: 'R$ 31.900' },
];

/** Sisloc Gerencia: aprovações sendo feitas uma a uma no celular. */
export function Approvals() {
  const [ref, i, on] = useCycle(PENDENTES.length + 1, 1500);
  return (
    <div ref={ref} className={s.phone} data-on={on || undefined} aria-hidden="true">
      <PhoneStatus />
      <div className={s.phoneBar}>
        <b>Sisloc Gerencia</b>
        <small>Aprovações</small>
      </div>
      <ul className={s.approvals}>
        {PENDENTES.map(({ icon: Icon, t, d, v }, k) => (
          <li key={t} data-ok={k < i || undefined}>
            <span className={s.apIc}>
              <Icon size={16} />
            </span>
            <span className={s.apTxt}>
              <b>{t}</b>
              <small>{d}</small>
            </span>
            <span className={s.apVal}>{v}</span>
            <span className={s.apBtn}>
              <span>Aprovar</span>
              <span>
                <Check size={13} strokeWidth={3} /> Aprovado
              </span>
            </span>
          </li>
        ))}
      </ul>
      <p className={s.apFoot}>
        {i >= PENDENTES.length
          ? 'Tudo aprovado. Nada parado.'
          : `${PENDENTES.length - i} ${PENDENTES.length - i > 1 ? 'pendentes' : 'pendente'}`}
      </p>
    </div>
  );
}

const ITENS_DEVOLUCAO = [
  'Checklist do equipamento',
  'Fotos e avarias registradas',
  'Assinatura do responsável',
  'Equipamento disponível',
];

/** Services · Devolução: vistoria sendo concluída item a item. */
export function ReturnCheck() {
  const [ref, i, on] = useCycle(ITENS_DEVOLUCAO.length + 1, 1300);
  return (
    <div ref={ref} className={s.phone} data-on={on || undefined} aria-hidden="true">
      <PhoneStatus />
      <div className={s.phoneBar}>
        <b>Devolução</b>
        <small>Retroescavadeira · Contrato 4821</small>
      </div>
      <ul className={s.checks}>
        {ITENS_DEVOLUCAO.map((t, k) => (
          <li key={t} data-ok={k < i || undefined}>
            <CircleCheck size={18} />
            {t}
          </li>
        ))}
      </ul>
      <p className={s.apFoot}>
        {i >= ITENS_DEVOLUCAO.length ? 'Devolução concluída' : 'Vistoria em andamento'}
      </p>
    </div>
  );
}
