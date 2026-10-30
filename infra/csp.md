# Content Security Policy

A política está em `apache/site-next.htaccess`, em modo **Report-Only**.

- `script-src` precisa de `'unsafe-inline'`: o export estático não gera nonce e o GTM injeta HTML personalizado. `'unsafe-eval'` é exigido pelas variáveis JavaScript personalizadas do GTM.
- Domínios cobertos: GTM, GA4, Google Ads, Meta, Clarity, RD Station (forms e jQuery/select2 que o embed carrega), Chatwoot/AZpost, YouTube.
- `connect-src https:` e `img-src https:` estão abertos de propósito na largada, porque as tags do GTM mudam sem deploy.

Validação: ativar em homologação, navegar com Tag Assistant, enviar um lead de teste, corrigir as violações do console e só então trocar para `Content-Security-Policy`.
