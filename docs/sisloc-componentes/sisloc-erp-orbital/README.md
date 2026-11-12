# Card ERP Sisloc · Núcleo orbital (Modelo A)

Card com a grade dos 12 módulos e um painel escuro animado: o núcleo "ERP · SISLOC" no centro,
os módulos em órbita e pacotes de dados indo e voltando. O módulo ativo acende na órbita e na grade
ao mesmo tempo; passar o mouse ou clicar num módulo seleciona ele e pausa a troca automática por 6 s.

## Instalação no projeto Next.js

1. Copie esta pasta para `components/sisloc-erp-orbital/`.
2. `npm install lucide-react` (se ainda não tiver).
3. Use na página:

   ```tsx
   import { OrbitalCard } from "@/components/sisloc-erp-orbital";

   <OrbitalCard ctaHref="/contato" />
   ```

Todos os textos do card podem ser trocados por props (`eyebrow`, `title`, `lead`, `ctaLabel`, `ctaHref`),
o que facilita reaproveitar em outra página.

Para usar só a animação, sem o card em volta, importe `OrbitalCore` e controle o módulo ativo:

```tsx
const [active, setActive] = useState<ModuleId>("fiscal");
<OrbitalCore active={active} paused={false} onActiveChange={setActive} />
```

## Arquivos

| Arquivo | O que tem |
|---|---|
| `OrbitalCard.tsx` / `.module.css` | Card: título, texto, grade de módulos, botão |
| `OrbitalCore.tsx` / `.module.css` | Painel animado (órbita, núcleo, HUD) |
| `modules.ts` | Os 12 módulos, ícones e a frase que aparece no painel |
| `fx.tsx` | Utilitários: efeito de digitação, intervalo, "reduzir movimento" |

Quem usa "reduzir movimento" no sistema operacional vê o painel parado.
