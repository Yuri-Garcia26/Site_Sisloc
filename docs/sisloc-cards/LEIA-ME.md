# Home · seção "Soluções integradas" (bento animado v2)

Substitui só a seção de soluções da Home (`#solucoes`). Títulos, textos e links continuam iguais (SEO preservado).
Protótipo de referência: `referencia/solucoes-sisloc.html` (abre direto no navegador).

Testado sobre os pacotes anteriores (Home + ISA v2): Next.js 15, React 19, TypeScript 5.8 e `output: "export"`.
Compila sem erros e não gera rolagem lateral no celular.

## O que muda em cada card
| Card | Nova cena |
|---|---|
| **ERP** | Notebook simulando uma locação completa: orçamento (digitação + total contando) → contrato (assinatura + carimbo) → remessa (caminhão) → NF-e autorizada → boleto no WhatsApp e baixa automática. Os indicadores do topo da tela mudam a cada etapa, e o módulo da etapa acende na lista de módulos. No celular, a tela vira tablet em pé com letras maiores. |
| **Força de Vendas** | Mantido o funil da versão anterior (Prospecção → Oportunidades → Propostas → Fechamento), com as barras crescendo quando o card aparece. A barra "Fechamento" ganhou largura mínima para o texto não vazar. |
| **Gestão Estratégica** | Painel de BI: o gráfico de faturamento se desenha, o valor sobe até R$ 1,28 mi, o anel de ocupação enche e as aprovações do dia contam. Anima **uma única vez**, quando o card aparece ao rolar a página. |
| **Sisloc Services** | Mantida a imagem dos celulares (`public/home/services.webp`, já existente) com o selo "Checklist · Entrega conferida · 12 itens". A imagem sobe e o selo aparece com o check se desenhando, uma vez, ao rolar. |
| **Gestão de Rotas** | Mapa com o caminhão percorrendo a rota, ETA em contagem regressiva e "Cliente avisado no WhatsApp". |
| **ISA** | Chat com a pergunta e a resposta da ISA sendo digitada. Link agora aponta para `/solucoes/isa/` (antes ia para a landing page externa). |

Em todos os cards: texto (título e descrição) em cima, ilustração no meio e o link ("Saiba mais") no rodapé, embaixo.
No card do ERP, os 12 módulos aparecem numa grade de blocos com ícone (6 colunas no computador, 3 no celular); o módulo da etapa que o notebook está simulando acende em laranja.

ERP, Rotas e ISA repetem a animação enquanto estão visíveis e param quando saem da tela; Força de Vendas, Gestão Estratégica e Services animam uma vez só. Com "reduzir movimento" ligado, mostra o estado final sem animação.

## Arquivos
| Arquivo | Ação |
|---|---|
| `components/home/Solutions.tsx` | **substituir** |
| `components/home/solutions/SolutionsMotion.tsx` | **novo** · liga o motor no navegador |
| `components/home/solutions/solutionsEngine.ts` | **novo** · animações |
| `components/home/solutions/stages.ts` | **novo** · ilustrações de cada card |
| `styles/sisloc-solucoes.css` | **novo** · importado dentro de `Solutions.tsx` |
| `components/home/IsaChat.tsx` | **remover** (não é mais usado) |

Não mexer em `styles/sisloc-home.css`: as regras antigas `.card`, `.mods` etc. continuam lá porque a página da ISA usa `.card`.
A seção nova usa somente classes e IDs com prefixo `sx-`, então não conflita com nada.

Em `components/home/HomeEffects.tsx`, os trechos que animavam `#mods` e `#funnel` ficam sem efeito (esses elementos não existem mais).
Podem ser removidos numa limpeza futura, mas não quebram nada.

## Pendências
- Dados das telas (Construtora Alfa, valores, NF-e etc.) são fictícios e estão marcados como "Ilustração · dados fictícios".
- Se o link da ISA tiver que continuar na landing externa, troque `href: "/solucoes/isa/"` em `Solutions.tsx`.
