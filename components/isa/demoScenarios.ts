// Exemplos das 3 ISAs no WhatsApp, a partir do conteúdo oficial da Sisloc.
// Cada cenário é uma sequência de mensagens (u = usuário, i = ISA) em HTML curto, tocada pelo demoEngine.
// Respeita os limites de cada ISA: Vendas consulta, monta propostas e cadastra; Analista responde em texto e
// relatório em PDF (não envia mais CSV), sem gráficos; Avisa só envia alertas programados, em texto, com
// intervalo mínimo de 12 h entre alertas repetidos. DADOS FICTÍCIOS.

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
  `<div class="alert-head${urgent ? ' urgent' : ''}"><span class="alert-ic">${bell}</span><b>${title}</b><small>ISA Avisa</small></div><p class="alert-txt">${text}</p>`;

const table = (head: string, tag: string, rows: [string, string][], foot?: string) =>
  `<div class="c-head">${head} <small>${tag}</small></div><div class="list-m">${rows
    .map(([a, b]) => `<div><span>${a}</span><span>${b}</span></div>`)
    .join('')}</div>${foot ? `<div class="c-foot">${foot}</div>` : ''}`;

const file = (kind: 'pdf', name: string, detail: string) =>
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
        '0:09',
        'ISA, faz uma proposta para a Construtora Alfa: duas plataformas tesoura de 10 metros, 30 dias, entrega na segunda.',
      ),
    },
    {
      i: table(
        'Proposta P-3187 · Construtora Alfa',
        'PROPOSTA',
        [
          ['Equipamento', '2× Plataforma tesoura 10 m'],
          ['Período', '30 dias'],
          ['Entrega', 'Segunda · 8h'],
          ['Valor total', 'R$ 6.960,00'],
        ],
        '<b>✓</b> Proposta registrada no Sisloc',
      ),
      card: true,
    },
    { i: 'Quer que eu envie a proposta para o contato da Alfa?' },
  ],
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
        'Lido na foto',
        'VISÃO COMPUTACIONAL',
        [
          ['Razão social', 'Construtora Horizonte Ltda.'],
          ['CNPJ', '12.345.678/0001-00'],
          ['Contato', 'Eng. Carla Mendes'],
          ['No Sisloc', 'Ainda sem cadastro'],
        ],
        '<b>✓</b> Cadastro criado no Sisloc',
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
      i: 'São <b>1.248 contratos ativos</b> em 312 clientes. Os maiores: Construtora Alfa (14), Andaimes Norte (11) e Eventos Prime (9). A lista completa vai no relatório.',
    },
    {
      i: file('pdf', 'Contratos_ativos_por_cliente.pdf', 'Relatório completo · 1.248 contratos'),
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
        'Bom dia! Aqui estão os indicadores que você escolheu receber neste horário.',
      ),
      card: true,
    },
    {
      i: table('Seus indicadores', 'SOB MEDIDA', [
        ['Faturamento de ontem', 'R$ 58,4 mil'],
        ['Contratos fechados', '12'],
        ['Equipamentos locados', '3.410'],
      ]),
      card: true,
    },
  ],
  [
    {
      i: alert('Resumo da manhã · 08:00', 'Tudo o que você pediu, em uma mensagem só.'),
      card: true,
    },
    {
      i: table(
        'Faturamento e notas',
        'INFORMAÇÃO COMPOSTA',
        [
          ['Faturamento de ontem', 'R$ 58,4 mil'],
          ['NF em aberto · #10482', 'R$ 6,8 mil'],
          ['NF em aberto · #10477', 'R$ 3,1 mil'],
        ],
        '<b>2</b> notas fiscais ainda em aberto',
      ),
      card: true,
    },
    { i: 'Um único resumo, em vez de dez mensagens soltas.' },
  ],
  [
    {
      i: alert(
        'Relatório da frota · 08:00',
        'Hoje você tem <b>3.410 equipamentos locados</b>, 87% da frota.',
      ),
      card: true,
    },
    {
      i: table(
        'Frota hoje',
        'CONTROLE DE ATIVOS',
        [
          ['Locados', '3.410'],
          ['Em manutenção', '46'],
          ['Reparo acima do prazo', '1'],
        ],
        '<b>Atenção:</b> plataforma 4471 em manutenção há 52 h (previsto: 48 h)',
      ),
      card: true,
    },
  ],
  [
    {
      i: alert(
        'Fora do esperado · 14:20',
        'Os contratos fechados hoje estão <b>40% abaixo</b> da média das terças-feiras.',
        true,
      ),
      card: true,
    },
    { i: 'Vale conferir com o time comercial antes do fim do dia.' },
  ],
];

