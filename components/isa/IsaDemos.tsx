// As três demonstrações da página da ISA, uma por persona, no mesmo formato de temas + celular.
import IsaDemo, { type DemoStep } from './IsaDemo';
import { SC_ANALISTA, SC_AVISA } from './demoScenarios';

const VENDAS: DemoStep[] = [
  {
    num: '01 · RELATÓRIO',
    t: 'Visão 360º do cliente',
    p: 'Faturamento, contratos, equipamentos locados, situação financeira e histórico comercial em um relatório só.',
  },
  {
    num: '02 · PROSPECÇÃO',
    t: 'Geolocalização',
    p: 'Clientes, obras e prospects em um raio de até 10 km de onde você está, com o caminho pelo GPS.',
  },
  {
    num: '03 · VISÃO COMPUTACIONAL',
    t: 'Foto vira cadastro',
    p: 'Fotografe a placa da obra ou um cartão de visitas e a ISA cadastra o prospect no Sisloc.',
  },
  {
    num: '04 · PROPOSTAS',
    t: 'Proposta pelo WhatsApp',
    p: 'A proposta de locação é montada na conversa, integrada ao Sisloc ERP e ao CRM, e chega em PDF.',
  },
];

const ANALISTA: DemoStep[] = [
  {
    num: '01 · INDICADORES',
    t: 'Ocupação da frota',
    p: 'Pergunte qualquer indicador e receba o número, a comparação com o mês anterior e o que puxou o resultado.',
  },
  {
    num: '02 · COMPARATIVOS',
    t: 'Desempenho por filial',
    p: 'Compare filiais, metas e períodos em um gráfico, sem abrir relatório nem montar planilha.',
  },
  {
    num: '03 · OTIMIZAÇÃO',
    t: 'Equipamentos ociosos',
    p: 'Descubra o que está parado e receba sugestões para otimizar recursos e preço de diária.',
  },
  {
    num: '04 · TENDÊNCIAS',
    t: 'Projeção de resultados',
    p: 'Pergunte por áudio e veja a tendência do faturamento para decidir antes do fim do período.',
  },
];

const AVISA: DemoStep[] = [
  {
    num: '01 · OPERAÇÃO',
    t: 'Máquina parada',
    p: 'Equipamento sem locação é hora de máquina perdida. A ISA avisa e já aponta quem pode alugar.',
  },
  {
    num: '02 · FATURAMENTO',
    t: 'Nota fiscal pendente',
    p: 'Remessa entregue sem NF emitida vira alerta antes de virar perda de margem.',
  },
  {
    num: '03 · FINANCEIRO',
    t: 'Fluxo de caixa',
    p: 'Títulos vencendo sem cobrança chegam no seu WhatsApp, com os clientes e os valores.',
  },
  {
    num: '04 · CONTRATOS',
    t: 'Contratos vencendo',
    p: 'Renovações que vencem nos próximos dias aparecem com a proposta pronta para revisar.',
  },
];

export function IsaDemoVendas() {
  return (
    <IsaDemo
      id="demo"
      stepId="st"
      eyebrow="ISA Assistente de Vendas em ação"
      title={
        <>
          Uma consultora comercial <em>dentro do seu WhatsApp</em>
        </>
      }
      lead="Escolha uma situação e veja como a ISA responde com os dados do Sisloc, por texto ou áudio."
      steps={VENDAS}
      chatName="ISA · Assistente de Vendas"
      avatar="/isa/isa-face.webp"
    />
  );
}

export function IsaDemoAnalista() {
  return (
    <IsaDemo
      id="demo-dados"
      stepId="sd"
      eyebrow="ISA Analista de Dados em ação"
      title={
        <>
          Pergunte. A ISA <em>responde com os números</em>
        </>
      }
      lead="Escolha um tema e veja a ISA transformar os dados do Sisloc em respostas e gráficos, direto no WhatsApp."
      steps={ANALISTA}
      scenarios={SC_ANALISTA}
      chatName="ISA · Analista de Dados"
      avatar="/isa/isa-analista-face.webp"
    />
  );
}

export function IsaDemoAvisa() {
  return (
    <IsaDemo
      id="avisa"
      stepId="sa"
      eyebrow="ISA AVISA em ação"
      title={
        <>
          O seu Assessor Executivo Pessoal de <em>Alta Performance</em>
        </>
      }
      lead="A inteligência que não espera ser questionada: acompanha os indicadores vitais da sua operação e avisa no WhatsApp, no momento exato, para que sua única preocupação seja a decisão."
      extra={<span className="demo-excl">EXCLUSIVO · USUÁRIOS DA ISA ANALISTA DE DADOS</span>}
      steps={AVISA}
      scenarios={SC_AVISA}
      chatName="ISA AVISA"
      avatar="/isa/isa-avisa-face.webp"
    />
  );
}
