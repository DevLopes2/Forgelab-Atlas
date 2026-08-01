# Atlas (by ForgeLab)

MVP de teste do Atlas: uma ferramenta simples para pequenos profissionais criarem orçamentos profissionais em minutos e enviarem para seus clientes.

Fluxo: **Criar orçamento → Visualizar → Gerar PDF → Compartilhar.**

Esta versão é propositalmente sem login, cadastro, pagamentos, banco de dados, área administrativa ou IA — o foco é validar o produto.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Componentes de UI próprios (estilo shadcn, sem CLI)
- `@react-pdf/renderer` para geração de PDF
- `lucide-react` para ícones

## Como instalar

Pré-requisito: [Node.js](https://nodejs.org) 18 ou superior.

```bash
npm install
```

## Como rodar localmente

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

- `/` — landing page
- `/criar` — criação do orçamento (formulário + preview + PDF + WhatsApp)

## Como publicar na Vercel

1. Suba este projeto para um repositório no GitHub.
2. Acesse [vercel.com](https://vercel.com), clique em **Add New → Project** e importe o repositório.
3. A Vercel detecta automaticamente que é um projeto Next.js — não é necessário configurar nada manualmente.
4. Clique em **Deploy**. Em poucos minutos o link estará no ar.

Nenhuma variável de ambiente é necessária nesta versão (não há backend, banco de dados ou serviços externos).

## Estrutura do projeto

```
app/            rotas (landing page e /criar)
components/
  landing/      seções da landing page
  budget/       formulários do orçamento, preview, seletor de modelo
  pdf/          templates de PDF (@react-pdf/renderer)
  shared/       botões de ação, upload de logo, toast, cards de seção
  ui/           primitivos de UI (button, input, textarea, label, card)
lib/            tipos, cálculos, link do WhatsApp, orçamento de exemplo, registro de modelos
hooks/          estado do formulário (useBudgetForm) e upload de logo
utils/          formatação de moeda e data
```

## Modelos de orçamento

O projeto já está preparado para múltiplos modelos visuais de orçamento. Hoje só o modelo **Clássico** está disponível; o modelo **Moderno** aparece como "em breve" no seletor.

Para adicionar um novo modelo no futuro:

1. Adicione o modelo em `lib/templates/registry.ts` (com `available: true`).
2. Crie o componente de preview em `components/budget/templates/`.
3. Crie o componente de PDF em `components/pdf/templates/`.
4. Adicione o `case` correspondente em `components/budget/BudgetPreview.tsx` e `components/pdf/BudgetPdfDocument.tsx`.

## Notas

- Nenhum dado é salvo em servidor: tudo vive apenas na memória da página enquanto ela está aberta. Ao recarregar, o formulário volta ao início (existe o botão **Carregar exemplo** para demonstrações rápidas).
- O logo enviado é convertido para base64 e usado apenas no navegador (não é feito upload para nenhum servidor).
