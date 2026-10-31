export type PageSeo = {
  path: string;
  title: string;
  description: string;
  focusKeyword: string;
  /** Só páginas publicadas entram no sitemap e nos testes de paridade. */
  published: boolean;
  ogImage?: string;
};

// Title e description vêm de docs/inventario-urls-seo.csv: não alterar nem uma vírgula.
export const pages = {
  home: {
    path: '/',
    title: 'Sisloc ERP | O software #1 para a gestão de locadoras',
    description:
      'O Sisloc ERP é o sistema líder no Brasil para a gestão completa de locadoras de equipamentos e bens móveis. Tecnologia, controle e resultados em um só lugar.',
    focusKeyword: 'software para locadoras',
    published: true,
  },
  erp: {
    path: '/solucoes/sisloc-sistema-de-gestao/',
    title: 'ERP de Gestão Completo - SISLOC',
    description:
      'Otimize o controle da sua locadora com o melhor software para locação do mercado. Gestão de frotas, contratos e faturamento num só ERP. Peça uma demonstração!',
    focusKeyword: 'erp para locadoras de equipamentos',
    published: false,
  },
  forcaDeVendas: {
    path: '/solucoes/forca-de-vendas/',
    title: 'Sistema CRM para Locadoras de Equipamentos | Sisloc',
    description:
      'O Força de Vendas é um CRM para locadoras. Ele possibilita uma gestão completa do processo de vendas e garante um acompanhamento eficiente do cliente potencial.',
    focusKeyword: 'crm para locadoras',
    published: false,
  },
  gestaoEstrategica: {
    path: '/solucoes/gestao-estrategica/',
    title: 'Sistema de Gestão Estratégica para Locadoras | Sisloc',
    description:
      'Gestão à Vista e Sisloc Gerencia: o controle na sua mão. Conheça os aplicativos da Sisloc que vão facilitar o seu dia a dia e os seus resultados.',
    focusKeyword: 'bi para locadoras',
    published: false,
  },
  services: {
    path: '/solucoes/sisloc-services/',
    title: 'Serviços operacionais - SISLOC',
    description:
      'Garanta que sua equipe de campo execute suas atividades operacionais com praticidade e flexibilidade, onde quer que estejam',
    focusKeyword: 'aplicativo para equipe de campo',
    published: false,
  },
  isa: {
    path: '/solucoes/isa/',
    // Sugestão do documento de pré-requisitos: aguardando confirmação do SEO.
    title: 'ISA: A 1ª Inteligência Artificial para Locadoras | Sisloc',
    description:
      'Revolucione a sua rotina comercial com a ISA. A inteligência artificial da Sisloc que automatiza vendas e otimiza processos na sua locadora.',
    focusKeyword: 'inteligência artificial para locadoras',
    published: true,
  },
  sobreNos: {
    path: '/sobre-nos/',
    title: 'Sobre Nós: Líder em Software para Locadoras | Sisloc',
    description:
      'Conheça a história da Sisloc, empresa líder no Brasil em software para locadoras. Desde 1991 desenvolvendo tecnologia e resultados para o seu negócio.',
    focusKeyword: 'sisloc',
    published: false,
  },
} satisfies Record<string, PageSeo>;

export const allPages: PageSeo[] = Object.values(pages);
export const publishedPages = allPages.filter((page) => page.published);
