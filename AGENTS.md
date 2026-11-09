# SkinBoost — memória do projeto

Site one-page de uma marca de skincare com assistente de IA. Projeto conceitual de design
(marca fictícia), apresentado como site real; o aviso fica **só no rodapé**.

## Decisões que não mudam sem conversa

- **Design system:** `docs/design-system.md` (Insany Foundations). Manrope é a única família.
  Raios só 8 / 16 / 24 / pill. Boost (`#C8E76F`) é acento e ação — nunca fundo grande.
- **Conceito:** a conversa vem antes do produto. O chat do hero é o foco e a entrada do funil.
- **Densidade:** pouco texto por bloco. A cada dois blocos de informação, um de imagem sangrada.
  Se um módulo ficar denso, quebre em imagem + texto ou leve para o bento.
- **Sem linguagem de case no corpo da página.** Dados de exemplo ficam realistas; o que é
  demonstrativo está listado em `docs/conteudo-pendente.md`.
- **Padrões globais (global.css):** `.btn-sm` para botão compacto, `.glass` para vidro branco
  (token `--shadow-glass`), `.split-2` para topo de seção em metades iguais, `.h5` para título
  de card, `--color-white` para branco puro. Barras de progresso: 3px, 6s, pausam com mouse ou
  foco de teclado. CTAs: "Conversar" (chat do hero), "Montar rotina" (quiz), "Conhecer check-in",
  "Ver produtos" / "Adicionar".
- **Idiomas:** PT em `/`, EN em `/en/` (i18n do Astro). Todo texto visível, alt e aria-label
  mora em `src/i18n/pt.ts` e `en.ts` (mesma forma); componentes leem com `useT(Astro)`.
  Nenhuma frase escrita direto no componente. Texto de script vai por `data-*` ou JSON.
  Preços seguem em R$ no EN. Seletor PT/EN no header (desktop) e no menu (mobile).
- **Nunca:** promessa de eficácia sem metodologia junto, "aprovado pela Anvisa" como selo,
  diagnóstico, score de beleza.

## Armadilhas já encontradas

- Elementos criados em runtime por JS **não recebem o atributo de escopo do Astro**. Estilos
  para eles vão em `<style is:global>` presos a um id (ver `Rotina.astro`).
- O dev server do Astro às vezes serve CSS de `<style>` desatualizado. Ao conferir layout,
  reinicie o servidor antes de tirar screenshot.
- Sangria até a borda: use a fórmula com `--sbw` (largura real da barra de rolagem),
  nunca `calc(50% - 50vw)`.

## Rotina de QA

```
npm run build
```
Depois: screenshots em 390 / 820 / 1280 / 1440, `axe-core` (meta: 0 violações),
overflow-x 0 em todos, console limpo, ordem de foco e `prefers-reduced-motion`.

## Dev

```
npm run dev
```
