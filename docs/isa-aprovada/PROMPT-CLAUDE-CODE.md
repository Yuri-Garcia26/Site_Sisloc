Implemente a página da ISA usando o pacote em `docs/isa-aprovada/`. Ela faz parte do site e depende da Home já aplicada a partir de `docs/home-aprovada/`.

1. Leia `docs/isa-aprovada/LEIA-ME.md` e abra `docs/isa-aprovada/referencia/isa-sisloc.html` para ver o resultado esperado.
2. Copie para o projeto: `app/solucoes/isa/`, `components/isa/`, `styles/sisloc-isa.css` e `public/isa/`.
3. Substitua os arquivos compartilhados listados no LEIA-ME (`components/layout/nav.ts`, `SiteHeader.tsx`, `IsaBar.tsx`, `SiteFooter.tsx` e `components/home/Solutions.tsx`) pelas versões do pacote. Se você já tiver alterado algum deles, aplique só as mudanças descritas na tabela do LEIA-ME, sem perder o que já existe.
4. Mantenha o visual, os textos e as animações exatamente como no HTML de referência. A ISA aparece com um único cartão de função por vez, alternando. Preserve `id="form-isa-01"`, a classe `btn-whatsapp-float` e os eventos `form_submission` e `click_contact`.
5. Siga as regras do prompt mestre (`docs/prompt-claude-code-site-sisloc.md`): um único H1, links internos com barra final, `/blog/` como link comum, canonical `https://sisloc.com/solucoes/isa/`. Inclua `/solucoes/isa/` no `sitemap-pages.xml` e no `llms.txt` se eles já existirem.
6. Rode `npm run build`. Confirme que compila sem erros e sem rolagem lateral em 360 px e 390 px, que a barra "Novidade" da ISA some só nesta página e que o header fica claro sobre o hero escuro até rolar. Tire prints desktop (1440 px) e mobile (390 px) com Playwright e compare com o HTML de referência.
7. Me entregue os prints e as pendências do LEIA-ME que continuam abertas (URL nova e redirecionamento da LP, revisão dos textos, metadados, foto em alta, integração com o RD Station). Não publique antes da minha aprovação.
