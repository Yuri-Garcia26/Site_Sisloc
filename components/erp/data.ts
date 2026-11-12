import {
  BarChart3,
  Briefcase,
  FileText,
  KeyRound,
  Package,
  PieChart,
  Settings2,
  ShoppingCart,
  TrendingUp,
  Truck,
  Wallet,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

export type Modulo = { nome: string; icon: LucideIcon; itens: string[] };

/** Conteúdo de https://sisloc.com/solucoes/sisloc-sistema-de-gestao/ */
export const MODULOS_FINANCEIROS: Modulo[] = [
  {
    nome: 'Fiscal',
    icon: FileText,
    itens: ['Emissão de notas fiscais', 'Exportações fiscais', 'Fatura de locação'],
  },
  {
    nome: 'Financeiro',
    icon: Wallet,
    itens: ['Integrações bancárias', 'Contas a pagar e receber', 'Tesouraria e conciliação'],
  },
  {
    nome: 'Controladoria',
    icon: PieChart,
    itens: ['Controle de ativos', 'Balancete, DRE, Diário, Razão', 'Movimentação contábil'],
  },
  {
    nome: 'Suprimentos',
    icon: Package,
    itens: ['Controle de sublocação', 'Movimentação de estoque', 'Situação dos patrimônios'],
  },
  {
    nome: 'Compras',
    icon: ShoppingCart,
    itens: ['Solicitação de compras', 'Mapa de cotações', 'Entradas de estoque'],
  },
  { nome: 'Produção', icon: Settings2, itens: ['Ordem de produção', 'Ficha técnica', 'Bloco K'] },
];

export const MODULOS_GERENCIAIS: Modulo[] = [
  {
    nome: 'Comercial',
    icon: Briefcase,
    itens: ['Contratos', 'Propostas', 'Integração com o Força de Vendas Sisloc'],
  },
  {
    nome: 'Vendas',
    icon: TrendingUp,
    itens: ['Revenda de mercadorias', 'Vendas de usados', 'Impostos estaduais e federais'],
  },
  { nome: 'Transporte', icon: Truck, itens: ['Ordem de serviço', 'Faturamento'] },
  {
    nome: 'Gerencial',
    icon: BarChart3,
    itens: ['Auditoria de dados', 'Controle multiempresas', 'Controle de acessos'],
  },
  {
    nome: 'Locação',
    icon: KeyRound,
    itens: ['Remessas / Devoluções', 'Faturamento em lote', 'Complementos de locação'],
  },
  // TODO: no site atual a Manutenção repete os itens do Fiscal; confirmar a lista correta com o produto.
  {
    nome: 'Manutenção',
    icon: Wrench,
    itens: ['Emissão de notas fiscais', 'Exportações fiscais', 'Fatura de locação'],
  },
];

export const INTEGRACOES = [
  {
    tipo: 'Assinatura Digital',
    parceiro: 'Autentique',
    texto:
      'Assine contratos e documentos de forma totalmente online, com praticidade e segurança, de qualquer lugar e sem burocracia.',
  },
  {
    tipo: 'Validação de Dados',
    parceiro: 'DataValid',
    texto:
      'Garanta mais segurança na validação de cadastros dos seus clientes e evite fraudes, como documentos falsificados, roubos e estelionato.',
  },
  {
    tipo: 'Dados Interativos',
    parceiro: 'Power BI',
    texto:
      'Visualize e explore dados de forma avançada, tornando a tomada de decisões mais rápida e assertiva.',
  },
  {
    tipo: 'Omnichannel',
    parceiro: 'Chatloc',
    texto:
      'Centralize todas as interações dos clientes em um só lugar, seja por e-mail, chat ou redes sociais, e aumente a produtividade da sua equipe.',
  },
  {
    tipo: 'Desenvolvedores',
    parceiro: 'APIs Sisloc',
    texto:
      'Integre o Sisloc aos seus sistemas e aplicações com as APIs oficiais. Consulte a documentação completa.',
    href: 'https://docs.sisloc.com/',
  },
] as { tipo: string; parceiro: string; texto: string; href?: string }[];

/** Outros produtos da Sisloc que conversam com o ERP (links internos, sem repetir os cards da home). */
export const ALEM_DO_ERP = [
  {
    titulo: 'Força de Vendas',
    texto: 'CRM integrado ao módulo Comercial.',
    href: '/solucoes/forca-de-vendas/',
  },
  {
    titulo: 'Gestão Estratégica',
    texto: 'Indicadores e aprovações no celular.',
    href: '/solucoes/gestao-estrategica/',
  },
  {
    titulo: 'Sisloc Services',
    texto: 'Aplicativos para a equipe de campo.',
    href: '/solucoes/sisloc-services/',
  },
  {
    titulo: 'ISA',
    texto: 'A inteligência artificial da Sisloc no WhatsApp.',
    href: '/solucoes/isa/',
  },
];

/**
 * Dúvidas frequentes sobre o ERP. As respostas usam só o que já está nesta página
 * (módulos, portes, integrações, suporte). Revisar com o time antes de publicar.
 */
export const FAQ_ERP = [
  {
    q: 'O que é o Sisloc ERP?',
    a: 'É um sistema de gestão (ERP) especializado em locadoras de equipamentos e bens móveis. Reúne em um só lugar o que a locadora precisa, do orçamento à cobrança, em 12 módulos integrados.',
  },
  {
    q: 'Quais módulos o Sisloc ERP oferece?',
    a: 'Fiscal, Financeiro, Controladoria, Suprimentos, Compras, Produção, Comercial, Vendas, Transporte, Gerencial, Locação e Manutenção.',
  },
  {
    q: 'O Sisloc atende locadoras pequenas?',
    a: 'Sim. A Sisloc atende locadoras de pequeno, médio e grande porte, com planos que se adaptam ao tamanho da empresa e crescem junto com ela.',
  },
  {
    q: 'O Sisloc se integra a outros sistemas?',
    a: 'Sim. O Sisloc se integra a ferramentas como Autentique (assinatura digital), DataValid (validação de dados), Power BI e Chatloc, e oferece APIs oficiais documentadas em docs.sisloc.com.',
  },
  {
    q: 'Como funciona o suporte da Sisloc?',
    a: 'O cliente Sisloc tem uma Central de Atendimentos com chamados ilimitados, também pelo WhatsApp, com equipe especializada em locação.',
  },
];
