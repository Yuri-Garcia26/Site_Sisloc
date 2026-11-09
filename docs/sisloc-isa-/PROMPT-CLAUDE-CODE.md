Atualize a página `/solucoes/isa/` para a versão 2 usando o pacote em `docs/isa-v2/`.

1. Leia `docs/isa-v2/LEIA-ME.md` e abra `docs/isa-v2/referencia/isa-sisloc.html` para ver o resultado esperado.
2. Aplique os arquivos conforme a tabela do LEIA-ME: copie os novos, substitua os indicados e remova `components/isa/TerminalTyping.tsx`. Se algum arquivo substituído tiver mudanças feitas depois do pacote anterior (por exemplo, a troca da foto da seção "rotina" para `/images/isa-vendedora-640.webp` ou os logos em `/logos/`), preserve essas mudanças.
3. Mantenha o visual, os textos e as animações como no HTML de referência: fundo grafite só nesta página, as 3 ISAs alternando no destaque com a transição, a caixa estilo WhatsApp sincronizada com a ISA atual e as seções Família ISA e ISA AVISA.
4. Siga as regras do prompt mestre: um único H1, links internos com barra final, `id="form-isa-01"`, classe `btn-whatsapp-float` e os eventos `form_submission` e `click_contact`.
5. Rode `npm run build`. Confirme que compila sem erros, que não há rolagem lateral em 360 px e 390 px e que a Home continua com o fundo azul-marinho original (o grafite vale só para a ISA). Tire prints desktop (1440 px) e mobile (390 px) com Playwright, incluindo o destaque em cada uma das 3 ISAs, e compare com o HTML de referência.
6. Publique no ambiente de teste e me mande os prints. Não publique em produção sem a minha aprovação.
