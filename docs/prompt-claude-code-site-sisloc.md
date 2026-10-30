# Prompt mestre — Reconstrução do site institucional Sisloc (Next.js)

> Cole este prompt no Claude Code na raiz de um repositório vazio. Antes, crie a pasta `docs/` e coloque nela os 4 arquivos de referência:
> - `docs/inventario-urls-seo.csv` (planilha de URLs/metadados — converter para UTF-8)
> - `docs/inventario-conteudo-atual.pdf` (copy + prints do site atual, página a página)
> - `docs/pre-requisitos-tecnicos.docx` (especificação técnica)
> - `docs/rascunho-pre-requisitos.docx` (GTM, scripts, DataLayer, GEO, homologação)

---

## 1. Papel e objetivo

Atue como Engenheiro Front-end Sênior e especialista em SEO técnico e GEO (Generative Engine Optimization).

Vamos reconstruir o site institucional da **Sisloc** (software/ERP para locadoras de equipamentos e bens móveis), hoje em WordPress + Elementor, em **Next.js**. É uma migração **segura**: o site atual tem SEO técnico on-page 100/100 e uma máquina de leads funcionando (GTM, RD Station, Meta, Google Ads, Clarity). Nada disso pode quebrar.

O que muda: **layout e tecnologia**. O que não muda: **URLs, metadados, hierarquia de headings, conteúdo (texto praticamente igual) e rastreamento**.

Trabalharemos **página por página**: primeiro a infraestrutura + Home; eu reviso; depois seguimos para as próximas.

Antes de escrever código, leia os 4 arquivos em `docs/`. Em seguida me apresente: (a) um resumo do que entendeu, (b) a árvore de pastas proposta, (c) a lista de pendências/conflitos que encontrou. Só então comece a Fase 0.

---

## 2. Escopo

### Páginas que vamos reconstruir (domínio `https://sisloc.com/`)

| URL (manter exatamente igual, com barra final) | Palavra-chave foco | Status |
|---|---|---|
| `/` | software para locadoras | Fase 1 |
| `/solucoes/sisloc-sistema-de-gestao/` | erp para locadoras de equipamentos | Fase 2 |
| `/solucoes/forca-de-vendas/` | crm para locadoras | Fase 3 |
| `/solucoes/gestao-estrategica/` | bi para locadoras | Fase 3 |
| `/solucoes/sisloc-services/` | aplicativo para equipe de campo | Fase 3 |
| `/sobre-nos/` | sisloc | Fase 4 |
| `/solucoes/` | módulos do sistema para locadoras | Fase 4 (hub das soluções; sem meta definida → me proponha title/description e aguarde aprovação) |
| `/politica-de-privacidade/` | — | Fase 4 (migrar o texto atual sem alterações) |

### Fora do escopo — NÃO criar rotas, apenas linkar

- `/blog/` e tudo abaixo dele (continua no WordPress, via proxy reverso). **Não tocar no blog.**
- `/ead/` (repositório externo, via proxy reverso).
- `/universidade_corporativa/` e `/universidade_corporativa/cursos/` → tratar como proxy/externo até eu confirmar.
- Domínios/subdomínios externos: `https://locsis.com/`, `https://sislocacademy.com.br/`, `https://atendimento.sisloc.com.br/hc/pt-br` (Área do Cliente), `https://lp.sisloc.com.br/sisloc-isa-assistente-de-vendas` (LP da ISA), `https://sisloc.convagas.com.br/` (vagas).

O Next.js **não pode** responder 404 nem gerar conteúdo em `/blog/*` e `/ead/*` — essas rotas pertencem ao proxy (ver seção 9).

---

## 3. Stack

- **Next.js (App Router) + TypeScript + Tailwind CSS**. Versão estável atual.
- Renderização **estática (SSG)** para todas as páginas institucionais. Nada de SPA com renderização só no cliente: o HTML entregue pelo servidor precisa conter todo o texto, headings, links e JSON-LD.
- Componentes de servidor por padrão; `"use client"` só onde houver interação (menu mobile, acordeão, carrossel, formulário, botões rastreados).
- `next.config`: `trailingSlash: true`, imagens com AVIF/WebP.
- Fontes via `next/font` (self-hosted, `display: swap`, subset latin). Sem Google Fonts por CDN.
- Ícones: SVG inline ou `lucide-react` (tree-shaken). Nada de bibliotecas de ícones inteiras.
- Animações: CSS + `IntersectionObserver`; Framer Motion só se justificado e carregado sob demanda. Respeitar `prefers-reduced-motion`.
- Conteúdo das páginas em **arquivos tipados** (`content/*.ts`), separados dos componentes, para facilitar revisão da copy.
- **Banco de dados: PostgreSQL, apenas se necessário.** Os leads vão para o RD Station, então o site não depende de banco. Se você julgar útil um backup local de leads (tabela `leads` com dados do formulário + UTMs + página de origem + timestamp), proponha com Drizzle ORM e uma Route Handler `POST /api/leads/` — mas isso exige runtime Node no servidor (não funciona com export estático). **Pergunte antes de implementar**, e deixe a arquitetura funcionando sem banco.
- Lint/format: ESLint + Prettier. Git desde o primeiro commit (rollback rápido no go-live).

