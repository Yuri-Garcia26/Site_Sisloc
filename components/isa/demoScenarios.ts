// Exemplos das 3 ISAs no WhatsApp, a partir do conteúdo oficial da Sisloc.
// Cada cenário é uma sequência de mensagens (u = usuário, i = ISA) em HTML curto, tocada pelo demoEngine.
// Respeita os limites de cada ISA: Vendas só consulta; Analista responde em texto e CSV, sem gráficos;
// AVISA só envia alertas programados, em texto. DADOS FICTÍCIOS.

export type DemoStep = { num: string; t: string; p: string };
export type DemoPersona = {
  key: 'vendas' | 'analista' | 'avisa';
  name: string;
  chatName: string;
  avatar: string;
  img: string;
  tagline: string;
  intro: string;
  slogan: string;
  exclusive?: boolean;
  stepId: string;
  steps: DemoStep[];
  scenarios: unknown[];
};

const bell =
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>';

const alert = (title: string, text: string, urgent = false) =>
  `<div class="alert-head${urgent ? ' urgent' : ''}"><span class="alert-ic">${bell}</span><b>${title}</b><small>ISA AVISA</small></div><p class="alert-txt">${text}</p>`;

const table = (head: string, tag: string, rows: [string, string][], foot?: string) =>
  `<div class="c-head">${head} <small>${tag}</small></div><div class="list-m">${rows
    .map(([a, b]) => `<div><span>${a}</span><span>${b}</span></div>`)
    .join('')}</div>${foot ? `<div class="c-foot">${foot}</div>` : ''}`;

const file = (kind: 'pdf' | 'csv', name: string, detail: string) =>
  `<div class="pdf"><span class="ic ${kind}"></span><div><b>${name}</b><small>${detail}</small></div></div>`;

const audio = (seconds: string, transcript: string) =>
  `<div class="audio"><span class="play"><svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 1l7 4-7 4z" fill="#fff"/></svg></span><span class="wave">${Array.from(
    { length: 26 },
    (_, i) =>
      `<span style="--h:${6 + Math.round(Math.abs(Math.sin(i * 1.7)) * 16)}px;--dl:${(i * 0.05).toFixed(2)}s"></span>`,
  ).join(
    '',
  )}</span><span style="font-family:var(--mono);font-size:10px">${seconds}</span></div><span class="transcript">"${transcript}"</span>`;

const location =
  '<div style="display:flex;gap:8px;align-items:center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg><b>Localização atual</b></div>';

const minimap =
  '<div class="c-head">Radar de Obras · até 10 km <small>GEOLOCALIZAÇÃO</small></div><div class="minimap"><svg viewBox="0 0 300 150" preserveAspectRatio="none"><g stroke="#2a3144" stroke-width="5" fill="none"><path d="M0 40 L300 55"/><path d="M0 110 L300 95"/><path d="M70 0 L90 150"/><path d="M210 0 L190 150"/><path d="M0 0 L300 150" stroke-width="3"/></g><circle cx="150" cy="75" r="62" fill="none" stroke="rgba(255,114,0,.35)" stroke-dasharray="4 4"/></svg><div class="radar"></div><span class="me-dot"></span></div><div class="legend-m"><span><i style="background:#4ade80"></i>3 clientes</span><span><i style="background:#ff7200"></i>2 obras</span><span><i style="background:#7dd3fc"></i>4 prospects</span></div><div class="list-m"><div><span>Obra Residencial Ipê</span><span>1,8 km</span></div><div><span>Cliente Andaimes Norte</span><span>3,2 km</span></div></div><a class="c-btn" href="#familia">Abrir rota no GPS →</a>';

const placa =
  '<div class="placa"><div class="board"><b>EDIFÍCIO AURORA</b>Construtora Horizonte Ltda.<br>CNPJ 12.345.678/0001-00<br>Av. Afonso Pena, 3200 · BH<br>Resp. técnica: Eng. Carla Mendes</div><span class="post l"></span><span class="post r"></span></div>ISA, pesquisa se essa obra já está no nosso sistema';

