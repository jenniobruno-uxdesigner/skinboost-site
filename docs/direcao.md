# Direção criativa — SkinBoost

## 1. Conceito central

> **Cuidado que mostra o trabalho.**

**A tensão que resolve:** ela quer que alguém diga o que comprar — e já se arrependeu de
obedecer a alguém que disse o que comprar. Confiança, nesse estado, não vem de uma promessa
mais alta. Vem de poder **conferir**.

O conceito decide: nada é afirmado sem que o que sustenta a afirmação esteja a um clique.
Inclusive quando a resposta honesta é *"ainda não temos isso"*.

**A metáfora vem do ofício:** a verdade de um cosmético mora no **rótulo** — lote, volume,
função, composição, advertência, responsável. O site inteiro é construído como um dossiê de
produto fotografado na luz da manhã: fotografia quente e macia carregando a pele; anotação
fria e precisa carregando o rigor. É literalmente *ciência sensível*.

## 2. Síntese de estilo

**Âncora:** `luxury-editorial` · **Apoio:** `swiss-international`

**Tese de estilo:** *esta interface parece um dossiê técnico fotografado em luz natural,
porque combina fotografia editorial cinematográfica com anotação de laboratório, expressa em
quatro assinaturas: a régua de medida, a linha de ficha, o gesto "verificar" e o corte de luz.*

| | Decisão |
|---|---|
| **Retain** (luxury-editorial) | escala tipográfica extrema, espaço generoso, assimetria deliberada, motion lento (600–1200 ms), fotografia grande e sangrada, etiquetas verticais |
| **Retain** (swiss) | numeração de seção, estrutura visível, proporções assimétricas de coluna (7:5, 8:4), dados em mono, cor funcional e nunca decorativa |
| **Adapt** | raio zero do luxury vira um **sistema de dois materiais**: `0px` para tudo que é dado (fichas, réguas, tabelas) e `16–28px` só para o que é humano (fotografia, a conversa, o botão de ação). A forma passa a *significar* algo. |
| **Adapt** | acento dourado → `Boost #D9F279`, exclusivo da ação |
| **Reject** | filtro grayscale nas imagens — objeção explícita da Marina é "imagem que apaga textura ou clareia a pele". Dessaturar pele morena aqui seria errado de conceito, não só de gosto. |
| **Reject** | drop caps, itálico serif dourado, vermelho suíço, linhas de grid decorativas cobrindo a viewport |
| **Invent** | **o gesto "verificar"** — qualquer afirmação de fato abre no lugar e mostra a fonte ou o limite honesto. É o conceito virando interação. |
| **Invent** | **a régua de medida** — hairline com marcações derivada da graduação em ml do frasco (150/30/50), reutilizada como divisor, progresso e moldura. |

## 3. DNA visual

| Dimensão | Decisão |
|---|---|
| **Composição** | grid de 12 colunas, contêiner 1320 px, margens largas. Nenhuma seção centralizada por padrão: o texto ancora à esquerda e a imagem sangra. Alterna contido → sangrado → contido. |
| **Tipografia** | **Schibsted Grotesk** (variável) para display e texto — grotesca humanista, formas fechadas e calorosas, sem o eco de Inter/Poppins. **IBM Plex Mono** só em ficha técnica, numeração e rótulo: 11–12 px, caixa alta, tracking `0.14em`. Máx. 2 famílias. Escala fluida em `clamp()`; display de 44 px a 132 px. |
| **Cor** | `Ink #202A24` (texto e fundos escuros) · `Ivory #F4F1E9` (superfície) · `Sage #B8C6B1` (estrutura, linhas, superfície secundária) · `Boost #D9F279` (**só ação**) · derivadas: `Forest #14231B` (sangria escura), `Clay #E8DED2` (calor de foto). Proporção ≈ 60 ivory / 25 ink-forest / 12 sage / 3 boost. **Boost nunca é texto sobre claro** (contraste reprova); é preenchimento com texto ink. |
| **Forma** | dois materiais. **Dado:** `0px`, borda `1px` sage. **Humano:** `20px`, sem borda. Não existe terceiro raio. |
| **Componentes** | botão primário: pílula ink com seta que desliza; no escuro, pílula boost com texto ink. Input: linha baixa, não caixa. Ficha: tabela de linhas, sem card. Acordeão: `+` que gira 45°. |
| **Imagem** | luz natural quente, pele com textura preservada, sem retoque que apague poro ou linha. Enquadramento respirado, corte forte na base do texto. Proporções 3:4 e 4:5 em retrato, 16:9 sangrado em cena. Nunca dessaturar. |
| **Textura** | grão em CSS a 3% sobre os blocos escuros; hairline sage a 40% como estrutura; nenhum gradiente decorativo. |
| **Motion** | preciso e lento. Entrada: `opacity` + `translateY(14px)` em 700 ms `cubic-bezier(.22,.61,.36,1)`, escalonado 60 ms. Régua: `stroke-dashoffset` desenhando em 1200 ms. "Verificar": altura animada em 420 ms. Hero: ken-burns de 20 s, 1.06×. Tudo desligado em `prefers-reduced-motion`. |

## 4. Assinaturas (4)

