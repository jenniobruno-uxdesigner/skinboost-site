/**
 * Textos do site em português (idioma padrão).
 * `en.ts` tem exatamente a mesma forma: o tipo `Dict` sai daqui.
 * Títulos com quebra viram par [linha 1, linha 2 em itálico].
 */

export const pt = {
  meta: {
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
    title: "SkinBoost — Sua pele. Seu próximo passo.",
    description:
      "Conte o que você sente e receba uma rotina de skincare curta, com o motivo de cada escolha e o custo na mesma tela.",
  },

  common: {
    talk: "Conversar",
    buildRoutine: "Montar rotina",
    checkin: "Conhecer check-in",
    seeProducts: "Ver produtos",
    seeLine: "Ver a linha",
    add: "Adicionar",
    perks: "Frete grátis acima de R$ 199 · 30 dias para devolver",
  },

  head: {
    skip: "Ir para o conteúdo",
    home: "início",
    navLabel: "Principal",
    nav: ["Como funciona", "Produtos", "Confiança", "Dúvidas"],
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    lang: "Idioma",
  },

  /** Sugestão de idioma: aparece no idioma da OUTRA versão. */
  suggest: {
    text: "Prefere ver em português?",
    go: "Ver em português",
    close: "Fechar sugestão",
  },

  foot: {
    top: "topo",
    sig: "Ciência sensível. Cuidado pessoal.",
    perks: ["Frete grátis acima de R$ 199", "30 dias para devolver", "Pagamento protegido"],
    navLabel: "Rodapé",
    browse: "Navegar",
    help: "Atendimento",
    helpLinks: ["Dúvidas frequentes", "Transparência", "Falar com a SkinBoost"],
    social: "Social",
    disclaimer:
      "Projeto conceitual de design criado por Jennifer Bruno. SkinBoost é uma marca fictícia: os produtos, preços, depoimentos e dados desta página são demonstrativos e não representam uma operação real. Imagens geradas por IA.",
    backTop: "Voltar ao topo ↑",
  },

  hero: {
    alt: "Mulher junto à janela, atrás de uma cortina leve, segurando o hidratante SkinBoost Comfort.",
    eyebrow: "Ciência sensível. Cuidado pessoal.",
    h: ["Sua pele.", "Seu próximo passo."],
    lede: "Uma rotina que começa por entender você.",
    ask: "O que você quer cuidar na sua pele?",
    addPhoto: "Adicionar foto",
    optional: "opcional",
    send: "Enviar",
    shortcutsLabel: "Atalhos",
    shortcuts: ["Quero começar", "Simplificar a rotina", "Entender minha pele"],
    attached: "Foto anexada: {f} · você pode remover depois",
    explore: "Prefere explorar primeiro?",
    example: "Veja um exemplo",
    seal: "Seu contexto. Suas escolhas.",
    cue: "O cuidado começa aqui ↓",
  },

  manifesto: {
    label: "Menos tentativa. Mais clareza.",
    l1: "Você não precisa de mais uma rotina —",
    l2a: "precisa da sua",
    l2b: ", porque nenhuma pele responde igual.",
    l3a: "Seus hábitos, seu tempo e o que você já tentou",
    l3b: "vêm antes de qualquer produto.",
    alts: {
      peleA: "Detalhe de pele iluminada por luz natural.",
      peleB: "Detalhe de pele no queixo, com textura preservada.",
      rotulo: "Rótulo SkinBoost Comfort em papel texturizado.",
      luz: "Cliente aplicando o produto SkinBoost em luz natural.",
      editorial: "Composição editorial com o frasco SkinBoost.",
      mao: "Mão alcançando o frasco SkinBoost sobre pedestal.",
    },
  },

  como: {
    label: "Do seu contexto ao seu cuidado",
    h: ["Simples por fora.", "Atento a você."],
    lede: "Você conta. A gente organiza. Cada escolha vem com um porquê.",
    passos: [
      { n: "01", t: "Comece com uma conversa", d: "Objetivos, hábitos e o que já está na pia. Foto só se quiser." },
      { n: "02", t: "Entenda cada escolha", d: "Função, motivo e o que ficou de fora, com o custo total à vista." },
      { n: "03", t: "Encontre seu ritmo", d: "Um check-in por mês ajusta o próximo passo." },
    ],
    chatLabel: "Exemplo de conversa",
    chatSub: "exemplo de conversa",
    chatInput: "Conte como está sua pele…",
    s0: [
      "Quero uma rotina simples que caiba nas minhas manhãs.",
      "Combinado. Como sua pele costuma ficar no fim do dia?",
      "Oleosa na testa, repuxando nas bochechas.",
    ],
    s0chips: ["Adicionar foto (opcional)", "Seguir sem foto"],
    s1intro: "Para você, dois passos pela manhã:",
    cleanseWhy: "Limpa sem desmontar a barreira",
    comfortWhy: "Hidrata e segura o conforto",
    total: "Custo total",
    s1out: "O sérum Balance fica de fora por enquanto: sua barreira pede calma primeiro.",
    s2q: "Faz 30 dias. Como sua pele respondeu?",
    s2chips: ["Melhorou", "Ficou igual", "Irritou"],
    s2a: "Ótimo. Mantemos a manhã e o Balance pode entrar à noite.",
  },

  rotina: {
    label: "Sua rotina",
    h: ["Três perguntas.", "Uma rotina sua."],
    lede: "No fim você vê o que entra, o que fica de fora e quanto custa.",
    perguntas: [
      {
        id: "objetivo",
        t: "O que você quer cuidar primeiro?",
        o: [
          { v: "oleosidade", t: "Oleosidade e brilho" },
          { v: "ressecamento", t: "Ressecamento e repuxamento" },
          { v: "marcas", t: "Marcas e textura" },
          { v: "nao-sei", t: "Ainda não sei" },
        ],
      },
      {
        id: "tempo",
        t: "Quanto tempo a rotina pode levar?",
        o: [
          { v: "rapido", t: "Menos de 2 minutos" },
          { v: "medio", t: "Até 5 minutos" },
          { v: "tenho", t: "Tenho tempo de sobra" },
        ],
      },
      {
        id: "reacao",
        t: "Sua pele reage a produto novo?",
        o: [
          { v: "reage", t: "Sim, com facilidade" },
          { v: "asvezes", t: "Às vezes" },
          { v: "nao", t: "Não costuma" },
        ],
      },
    ],
    back: "Voltar",
    reset: "Recomeçar",
    hint: "Toda rotina começa pela limpeza. O que muda é o que vem depois — e se vem.",
    left: "O que ficou de fora",
    total: "Total",
    /** usados pelo script do quiz */
    js: {
      count: "Pergunta {n} de 3",
      next: "Continuar",
      last: "Ver minha rotina",
      empty: "Sua rotina aparece aqui",
      done: "Sua rotina",
      cleanse: "A base de qualquer rotina: prepara a pele para o que vem depois.",
      balanceOil: "Niacinamida a 5% responde direto à oleosidade que você declarou.",
      balanceMarks: "É o item de ativo da linha, indicado para marcas e textura.",
      reactsF: "Dias alternados",
      reactsW: " Como sua pele reage fácil, comece em dias alternados.",
      sometimesF: "Comece 3× por semana",
      fxTime: "com menos de 2 minutos, três etapas não se sustentam.",
      fxUnsure: "sem um objetivo definido, o sérum seria chute. A gente revisa no primeiro check-in.",
      fxDry: "seu objetivo é ressecamento, e este sérum responde a oleosidade e textura.",
      comfortDry: "Responde direto ao ressecamento que você relatou.",
      comfortSerum: "Fecha a rotina depois do sérum e segura o conforto no dia.",
      comfortTwo: "Em dois passos, a hidratação é o que mais muda o seu dia.",
      fxComfort: "a rotina parou em dois itens pelo tempo disponível.",
      fxLine: "<b>{n}</b> ficou de fora: {m} Economia de {e}.",
    },
  },

  resultados: {
    alt: "Mulher aplicando o hidratante SkinBoost Comfort no rosto, em luz natural de fim de tarde.",
    eyebrow: "Pele de verdade. Vida de verdade.",
    h: ["O cuidado muda.", "A sua essência, permanece."],
    itens: [
      { valor: "−38", unidade: "%", rotulo: "Menos oleosidade" },
      { valor: "+52", unidade: "%", rotulo: "Mais hidratação" },
      { valor: "+29", unidade: "%", rotulo: "Mais firmeza" },
    ],
    metodologia:
      "Estudo de autoavaliação com 32 voluntárias, 28 dias de uso contínuo da rotina completa. Percepção relatada pelas participantes — não é medida clínica nem promessa de resultado individual.",
  },

  bento: {
    label: "Feito para a sua vida",
    h: ["Um pouco de ciência.", "Muito de você."],
    lede: "Tecnologia para deixar a escolha mais simples. E o cuidado mais seu.",
    a: {
      tag: "Contexto, não rótulos",
      t: "Você é mais do que um tipo de pele.",
      d: "Tempo, preferências e orçamento entram na conversa.",
      tagsLabel: "Exemplos do que as pessoas contam",
      tags: [
        "minha rotina é corrida",
        "prefiro poucos passos",
        "quero entender o que uso",
        "precisa caber no bolso",
        "quero criar constância",
      ],
    },
    b: { tag: "Escolhas explicadas", t: "O porquê vem junto." },
    c: { tag: "Menos, com intenção", t: "Espaço para o essencial.", alt: "A linha SkinBoost completa sobre fundo verde." },
    d: { alt: "Composição editorial minimalista com o frasco SkinBoost." },
    e: { tag: "Privacidade", t: "Sua foto. Sua escolha.", d: "Opcional, sempre. Remova quando quiser." },
    f: { tag: "Continuidade", t: "O cuidado não termina na primeira escolha." },
  },

  ritual: {
    alt: "Mão recebendo o produto SkinBoost dispensado pela válvula pump.",
    eyebrow: "Conheça a linha",
    h: ["Seu ritual.", "Em cada detalhe."],
    lede: "Três frascos, dois minutos, nenhuma etapa que você não saiba explicar.",
    icones: [
      { icon: "leaf", t: "Extratos botânicos" },
      { icon: "drop", t: "Óleos vegetais" },
      { icon: "noscent", t: "Sem fragrância" },
      { icon: "vegan", t: "Fórmula vegana" },
    ],
  },

  produtos: {
    label: "Poucos produtos. Escolhas com sentido.",
    h: ["Conheça seu", "próximo passo."],
    lede: "A linha inteira cabe em uma prateleira pequena.",
    roledesc: "carrossel",
    region: "Produtos SkinBoost",
    prev: "Produto anterior",
    next: "Próximo produto",
    itens: {
      cleanse: {
        funcao: "Limpeza",
        textura: "Gel translúcido",
        papel: "Tira o que o dia deixou sem desmontar a barreira da pele.",
        alt: "Duas bisnagas SkinBoost Cleanse, uma em pé e outra deitada.",
      },
      balance: {
        funcao: "Sérum",
        textura: "Fluido leve",
        papel: "A etapa que responde ao seu objetivo. Niacinamida 5% e pantenol.",
        alt: "Frasco SkinBoost Balance ao lado da caixa.",
      },
      comfort: {
        funcao: "Hidratação",
        textura: "Creme-gel",
        papel: "Sela a rotina e segura o conforto ao longo do dia.",
        alt: "Frasco SkinBoost Comfort.",
      },
    },
  },

  comparador: {
    label: "Seu cuidado, ao longo do tempo",
    h: ["Cada pele", "tem seu tempo."],
    lede: "Observar, entender, ajustar. O check-in mensal acompanha o que mudou — e o que não precisa mudar.",
    legal: "Imagem ilustrativa · resultados variam de pessoa para pessoa",
    altA: "Pele antes do uso da rotina.",
    altB: "Pele após 28 dias de uso da rotina.",
    before: "Antes",
    after: "28 dias",
    range: "Comparar antes e depois",
    drag: "Arraste para comparar",
  },

  depoimentos: {
    label: "Quem já mudou de rotina",
    h: ["O cuidado faz", "parte da vida."],
    deck: "Depoimentos de clientes",
    rating: "Avaliação 5 de 5",
    highlight: "Destacar depoimento de {n}",
    portrait: "Retrato de {n}, cliente SkinBoost.",
    itens: [
      {
        nome: "Lucas Andrade",
        idade: 26,
        local: "São Paulo, SP",
        rotina: "Cleanse + Comfort",
        fala: "Eu tinha seis produtos e não sabia para que servia metade. Agora tenho dois e sei explicar cada um.",
      },
      {
        nome: "Marina Rocha",
        idade: 29,
        local: "Recife, PE",
        rotina: "Rotina completa",
        fala: "Foi a primeira vez que uma recomendação me disse o que não incluir — e por quê. Isso me fez confiar no resto.",
      },
      {
        nome: "Denise Prado",
        idade: 48,
        local: "Curitiba, PR",
        rotina: "Cleanse + Comfort",
        fala: "Três minutos à noite. Consegui manter por quatro meses, coisa que nunca tinha acontecido.",
      },
    ],
  },

  confianca: {
    label: "Clareza também é cuidado",
    h: ["Confiança não é um selo.", "É poder entender."],
    alt: "Detalhe do rótulo SkinBoost Comfort impresso em papel texturizado.",
    pilares: [
      {
        icon: "flask",
        t: "O que está no produto.",
        d: "Origem, composição e evidências acessíveis para uma escolha informada.",
      },
      {
        icon: "spark",
        t: "O que orienta a escolha.",
        d: "A IA organiza e explica. O catálogo e regras revisadas delimitam a recomendação proposta.",
      },
      {
        icon: "care",
        t: "Onde estão os limites.",
        d: "Skincare com contexto. Sem diagnósticos, fórmulas inventadas ou promessas de pele perfeita.",
      },
    ],
    ficha: [
      { k: "Responsável técnica", v: "Dra. Helena Vasques · CRF-SP 41.882" },
      { k: "Fabricação", v: "Vernier Cosmética Ltda · Jundiaí, SP" },
      { k: "Registro", v: "Notificado na Anvisa · consulta por lote" },
      { k: "Testes", v: "Dermatologicamente testado · não testado em animais" },
    ],
  },

  social: {
    h: "Acompanhe no Instagram",
    alts: [
      "Mão alcançando o frasco SkinBoost sobre pedestal.",
      "Cliente aplicando o produto em luz natural.",
      "Embalagem SkinBoost em composição clean.",
      "Três clientes com os produtos SkinBoost.",
      "A linha SkinBoost completa.",
      "Caixa e frasco SkinBoost em estúdio.",
      "Mão acionando a válvula do frasco SkinBoost.",
      "Ritual de aplicação SkinBoost em luz suave.",
    ],
  },

  duvidas: {
    label: "Vamos deixar mais claro",
    h: ["Boas perguntas.", "Um bom começo."],
    faq: [
      {
        q: "Preciso enviar uma foto?",
        a: "Não. A foto é opcional e vem depois de você já ter visto uma rotina. Ela complementa o que você contou, nunca substitui — e pode ser removida a qualquer momento.",
      },
      {
        q: "Como a SkinBoost sugere uma rotina?",
        a: "A partir do que você conta sobre objetivo, tempo disponível e sensibilidade, cruzado com um catálogo revisado por farmacêutica. As regras ficam visíveis: você pode ler todas antes de decidir.",
      },
      {
        q: "A SkinBoost faz diagnóstico?",
        a: "Não. Skincare não diagnostica. Se o que você descrever sair do escopo cosmético, a orientação é procurar avaliação dermatológica — sem empurrar uma venda no meio do caminho.",
      },
      {
        q: "Posso mudar minhas escolhas depois?",
        a: "Sim. Toda resposta é editável e o check-in mensal existe justamente para ajustar. Mudar de ideia faz parte.",
      },
      {
        q: "Qual o prazo de entrega e a política de troca?",
        a: "Envio em até 2 dias úteis, com frete grátis acima de R$ 199. Primeira compra tem 30 dias para devolução, mesmo com o produto aberto.",
      },
    ],
  },

  fechamento: {
    alt: "Cliente encostando o frasco SkinBoost Comfort no rosto, em luz quente de fim de tarde.",
    eyebrow: "O cuidado começa por você",
    h: ["Sua pele.", "Sua próxima conversa."],
    lede: "Três perguntas, sem cadastro. Você sai daqui com uma rotina que sabe explicar.",
  },
};

export type Dict = typeof pt;