---

## 4. Regras inegociáveis de SEO (paridade)

1. **URLs idênticas** às da tabela acima, sempre com barra final. Todo link interno (`<Link href>`) termina com `/` (exceto arquivos como `/llms.txt`, `/robots.txt`, sitemaps).
2. **Metadados exatos** da planilha — sem alterar uma vírgula. Usar a Metadata API do Next (`generateMetadata`/`metadata`) a partir de um único arquivo `content/seo.ts`:

| URL | `<title>` | `<meta name="description">` |
|---|---|---|
| `/` | Sisloc ERP \| O software #1 para a gestão de locadoras | O Sisloc ERP é o sistema líder no Brasil para a gestão completa de locadoras de equipamentos e bens móveis. Tecnologia, controle e resultados em um só lugar. |
| `/solucoes/sisloc-sistema-de-gestao/` | ERP de Gestão Completo - SISLOC | Otimize o controle da sua locadora com o melhor software para locação do mercado. Gestão de frotas, contratos e faturamento num só ERP. Peça uma demonstração! |
| `/solucoes/forca-de-vendas/` | Sistema CRM para Locadoras de Equipamentos \| Sisloc | O Força de Vendas é um CRM para locadoras. Ele possibilita uma gestão completa do processo de vendas e garante um acompanhamento eficiente do cliente potencial. |
| `/solucoes/gestao-estrategica/` | Sistema de Gestão Estratégica para Locadoras \| Sisloc | Gestão à Vista e Sisloc Gerencia: o controle na sua mão. Conheça os aplicativos da Sisloc que vão facilitar o seu dia a dia e os seus resultados. |
| `/solucoes/sisloc-services/` | Serviços operacionais - SISLOC | Garanta que sua equipe de campo execute suas atividades operacionais com praticidade e flexibilidade, onde quer que estejam |
| `/sobre-nos/` | Sobre Nós: Líder em Software para Locadoras \| Sisloc | Conheça a história da Sisloc, empresa líder no Brasil em software para locadoras. Desde 1991 desenvolvendo tecnologia e resultados para o seu negócio. |

   Não use `title.template` que acrescente sufixo — o title deve sair exatamente como na tabela.
3. **Canonical** absoluto em toda página: `https://sisloc.com/<rota>/` (HTTPS, sem www, com barra final, sem parâmetros). UTMs nunca entram no canonical.
4. **Open Graph e Twitter Card** em todas as páginas (reutilizar title/description; imagem OG 1200×630 por página).
5. **Um único `<h1>` por página**, contendo a palavra-chave foco quando o texto atual permitir. `<h2>`/`<h3>` sem pular níveis. Preservar a hierarquia de títulos do site atual (ver PDF). Se o visual pedir um título grande que não é o H1, use estilo, não outra tag.
6. **HTML5 semântico**: `<header>`, `<nav>`, `<main>`, `<section>` (com `aria-labelledby` apontando para o heading da seção), `<article>`, `<aside>`, `<footer>`. Sem `<div>` aninhadas sem propósito.
7. **Conteúdo visível no mobile = conteúdo do desktop** (Mobile-First Indexing). Nada de esconder texto, FAQ ou imagens no celular para "poupar espaço". Carrosséis e acordeões mantêm o texto no DOM.
8. **Malha de links internos**: manter todos os links que hoje saem da Home/Soluções/Footer para blog, Reforma Tributária, Academy, Locsis, vagas, Área do Cliente e LP da ISA. Nenhum link pode sumir.
9. Imagens: sempre `next/image` com `width`/`height` (ou `fill` com container dimensionado), `alt` descritivo em português, `priority` só na imagem LCP do hero, `sizes` correto. Zero CLS.

---

## 5. Conteúdo (copy)