export const DEMO_PERSONAS: DemoPersona[] = [
  {
    key: 'vendas',
    name: 'ISA Assistente de Vendas',
    chatName: 'ISA · Assistente de Vendas',
    avatar: '/isa/isa-face.webp',
    img: '/isa/isa-vendas.webp',
    tagline: 'A parceira ideal para aumentar a produtividade e vendas da sua locadora',
    intro:
      'Sua consultora comercial de bolso, integrada ao Sisloc. Consulte informações, identifique oportunidades, apoie negociações e dê mais autonomia ao time comercial.',
    slogan: 'Mais produtividade, menos esforço e mais contratos.',
    stepId: 'st',
    steps: [
      {
        num: '01 · PROPOSTAS',
        t: 'Criação de proposta',
        p: 'Diga o cliente, os equipamentos e o período: a ISA monta a proposta e registra no Sisloc, pronta para enviar.',
      },
      {
        num: '02 · VISÃO 360º',
        t: 'Raio-x do cliente',
        p: 'Antes da visita, peça o resumo: faturamento acumulado, contratos ativos, equipamentos locados e pendências, em PDF.',
      },
      {
        num: '03 · RADAR DE OBRAS',
        t: 'Prospecção por perto',
        p: 'Envie sua localização e veja clientes, obras e prospects em até 10 km, com o link direto para o GPS.',
      },
      {
        num: '04 · VISÃO COMPUTACIONAL',
        t: 'Da foto ao cadastro',
        p: 'Tire uma foto e a ISA identifica CNPJ, razão social e contato. Se ainda não tiver cadastro, ela já registra no Sisloc.',
      },
      {
        num: '05 · CONSULTAS RÁPIDAS',
        t: 'Tudo na palma da mão',
        p: 'Contratos, equipamentos, disponibilidade, obras, histórico de clientes e preços, na hora e sem ligar para a base.',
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
        t: 'Conversa com memória',
        p: 'Ela lembra do contexto das perguntas anteriores, então você aprofunda a análise sem repetir informações.',
      },
      {
        num: '03 · EXPORTAÇÃO INTELIGENTE',
        t: 'Exportação para análise',
        p: 'Quando o volume de dados é grande, ela manda o resumo na conversa e o relatório completo em PDF.',
      },
      {
        num: '04 · VISÃO INTEGRADA',
        t: 'Visão completa da operação',
        p: 'Junta dados do financeiro, do comercial e dos ativos para mostrar a saúde da locadora como um todo.',
      },
    ],
    scenarios: SC_ANALISTA,
  },
  {
    key: 'avisa',
    name: 'ISA Avisa',
    chatName: 'ISA Avisa',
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
        num: '01 · SOB MEDIDA',
        t: 'Alertas sob medida',
        p: 'Você escolhe quais indicadores acompanhar e em que horário quer receber cada alerta.',
      },
      {
        num: '02 · INFORMAÇÃO COMPOSTA',
        t: 'Tudo em um só resumo',
        p: 'Dados combinados em um único relatório organizado, em vez de dez mensagens soltas. Por exemplo, o faturamento do dia anterior junto com as notas fiscais em aberto.',
      },
      {
        num: '03 · CONTROLE DE ATIVOS',
        t: 'Controle da frota',
        p: 'Relatório das máquinas locadas e acompanhamento das que estão em manutenção. Se o reparo passar do prazo, você é o primeiro a saber.',
      },
      {
        num: '04 · FORA DO ESPERADO',
        t: 'Aviso fora do esperado',
        p: 'Se um indicador sair do esperado, ela avisa na hora, para você agir antes que o problema cresça.',
      },
    ],
    scenarios: SC_AVISA,
  },
];
