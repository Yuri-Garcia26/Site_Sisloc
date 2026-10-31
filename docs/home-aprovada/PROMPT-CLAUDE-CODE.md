Implemente a Home aprovada usando o pacote em `docs/home-aprovada/`. Ele é a fonte da verdade visual e já foi testado com Next.js 15 + export estático.

1. Leia `docs/home-aprovada/LEIA-ME.md` e abra `docs/home-aprovada/referencia/home-futurista-sisloc.html` para ver o resultado esperado.
2. Copie `app/`, `components/`, `lib/`, `content/`, `styles/` e `public/home/` do pacote para o projeto, respeitando a estrutura que já existe. Remova os arquivos do pacote anterior do hero (`HomeHero.tsx`, `HeroDashboardCard.tsx`, `StatsStrip.tsx`, `styles/sisloc-hero.css`) se não forem mais usados.
3. Mantenha o visual, os textos, as animações e a configuração do hero exatamente como estão (Âmbar suave, feixes ligados, grade desligada, velocidade 3×). Pode converter o CSS para tokens do Tailwind somente se o resultado visual ficar idêntico ao HTML de referência.
4. Preserve as regras do prompt mestre (`docs/prompt-claude-code-site-sisloc.md`): title e description exatos, um único H1, links internos com barra final, `/blog/` como link comum (proxy do WordPress), `id="form-home-apresentacao"` e a classe `btn-whatsapp-float`, eventos `form_submission` e `click_contact`.
5. Rode `npm run build` e confirme que compila sem erros e sem rolagem lateral em 360 px e 390 px. Tire prints desktop (1440 px) e mobile (390 px) com Playwright e compare com o HTML de referência.
6. Me entregue os prints e a lista de pendências do LEIA-ME que ainda estão abertas (logo, laranja oficial, fotos em alta, integração do formulário com o RD Station, GTM). Não avance para outras páginas antes da minha aprovação.