const SC_VENDAS = [
  [
    {
      u: audio(
        '0:07',
        'ISA, me dá um resumo da Construtora Alfa. Preciso ver o que eles têm locado antes da reunião.',
      ),
    },
    {
      i: '<div class="c-head">Construtora Alfa · Visão 360º <small>SISLOC</small></div><div class="c-grid"><div><small>Faturamento acumulado</small><strong>R$ 486 mil</strong></div><div><small>Contratos ativos</small><strong>14</strong></div><div><small>Equipamentos locados</small><strong>38</strong></div><div><small>Pendências financeiras</small><strong class="okc">Nenhuma</strong></div></div>',
      card: true,
    },
    { i: file('pdf', 'Visao360_ConstrutoraAlfa.pdf', 'Relatório completo do cliente'), card: true },
  ],
  [
    { u: `${location}Estou na Av. Afonso Pena. O que tem de cliente ou obra perto daqui?` },
    { i: minimap, card: true, map: true },
  ],
  [
    { u: placa, scan: true },
    {
      i: table(
        'Encontrado no Sisloc',
        'VISÃO COMPUTACIONAL',
        [
          ['Empresa', 'Construtora Horizonte'],
          ['CNPJ', '12.345.678/0001-00'],
          ['Cliente desde', '2019'],
          ['Contratos encerrados', '3'],
        ],
        '<b>✓</b> Já é cliente: histórico enviado para você',
      ),
      card: true,
    },
  ],
  [
    { u: 'Temos quantas miniescavadeiras disponíveis para locação imediata na filial principal?' },
    {
      i: 'Na filial principal: <b>4 miniescavadeiras</b> disponíveis agora. Mais 2 voltam de locação na sexta.',
    },
    { u: 'E o último preço para a Rocha Engenharia no gerador de 500 kVA?' },
    {
      i: table('Último preço praticado', 'CONSULTA', [
        ['Cliente', 'Rocha Engenharia'],
        ['Equipamento', 'Gerador 500 kVA'],
        ['Valor', 'R$ 9.800/mês'],
        ['Contrato', '#2290 · março'],
      ]),
      card: true,
    },
  ],
];

const SC_ANALISTA = [
  [
    { u: 'Como está a inadimplência hoje?' },
    {
      i: '<div class="c-head">Inadimplência · hoje <small>FINANCEIRO</small></div><div class="c-grid"><div><small>Taxa</small><strong>4,1%</strong></div><div><small>vs. mês anterior</small><strong class="okc">▼ 0,6 p.p.</strong></div><div><small>Valor vencido</small><strong>R$ 132 mil</strong></div><div><small>Títulos vencidos</small><strong>27</strong></div></div>',
      card: true,
    },
    { i: '68% do valor vencido está em títulos de até 30 dias.' },
  ],
  [
    { u: 'Qual foi o faturamento de maio?' },
    { i: 'Faturamento de maio: <b>R$ 1,24 mi</b>, 5% acima de abril.' },
    { u: 'E quanto disso foi na filial Sul?' },
    { i: 'Na filial Sul: <b>R$ 312 mil</b> em maio, 25% do total da empresa.' },
  ],
  [
    { u: 'Me passa todos os contratos ativos por cliente' },
    {
      i: 'São <b>1.248 contratos ativos</b> em 312 clientes. Os maiores: Construtora Alfa (14), Andaimes Norte (11) e Eventos Prime (9). A lista completa vai no arquivo.',
    },
    {
      i: file('csv', 'contratos_ativos_por_cliente.csv', '1.248 linhas · abra no Excel ou no BI'),
      card: true,
    },
  ],
  [
    { u: audio('0:05', 'ISA, como está a saúde da operação esta semana?') },
    {
      i: table('Visão integrada · semana', 'SISLOC', [
        ['A receber (7 dias)', 'R$ 486 mil'],
        ['Orçamentos em aberto', '38'],
        ['Frota disponível', '23%'],
        ['Em manutenção', '11%'],
      ]),
      card: true,
    },
    { i: 'Ponto de atenção: 6 geradores estão em manutenção há mais de 5 dias.' },
  ],
];

const SC_AVISA = [
  [
    {
      i: alert(
        'Resumo diário · 07:00',
        'Bom dia! Conforme planejado, aqui está o seu resumo de faturamento e pendências de hoje.',
      ),
      card: true,
    },
    {
      i: table(
        'Faturamento de ontem',
        'FINANCEIRO',
        [
          ['Total faturado', 'R$ 58,4 mil'],
          ['NF em aberto · #10482', 'R$ 6,8 mil'],
          ['NF em aberto · #10477', 'R$ 3,1 mil'],
        ],
        '<b>2</b> notas fiscais ainda em aberto',
      ),
      card: true,
    },
    { i: 'Tudo sob controle para começarmos bem a quarta-feira.' },
  ],
  [
    {
      i: alert(
        'Relatório de ativos · 08:00',
        'Hoje você tem <b>3.410 equipamentos locados</b>, 87% da frota.',
      ),
      card: true,
    },
    {
      i: table('Locados por categoria', 'ATIVOS', [
        ['Andaimes', '1.380'],
        ['Plataformas', '412'],
        ['Geradores', '96'],
        ['Linha amarela', '54'],
      ]),
      card: true,
    },
  ],
  [
    {
      i: alert(
        'Manutenção · 10:00',
        'Plataforma 12 m (patrimônio 4471) em manutenção há <b>52 h</b>. Previsto: 48 h.',
      ),
      card: true,
    },
    {
      i: alert(
        'Manutenção · 13:00',
        'Ainda em manutenção: <b>55 h</b>, 7 h acima do planejado. Vale cobrar agilidade da oficina.',
        true,
      ),
      card: true,
    },
  ],
  [
    {
      i: table(
        'Relatório consolidado · segunda',
        'INFORMAÇÃO COMPOSTA',
        [
          ['Faturamento de ontem', 'R$ 58,4 mil'],
          ['NFs em aberto', '2 · R$ 9,9 mil'],
          ['Equipamentos locados', '3.410'],
          ['Manutenção acima do prazo', '1'],
        ],
        '<b>Urgente:</b> plataforma 4471 acima do prazo de reparo',
      ),
      card: true,
    },
    { i: 'Um único resumo, em vez de dez mensagens. Menos surpresas, mais controle.' },
  ],
];

