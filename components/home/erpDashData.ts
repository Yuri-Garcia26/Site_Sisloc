// Painel animado do card do ERP: os exemplos que antes ficavam na seção "Gestão à Vista".
// DADOS ILUSTRATIVOS — não são números reais da Sisloc.

export type DashView = {
  /** Módulo do ERP (chip) que acende junto com este exemplo. */
  mod: string;
  title: string;
  sub: string;
  s: number[];
  k: [string, string, string][];
  dn: string;
  d: [string, number][];
  br: string;
  b: [string, number][];
  toast: string;
};

export const MONTHS = [
  'Nov',
  'Dez',
  'Jan',
  'Fev',
  'Mar',
  'Abr',
  'Mai',
  'Jun',
  'Jul',
  'Ago',
  'Set',
  'Out',
];
export const DONUT_COLORS = ['#ff7200', '#ffc27a', '#322b2a', '#c9ced8'];

export const VIEWS: DashView[] = [
  {
    mod: 'Locação',
    title: 'Taxa de ocupação da frota',
    sub: '% de equipamentos locados · 12 meses',
    s: [71, 73, 72, 76, 78, 77, 80, 82, 81, 84, 86, 87],
    k: [
      ['Ocupação', '87%', '▲ 4,2 p.p.'],
      ['Contratos ativos', '1.248', '▲ 6%'],
      ['Rental rate', '4,8% a.m.', '▲ 0,3'],
    ],
    dn: 'Frota por status',
    d: [
      ['Locado', 62],
      ['Disponível', 23],
      ['Manutenção', 11],
      ['Reservado', 4],
    ],
    br: 'Ocupação por filial',
    b: [
      ['Belo Horizonte', 91],
      ['São Paulo', 86],
      ['Curitiba', 82],
    ],
    toast: 'Contrato #10482 renovado por 30 dias',
  },
  {
    mod: 'Manutenção',
    title: 'Ordens de manutenção concluídas',
    sub: 'O.M. por mês · 12 meses',
    s: [38, 42, 40, 47, 45, 51, 49, 55, 53, 58, 60, 62],
    k: [
      ['Concluídas', '62', '▲ 3%'],
      ['Tempo médio', '6,2 h', '▼ 0,8 h'],
      ['Em aberto', '9', ''],
    ],
    dn: 'O.M. por tipo',
    d: [
      ['Preventiva', 58],
      ['Corretiva', 22],
      ['Em campo', 12],
      ['Aguard. peça', 8],
    ],
    br: 'Preventivas no prazo',
    b: [
      ['Linha amarela', 94],
      ['Plataformas', 89],
      ['Geradores', 85],
    ],
    toast: 'O.M. 2291 · preventiva concluída',
  },
  {
    mod: 'Financeiro',
    title: 'Inadimplência',
    sub: '% do contas a receber vencido · 12 meses',
    s: [6.8, 6.5, 6.9, 6.1, 5.8, 5.6, 5.9, 5.2, 4.9, 4.7, 4.4, 4.1],
    k: [
      ['A receber', 'R$ 3,2 mi', ''],
      ['Inadimplência', '4,1%', '▼ 2,7 p.p.'],
      ['Prazo médio', '32 dias', '▼ 4'],
    ],
    dn: 'Carteira por vencimento',
    d: [
      ['A vencer', 71],
      ['Até 30 dias', 18],
      ['31 a 60', 7],
      ['Mais de 60', 4],
    ],
    br: 'Recebido no prazo',
    b: [
      ['Construtoras', 93],
      ['Indústria', 90],
      ['Eventos', 84],
    ],
    toast: 'Boleto de R$ 18.420 compensado',
  },
  {
    mod: 'Gerencial',
    title: 'Faturamento',
    sub: 'R$ mil por mês · 12 meses',
    s: [820, 860, 845, 910, 955, 940, 1010, 1060, 1040, 1110, 1180, 1240],
    k: [
      ['Faturado no mês', 'R$ 1,24 mi', '▲ 5%'],
      ['Ticket médio', 'R$ 2.380', '▲ 3%'],
      ['Em 12 meses', '+51%', ''],
    ],
    dn: 'Receita por origem',
    d: [
      ['Locação', 68],
      ['Vendas', 14],
      ['Serviços', 11],
      ['Transporte', 7],
    ],
    br: 'Meta do mês por filial',
    b: [
      ['Belo Horizonte', 104],
      ['São Paulo', 97],
      ['Curitiba', 92],
    ],
    toast: 'Meta de BH batida: 104%',
  },
];
