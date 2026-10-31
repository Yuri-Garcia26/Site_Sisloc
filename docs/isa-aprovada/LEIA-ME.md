# Página da ISA — pacote Next.js (parte do site Sisloc)

Página nova em **`/solucoes/isa/`**, com o mesmo tema, header e rodapé da Home.
Protótipo de referência: `referencia/isa-sisloc.html` (abre direto no navegador).

**Pré-requisito:** o pacote da Home (`sisloc-home-aprovada`) já aplicado. Esta página reutiliza dele o layout, o CSS
`sisloc-home.css`, o `HeroGradient`, as paletas, o `HomeEffects`, o `lib/tracking.ts` e a imagem `public/home/mobile.webp`.

Testado junto com o pacote da Home: Next.js 15 + React 19 + TypeScript 5.8 + `output: "export"`. Compila sem erros,
um único `<h1>`, JSON-LD (SoftwareApplication + BreadcrumbList), sem rolagem lateral no celular.

## O que é novo

```
app/solucoes/isa/page.tsx       Rota da ISA: metadados, JSON-LD e seções
components/isa/
  IsaHero.tsx                   Hero escuro com breadcrumb, título e CTAs
  NeuralCanvas.tsx              Rede neural animada no fundo do hero
  IsaStage.tsx                  ISA com anéis, escaneamento, balão e 1 cartão de função por vez
  TerminalTyping.tsx            "Terminal" que digita o que a ISA está fazendo
  IntegrationStrip.tsx          Sisloc ERP + CRM Força de Vendas + WhatsApp
  RoutineSection.tsx            Tarefas antigas riscadas e substituídas pela ISA + foto
  IsaDemo.tsx + demoEngine.ts   Demonstração no celular (4 situações, dados fictícios)
  HowItWorks.tsx                4 etapas com pacotes de dados animados
  Advantages.tsx                4 vantagens com ícones que se desenham
  IsaContact.tsx + IsaLeadForm.tsx + IsaCtaTyping.tsx   Contato final (form id="form-isa-01")
  IsaEffects.tsx                Efeitos específicos da página
styles/sisloc-isa.css           Estilos da página (importado só nela)
public/isa/isa.webp             ISA recortada (sem fundo)
public/isa/isa-face.webp        Rosto da ISA (avatar do chat)
```

## Arquivos do pacote da Home que este pacote ATUALIZA (substituir)

| Arquivo | Mudança |
|---|---|
| `components/layout/nav.ts` | Menu "ISA" aponta para `/solucoes/isa/` (antes: landing page externa) e nova constante `ISA_URL` |
| `components/layout/SiteHeader.tsx` | Header com texto claro sobre hero escuro (`on-dark`) até rolar; item ativo no menu |
| `components/layout/IsaBar.tsx` | Link interno para a ISA e a barra some na própria página da ISA |
| `components/layout/SiteFooter.tsx` | Link "ISA · Inteligência Artificial" em Soluções |
| `components/home/Solutions.tsx` | Card da ISA na Home aponta para `/solucoes/isa/` |

## Como aplicar
1. Descompacte em `docs/isa-aprovada/` no repositório.
2. Cole no Claude Code o texto de `PROMPT-CLAUDE-CODE.md`.

## Pendências antes de publicar
- **URL nova:** a ISA sai de `lp.sisloc.com.br/sisloc-isa-assistente-de-vendas` para `/solucoes/isa/`. Decidir com o SEO/marketing:
  manter a LP para campanhas ou redirecionar (301) para a página nova; incluir `/solucoes/isa/` no `sitemap-pages.xml`
  e no `llms.txt`; atualizar links de campanhas.
- **Textos:** reescritos a partir da estrutura da LP atual. Revisar com o marketing.
- **Metadados:** title e description vieram da sugestão do documento de pré-requisitos. Confirmar com o SEO.
- **Foto da seção "rotina":** reaproveita `public/home/mobile.webp` (baixa resolução). Trocar por uma foto de licença livre em alta.
- **Formulário:** valida, guarda UTMs e dispara `form_submission`, mas ainda não envia ao RD Station (`TODO` em `IsaLeadForm.tsx`).
  A LP atual tem um captcha "1 + 1": o embed/API do RD Station decide se ele continua.
- **Demonstração:** clientes, valores e CNPJ são fictícios e estão marcados como demonstração.
