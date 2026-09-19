# Brief — SkinBoost

> Marca **fictícia**, criada como case de portfólio de design. Base: apresentação
> `SkinBoost-apresentacao.pdf` (V2, 11.09.2026), wireframe `SkinBoost-wireframe.png` e o site
> de referência `skinboost-wireframe.insany.chatgpt.site`.

## 1. O que é (evidência — apresentação)

Skincare que une **foto opcional + contexto declarado + orientação de IA** para explicar uma
rotina de cuidado. Não é diagnóstico. Não promete eficácia. A pessoa recebe: uma rotina curta,
o motivo de cada produto, custo e modo de uso, e um caminho para rever a escolha.

Linha conceitual: **Cleanse** (limpeza · 150 ml) · **Balance** (sérum · 30 ml) · **Comfort**
(hidratação · 50 ml).

Identidade já definida na apresentação:
`Ink #202A24` · `Ivory #F4F1E9` · `Sage #B8C6B1` · `Boost #D9F279`
Assinatura verbal: *"Ciência sensível. Cuidado pessoal."* / *"Clareza para escolher. Confiança para começar."*

## 2. Objetivo do projeto (evidência — pedido do usuário)

1. **Aumentar a conversão de vendas** dos produtos.
2. Passar confiança de que **é o produto certo para ela** — não skincare genérico.

## 3. Público (evidência — personas da apresentação)

| Persona | Entrada | O que gera confiança | Objeção central |
|---|---|---|---|
| Lucas, 26 | "Quero começar com poucos passos." | rotina curta, preço total, papel de cada item | medo de gastar com item desnecessário |
| Marina, 29 | "Quero entender o porquê da indicação." | razões, limites da foto, ingredientes, poder corrigir a IA | desconfia de recomendação genérica e de imagem que apaga textura ou clareia a pele |
| Denise, 48 | "Quero uma rotina que caiba no meu dia." | instrução legível, linguagem respeitosa | se perde em termo técnico e promessa de rejuvenescimento |
| Bia, 16 (expansão) | "Quero aprender por onde começar." | educação acolhedora, sem score de beleza | comparação com imagem filtrada |

**Leitura para o site:** as três personas do percurso principal querem a mesma coisa por
caminhos diferentes — **conseguir explicar para si mesmas por que estão comprando aquilo.**

## 4. Diagnóstico do que existe hoje (auditoria do wireframe/site base)

O que funciona e foi preservado: paleta, voz de marca, a lógica "contexto antes da escolha",
os rótulos honestos em retratos gerados por IA, a linha de três produtos, o FAQ de objeções.

O que estava fraco:

1. **Conversão não tem superfície.** Nenhum preço, nenhum "o que eu levo", nenhuma reversão de
   risco, nenhum caminho de compra. O site pede que ela entenda, nunca que ela decida.
2. **Prova fabricada.** Os números `−38% oleosidade`, `+52% hidratação`, `+29% firmeza` são
   inventados — e contradizem a tese da própria apresentação ("certificados só após comprovação
   válida"). Para a Marina, isso é o gatilho exato de desconfiança. Removidos.
3. **Imagem de terceiros.** O módulo de Instagram usa conta e produtos de outra marca
   (`@blissfull_cosmetics`, frascos Chanel) e a faixa final cola prints de outro site
   ("3.5k happy customers in 2024"). Removidos.
4. **O produto nunca é demonstrado.** A recomendação por IA *é* o produto, e aparece como um
   card estático. A maior incerteza da visitante ("isso serve pra mim?") fica sem resposta.
5. **O hero desperdiça o melhor ativo.** Fotografia forte existe na pasta de assets; o hero base
   usa uma parede verde chapada com um card de referência colado.
6. **Sem ritmo.** Quase toda seção tem a mesma forma: sobrelinha + título de duas linhas +
   card claro. Dá para trocar a ordem sem perder sentido — sintoma clássico de página montada
   por blocos, não por narrativa.
7. **Comparador antes/depois vazio**, ocupando uma seção inteira sem entregar nada.

## 5. Hipóteses assumidas (a validar)

- **H1** — Preço visível aumenta conversão aqui. A apresentação posiciona "custo total" como
  fator de confiança para Lucas; preço oculto é atrito para público sensível a valor.
  *Os valores no site são ficção de case e estão marcados como tal.*
- **H2** — Deixar a pessoa **experimentar** a recomendação antes de pedir dado reduz mais
  atrito do que descrevê-la. É a incerteza nº 1 do segmento.
- **H3** — Assumir publicamente os limites ("ainda não obtido", "isto é um projeto conceitual")
  converte melhor neste público do que selo genérico. É a tese da própria apresentação.
- **H4** — Foto é o ponto de maior fricção de privacidade; torná-la claramente opcional e
  tardia no fluxo aumenta a conclusão.

## 6. Restrições inegociáveis (evidência — apresentação, slides 9–11 e 26)

- Nunca afirmar diagnóstico, eficácia, prazo de resultado ou "aprovado pela Anvisa".
- Nenhum depoimento de cliente: os relatos são de **personas de projeto**, rotulados.
- Retratos e comparativos são **gerados por IA** e precisam de aviso inseparável da imagem.
- Nenhuma certificação, laudo, número de clientes ou prêmio.
- Nenhum dado de menor de idade coletado na demonstração.

## 7. Escopo entregue

One-page com âncoras (`/`), mais `/privacidade` implícita como pendência. Sem backend: o
formulário e a demo rodam no cliente e terminam em estado explícito de projeto conceitual.