- A fonte da copy é `docs/inventario-conteudo-atual.pdf`, que segue a ordem de rolagem de cada página e traz prints do layout atual.
- Manter o texto **praticamente idêntico**: títulos, parágrafos, depoimentos, FAQ, números e **rótulos de botões exatos** ("Solicite uma apresentação", "Fale com um especialista", "Quero saber mais", "Quero conhecer o Sisloc", "Quero ser cliente Sisloc", "Chamar no WhatsApp" etc.). Não resumir para "Contato"/"Saiba mais".
- Ajustes permitidos sem perguntar: quebrar parágrafos longos para leitura mobile, corrigir erros óbvios de digitação.
- Qualquer outra mudança de texto: liste na revisão da fase como "sugestão", não aplique.
- **GEO / Content Chunking**: logo após cada `<h2>` de módulo/solução, o primeiro parágrafo deve responder diretamente o que é aquilo (ex.: "O Força de Vendas é um CRM para locadoras…"). Na maioria das seções o texto atual já faz isso; onde não fizer, sugira.
- **ISA (1ª Inteligência Artificial para locadoras)** precisa de destaque estrutural, não só a barra de topo:
  - Manter a barra de anúncio no topo ("Novidade: Revolucione a sua rotina comercial com a ISA, a 1ª Inteligência Artificial para locadoras." + botão) — dispensável e leve.
  - No menu "Soluções", item fixo "ISA" com selo "IA"/"Novo", linkando para a LP da ISA.
  - No hero da Home, subtítulo mencionando a ISA (proposta: "O sistema líder no Brasil, agora impulsionado pela ISA, a 1ª Inteligência Artificial do setor." — me mostre antes de fixar).
