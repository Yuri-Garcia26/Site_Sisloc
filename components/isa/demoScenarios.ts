// Cenários das demonstrações no WhatsApp: ISA Analista de Dados e ISA AVISA.
// Cada cenário é uma sequência de mensagens (u = usuário, i = ISA) com HTML curto, usado pelo demoEngine.
// DADOS FICTÍCIOS: revisar com o conteúdo das páginas isa.sisloc.com.br.

const bell =
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>';

const alert = (title: string, text: string) =>
  `<div class="alert-head"><span class="alert-ic">${bell}</span><b>${title}</b><small>ISA AVISA</small></div><p class="alert-txt">${text}</p>`;

const bars = (rows: [string, number, string][]) =>
  `<div class="mini-bars">${rows
    .map(
      ([label, value, shown], i) =>
        `<div><span>${label}</span><i><em style="--v:${Math.min(100, value)}%;--d:${(0.15 + i * 0.12).toFixed(2)}s"></em></i><b>${shown}</b></div>`,
    )
    .join('')}</div>`;

const audio = (seconds: string, transcript: string) =>
  `<div class="audio"><span class="play"><svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 1l7 4-7 4z" fill="#fff"/></svg></span><span class="wave">${Array.from(
    { length: 26 },
    (_, i) =>
      `<span style="--h:${6 + Math.round(Math.abs(Math.sin(i * 1.7)) * 16)}px;--dl:${(i * 0.05).toFixed(2)}s"></span>`,
  ).join(
    '',
  )}</span><span style="font-family:var(--mono);font-size:10px">${seconds}</span></div><span class="transcript">"${transcript}"</span>`;

export const SC_ANALISTA = [
  [
    { u: 'Como ficou a ocupação da frota em outubro?' },
    {
      i: '<div class="c-head">Ocupação · Outubro <small>SISLOC ERP</small></div><div class="c-grid"><div><small>Taxa de ocupação</small><strong>87%</strong></div><div><small>vs. setembro</small><strong class="okc">▲ 4,2 p.p.</strong></div><div><small>Contratos ativos</small><strong>1.248</strong></div><div><small>Equipamentos ociosos</small><strong>412</strong></div></div>',
      card: true,
    },
    { i: 'As plataformas puxaram a alta: 94% de ocupação, recorde do ano.' },
  ],
  [
    { u: 'Compare o faturamento das filiais com a meta do mês' },
    {
      i: `<div class="c-head">Meta do mês por filial <small>GESTÃO À VISTA</small></div>${bars([
        ['Belo Horizonte', 104, '104%'],
        ['São Paulo', 97, '97%'],
        ['Curitiba', 92, '92%'],
        ['Goiânia', 88, '88%'],
      ])}`,
      card: true,
    },
    {
      i: 'Goiânia está 12% abaixo da meta. Quer que eu liste os contratos de lá que vencem este mês?',
    },
  ],
  [
    { u: 'Quais equipamentos estão mais parados?' },
    {
      i: `<div class="c-head">Ociosidade · 30 dias <small>ANÁLISE</small></div>${bars([
        ['Geradores 40 kVA', 32, '32%'],
        ['Andaimes', 18, '18%'],
        ['Compactadores', 15, '15%'],
      ])}<div class="c-foot">Média da frota: <b>9%</b></div>`,
      card: true,
    },
    { i: 'Sugiro revisar a diária dos geradores: o preço está 14% acima da média da região.' },
  ],
  [
    { u: audio('0:05', 'ISA, como deve fechar o faturamento do trimestre?') },
    {
      i: '<div class="c-head">Projeção do trimestre <small>TENDÊNCIA</small></div><div class="spark-card"><svg viewBox="0 0 300 90" preserveAspectRatio="none"><path class="area" d="M0 72 L50 66 L100 60 L150 52 L200 40 L250 30 L300 18 L300 90 L0 90 Z"/><path class="line" d="M0 72 L50 66 L100 60 L150 52 L200 40"/><path class="proj" d="M200 40 L250 30 L300 18"/><circle cx="300" cy="18" r="4"/></svg><div class="spark-legend"><span><i></i>Realizado</span><span><i class="p"></i>Projeção</span></div></div>',
      card: true,
    },
    {
      i: 'Projeção de <b>R$ 3,7 mi</b>, 8% acima do trimestre anterior. Locação responde por 68%.',
    },
  ],
];

export const SC_AVISA = [
  [
    {
      i: alert(
        'Máquina parada',
        'Escavadeira 320 está sem locação há 3 dias no pátio de Contagem.',
      ),
      card: true,
    },
    { i: 'Há 2 propostas abertas pedindo escavadeira. Quer que eu avise o comercial?' },
    { u: 'Sim, avisa o time.' },
    { i: 'Pronto: João e Carla já receberam o alerta com as propostas.' },
  ],
  [
    {
      i: alert(
        'Nota fiscal pendente',
        'A remessa #10482 foi entregue ontem e ainda está sem NF emitida.',
      ),
      card: true,
    },
    { u: 'Avisa o faturamento, por favor.' },
    { i: 'Feito. O faturamento recebeu o alerta com o link da remessa.' },
  ],
  [
    {
      i: alert(
        'Fluxo de caixa',
        '<b>R$ 48 mil</b> vencem amanhã e a cobrança ainda não foi enviada.',
      ),
      card: true,
    },
    {
      i: '<div class="c-head">Títulos sem cobrança <small>CONTAS A RECEBER</small></div><div class="list-m"><div><span>Construtora Alfa</span><span>R$ 21,4 mil</span></div><div><span>Andaimes Norte</span><span>R$ 15,2 mil</span></div><div><span>Eventos Prime</span><span>R$ 11,4 mil</span></div></div>',
      card: true,
    },
    { i: 'Quer que eu envie os lembretes agora?' },
  ],
  [
    {
      i: alert('Contratos vencendo', '6 plataformas da Construtora Alfa vencem em 9 dias.'),
      card: true,
    },
    { u: 'Prepara a renovação.' },
    {
      i: '<div class="pdf"><span class="ic"></span><div><b>Renovacao_ConstrutoraAlfa.pdf</b><small>6 plataformas · 30 dias · pronta para revisar</small></div></div>',
      card: true,
    },
  ],
];
