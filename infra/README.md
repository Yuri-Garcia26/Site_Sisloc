# Infraestrutura

## Modo de deploy: export estático

`npm run build:production` gera `out/`. Não há Node, `/api` nem banco no servidor.
Sem `NEXT_PUBLIC_ENV=production`, o build sai como staging, com `noindex`.

## Produção no cPanel (recomendado)

O WordPress fica onde está. O novo site é enviado para `public_html/site-next/` e o bloco
`apache/root-block.htaccess` entra no `.htaccess` da raiz, acima de `# BEGIN WordPress`. Só as rotas
institucionais vão para o site novo; `/blog/`, `/ead/` e demais caminhos continuam no WordPress.

Isso substitui a troca de Document Root e o proxy reverso: o blog não muda e o rollback é remover o
bloco. Premissa a confirmar: `/blog/` é servido pela mesma instalação da raiz.

Os arquivos ainda não foram executados em Apache ou Nginx reais: testar primeiro em homologação.

## Homologação

Raiz em `/public_html/homolog/` com o `out/` de `npm run build:staging` e senha via Privacidade de
Diretório. O `.htaccess` do build já envia `X-Robots-Tag: noindex`.

## Cloudflare

- Sempre usar HTTPS, modo SSL Full (strict), para evitar loop com a regra de HTTP -> HTTPS.
- Purge de cache após cada deploy; HTML sem cache de borda até estabilizar.
- Hoje o WAF responde 406 a clientes automatizados. Revisar a regra para liberar Googlebot, Bingbot,
  GPTBot, ChatGPT-User, ClaudeBot, PerplexityBot e monitores.
- Rocket Loader desligado: altera scripts e interfere no GTM.

## Nginx

`nginx/sisloc.conf` é a alternativa com proxy reverso, para o caso de o WordPress sair desta hospedagem.

## Para o marketing (GTM)

- Criar acionadores de evento personalizado para `form_submission` e `click_contact`, e variáveis de
  camada de dados: `form_id`, `form_name`, `page_path`, `channel`, `location`, `utm_*`, `site_env`.
- Em homologação, filtrar por `site_env = staging`.
- Disparar chat e Clarity com atraso ou na primeira interação.
- Rever duplicidades: 2 tags de Clarity e 2 de RD Station.
