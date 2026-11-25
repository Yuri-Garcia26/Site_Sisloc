# Página "Sobre Nós" — Sisloc (pacote para Next.js)

Nova página `/sobre-nos/` com vídeo institucional ao fundo, frames extraídos do filme
e o sistema visual do novo site (tokens `--brand`, `--navy`, `--ink`, Plus Jakarta Sans,
JetBrains Mono, sombras quentes, revelação com blur e cortina nas fotos).

> **Para o Claude (ou dev) que for integrar:** leia este arquivo inteiro antes de copiar.
> O código foi testado com `next build` (App Router, TypeScript, Next 15) num projeto limpo.
> O layout/estrutura já foi aprovado — **não reorganize seções**, só integre.

---

## 1. Conteúdo do pacote

```
app/sobre-nos/page.tsx                 → rota + metadata (server component)
components/sobre-nos/
  SobreNos.tsx                         → a página inteira (server component)
  HeroVideo.tsx      ("use client")    → vídeo de fundo, botão pausar, números, modal do filme
  StatCounter.tsx    ("use client")    → contador animado (renderiza o valor final no servidor)
  Efeitos.tsx        ("use client")    → revelação ao rolar + brilho dos cards (sem dependências)
  conteudo.ts                          → TODOS os textos, números e caminhos de mídia
  sobre-nos.module.css                 → estilos (CSS Module, escopado — não vaza para o site)
public/sobre-nos/
  video/hero-loop-1080.mp4   19 MB     → fundo do hero, desktop (1920x1080, 23.976 fps, sem áudio)
  video/hero-loop-720.mp4    7,6 MB    → fundo do hero, celular / economia de dados
  video/filme-institucional-1080p.mp4  → filme completo com áudio, abre no modal (100 MB)
  img/*.jpg                            → 14 frames extraídos do filme (recortados sem a legenda)
referencia/prototipo.html              → protótipo HTML aprovado (referência visual, não usar em produção)
```

Sem dependências novas: só `react`, `next/image` e CSS Module.

## 2. Passo a passo de integração

1. **Copiar** `app/sobre-nos/`, `components/sobre-nos/` e `public/sobre-nos/` para as mesmas
   pastas do projeto. Se a página `/sobre-nos` já existir, substitua o conteúdo dela por
   `<SobreNos />` mantendo o layout/rota existentes.
2. **Alias de import:** `page.tsx` usa `@/components/...`. Se o projeto usa outro alias
   (ou `src/`), ajuste o import (ex.: `@/src/components/...` ou caminho relativo).
3. **Header e footer:** o pacote **não** inclui header nem footer — use os do layout do site
   (`.site-header` / `#site-footer`). O hero é escuro, então:
   - Ative o modo escuro do header nessa rota (o site já tem `.site-header.on-dark`:
     logo branco e links claros enquanto não houver scroll).
   - Para o vídeo ficar **por baixo** do header (como no protótipo), defina no layout/global
     `--sobre-nos-header-offset: <altura do header>` (o header atual tem ~92px). O hero sobe
     essa altura com `margin-top` negativo e o conteúdo continua com espaço suficiente.
     Se preferir o header acima do vídeo, não defina nada (padrão `0px`).
4. **Tokens/fontes:** o CSS usa `var(--brand)`, `var(--navy)`, `var(--ink)`, `var(--ink-soft)`,
   `var(--line)`, `var(--surface)`, `var(--on-dark)`, `var(--on-dark-soft)`, `var(--amber)`,
   `var(--ease)`, `var(--font)` e `var(--mono)`, que já existem no `:root` do novo site.
   Todos têm valor de reserva igual ao do site, então nada quebra se algum faltar.
5. **Links pendentes** em `conteudo.ts` (marcados com `TODO`): botão "Ver vagas abertas"
   e "Quero conhecer o Sisloc". Use as rotas reais (ex.: `/seja-um-sislocker/`,
   CTA "Fale com um especialista").
6. **`metadataBase`:** `page.tsx` define imagem Open Graph. Se o layout raiz ainda não tiver
   `metadataBase: new URL("https://sisloc.com")`, o Next avisa no build; adicione no layout.
7. Rodar `next build` e abrir `/sobre-nos/` em desktop e celular.

### Validado em (projeto limpo)
Next 15.5.4 · React 19.1.1 · TypeScript 5.9 · App Router. `next build` sem erros nem avisos
(rota estática, 8,3 kB). Testado em 1600×900 (carrega o 1080p) e 375×812 (carrega o 720p),
com `--sobre-nos-header-offset: 72px` e header sticky simulado: sem rolagem lateral, 34/34
animações de entrada disparam, 11/11 imagens carregam. O CSS já inclui `box-sizing: border-box`
escopado em `.page`, então não depende do reset global do site.

## 3. Comportamentos que devem ser preservados

- **Vídeo de fundo:** a fonte é escolhida no cliente (`HeroVideo.tsx`): 1080p se
  `largura × devicePixelRatio > 1400`, senão 720p; sempre 720p com "economia de dados".
  Se a janela crescer depois, troca para 1080p sem reiniciar. Não coloque `<source>` fixo,
  senão o navegador baixa a versão errada.
- **Acessibilidade:** botão para pausar o vídeo; com `prefers-reduced-motion` o vídeo não
  toca sozinho e todas as animações são desligadas. Modal fecha com Esc e clique fora.
- **SEO/sem JS:** os números são renderizados com o valor final no servidor; o contador só
  anima no cliente. Os textos com `data-reveal="pre"` começam invisíveis e o
  `Efeitos.tsx` os revela — ele precisa estar montado na página (já está em `SobreNos.tsx`).
- **Hover dos cards:** o atraso escalonado (`--d`) é zerado após a entrada, para o hover
  responder na hora.

## 4. Recomendações para produção

- **Filme completo (100 MB):** idealmente subir no YouTube/Vimeo e trocar o `<video>` do
  modal por um embed (`HeroVideo.tsx`, bloco "Filme institucional completo"). Se ficar
  self-hosted, servir via CDN (Vercel/Cloudflare servem `public/` com cache e range requests).
- **Vídeos do hero:** já otimizados (H.264 High, 2 passadas, `faststart`). Se o host tiver
  limite de tamanho em `public/`, mover os `.mp4` para um bucket/CDN e trocar os caminhos
  em `conteudo.ts → midia`.
- `next/image` está com `fill` + `sizes`; as fotos-fonte têm 1400px de largura.
- Se o projeto tiver `images.unoptimized` ou loader customizado, nada muda no código.

## 5. Observações sobre o conteúdo

- Os textos (história, missão, visão, valores, CTA) são os da página atual sisloc.com/sobre-nos.
- **Número de colaboradores:** 180+ (como diz o filme). A página antiga dizia 280.
- A citação "O nosso segredo nunca foi software. Sempre foram as pessoas." é do Leo (CEO),
  no filme. A legenda do filme escreve "softwares"; aqui ficou "software".
- O filme original tem legendas gravadas na imagem; por isso os frames e o loop de fundo
  foram recortados acima da faixa da legenda.
