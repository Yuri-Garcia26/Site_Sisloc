# Hero animado da Home Sisloc — pacote para Next.js

Configuração aprovada na demonstração:
- Paleta **Âmbar suave**
- **Feixes de luz** ligados
- **Grade de pontos** desligada
- Velocidade **3×**

Testado com Next.js 15 (App Router), React 19, TypeScript 5.8 e `output: "export"` (HTML estático para o cPanel).

## O que tem aqui

| Arquivo | O que é |
|---|---|
| `components/home/HeroGradient.tsx` | Fundo animado em WebGL (único componente que roda no navegador) |
| `components/home/HomeHero.tsx` | Hero completo: fundo, feixes, título (H1), texto, botões e painel |
| `components/home/HeroDashboardCard.tsx` | Painel flutuante (ilustração do Gestão à Vista, dados fictícios) |
| `components/home/StatsStrip.tsx` | Faixa de números (1600+, 8000+, 390+, 35+) |
| `components/layout/IsaBar.tsx` | Barra "Novidade" da ISA no topo |
| `components/layout/SiteHeader.tsx` | Header com menu desktop e menu mobile funcional |
| `styles/sisloc-hero.css` | Todo o visual (tokens de cor, tipografia, animações) |
| `app/layout.tsx` | Layout raiz com fontes, barra da ISA e header |
| `app/page.tsx` | Home com os metadados exatos da planilha de SEO |
| `public/brand/sisloc-logo.svg` | **Logo provisório**: substituir pelo SVG oficial |

## Como colocar no projeto

### Opção A — pelo Claude Code (recomendado)

1. Descompacte esta pasta dentro do repositório, em `docs/hero-aprovado/`.
2. No Claude Code, envie:

> Na Fase 1 (Home), use o pacote em `docs/hero-aprovado/` como base visual aprovada do hero. Copie os componentes, o CSS e o layout para a estrutura do projeto, mantendo exatamente a configuração (Âmbar suave, feixes ligados, grade desligada, velocidade 3×). Pode converter o CSS para tokens do Tailwind, desde que o resultado visual fique idêntico. Siga o LEIA-ME.md.

### Opção B — manualmente

1. Copie `components/`, `styles/` e `public/brand/` para a raiz do projeto Next.js.
2. Substitua `app/layout.tsx` e `app/page.tsx` pelos deste pacote (ou junte com os que já existirem).
3. Confirme o atalho `@/` no `tsconfig.json`:
   ```json
   "compilerOptions": { "baseUrl": ".", "paths": { "@/*": ["./*"] } }
   ```
4. `next.config` (export estático para o cPanel):
   ```js
   module.exports = { trailingSlash: true, output: "export", images: { unoptimized: true } };
   ```
5. Rode `npm run dev` e abra `http://localhost:3000/`.

## Ajustes rápidos

- **Laranja oficial:** troque `#F26B1D` em `styles/sisloc-hero.css` (`--sl-brand`) e em `HeroGradient.tsx` (último item de `PALETTE_AMBAR_SUAVE`).
- **Velocidade:** `<HeroGradient speed={3} />` em `HomeHero.tsx` (1 = lenta).
- **Ligar a grade de pontos:** em `HomeHero.tsx`, adicione `<div className="sl-grid" />` dentro de `.sl-hero__bg`.
- **Desligar os feixes:** remova o bloco `<div className="sl-beams">` em `HomeHero.tsx`.
- **Logo:** salve o SVG oficial em `public/brand/sisloc-logo.svg` e ajuste `width`/`height` em `SiteHeader.tsx`.

## Atenção

- Use **TypeScript 5.x** (`npm i -D typescript@5`). A versão mais nova do pacote `typescript` no npm não funcionou com o Next.js 15 no teste.
- Os botões "Solicite uma apresentação" e "Fale com um especialista" apontam provisoriamente para `/solucoes/sisloc-sistema-de-gestao/`. Na Fase 1, ligar ao formulário e ao rastreamento (`click_contact` / `form_submission`) conforme o prompt mestre.
- O menu ainda não tem mega-menu. É a evolução prevista na Fase 0 do prompt mestre.
