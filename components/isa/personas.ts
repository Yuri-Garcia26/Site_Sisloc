// As 3 ISAs: textos do destaque e conversas simuladas da caixa estilo WhatsApp.
// DADOS FICTÍCIOS nas conversas — apenas demonstração.

export type ChatMsg =
  | { from: 'user'; text: string }
  | { from: 'user'; audio: string }
  | { from: 'isa'; text: string; bold?: string; alert?: boolean };

export type Persona = {
  key: 'vendas' | 'analista' | 'avisa';
  kicker: string;
  name: string;
  short: string;
  speechName: string;
  speechRest: string;
  waName: string;
  img: string;
  face: string;
  exclusive?: boolean;
  chat: ChatMsg[];
};

export const PERSONAS: Persona[] = [
  {
    key: 'vendas',
    kicker: 'ISA 01 / 03 · VENDAS',
    name: 'Assistente de Vendas',
    short: 'Impulsiona oportunidades e ajuda a fechar mais contratos.',
    speechName: 'ISA Assistente de Vendas',
    speechRest: 'Precisa consultar um cliente ou criar uma proposta? Fala comigo!',
    waName: 'ISA · Assistente de Vendas',
    img: '/isa/isa-vendas.webp',
    face: '/isa/isa-face.webp',
    chat: [
      { from: 'user', audio: '0:07' },
      {
        from: 'isa',
        bold: '14 contratos ativos',
        text: 'Construtora Alfa: {b}, situação financeira em dia. 6 plataformas vencem em 9 dias.',
      },
      { from: 'isa', text: 'Quer o relatório Visão 360º completo em PDF?' },
    ],
  },
  {
    key: 'analista',
    kicker: 'ISA 02 / 03 · DADOS',
    name: 'Analista de Dados',
    short: 'Transforma dados em insights para decidir melhor.',
    speechName: 'ISA Analista de Dados',
    speechRest: 'Quer saber um número da sua locadora? É só perguntar!',
    waName: 'ISA · Analista de Dados',
    img: '/isa/isa-analista.webp',
    face: '/isa/isa-analista-face.webp',
    chat: [
      { from: 'user', text: 'Como ficou a ocupação da frota em outubro?' },
      {
        from: 'isa',
        bold: '87%',
        text: 'Ocupação de {b}, 4,2 p.p. acima de setembro. As plataformas puxaram a alta.',
      },
      { from: 'isa', text: 'Geradores ficaram 12% ociosos. Sugiro revisar o preço da diária.' },
    ],
  },
  {
    key: 'avisa',
    kicker: 'ISA 03 / 03 · AVISA',
    name: 'ISA Avisa',
    short: 'Alertas inteligentes para você agir antes que o problema aconteça.',
    speechName: 'ISA Avisa',
    speechRest:
      'Faturamento de ontem, máquinas locadas ou manutenção atrasada? Escolha o que monitorar e quando. Eu cuido do resto!',
    waName: 'ISA Avisa',
    img: '/isa/isa-avisa.webp',
    face: '/isa/isa-avisa-face.webp',
    exclusive: true,
    chat: [
      {
        from: 'isa',
        alert: true,
        bold: 'Máquina parada:',
        text: '{b} Escavadeira 320 sem locação há 3 dias no pátio de Contagem.',
      },
      {
        from: 'isa',
        alert: true,
        bold: 'Nota fiscal pendente:',
        text: '{b} a remessa #10482 foi entregue ontem e ainda está sem NF.',
      },
      { from: 'isa', text: 'Tudo sob controle para começarmos bem a quarta-feira.' },
    ],
  },
];

export const PERSONA_DURATION = 7800; // ms em cada ISA antes de trocar
