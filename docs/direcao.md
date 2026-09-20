# Direção criativa — SkinBoost

## 1. Conceito

> **A conversa vem antes do produto.**

A visitante não chega querendo comprar um frasco. Chega querendo que alguém entenda a pele
dela antes de indicar qualquer coisa. Por isso o hero não é um banner com botão: é uma
conversa já acontecendo, e o campo do chat é a porta de entrada real do funil.

Tensão que o site resolve: *quero que me digam o que comprar* × *já me arrependi de obedecer*.
A resposta do site é mostrar o raciocínio — o porquê de cada item e o que ficou de fora.

## 2. Sistema visual

Base: `docs/design-system.md` (Insany Foundations). Nada fora dele.

| Dimensão | Decisão |
|---|---|
| **Tipografia** | **Manrope** variável, família única. Display 600, corpo 400. `letter-spacing: -0.5px` nos títulos. Rótulos em Manrope 500 caixa alta com `0.1em` — nunca mono. |
| **Cor** | Ink `#183E31` · Forest `#315E48` · Forest-mid `#668A6C` · Sage `#99B69D` / `#C7D8C9` / `#E3ECE4` · Boost `#C8E76F` / `#9CB63A` · superfícies `#FCF9F1` / `#F6F3EB` / `#F0EDE5` / `#EAE7DF`. Boost é **só ação e acento** — nunca fundo grande. |
| **Texto** | `--color-ink-soft #415A4A` e `--color-ink-muted #4E6F59`, ambos verificados ≥ 4.5:1 sobre a superfície mais clara **e** sobre sage-50. |
| **Forma** | Raios do sistema: `8` controle · `16` card · `24` painel · `pill`. Nenhum valor fora dessa escala. |
| **Profundidade** | Sombras difusas xs→xl do design system. Quase nenhuma borda: a hierarquia vem de superfície e sombra. |
| **Imagem** | Luz natural quente, textura de pele preservada, sem dessaturação. Foto sangrada com véu de leitura nas seções de respiro. |
| **Motion** | Entrada `opacity + translateY(12px)` em 700 ms, escalonada 55 ms. Deriva lenta na foto do hero. Digitação do chat. Tudo desligado em `prefers-reduced-motion`. |

## 3. Assinaturas

1. **O assistente** — cartão de conversa com barra de status, bolhas, digitação e campo real
   (com anexo de foto opcional). Aparece no hero e, em versão escura, em "Como funciona".
2. **Régua de medida** — hairline com marcações, herdada do wireframe, agora leve. Abre toda
   seção junto do número e do rótulo.
3. **Anel orgânico** — o símbolo do brandbook em SVG, no wordmark, no favicon e na marca
   d'água do rodapé.
4. **Corte de luz** — foto full-bleed com véu que escurece até virar superfície de leitura.
   No celular o corte é literal: faixa de foto no topo, conteúdo na superfície abaixo.

## 4. Sequência (14 blocos, alternando imagem e informação)

| # | Seção | Papel | Composição |
|---|---|---|---|
| — | Hero | Chegada + entrada do funil | foto sangrada + cartão de conversa |
| 01 | Manifesto | Interesse | tipo grande + macro de pele sangrando à direita |
| 02 | Como funciona | Entendimento | 3 passos em acordeão + painel escuro com a conversa |
| 03 | Rotina | Demonstração | 3 perguntas → rotina montada, com preço e o que ficou de fora |
| — | Resultados | Prova | foto sangrada + 3 números em círculo + metodologia |
| 04 | Bento | Diferenciais | bento de 6 células, duas são só imagem |
| — | Ritual | Desejo | foto sangrada + 4 ícones minimalistas |
| 05 | Produtos | Conversão | 3 cards com foto, preço e "Adicionar" |
| 06 | Comparador | Prova | antes/depois arrastável |
| 07 | Depoimentos | Prova social | 3 cards retrato + citação |
| 08 | Confiança | Confiança | 3 pilares com ícone + ficha técnica |
| 09 | Instagram | Social | grade de 6 imagens |
| 10 | Dúvidas | Objeções | acordeão |
| — | Fechamento | Ação | foto sangrada + duas ações |

Regra de ritmo: nenhuma composição se repete em sequência; a cada dois blocos de informação
entra um bloco de imagem sangrada.

## 5. Conversão

Preço visível por item · total da rotina montada · "Adicionar" em cada card · frete e política
de troca repetidos no rodapé, no resultado e no fechamento · CTA em 4 pontos de decisão ·
foto opcional e adiada para reduzir atrito de privacidade.

## 6. Qualidade verificada

- 0 violações axe-core (desktop e mobile), incluindo contraste de todos os rótulos
- 0 overflow horizontal em 390 / 820 / 1280 / 1440
- 0 erros de console
- ordem de foco completa e lógica; carrossel de depoimentos alcançável por teclado
- `prefers-reduced-motion` desliga entrada, deriva e digitação
- imagens servidas em WebP responsivo via `astro:assets`

## 7. Stack

Astro 5 · TypeScript strict · Tailwind CSS v4 (tokens em `@theme`) · ilhas em vanilla JS por
seção · Manrope auto-hospedada · sem dependência de animação.