- **Inconsistências conhecidas no inventário — não reproduzir, me pergunte:**
  - ERP › card "Manutenção" repete os itens do card "Fiscal" (emissão de NF, exportações fiscais, fatura de locação).
  - Services › carrossel: o card "Gestão de Rotas" traz o texto do Checklist, e o card seguinte (#rotas) está sem título.
  - Services › mensagem do WhatsApp está "Quero saber mais sobre Gestão à Vista e Sisloc Gerencia" (deveria ser sobre o Sisloc Services).
  - Home: "35+ anos" no contador vs "há mais de 34 anos" no texto (fundada em 1991). Sugira calcular a partir de 1991.
  - Footer: "© Copyright 1991 – 2025" → ano final dinâmico.
  - ERP: os cards de módulos estão sem link (há a ideia de páginas por módulo no futuro — **não criar agora**, só deixar a estrutura pronta).

---

## 6. Design — inspirado no Stripe, com a marca Sisloc

Referência de **linguagem visual**: https://stripe.com/br. Inspire-se no estilo; **não copie** código, ilustrações, textos ou assets do Stripe.

O que trazer do Stripe:
- Hero com fundo em **gradiente "mesh" animado** (suave, em CSS/canvas leve, pausado com `prefers-reduced-motion` e fora da viewport), recorte diagonal na base da seção.
- Tipografia grande, peso forte nos títulos, entrelinha generosa, muito espaço em branco.
- Navegação fixa e limpa, com **mega-menu** em "Sistema de Gestão" e "Soluções" no desktop e **drawer em tela cheia** no mobile.
- Grades de **cards** com borda sutil, sombra leve e micro-interações no hover (só desktop).
- **Números de impacto** em destaque (1600+ locadoras, 8000+ usuários, 390+ funções, 35+ anos).
- Seções alternando fundo branco e cinza muito claro; mockups de produto (prints do Sisloc) em molduras com sombra, levemente inclinadas.
- Faixa de logos/integrações (Autentique, Datavalid, Power BI, Chatloc).
- CTAs pareados: primário (cheio) + secundário (link com seta →).

Paleta — **Sisloc: branco e laranja** (não usar o roxo do Stripe):
- Laranja da marca: extraia o hex exato do logo/site atual (`docs/` ou `sisloc.com`). **Não invente um tom.** Gere a escala `brand-50…900` a partir dele.
- Branco como fundo principal; neutros (`slate`/cinza-azulado) para texto e superfícies; um tom escuro (quase preto azulado) para texto de alto contraste e para o footer.
- O gradiente do hero deve ser feito com tons de laranja/âmbar/pêssego sobre branco.
- Contraste **WCAG AA** em tudo — atenção a texto branco sobre laranja (pode exigir laranja mais escuro no botão). Valide e me reporte.
- Definir tudo como **design tokens** (CSS variables + `tailwind.config`): cores, tipografia, raios, sombras, espaçamentos.

Assets:
- Usar o **logo oficial da Sisloc** (SVG). Não redesenhe o logo à mão — se não estiver em `public/`, peça.
- Fotos/prints de produto: usar as do site atual (me peça os arquivos originais; os prints do PDF são só referência visual), convertidas para WebP/AVIF.

Antes de codar a Home, me entregue uma **página `/styleguide/`** (com `noindex` e fora do sitemap) mostrando tokens, tipografia, botões, cards, header e footer para aprovação.

---

## 7. Mobile-first

- Projetar a partir de **360px** e escalar (`sm`, `md`, `lg`, `xl`). Testar em 360, 390, 768, 1024, 1280 e 1440.
- Fonte base **≥ 16px**; alvos de toque **≥ 48×48px** com espaçamento entre eles.
- **Zero scroll horizontal**.
- Menu mobile acessível: botão com `aria-expanded`/`aria-controls`, foco preso no drawer, fecha com Esc, scroll do body travado.
- Botão flutuante de WhatsApp/chat sem cobrir CTAs ou o rodapé no mobile.
- Hero mobile: título + subtítulo + CTA visíveis na primeira dobra; imagem do hero abaixo ou reduzida.

---

## 8. Infraestrutura SEO / GEO (arquivos obrigatórios)

1. **`robots.txt`** (via `app/robots.ts`): permitir tudo em produção, bloquear apenas caminhos privados (`/wp-admin/`, `/styleguide/`, `/api/`), liberar explicitamente `GPTBot`, `ChatGPT-User`, `ClaudeBot`, `anthropic-ai`, `PerplexityBot`, `Google-Extended`, e declarar `Sitemap: https://sisloc.com/sitemap_index.xml`. Em homologação: `Disallow: /` para todos.
2. **Sitemap modular**:
   - `/sitemap_index.xml` → aponta para `/sitemap-pages.xml` e `/sitemap-posts.xml`.
   - `/sitemap-pages.xml` → gerado pelo Next com apenas as páginas institucionais (200 OK, barra final, canonical = própria URL).
   - `/sitemap-posts.xml` → **não gerar**; é do WordPress. Deixar documentado que essa rota vai para o proxy (ou configurável por variável de ambiente com a URL do sitemap do WP).
   - Implementar via Route Handlers que retornam XML.
3. **`/llms.txt`** (Markdown na raiz): ficha técnica da Sisloc — o que é (ERP para locadoras de equipamentos e bens móveis, desde 1991, Belo Horizonte/MG), números, módulos do ERP, Força de Vendas (CRM), Gestão Estratégica (Gestão à Vista + Sisloc Gerencia), Sisloc Services (Checklist, Rotas, Manutenção, Parte Diária, Devolução), ISA (assistente de vendas com IA), integrações, e links Markdown para as páginas principais. Gerar a partir de `content/` para não divergir do site.
4. **JSON-LD** (componente `<JsonLd>` server-side, um `<script type="application/ld+json">` por schema):
   - Home: `Organization` + `LocalBusiness` (nome, logo, endereço, telefone, redes sociais, `foundingDate: 1991`) + `WebSite` + `FAQPage` (as 2 perguntas do FAQ atual, texto idêntico ao visível).
   - Páginas de soluções: `SoftwareApplication` (`applicationCategory: BusinessApplication`, ERP B2B, `operatingSystem` — Web/Windows/Android/iOS conforme o produto; confirmar comigo).
   - ISA (onde houver bloco dedicado): `SoftwareApplication` / `BusinessApplication` com menção a "Artificial Intelligence".
   - Todas as páginas internas: `BreadcrumbList` (Home › Soluções › Força de Vendas) + breadcrumb visível.
   - Sobre Nós: `Organization` e `AboutPage`; vídeo do YouTube como `VideoObject`.
   - Validar tudo no formato aceito pelo Rich Results Test; me entregue os JSONs na revisão.
5. **NAP idêntico ao Google Meu Negócio** em footer, schema e (futura) página de contato:
   - Sisloc Softwares — Rua Sergipe, 1087, Funcionários, Belo Horizonte, MG, 30130-174 — +55 31 3269-6600.
   - Centralizar em `content/company.ts`. Pedir confirmação do CNPJ e do nome empresarial exato antes de colocar no schema.
6. **`manifest.webmanifest` + favicons** completos (`favicon.ico`, `icon.svg`, `apple-touch-icon.png`, `android-chrome-192/512`), declarados no `<head>` via Metadata API.
7. `<html lang="pt-BR">`, `meta viewport` correto, `theme-color` laranja.
8. Meta de verificação do Google mantida: `google-site-verification = 4mw1l4ZyspMk-IcrzIl6X4Umksom7mEUZqsHhhNVJmE`. Deixar campo para Bing Webmaster Tools.
9. Página **404** personalizada (com links para Home, Soluções e Blog) e `noindex`.

---

## 9. Rotas, redirecionamentos e proxy (servidor)

Gere no repositório, em `infra/`, os arquivos de configuração (não aplico nada sem revisar):

- **HTTP → HTTPS** global (301).
- **www → sem www** (301), se for o caso hoje — confirmar comigo qual é a versão canônica atual.
- **Trailing slash**: `/solucoes` → 301 → `/solucoes/` (o `trailingSlash: true` do Next já cobre as rotas do app; replicar no servidor).
- **Proxy reverso**: `/blog/*` → WordPress atual; `/ead/*` → repositório externo; `/sitemap-posts.xml` → sitemap do WordPress. Headers `Host`, `X-Forwarded-*` corretos, sem duplicar headers de cache/segurança.
- Tabela **De/Para** (`infra/redirects.csv`) — hoje todas as URLs ficam iguais, então ela deve começar vazia e servir para qualquer mudança futura. Incluir `/sisloc-sistema-de-gestao` (sem `/solucoes/`, usado hoje no botão do menu) → 301 → `/solucoes/sisloc-sistema-de-gestao/` se essa URL existir no ar — **verificar comigo**.
- Gerar versões para **Nginx** e **Apache (.htaccess)**, e um `infra/README.md` com notas para Cloudflare.
- A hospedagem atual é **cPanel**. Me diga claramente qual modo de deploy cada opção exige:
  - `output: 'export'` (HTML estático na `public_html`, sem Node; sem `/api` e sem banco), **ou**
  - Next.js com runtime Node (app Node no cPanel/servidor separado + proxy), necessário se usarmos Postgres/Route Handlers.
  Recomende uma, mas mantenha o código compatível com export estático enquanto eu não decidir.

---

## 10. Rastreamento: GTM, DataLayer e scripts de terceiros

**O rastreamento atual depende de classes/IDs do Elementor. Se um nome de evento, ID ou classe mudar, Meta Ads, GA4, Google Ads e RD Station param de receber conversões.** Trate esta seção como contrato.

1. **GTM** (container `GTM-W94NT27`) instalado **uma única vez**: snippet no `<head>` o mais alto possível e `<noscript>` logo após `<body>`. Use `next/script` (ou `@next/third-parties/google`). No site atual há uma segunda cópia do GTM, atrasada por `setTimeout` e com ID vazio — **não reproduzir**.
2. Todas as demais tags (GA4, Google Ads AW-994396915, Meta Pixel, Clarity, RD Station Marketing, chat Chatwoot/AZpost) continuam **dentro do GTM**. O código do site não carrega esses scripts diretamente, exceto:
   - **RD Station Cookie Control / LGPD** (`d335luupugsy2.cloudfront.net/js/loader-scripts/6d4182f2-…-loader.js`): manter carregamento assíncrono.
   - **Formulário RD Station** (ver seção 11).
3. Inicializar `window.dataLayer = window.dataLayer || []` antes do GTM. Criar um módulo `lib/tracking.ts` com funções tipadas:
   ```ts
   trackFormSubmission({ form_id, form_name, page_path, ...utms })   // event: 'form_submission'
   trackClickContact({ channel: 'whatsapp' | 'chat' | 'phone' | 'email', location, page_path }) // event: 'click_contact'
   ```
   Nomes de eventos **estritos e case-sensitive**: `form_submission` e `click_contact`. Nenhum outro nome.
4. **Compatibilidade com os acionadores atuais do GTM** (que hoje escutam cliques no botão do Jivochat e "Envio de formulário – Evento personalizado"): os elementos de conversão devem nascer com os mesmos atributos:
   - Formulário da ISA: `id="form-isa-01"`.
   - Botão flutuante de WhatsApp: `class="btn-whatsapp-float"` (mantenha essa classe literal, mesmo usando Tailwind).
   - **Pergunte-me o nome exato do evento personalizado que o acionador "Envio de formulário" escuta hoje** (está na "Matriz de Inventário de Acionadores" que ainda não enviei). Se for diferente de `form_submission`, dispare os dois até o marketing migrar o GTM.
5. **Botões de contato**:
   - WhatsApp: `https://wa.me/5531999039758?text=<mensagem codificada>` com mensagem por página (ex.: "Quero saber mais sobre o Força de Vendas"). `target="_blank" rel="noopener"`, `aria-label` descritivo, dispara `click_contact`.
   - Telefone `+55 31 3269-6600` como `tel:` com `click_contact`.
6. **Persistência de UTMs**: na primeira visita, capturar `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `gclid`, `fbclid` e guardar (first-touch + last-touch) em cookie/sessionStorage com try/catch. Preencher campos ocultos de todos os formulários e incluir no `dataLayer` do `form_submission`. Links internos e para LPs externas (`lp.sisloc.com.br`) **não podem perder** os parâmetros da sessão.
7. **Performance de terceiros**: GTM com `strategy="afterInteractive"`; chat e Clarity devem ser disparados no GTM com atraso/interação (deixe documentado para o marketing). Nada de terceiros bloqueando LCP.
8. Consentimento: preparar **Google Consent Mode v2** (default `denied` até o banner do RD Cookie Control liberar) — confirmar comigo se o marketing já usa.
9. Em homologação, o GTM deve rodar (para testar no Tag Assistant), mas com uma flag `NEXT_PUBLIC_ENV=staging` enviada no dataLayer para o marketing filtrar.

---

## 11. Formulários (leads)

- Todos os formulários enviam para o **RD Station** (embed atual: `rdstation-forms.min.js` com `RDStationForms('formulario-padrao-todas-as-paginas-52b3e23cc271ebbecab5', 'null')`).
- Preferência: **formulário nativo** (React, estilizado com o design system, campos Nome, E-mail, Telefone, Empresa + campos atuais do RD) enviando para a API de conversões do RD Station, com UTMs em campos ocultos. Se precisar de token, a chamada deve sair de uma Route Handler (não expor token no cliente) — o que exige runtime Node (ver seção 9). **Me apresente as duas opções** (embed RD estilizado vs. form nativo + API) com prós e contras antes de implementar.
- Em qualquer opção: `onSubmit` dispara `trackFormSubmission` **somente após sucesso**, com `form_id` estável por página.
- Validação acessível (mensagens ligadas por `aria-describedby`), máscara de telefone BR, estado de envio/sucesso/erro, honeypot anti-spam, texto/checkbox de LGPD com link para `/politica-de-privacidade/`.
- O formulário embed do RD deve carregar **sob demanda** (quando a seção entrar na viewport), sem impactar o LCP.

---

## 12. Header e Footer reutilizáveis no WordPress

- `<SiteHeader>` e `<SiteFooter>` como componentes isolados, sem dependência de estado global.
- Gerar também uma **versão HTML estática + CSS standalone** de ambos (script `npm run export:chrome` → `dist-chrome/header.html`, `footer.html`, `chrome.css`, JS mínimo em vanilla para o menu mobile), para o time replicar no tema do blog WordPress e manter a identidade visual.
- Menu (manter os itens atuais): **Sistema de Gestão ▾** · **Soluções ▾** (ERP, CRM de Vendas, Gestão Estratégica, Serviços Operacionais, ISA [selo IA]) · **Sobre Nós** · **Blog** · **Área do Cliente** · botão **Fale com um especialista**.
- Footer (manter todos os links atuais): "Fale com nossa equipe +55 31 3269-6600"; **Produtos** (Sisloc, Locsis); **Soluções** (Sistema de gestão – ERP, CRM de Vendas, Gestão Estratégica, Serviços Operacionais); **Recursos** (Blog, Reforma Tributária → `/blog/categoria/reforma-tributaria/`, Seja um #sislocker, Sisloc Academy, Sobre Nós); endereço; Política de Privacidade; copyright com ano dinâmico; redes sociais (pedir URLs).

---

## 13. Performance e qualidade (critérios de aceite)

- Core Web Vitals (mobile, Lighthouse/PageSpeed): **LCP < 2,0s**, **TBT < 100ms**, **CLS = 0**, INP < 200ms.
- Lighthouse mobile: **SEO 100**, Acessibilidade ≥ 95, Best Practices ≥ 95, Performance ≥ 90.
- JS de primeira carga por rota o menor possível; reporte o tamanho por página (`next build`).
- Acessibilidade: navegação completa por teclado, foco visível, `aria-label` em botões só com ícone, `alt` em todas as imagens, landmarks corretos.
- Configurar **Lighthouse CI** (ou script Playwright + Lighthouse) e um teste automatizado que, para cada rota do escopo, verifica: status 200, title e description iguais aos de `content/seo.ts`, canonical correto, exatamente 1 `<h1>`, JSON-LD válido (parse), presença de `form-isa-01`/`btn-whatsapp-float` onde aplicável e ausência de scroll horizontal em 360px.
- Headers de segurança (CSP compatível com GTM/RD/Clarity/Meta, HSTS, X-Content-Type-Options, Referrer-Policy) — documentar a CSP em `infra/`.

---

## 14. Homologação e go-live

- Variável `NEXT_PUBLIC_ENV` (`staging` | `production`).
- Em `staging` (`homolog.sisloc.com.br`): `<meta name="robots" content="noindex, nofollow">` em todas as páginas, header `X-Robots-Tag: noindex`, `robots.txt` com `Disallow: /`, sitemaps vazios. (A senha HTTP Basic fica no cPanel; documentar.)
- Em `production`: tudo indexável, canonical sempre `https://sisloc.com/...` (nunca o domínio de homolog).
- `infra/GO-LIVE.md`: checklist de virada (troca do Document Root no cPanel, teste do proxy `/blog/` e `/ead/`, Tag Assistant, envio de sitemap no Search Console `sc-domain:sisloc.com` e Bing Webmaster Tools, monitoramento de 404 e de conversões nas 72h seguintes, plano de rollback).

---

## 15. Plano de trabalho por fases

Trabalhe em fases. **Ao fim de cada fase, pare**, rode build + testes, e me entregue: o que foi feito, prints mobile (390px) e desktop (1440px) das páginas via Playwright, relatório Lighthouse, pendências e sugestões de copy. Só avance quando eu aprovar.

- **Fase 0 — Fundação**: setup do projeto, tokens/design system, `/styleguide/`, layout raiz, `SiteHeader`, `SiteFooter`, barra da ISA, GTM + `lib/tracking.ts` + UTMs, `robots`, sitemaps, `llms.txt`, manifest/favicons, `content/seo.ts`, `content/company.ts`, componentes base (`Section`, `Button`, `Card`, `StatCounter`, `FaqAccordion`, `TestimonialsCarousel`, `LogoStrip`, `CtaBanner`, `LeadFormSection`, `WhatsAppButton`, `Breadcrumbs`, `JsonLd`), `infra/` e testes.
- **Fase 1 — Home `/`**: seções na ordem do site atual (texto abaixo, no Anexo A).
- **Fase 2 — `/solucoes/sisloc-sistema-de-gestao/`**: hero com formulário RD ao lado, "Cada negócio é único", grids de módulos (financeiros/administrativos e gerenciais/vendas/serviços), "Tudo em um único lugar", soluções integradas, "Quem mais conhece de locação", integrações.
- **Fase 3 — `/solucoes/forca-de-vendas/`, `/solucoes/gestao-estrategica/`, `/solucoes/sisloc-services/`** (Services: o CTA "Fale com um especialista"/"Quero saber mais" rola até a seção de contato; carrossel dos 5 módulos com âncoras `#checklist`, `#rotas`, `#manutencao`, `#diaria`, `#devolucao` — **manter essas âncoras**).
- **Fase 4 — `/sobre-nos/`, `/solucoes/`, `/politica-de-privacidade/`**, 404, revisão final de links internos e auditoria completa.

Copy de cada página das fases 2–4: `docs/inventario-conteudo-atual.pdf` (as seções estão na ordem de rolagem; as observações do tipo "a imagem fica ao lado do texto" indicam o layout atual — use como referência de conteúdo, não de design).

---

## 16. Pendências que você deve me perguntar (não assuma)

1. Hex exato do laranja da marca e arquivos do logo (SVG) e das imagens originais.
2. Nome do evento personalizado que o acionador "Envio de formulário" do GTM escuta hoje.
3. Formulário: embed RD estilizado ou nativo + API RD? Precisamos de backup em Postgres?
4. Deploy: export estático no cPanel ou runtime Node?
5. Versão canônica atual: `sisloc.com` ou `www.sisloc.com`? E o papel do `sisloc.com.br`.
6. CNPJ, razão social e redes sociais para o schema e footer.
7. Textos corretos para as inconsistências listadas na seção 5.
8. Metadados de `/solucoes/` e `/politica-de-privacidade/`.
9. `/universidade_corporativa/` fica no proxy ou entra no Next?
10. Destino do vídeo de depoimentos ("Veja os vídeos de depoimentos") e URLs das redes sociais.

---

## Anexo A — Copy da Home (`/`) — ordem de rolagem atual

**Barra de topo (ISA):** Novidade: Revolucione a sua rotina comercial com a ISA, a 1ª Inteligência Artificial para locadoras. [botão → LP da ISA]

**Hero**
- Sobretítulo: SISLOC
- H1: Software #1 de Gestão para Locadoras
- Texto: Sisloc é o sistema mais completo para gestão de locadoras de bens móveis e equipamentos do Brasil
- CTA: Solicite uma apresentação

**Números**
- 1600+ — Locadoras que usam o melhor sistema de gestão do Brasil.
- 8000+ — Usuários que realizam as tarefas de forma fácil e eficiente
- 390+ — Funções que facilitam o dia a dia dos profissionais de locação
- 35+ — Anos de experiência em gestão para locadoras de equipamentos

**Frase de destaque:** A tranquilidade que você precisa, com a expertise de quem mais apoia e faz crescer o mercado de locação

**H2: A solução mais completa para a gestão da sua locadora**
A Sisloc possui o ecossistema mais completo para gestão de locadoras de bens móveis do Brasil. São diversas soluções, que vão muito além do ERP, desenvolvidas especialmente para suprir as necessidades do seu negócio.
Atendemos locadoras de todos os portes e grupos de equipamentos, de Norte a Sul do Brasil. Nossos diferentes produtos possuem planos que são projetados para se ajustar a cada perfil de locadora, evoluindo junto com a sua empresa.
Itens: Gestão de ativos imobilizados · Gestão de faturamento · Gestão de suprimentos · Gestão financeira · Movimentação contábil

**H2: O atendimento ao cliente é a nossa prioridade**
Temos um dos atendimentos mais bem avaliados entre as empresas de sistema de gestão do Brasil. Prezamos por um atendimento humano e ágil e, para tanto, o cliente Sisloc tem à sua disposição uma Central de Atendimentos com chamados ilimitados.
Nossa equipe de suporte é altamente qualificada e está sempre pronta para responder rapidamente todas as solicitações.

**H2: Nós conhecemos profundamente a sua necessidade**
Sisloc é muito mais do que ter apenas um software de gestão na sua locadora, é ter a experiência e a garantia de quem atua exclusivamente no segmento do rental brasileiro há mais de 34 anos. Estamos continuamente pesquisando, visitando e estudando cada detalhe das operações e os desafios das locadoras de todo o País.
Na prática, acumulamos uma vasta experiência no mercado de locação e aprendemos continuamente com nossos clientes. Esse conhecimento é utilizado para atualizarmos nossas soluções, com o objetivo de oferecer o que existe de mais moderno em gestão e tecnologia para a sua locadora.

**H2: O que dizem nossos clientes** — Sua locadora pode ser o nosso próximo case de sucesso
- "Sabíamos que, para continuar crescendo, precisávamos cada vez mais de organização. O Sisloc conosco proporcionou a abertura de mais filiais." — Cristiano Zambolini, Conceito Locadora
- "A Sisloc nos mostrou que já tinha expertise naquilo que a gente procurava, com conhecimento e muito tempo de mercado. Optamos pela Sisloc também por ser uma empresa especializada no setor de locação e, na minha opinião, é, sem dúvida, o melhor sistema disponível atualmente." — Daniel Ascari, Big Rental
- "O Sisloc auxilia na gestão de toda a empresa, nas tomadas de decisão e na implantação dos processos. Temos certeza de que a Sisloc nos ajudou e acompanhou todo o nosso crescimento, por isso está conosco desde sempre." — Bárbara Penido, Original Locações
- Botão: Veja os vídeos de depoimentos

**H2: Estamos presentes em todo o Brasil**
São mais de 390 cidades atendidas em todos os estados do país, e mais de 25 categorias de equipamentos.
CTA: Solicite uma apresentação
(Mapa do Brasil com marcadores — recriar como SVG leve e acessível, com texto alternativo.)

**H2: FAQ** (com schema FAQPage)
- **Como funciona o programa de cadastro de equipamentos da Sisloc?** — O nosso programa de cadastro de equipamentos foi desenhado para eliminar o controle manual em planilhas. Com o Sisloc, você registra toda a sua frota de forma centralizada, acompanhando em tempo real o histórico de manutenção, a depreciação, a localização de cada máquina e a disponibilidade para novos orçamentos de locação.
- **Quais as vantagens de usar um programa de cadastro de equipamentos na minha locadora?** — Utilizar um programa de cadastro de equipamentos dedicado reduz o extravio de ativos e previne falhas na manutenção preventiva. Ao ter o registro completo de cada item no sistema, a sua equipe comercial sabe exatamente o que está disponível no pátio, garantindo orçamentos mais rápidos e aumentando a vida útil de cada máquina alugada.

**H2: Fale com a gente!**
Nossa equipe de especialistas está à sua disposição para guiar a escolha da solução ideal para sua locadora, considerando o estágio atual do seu negócio e com foco no futuro, trabalhando para viabilizar e acompanhar o crescimento da sua empresa de maneira sustentável e rentável.
Esteja entre as maiores e melhores locadoras do Brasil com o Sisloc!
CTA: Solicite agora uma apresentação do Sisloc

**Sugestão de estrutura Stripe-like para a Home (aprovar antes):** hero com gradiente laranja + mockup do sistema → faixa de números → "solução mais completa" em grid de cards dos módulos (com links para as 4 soluções + ISA) → atendimento (foto + texto) → "conhecemos sua necessidade" → depoimentos → mapa do Brasil → FAQ → CTA final em faixa escura com o formulário.
