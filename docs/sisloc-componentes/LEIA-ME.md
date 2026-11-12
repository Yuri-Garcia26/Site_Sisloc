# Componentes Sisloc para Next.js

| Pasta | Componente | Uso |
|---|---|---|
| `sisloc-erp-card` | `<ErpCard />` | Card da home: contrato → Sisloc → entrega na obra |
| `sisloc-erp-orbital` | `<OrbitalCard />` | Card com núcleo orbital (Modelo A) e grade de módulos |
| `sisloc-nucleo` | `<SislocNucleo />` | Diagrama do Núcleo Sisloc com as 9 soluções |

1. Copie as pastas que for usar para `components/` (ou `src/components/`).
2. `sisloc-erp-card` e `sisloc-erp-orbital` usam ícones: `npm install lucide-react`.
   `sisloc-nucleo` não precisa de nada.
3. Importe, por exemplo: `import { ErpCard } from "@/components/sisloc-erp-card";`

Cada pasta tem um README com os detalhes e onde ajustar textos e cores.
