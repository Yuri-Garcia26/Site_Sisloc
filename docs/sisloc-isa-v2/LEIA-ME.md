# Página da ISA — versão 2 (família ISA + tema grafite)

Atualização da página `/solucoes/isa/` que já está no ar no ambiente de teste.
Protótipo de referência: `referencia/isa-sisloc.html` (abre direto no navegador).

Testado sobre os pacotes anteriores (Home + ISA v1): Next.js 15 + React 19 + TypeScript 5.8 + `output: "export"`.
Compila sem erros, um único `<h1>`, sem rolagem lateral no celular.

## O que muda

1. **Fundo grafite** no lugar do azul-marinho: hero, demonstração, seção AVISA, contato e rodapé, só nesta página
   (regra `:root:has(.ihero)` em `styles/sisloc-isa.css`, que não afeta a Home).
2. **3 ISAs no destaque**, alternando a cada ~8 s com transição futurista (glitch na saída, feixe de luz e
   aberração cromática na entrada). A cada ISA mudam o holograma (digitando / gráfico / sino), o balão de fala,
   a cor do halo e a placa com o seletor (3 barrinhas clicáveis, com navegação por setas).
3. **Caixa estilo WhatsApp** no lugar do "terminal": mostra a conversa da ISA que está em destaque.
4. **Nova seção "Família ISA"** com os 3 cards (textos fornecidos).
5. **Nova seção "ISA AVISA"** com o texto completo fornecido e um celular recebendo alertas.
6. Ajustes de texto: H1 "A IA para quem vive a rotina de uma locadora", chamada da família ISA no hero,
   "ISA Assistente de Vendas em ação" na demonstração e "Coloque as ISAs para trabalhar…" no contato.

## Cena "ISA no escritório" (seção Família ISA)

Acima dos 3 cards da Família ISA entra a cena das três ISAs trabalhando juntas. A imagem de fundo
(`public/isa/isa-escritorio.webp`) é a cena original com os cards apagados e o fundo reconstruído.
Os cards são recriados como elementos animados, um grupo por vez:

1. a câmera aproxima a ISA da vez (no celular, enquadra só ela);
2. um anel de luz pulsa em volta dela e linhas luminosas saem dela até cada card;
3. os cards entram com desfoque, brilho e revelação; os números contam, as barras crescem, a rosca se
   desenha e a mensagem do WhatsApp é digitada;
4. depois de ~6 s os cards saem, a cena fica limpa por ~1,5 s e passa para a próxima ISA.

Botões abaixo da cena permitem escolher a ISA. Pausa fora da tela e respeita "reduzir movimento".

## Arquivos

| Arquivo | Ação |
|---|---|
| `components/isa/personas.ts` | **novo** · textos e conversas das 3 ISAs |
| `components/isa/PersonaContext.tsx` | **novo** · qual ISA está em destaque (compartilhado entre palco e WhatsApp) |
| `components/isa/WhatsAppBox.tsx` | **novo** · substitui `TerminalTyping.tsx` |
| `components/isa/IsaFamily.tsx` | **novo** · seção Família ISA (inclui a cena) |
| `components/isa/IsaScene.tsx` + `components/isa/scene/` | **novo** · cena animada |
| `public/isa/isa-escritorio.webp` | **novo** · cena sem os cards |
| `components/isa/IsaAvisa.tsx` + `AvisaNotifications.tsx` | **novo** · seção ISA AVISA |
| `components/isa/IsaStage.tsx` | **substituir** · palco com as 3 ISAs |
| `components/isa/IsaHero.tsx` | **substituir** |
| `components/isa/IsaDemo.tsx`, `IsaContact.tsx` | **substituir** (só textos) |
| `app/solucoes/isa/page.tsx` | **substituir** · novas seções e JSON-LD com as 3 ISAs |
| `styles/sisloc-isa.css` | **substituir** · v1 + bloco "v2" no final |
| `public/isa/isa-vendas.webp`, `isa-analista.webp`, `isa-avisa.webp` | **novo** |
| `components/isa/TerminalTyping.tsx` | **remover** (não é mais usado) |

`public/isa/isa.webp` deixa de ser usado; pode ser removido depois de conferir que nada mais aponta para ele.

## Pendências
- **Ilustrações das 3 ISAs:** a Analista de Dados (terninho laranja, com tablet, espelhada para olhar para a direita) e a ISA AVISA (jaqueta de couro,
  com celular) vieram das ilustrações enviadas pela Sisloc, recortadas e alinhadas na mesma escala da Assistente
  de Vendas. As fontes recebidas eram pequenas (~660 px e ~420 px de largura), então foram ampliadas. Trocar pelos
  arquivos originais em alta resolução, mantendo os nomes `isa-analista.webp` e `isa-avisa.webp`
  (fundo transparente, 822 × 1069 px, cabeça na mesma altura da `isa-vendas.webp`).
- **Conversas e alertas** do hero e do celular da AVISA são fictícios e estão marcados como demonstração.
- **Textos** da Analista de Dados são curtos (só a frase fornecida). Se houver mais material, dá para criar
  uma seção própria como a da AVISA.
