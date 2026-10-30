# Checklist de go-live

## Antes

- [ ] Backup do `.htaccess` da raiz e de `public_html`
- [ ] `npm run build:production`, nunca reaproveitar o build de homologação
- [ ] Conferir em `out/`: sem `noindex`, sem `styleguide/`, `robots.txt` com sitemap
- [ ] Marketing com acionadores `form_submission` e `click_contact` publicados no GTM
- [ ] Confirmado que `/blog/` usa a mesma instalação da raiz
- [ ] Regra do WAF revisada para buscadores e crawlers de IA

## Virada

- [ ] Enviar `out/` para `public_html/site-next/`
- [ ] Inserir `apache/root-block.htaccess` acima de `# BEGIN WordPress`
- [ ] Purge do cache no Cloudflare

## Testes imediatos

- [ ] Todas as URLs do escopo com 200, canonical e barra final
- [ ] `/solucoes` responde 301 para `/solucoes/`
- [ ] `/blog/`, um post, `/ead/RI/` e `/wp-admin/` funcionando como antes
- [ ] Tag Assistant: GTM uma vez, `form_submission` e `click_contact` chegando
- [ ] Lead real de teste no RD Station, com UTMs

## Depois

- [ ] Enviar sitemap no Search Console (`sc-domain:sisloc.com`) e no Bing Webmaster Tools
- [ ] Monitorar 404 e conversões por 72 horas

## Rollback

Remover o bloco do `.htaccess` da raiz e fazer purge no Cloudflare. O WordPress volta a responder por tudo.