1. **Régua de medida** — hairline com marcações de tick derivada da graduação do frasco. Aparece
   como: divisor entre seções (com o número da seção), indicador de etapa na demo, moldura
   inferior das imagens sangradas e barra de progresso do hero. SVG inline, animável.
2. **Linha de ficha** — sequência mono em caixa alta (`FUNÇÃO · VOL · TEXTURA · REVISÃO`) sob
   títulos, sob imagens e sob cada afirmação. É a textura de confiança do site.
3. **Verificar** — todo fato carrega `+ verificar`; abre no lugar e mostra o que sustenta, ou
   admite o que falta. Nenhum outro site do segmento volunta as próprias lacunas.
4. **Corte de luz** — fotografia full-bleed cortada rente à linha de base do título, com o
   título dentro da zona escura da imagem. A foto carrega o calor; o tipo carrega o rigor.

## 5. Mapa narrativo

| # | Seção | Estágio | Pergunta que responde | Composição | Assinatura |
|---|---|---|---|---|---|
| 00 | Hero | Chegada | Estou no lugar certo? | full-bleed foto + título na zona escura, input real à esquerda | corte de luz + régua de progresso |
| 01 | Faixa de honestidade | Prova (antecipada) | Posso confiar já? | banda fina, 3 fatos, densa | verificar |
| 02 | O problema | Interesse | Por que esse e não outro? | afirmação em escala + macro de pele sangrado à direita | corte de luz |
| 03 | **Demo: rotina em 3 respostas** | Entendimento | **Isso serve pra mim?** | ilha interativa, escura, 7:5 | régua de etapas + ficha |
| 04 | A linha | Orientação | O que eu compro? | 3 fichas de produto com preço, foto 4:5 | linha de ficha |
| 05 | **Monte sua rotina** | Entendimento | Quanto custa no total? | seletor com total ao vivo, claro, 5:7 | ficha + ação |
| 06 | Passaporte do produto | Prova | Isso é verdade? | tabela de dossiê + macro do rótulo, densa | verificar |
| 07 | O ritual | Desejo | Como é usar? | 3 tempos, foto sangrada, respiro | corte de luz + régua |
| 08 | Continuidade | Confiança | E depois da compra? | timeline horizontal | régua |
| 09 | Personas | Prova | Quem é como eu? | retratos 3:4 + citação, rotulados | linha de ficha |
| 10 | Limites + FAQ | Confiança | E se não funcionar pra mim? | 7:5, "o que não fazemos" + acordeão | verificar |
| 11 | Fechamento | Ação | Como faço agora? | full-bleed escuro, ação única | corte de luz |

**Ritmo:** escuro → claro denso → claro amplo → escuro (demo) → claro → sage → ink → claro →
claro → sage → escuro. Nenhum padrão de composição se repete em sequência. CTA reaparece em
4 pontos de decisão (hero, depois da demo, depois do preço, fechamento), não em toda seção.

## 6. Demonstrações

- **Principal:** "Sua rotina em 3 respostas" — objetivo → tempo disponível → sensibilidade.
  Devolve uma rotina montada a partir de um catálogo declarado no próprio código, com o motivo
  de cada item, o que **não** foi incluído e por quê, e o custo total. Teclado completo,
  funciona sem hover, degrada para conteúdo legível sem JS. Termina em "Monte sua rotina".
  *Regra de honestidade:* a demo diz, no próprio resultado, que é uma simulação de regras fixas
  e que a versão real depende de catálogo revisado.
- **Secundária:** "Monte sua rotina" — seletor de itens com total ao vivo e o que muda ao tirar
  um item (responde a objeção do Lucas: "estou gastando com algo desnecessário?").
- **Terciária:** "Verificar" — em toda a página.

## 7. Conversão (playbook: e-commerce pequeno + saúde/estética)

| Módulo | Por quê |
|---|---|
| Preço visível por produto e total do kit | objeção nº 1 do Lucas; reduz atrito e filtra |
| Demo antes de pedir dado | responde "serve pra mim?" sem custo para a visitante |
| "O que **não** está incluído" | ancoragem honesta; aumenta credibilidade da recomendação |
| Passaporte do produto | responde "isso é verdade?" com estrutura, não com selo |
| Limites declarados ("o que a SkinBoost não faz") | reversão de risco real na ausência de garantia comercial |
| FAQ de objeções | privacidade da foto, diagnóstico, troca de escolha |
| CTA em 4 pontos de decisão | Hick/Fitts: uma ação principal, secundária com peso menor |
| Foto adiada e opcional | remove o maior atrito de privacidade do fluxo |

**Sem dark pattern:** nenhum contador, nenhuma escassez, nenhum "só hoje", nenhum pop-up.

## 8. Assets

Todos de `../assets` (gerados por IA para o case, fornecidos com o briefing). Fotografia de
pessoa e comparativo levam aviso inseparável. Ver `docs/assets.md`.

## 9. Stack

Astro 5 + TypeScript strict + Tailwind CSS v4 (tokens em `@theme`), ilhas em vanilla JS
(`is:inline` por seção), `astro:assets` para AVIF/WebP responsivo, fontes auto-hospedadas via
`@fontsource-variable`. Sem dependência de animação: tudo em CSS + IntersectionObserver.
