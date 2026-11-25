import { externalLinks } from './company';

export type NavLink = { label: string; href: string; badge?: string; desc?: string };

export const ERP_PATH = '/solucoes/sisloc-sistema-de-gestao/';
export const ISA_PATH = '/solucoes/isa/';

// Menu "Soluções": reúne o antigo "Sistema de Gestão" (Sisloc ERP e Locsis) e os demais produtos,
// cada um com a descrição curta do site atual. O Locsis abre no site próprio.
export const solutionsMenu: NavLink[] = [
  {
    label: 'ERP Sisloc',
    href: ERP_PATH,
    desc: 'ERP especializado em gestão para locadoras de todos os portes e grupos de equipamentos.',
  },
  {
    label: 'Locsis',
    href: externalLinks.locsis,
    desc: 'Sistema 100% online, para simplificar a gestão de micro e pequenas locadoras.',
  },
  {
    label: 'CRM de Vendas',
    href: '/solucoes/forca-de-vendas/',
    desc: 'Gestão completa do processo de vendas e relacionamento com o cliente potencial.',
  },
  {
    label: 'Gestão Estratégica',
    href: '/solucoes/gestao-estrategica/',
    desc: 'Ferramentas desenvolvidas para dar ao gestor autonomia e facilidade no dia a dia.',
  },
  {
    label: 'Serviços Operacionais',
    href: '/solucoes/sisloc-services/',
    desc: 'Módulos para trazer eficiência e praticidade ao time operacional.',
  },
  {
    label: 'ISA',
    href: ISA_PATH,
    badge: 'IA',
    desc: 'A inteligência artificial da Sisloc, direto no WhatsApp.',
  },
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
