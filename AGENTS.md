# Site institucional da Sisloc (sisloc.com): instruções para agentes de IA

Site Next.js exportado como estático e publicado no Cloudflare (Worker `sisloc-site`). Quem pede as
alterações é a equipe de marketing. Responda em português do Brasil.

## Como uma alteração vai ao ar

1. Crie uma branch a partir da `main` atualizada, com o prefixo **`conteudo/`**, por exemplo
   `conteudo/faq-home-prazo-implantacao`. Push direto na `main` é bloqueado.
2. Faça as alterações, rode `npm ci` (uma vez), `npm run typecheck` e `npm run lint`, e corrija o que falhar.
3. Faça o commit com uma mensagem que diga o que mudou para quem lê o site (ela vira o título do pull
   request) e dê `git push -u origin <branch>`.
4. O pipeline abre sozinho o pull request para a `main` e valida (typecheck, lint e build).
5. Se o build passar, o pull request é concluído automaticamente e o site é publicado em cerca de
   2 minutos. Se falhar, nada vai ao ar: leia o log do pipeline, corrija na mesma branch e dê push de novo.

Não há prévia online antes de publicar: confira localmente antes do push com `npm run dev`
(http://localhost:3000) e, depois de publicado, no próprio site.

## Onde está cada texto

O texto das páginas está escrito dentro dos componentes (JSX/TS), não num CMS. Procure a frase com
busca no código (ex.: `rg "trecho da frase" components app content`) e altere no lugar onde aparece.

| Página                              | Endereço                                  | Arquivos                                                                                                                       |
| ----------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Home                                | `/`                                       | `app/page.tsx`, `components/home/*` (Hero, Solutions, Stats, Testimonials, Faq, ContactCta, PhotoSplits, BrazilMap, Ecosystem) |
| Soluções                            | `/solucoes/`                              | `app/solucoes/page.tsx`, `components/solucoes/*`                                                                               |
| Sisloc ERP                          | `/solucoes/sisloc-sistema-de-gestao/`     | `app/solucoes/sisloc-sistema-de-gestao/page.tsx`, `components/erp/*` (textos dos módulos em `erp/data.ts`)                     |
| ISA                                 | `/solucoes/isa/`                          | `app/solucoes/isa/page.tsx`, `components/isa/*` (cenários em `isa/demoScenarios.ts`, personas em `isa/personas.ts`)            |
| Força de Vendas                     | `/solucoes/forca-de-vendas/`              | `app/solucoes/forca-de-vendas/page.tsx`                                                                                        |
| Gestão Estratégica                  | `/solucoes/gestao-estrategica/`           | `app/solucoes/gestao-estrategica/page.tsx`                                                                                     |
| Sisloc Services                     | `/solucoes/sisloc-services/`              | `app/solucoes/sisloc-services/page.tsx`                                                                                        |
| Sobre nós                           | `/sobre-nos/`                             | `components/sobre-nos/conteudo.ts`, `components/sobre-nos/SobreNos.tsx`                                                        |
| Universidade Corporativa            | `/universidade_corporativa/` e `/cursos/` | `app/universidade_corporativa/**`                                                                                              |
| Política de privacidade             | `/politica-de-privacidade/`               | `app/politica-de-privacidade/page.tsx`                                                                                         |
| Menu e rodapé                       | todas                                     | `content/navigation.ts`, `components/layout/SiteHeader.tsx`, `SiteFooter.tsx`                                                  |
| Endereço, telefone, WhatsApp, redes | todas                                     | `content/company.ts`                                                                                                           |
| Títulos e descrições para o Google  | todas                                     | `content/seo.ts`                                                                                                               |
| Números e integrações               | Home e ERP                                | `content/products.ts`                                                                                                          |

Imagens ficam em `public/` (`public/images`, `public/home`, `public/isa`, `public/sobre-nos`). Ao trocar
uma imagem, mantenha o nome do arquivo ou atualize a referência no componente; prefira `.webp`.

## Cuidados com o texto

- Alguns títulos são listas de palavras animadas (ex.: `components/isa/IsaHero.tsx`): altere as palavras
  da lista, mantendo a estrutura.
- Trechos em negrito usam `<strong>` no meio da frase: mantenha as tags ao editar.
- Aspas dentro de JSX: use `&quot;` ou aspas tipográficas (“ ”), senão o lint falha.
- Mantenha os acentos e a grafia oficial: Sisloc, ISA, Sisloc ERP, Sisloc Services.
- Depoimentos citam clientes reais: só altere com o texto aprovado pelo marketing.

## Não alterar sem pedido explícito de um desenvolvedor

Pull requests que tocam `azure-pipelines.yml`, `infra/`, `wrangler*`, `scripts/`, `package*.json`,
`next.config.ts`, `content/seo.ts`, `components/forms/`, `components/tracking/`, `lib/`, `AGENTS.md` ou
`CLAUDE.md` ficam parados até um revisor de TI aprovar.

- `infra/` (Worker do Cloudflare, redirecionamentos, Apache/nginx), `wrangler*.jsonc`,
  `azure-pipelines.yml`, `scripts/`, `next.config.ts`, `package.json` e `package-lock.json`.
- Endereços (URLs) das páginas, `content/seo.ts` campos `path` e `published`, sitemaps e `robots.txt`.
- Formulários e rastreamento (`components/forms/*`, `components/tracking/*`): ligam ao RD Station e ao GTM.
- `lib/*` (metadados, dados estruturados e configuração do site).
- Não adicione dependências, não apague páginas e não grave senhas, tokens ou dados pessoais no repositório.
