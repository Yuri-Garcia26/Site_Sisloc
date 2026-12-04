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
    published: true,
  },
  forcaDeVendas: {
    path: '/solucoes/forca-de-vendas/',
    title: 'Sistema CRM para Locadoras de Equipamentos | Sisloc',
    description:
      'O Força de Vendas é um CRM para locadoras. Ele possibilita uma gestão completa do processo de vendas e garante um acompanhamento eficiente do cliente potencial.',
    focusKeyword: 'crm para locadoras',
    published: true,
  },
  gestaoEstrategica: {
    path: '/solucoes/gestao-estrategica/',
    title: 'Sistema de Gestão Estratégica para Locadoras | Sisloc',
    description:
      'Gestão à Vista e Sisloc Gerencia: o controle na sua mão. Conheça os aplicativos da Sisloc que vão facilitar o seu dia a dia e os seus resultados.',
    focusKeyword: 'bi para locadoras',
    published: true,
  },
  services: {
    path: '/solucoes/sisloc-services/',
    title: 'Serviços operacionais - SISLOC',
    description:
      'Garanta que sua equipe de campo execute suas atividades operacionais com praticidade e flexibilidade, onde quer que estejam',
    focusKeyword: 'aplicativo para equipe de campo',
    published: true,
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
    published: true,
  },
  // Páginas que existiam no WordPress: title igual ao do site antigo. A description antiga era o começo
  // do texto da página cortado pelo plugin ("...Acessar Solicitar Inscrição"); aqui vai a frase inteira.
  solucoes: {
    path: '/solucoes/',
    title: 'Soluções - SISLOC',
    description:
      'Software de Gestão para Locadoras tem nome: Sisloc, o sistema de gestão mais vendido do Brasil. Conheça o ERP, o CRM de vendas, a gestão estratégica, os serviços operacionais e a ISA.',
    focusKeyword: 'soluções para locadoras',
    published: true,
  },
  universidade: {
    path: '/universidade_corporativa/',
    title: 'Universidade Corporativa - SISLOC',
    description:
      'Cliente Sisloc tem um ambiente exclusivo para aprender tudo sobre o nosso sistema e tirar dúvidas sobre seu uso: a Sisloc Academy, plataforma EAD gratuita para clientes.',
    focusKeyword: 'sisloc academy',
    published: true,
  },
  cursos: {
    path: '/universidade_corporativa/cursos/',
    title: 'Cursos - SISLOC',
    description:
      'Para garantir que os clientes Sisloc aproveitem ao máximo nossas soluções, oferecemos treinamentos completos na modalidade EAD na Sisloc Academy.',
    focusKeyword: 'cursos sisloc',
    published: true,
  },
  privacidade: {
    path: '/politica-de-privacidade/',
    // Mesmo title e description da página do site antigo (WordPress).
    title: 'Política de Privacidade - SISLOC',
    description:
      'A SISLOC respeita a privacidade de usuários do seu site e garante a segurança dos dados pessoais por ventura compartilhados em seus canais de comunicação',
    focusKeyword: 'política de privacidade sisloc',
    published: true,
  },
} satisfies Record<string, PageSeo>;

export const allPages: PageSeo[] = Object.values(pages);
export const publishedPages = allPages.filter((page) => page.published);
