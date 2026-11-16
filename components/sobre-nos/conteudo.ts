// Todo o texto e as mídias da página ficam aqui, para editar sem mexer no layout.
// Pacote original em docs/sobre-nos-nextjs; fotos em assets/images/sobre-*.jpg (o site gera os tamanhos).
import { externalLinks } from '@/content/company';
import { ERP_PATH } from '@/content/navigation';
// Os textos vêm da página atual sisloc.com/sobre-nos; a citação e os números vêm do filme institucional.

const IMG = '/images/sobre-';
const VIDEO = '/sobre-nos/video';

export const midia = {
  heroLoopHD: `${VIDEO}/hero-loop-1080.mp4`, // 1920x1080, 23.976 fps, ~19 MB, sem áudio/legendas
  heroLoopSD: `${VIDEO}/hero-loop-720.mp4`, // 1280x720, ~7,6 MB (celular / economia de dados)
  // <video poster> e background-image não passam pelo next/image: usam direto um tamanho gerado.
  heroPoster: '/images/sobre-escritorio-1440.webp',
  // Filme institucional completo no YouTube (https://www.youtube.com/watch?v=U25A8c7vOc4).
  // Abre no modal com o player sem cookies (youtube-nocookie), carregado só ao clicar.
  // Sem id, o botão "Assistir ao filme" fica oculto.
  filmeYoutubeId: 'U25A8c7vOc4' as string | null,
  citacaoFundo: '/images/sobre-time-sentado-1920.webp',
};

export const hero = {
  eyebrow: 'Sobre nós · desde 1991',
  tituloAntes: 'Somos líderes em ',
  tituloDestaque: 'gestão para locadoras',
  tituloDepois: ' no Brasil.',
  texto:
    'Há mais de três décadas, de Minas para o país, construímos o sistema que move as empresas que movem a construção civil e a indústria.',
};

export const numeros = [
  { valor: 180, rotulo: 'Colaboradores' },
  { valor: 1600, rotulo: 'Clientes' },
  { valor: 8000, rotulo: 'Usuários' },
  // O pacote trazia 390 cidades; o site usa 420+ cidades (390 são as funções do sistema). Confirmar.
  { valor: 420, rotulo: 'Cidades' },
];

export const historia = {
  eyebrow: 'Nossa história',
  titulo: 'A base sólida de quem constrói o futuro.',
  paragrafos: [
    'Desde o começo da nossa história, em 1991, participamos do desenvolvimento da construção civil e industrial em nosso país, por meio do nosso sistema para empresas de locação de equipamentos que movimentam o segmento.',
    'Oferecemos soluções de gerenciamento eficazes, com total domínio nas regras de negócios das locadoras de pequeno, médio e grande porte e com expertise em diversos grupos de equipamento.',
  ],
  destaque:
    'O Sisloc é o sistema mais completo para gestão das locadoras de equipamentos e é o software de locação mais vendido do Brasil!',
  ano: '1991',
  anoTexto: 'Mais de 35 anos de liderança nacional',
  fotos: [
    {
      src: `${IMG}historia-minas.jpg`,
      alt: 'Vista aérea de Belo Horizonte, cidade sede da Sisloc, com as montanhas ao fundo',
      legenda: 'De Minas para o Brasil',
    },
    { src: `${IMG}obra.jpg`, alt: 'Canteiro de obras com máquinas em operação, visto do alto' },
    { src: `${IMG}escavadeira.jpg`, alt: 'Vista aérea de uma escavadeira' },
  ],
};

export const citacao = {
  antes: '“O nosso segredo nunca foi software. ',
  destaque: 'Sempre foram as pessoas.”',
  autor: 'Leo, CEO Sisloc',
};

export const missaoVisao = {
  foto: { src: `${IMG}missao-parede.jpg`, alt: 'Parede da sede Sisloc com missão e valores' },
  missao:
    'Contribuir com a melhoria dos resultados das empresas locadoras de bens móveis através da utilização de soluções tecnológicas inovadoras e aperfeiçoamento dos processos de gestão.',
  visao:
    'Ser a maior empresa de software para locadoras da América Latina e estar entre as melhores empresas para se trabalhar.',
};

export const valores = {
  eyebrow: 'Nossos valores',
  titulo: 'O que nos move todos os dias.',
  texto:
    'Cinco princípios que guiam cada linha de código, cada atendimento e cada parceria com nossos clientes.',
  itens: [
    {
      titulo: 'Pessoas',
      texto: 'Orgulho do que fazemos e de termos as melhores pessoas em nosso time.',
      img: `${IMG}time-terraco.jpg`,
    },
    {
      titulo: 'Comprometimento com o cliente',
      texto: 'Trabalhar com amor e honrar os compromissos que temos com nossos clientes.',
      img: `${IMG}atendimento.jpg`,
    },
    {
      titulo: 'Inovação',
      texto: 'Liberdade com responsabilidade para poder inovar sempre.',
      img: `${IMG}codigo.jpg`,
    },
    {
      titulo: 'Resultados',
      texto:
        'Resultados sustentáveis como forma de garantir a perpetuidade da empresa e a parceria com nossos clientes.',
      img: `${IMG}escritorio-laranja.jpg`,
    },
    {
      titulo: 'Empatia',
      texto:
        'Se colocar no lugar do outro, construindo relacionamentos baseados no respeito e na transparência, dizendo sempre o que pensa, de forma construtiva.',
      img: `${IMG}reuniao.jpg`,
    },
  ],
};

export const sislocker = {
  eyebrow: 'Carreiras',
  texto:
    'Quer fazer parte dessa empresa que não para de crescer? Confira nossas vagas e cadastre seu currículo!',
  botao: 'Ver vagas abertas',
  href: externalLinks.careers,
  foto: { src: `${IMG}aereo-time.jpg`, alt: 'Time Sisloc reunido no terraço, visto de cima' },
};

export const cta = {
  eyebrow: 'Ainda não é cliente Sisloc?',
  titulo: 'Sisloc ERP é o sistema #1 para Gestão de Locadoras.',
  texto: 'Descubra por que mais de 1.600 locadoras confiam no Sisloc.',
  botao: 'Quero conhecer o Sisloc',
  href: ERP_PATH,
  foto: { src: `${IMG}logo-parede.jpg`, alt: 'Leo, CEO da Sisloc, de braços abertos diante do logo iluminado na sede' },
};
