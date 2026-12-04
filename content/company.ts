export type SocialNetwork = 'instagram' | 'facebook' | 'linkedin' | 'youtube' | 'tiktok';

export const company = {
  name: 'Sisloc Softwares',
  brand: 'Sisloc',
  legalName: null as string | null, // aguardando razão social
  cnpj: null as string | null, // aguardando confirmação
  foundingYear: 1991,
  address: {
    street: 'Rua Sergipe, 1087',
    neighborhood: 'Funcionários',
    city: 'Belo Horizonte',
    state: 'MG',
    postalCode: '30130-174',
    country: 'BR',
  },
  phone: { display: '+55 31 3269-6600', e164: '+553132696600' },
  whatsapp: '5531999039758',
  // Redes confirmadas entram aqui; o footer só mostra o que tiver URL.
  social: [
    { network: 'instagram', url: 'https://www.instagram.com/sislocsoftwares' },
    { network: 'linkedin', url: 'https://www.linkedin.com/company/sisloc-softwares/' },
    { network: 'facebook', url: 'https://www.facebook.com/sislocsoftwares' },
    { network: 'youtube', url: 'https://www.youtube.com/user/sislocoficial' },
  ] as { network: SocialNetwork; url: string }[],
};

export const externalLinks = {
  locsis: 'https://locsis.com/',
  academy: 'https://sislocacademy.com.br/',
  // Login da plataforma (botões "Acessar" da Universidade Corporativa)
  academyLogin: 'https://locadora.sislocacademy.com.br/login/index.php',
  customerArea: 'https://atendimento.sisloc.com.br/hc/pt-br',
  careers: 'https://sisloc.convagas.com.br/',
  reformaTributaria:
    'https://sisloc.com/blog/reforma-tributaria-sisloc-alerta-locadoras-de-maquinas-para-fase-de-testes-em-2026-e-reforca-cuidados-com-nfs-e-nacional/',
};

export const DEFAULT_WHATSAPP_MESSAGE = 'Quero conhecer o Sisloc';

export const fullAddress = `${company.address.street}, ${company.address.neighborhood}, ${company.address.city}, ${company.address.state}, ${company.address.postalCode}`;

export function whatsappUrl(message: string) {
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function yearsSinceFounding(now = new Date()) {
  return now.getFullYear() - company.foundingYear;
}
