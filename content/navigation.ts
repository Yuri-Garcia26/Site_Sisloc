import { externalLinks } from './company';

export type NavLink = { label: string; href: string; badge?: string };

export const ERP_PATH = '/solucoes/sisloc-sistema-de-gestao/';
export const ISA_PATH = '/solucoes/isa/';

// Submenu "Sistema de Gestão" não está no inventário: itens provisórios, a partir dos títulos do ERP.
export const erpMenu: NavLink[] = [
  { label: 'Sistema de gestão - ERP', href: ERP_PATH },
  { label: 'Módulos financeiros e gestão administrativa', href: `${ERP_PATH}#modulos-financeiros` },
  { label: 'Módulos gerenciais, vendas e serviços', href: `${ERP_PATH}#modulos-gerenciais` },
];

export const solutionsMenu: NavLink[] = [
  { label: 'ERP', href: ERP_PATH },
  { label: 'CRM de Vendas', href: '/solucoes/forca-de-vendas/' },
  { label: 'Gestão Estratégica', href: '/solucoes/gestao-estrategica/' },
  { label: 'Serviços Operacionais', href: '/solucoes/sisloc-services/' },
  { label: 'ISA', href: ISA_PATH, badge: 'IA' },
];

export const mainLinks: NavLink[] = [
  { label: 'Sobre Nós', href: '/sobre-nos/' },
  // Academy em evidência no menu principal, antes do Blog (pedido do marketing); continua no site próprio.
  { label: 'Sisloc Academy', href: externalLinks.academy },
  { label: 'Blog', href: '/blog/' },
];

export const isaLink = { label: 'ISA', href: ISA_PATH, badge: 'IA' };

export const specialistCta = 'Fale com um especialista';

// Formulário da Home, acessível de qualquer página.
export const CONTACT_PATH = '/#contato';

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: 'Produtos',
    links: [
      { label: 'Sisloc', href: '/' },
      { label: 'Locsis', href: externalLinks.locsis },
    ],
  },
  {
    title: 'Soluções',
    links: [
      { label: 'Sistema de gestão - ERP', href: ERP_PATH },
      { label: 'CRM de Vendas', href: '/solucoes/forca-de-vendas/' },
      { label: 'Gestão Estratégica', href: '/solucoes/gestao-estrategica/' },
      { label: 'Serviços Operacionais', href: '/solucoes/sisloc-services/' },
      { label: 'ISA · Inteligência Artificial', href: ISA_PATH },
    ],
  },
  {
    title: 'Recursos',
    links: [
      { label: 'Blog', href: '/blog/' },
      { label: 'Reforma Tributária', href: externalLinks.reformaTributaria },
      { label: 'Seja um #sislocker', href: externalLinks.careers },
      { label: 'Sisloc Academy', href: externalLinks.academy },
      { label: 'Sobre Nós', href: '/sobre-nos/' },
    ],
  },
];
