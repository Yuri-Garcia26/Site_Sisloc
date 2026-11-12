# Card ERP Sisloc (animado)

Card "Tudo que você precisa para sua locação está aqui" com animação em 3 atos:
cliente fecha contrato → Sisloc automatiza → entrega na obra.

## Instalação no projeto Next.js

1. Copie esta pasta para `components/sisloc-erp-card/` (ou `src/components/...`).
2. Instale o pacote de ícones, se ainda não tiver:

   ```bash
   npm install lucide-react
   ```

3. Use na página (funciona no App Router e no Pages Router):

   ```tsx
   import { ErpCard } from "@/components/sisloc-erp-card";

   <ErpCard ctaHref="/contato" />
   ```

Não precisa de Tailwind nem de outra biblioteca: os estilos são CSS Modules, suportados nativamente pelo Next.js.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `ErpCard.tsx` / `ErpCard.module.css` | Card: título, texto, faixa de módulos, botão |
| `ObraJourney.tsx` / `ObraJourney.module.css` | Animação dos 3 atos (client component) |
| `SislocLogo.tsx` | Logo e símbolo Sisloc em SVG (extraídos do PDF oficial) |
| `modules.ts` | Lista dos 12 módulos da faixa |

## Ajustes comuns

- **Textos, cliente, valores e códigos** (Construtora Aurora, LC-4821, R$ 3.480,00…): direto no JSX de `ObraJourney.tsx`.
- **Duração de cada ato**: constante `PHASES` em `ObraJourney.tsx` (milissegundos).
- **Tarefas do ato 2**: constante `TASKS`.
- **Cor laranja**: variável `--o` no topo de cada `.module.css`.
- **Fonte**: o card herda a fonte da página.

Quem usa "reduzir movimento" no sistema operacional vê as cenas já prontas, sem animação.
