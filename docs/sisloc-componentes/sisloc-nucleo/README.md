# Núcleo Sisloc (animado)

Diagrama com o núcleo "Sisloc ERP" no centro e as 9 soluções ao redor, nas cores originais
(fundo marrom escuro, laranja Sisloc). Animação no estilo do Modelo A:

- anéis girando e varredura de radar em volta do núcleo;
- pacotes de luz correndo pelas linhas tracejadas até o núcleo;
- a cada 2,6 s um item acende (borda laranja + brilho), a linha dele fica mais forte,
  o núcleo emite um pulso e a legenda no topo mostra o nome e uma frase curta;
- passar o mouse ou clicar num item seleciona ele e pausa a troca por 6 s.

Em telas com menos de 560 px de largura, o diagrama vira uma lista (núcleo em cima, itens embaixo),
para o texto não ficar pequeno demais.

## Instalação no Next.js

1. Copie esta pasta para `components/sisloc-nucleo/`.
2. Use na página (sem dependências extras):

   ```tsx
   import { SislocNucleo } from "@/components/sisloc-nucleo";

   <SislocNucleo />
   ```

O componente ocupa 100% da largura do container. Para limitar, coloque dentro de um wrapper
(ex.: `max-width: 900px`) e arredonde as bordas por fora se quiser.

## Ajustes

- **Itens, frases e posições**: array `ITEMS` em `SislocNucleo.tsx` (x/y no desenho de 860×610).
- **Velocidade da troca**: `CYCLE_MS`.
- **Cores**: variáveis `--o` (laranja) e `--bg` (fundo) no topo de `SislocNucleo.module.css`.

Quem usa "reduzir movimento" no sistema operacional vê o diagrama parado.
