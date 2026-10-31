import { externalLinks } from './company';
import { pages } from './seo';

// Sistemas operacionais do ERP e do Força de Vendas: aguardando confirmação para o schema.
export const products = [
  {
    name: 'Sisloc ERP',
    url: pages.erp.path,
    summary:
      'Sistema de gestão completo para locadoras de equipamentos e bens móveis, com módulos Fiscal, Financeiro, Controladoria, Suprimentos, Compras, Produção, Comercial, Vendas, Transporte, Gerencial, Locação e Manutenção.',
  },
  {
    name: 'Força de Vendas',
    url: pages.forcaDeVendas.path,
    summary:
      'CRM para locadoras, com gestão completa do processo de vendas e acompanhamento eficiente do cliente potencial.',
  },
  {
    name: 'Gestão Estratégica',
    url: pages.gestaoEstrategica.path,
    summary:
      'Gestão à Vista, plataforma de BI com mais de 100 gráficos, e Sisloc Gerencia, aplicativo para aprovações de qualquer lugar.',
  },
  {
    name: 'Sisloc Services',
    url: pages.services.path,
    summary:
      'Aplicativos para a equipe de campo: Checklist, Rotas, Manutenção, Apontamento Parte Diária e Devolução.',
  },
];

export const isa = {
  name: 'ISA',
  url: externalLinks.isa,
  summary: 'A 1ª Inteligência Artificial para locadoras, assistente de vendas da Sisloc.',
};

export const integrations = ['Autentique', 'Datavalid', 'Power BI', 'Chatloc'];

export const stats = [
  { value: '1600+', label: 'Locadoras que usam o melhor sistema de gestão do Brasil.' },
  { value: '8000+', label: 'Usuários que realizam as tarefas de forma fácil e eficiente' },
  { value: '390+', label: 'Funções que facilitam o dia a dia dos profissionais de locação' },
  { value: '35+', label: 'Anos de experiência em gestão para locadoras de equipamentos' },
];