export const DEMO_PERSONAS: DemoPersona[] = [
  {
    key: 'vendas',
    name: 'ISA Assistente de Vendas',
    chatName: 'ISA · Assistente de Vendas',
    avatar: '/isa/isa-face.webp',
    img: '/isa/isa-vendas.webp',
    tagline: 'A parceira ideal para aumentar a produtividade e as vendas da sua empresa',
    intro:
      'Sua consultora comercial de bolso: leva os dados do Sisloc para o WhatsApp para você responder o cliente na hora, por texto, áudio, foto ou localização.',
    slogan: 'Mais produtividade, menos esforço e mais contratos.',
    stepId: 'st',
    steps: [
      {
        num: '01 · VISÃO 360º',
        t: 'Raio-x do cliente',
        p: 'Antes da visita, peça o resumo: faturamento acumulado, contratos ativos, equipamentos locados e pendências, em PDF.',
      },
      {
        num: '02 · RADAR DE OBRAS',
        t: 'Prospecção por perto',
        p: 'Envie sua localização e veja clientes, obras e prospects em até 10 km, com o link direto para o GPS.',
      },
      {
        num: '03 · VISÃO COMPUTACIONAL',
        t: 'Foto da placa ou do cartão',
        p: 'Fotografe a placa da obra ou um cartão de visitas: a ISA identifica o CNPJ e busca no Sisloc.',
      },
      {
        num: '04 · CONSULTAS RÁPIDAS',
        t: 'Estoque e preços',
        p: 'Disponibilidade na filial e último preço praticado para o cliente, sem ligar para a base.',
      },
    ],
    scenarios: SC_VENDAS,
  },
  {
    key: 'analista',
    name: 'ISA Analista de Dados',
    chatName: 'ISA · Analista de Dados',
    avatar: '/isa/isa-analista-face.webp',
    img: '/isa/isa-analista.webp',
    tagline: 'Sua parceira estratégica para decisões rápidas e gestão de alta performance',
    intro:
      'Um Diretor de Operações disponível 24 horas: traduz o Sisloc em respostas no WhatsApp, com memória de conversa e o arquivo completo quando você precisa de profundidade.',
    slogan: 'Menos burocracia, mais estratégia. Onde você estiver.',
    stepId: 'sd',
    steps: [
      {
        num: '01 · CLAREZA IMEDIATA',
        t: 'Indicadores em tempo real',
        p: 'Faturamento, inadimplência e ocupação da frota em segundos, sem esperar o relatório do fim do dia.',
      },
      {
        num: '02 · MEMÓRIA DE CONTEXTO',
        t: 'Conversa que continua',
        p: 'Pergunte o faturamento de maio e emende: “e na filial Sul?”. Ela entende do que você está falando.',
      },
      {
        num: '03 · EXPORTAÇÃO INTELIGENTE',
        t: 'Resumo e arquivo CSV',
        p: 'Com muitos dados, você recebe o resumo no WhatsApp e o CSV completo para abrir no Excel ou no BI.',
      },
      {
        num: '04 · VISÃO INTEGRADA',
        t: 'Financeiro, comercial e ativos',
        p: 'Uma pergunta cruza contas a receber, orçamentos e disponibilidade da frota.',
      },
    ],
    scenarios: SC_ANALISTA,
  },
  {
    key: 'avisa',
    name: 'ISA AVISA',
    chatName: 'ISA AVISA',
    avatar: '/isa/isa-avisa-face.webp',
    img: '/isa/isa-avisa.webp',
    tagline: 'O seu Assessor Executivo Pessoal de Alta Performance',
    intro:
      'A inteligência que não espera ser questionada: você define o que quer saber e quando, e ela avisa no WhatsApp, com dados consolidados em uma mensagem só.',
    slogan: 'Menos surpresas, mais controle. Sua empresa monitorada 24/7.',
    exclusive: true,
    stepId: 'sa',
    steps: [
      {
        num: '01 · GESTÃO FINANCEIRA',
        t: 'Faturamento e NFs em aberto',
        p: 'Todo dia cedo, o faturamento do dia anterior somado às notas fiscais que ainda estão em aberto.',
      },
      {
        num: '02 · CONTROLE DE ATIVOS',
        t: 'Máquinas locadas hoje',
        p: 'Um relatório diário de tudo que está locado, para o controle absoluto do patrimônio.',
      },
      {
        num: '03 · MANUTENÇÃO',
        t: 'Alerta a cada 3 horas',
        p: 'Para itens críticos: se o reparo passar do planejado, você é o primeiro a saber.',
      },
      {
        num: '04 · INFORMAÇÃO COMPOSTA',
        t: 'Tudo em uma mensagem',
        p: 'Em vez de dez mensagens, um único relatório consolidado, fácil de ler no celular.',
      },
    ],
    scenarios: SC_AVISA,
  },
];
