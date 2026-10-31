# Home futurista Sisloc — pacote completo para Next.js

Layout aprovado no protótipo (ver `referencia/home-futurista-sisloc.html`, abre direto no navegador).
Testado com Next.js 15 (App Router), React 19, TypeScript 5.8 e `output: "export"` (HTML estático para o cPanel):
compila sem erros, tem um único `<h1>`, JSON-LD de FAQ e nenhuma rolagem lateral no celular.

Este pacote **substitui** o pacote anterior do hero (`sisloc-hero-aprovado`): o hero aprovado já está incluído aqui.

## Estrutura

```
app/
  layout.tsx            Layout raiz: fontes, barra da ISA, header, progresso, footer, WhatsApp
  page.tsx              Home com os metadados exatos da planilha de SEO
components/layout/
  IsaBar.tsx            Barra "Novidade" da ISA
  SiteHeader.tsx        Header fixo com vidro fosco ao rolar + menu móvel
  ScrollProgress.tsx    Barra laranja de progresso de leitura
  SiteFooter.tsx        Rodapé com todos os links atuais e o NAP
  WhatsAppFloat.tsx     Botão flutuante (classe btn-whatsapp-float preservada para o GTM)
  nav.ts                Itens do menu e links externos
components/home/
  Hero.tsx + HeroPanel.tsx + HeroGradient.tsx + palettes.ts   Hero aprovado (Âmbar suave, feixes, 3×)
  Stats.tsx             Números com contagem
  CategoryMarquee.tsx   Faixas de categorias de equipamentos
  Ecosystem.tsx         Núcleo ERP com módulos e soluções conectados
  Solutions.tsx + IsaChat.tsx   Grade de soluções (ERP, CRM, BI, Services, Rotas, ISA)
  GestaoCharts.tsx      Gráficos do Gestão à Vista (dados ilustrativos)
  PhotoSplits.tsx       Fotos com etiquetas flutuantes
  BrazilMap.tsx         Mapa do Brasil em pontos com arcos a partir de BH
  Testimonials.tsx      Depoimentos
  Faq.tsx               FAQ + schema FAQPage
  ContactCta.tsx + LeadForm.tsx + WhatsAppLink.tsx   CTA final e formulário
  HomeEffects.tsx       Animações de rolagem e interação (sem bibliotecas)
lib/tracking.ts         dataLayer: form_submission e click_contact
content/brazil.json     Pontos do mapa do Brasil
public/home/*.webp      Imagens (fotos e telas de produto)
styles/sisloc-home.css  Todo o visual
referencia/             Protótipo em HTML para comparar
```

## Como aplicar

### Pelo Claude Code (recomendado)
1. Descompacte em `docs/home-aprovada/` dentro do repositório.
2. Cole no Claude Code o texto de `PROMPT-CLAUDE-CODE.md`.

### Manualmente
1. Copie `app/`, `components/`, `lib/`, `content/`, `styles/` e `public/home/` para a raiz do projeto.
2. Remova os arquivos do pacote anterior que não são mais usados: `components/home/HomeHero.tsx`, `HeroDashboardCard.tsx`, `StatsStrip.tsx`, `styles/sisloc-hero.css`.
3. Confira o `tsconfig.json`: `"baseUrl": "."` e `"paths": { "@/*": ["./*"] }`.
4. `next.config`:
   ```js
   module.exports = { trailingSlash: true, output: "export", images: { unoptimized: true } };
   ```
5. Use TypeScript 5.x (`npm i -D typescript@5`).
6. `npm run dev` e abra `http://localhost:3000/`.

## Pendências antes de publicar

- **Logo:** o header e o rodapé usam uma marca provisória feita em CSS. Trocar pelo SVG oficial.
- **Laranja oficial:** `--brand` em `styles/sisloc-home.css` e o último tom de `PALETTE_AMBAR_SUAVE` em `palettes.ts`.
- **Fotos:** `public/home/engineer.webp` e `mobile.webp` vieram de capturas de tela do site atual. Substituir pelos originais em alta resolução (mesmo nome de arquivo).
- **Formulário:** valida, guarda UTMs e dispara `form_submission`, mas ainda não envia para o RD Station (marcado com `TODO` em `LeadForm.tsx`).
- **GTM:** ainda não instalado no `layout.tsx` (Fase 0 do prompt mestre).
- **Gráficos:** dados ilustrativos, marcados como tal na página.
- **"Veja os vídeos de depoimentos":** definir o destino.
- Avisos de 404 no console durante o teste local são normais: o Next pré-carrega páginas (`/solucoes/...`, `/sobre-nos/`) que ainda vão ser criadas nas próximas fases.
