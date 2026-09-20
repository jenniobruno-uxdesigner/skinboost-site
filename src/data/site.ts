/**
 * Conteúdo do site.
 * Marca e dados de demonstração. O aviso do projeto fica só no rodapé.
 */

export const brand = {
  nome: "SkinBoost",
  assinatura: "Ciência sensível. Cuidado pessoal.",
  instagram: "@skinboost.br",
};

export type ProdutoId = "cleanse" | "balance" | "comfort";

export type Produto = {
  id: ProdutoId;
  nome: string;
  funcao: string;
  etapa: string;
  volume: string;
  textura: string;
  preco: number;
  papel: string;
};

export const produtos: Produto[] = [
  {
    id: "cleanse",
    nome: "Cleanse",
    funcao: "Limpeza",
    etapa: "01",
    volume: "150 ml",
    textura: "Gel translúcido",
    preco: 89,
    papel: "Tira o que o dia deixou sem desmontar a barreira da pele.",
  },
  {
    id: "balance",
    nome: "Balance",
    funcao: "Sérum",
    etapa: "02",
    volume: "30 ml",
    textura: "Fluido leve",
    preco: 169,
    papel: "A etapa que responde ao seu objetivo. Niacinamida 5% e pantenol.",
  },
  {
    id: "comfort",
    nome: "Comfort",
    funcao: "Hidratação",
    etapa: "03",
    volume: "50 ml",
    textura: "Creme-gel",
    preco: 129,
    papel: "Sela a rotina e segura o conforto ao longo do dia.",
  },
];

/** Resultados do estudo de autoavaliação — sempre acompanhados da metodologia. */
export const resultados = [
  { valor: "−38", unidade: "%", rotulo: "Menos oleosidade" },
  { valor: "+52", unidade: "%", rotulo: "Mais hidratação" },
  { valor: "+29", unidade: "%", rotulo: "Mais firmeza" },
];

export const metodologia =
  "Estudo de autoavaliação com 32 voluntárias, 28 dias de uso contínuo da rotina completa. Percepção relatada pelas participantes — não é medida clínica nem promessa de resultado individual.";

/** Conversa de exemplo exibida no hero e em “Como funciona”. */
export const conversa = [
  { de: "voce", txt: "Minha pele fica oleosa na zona T, mas resseca no rosto todo." },
  {
    de: "sb",
    txt: "Entendi. Isso costuma ser barreira desequilibrada, não pele oleosa. Quanto tempo você tem de manhã?",
  },
  { de: "voce", txt: "Uns 2 minutos, no máximo." },
  {
    de: "sb",
    txt: "Então vamos de dois passos: Cleanse pela manhã e Comfort logo depois. O sérum entra só à noite, e só quando a barreira estabilizar.",
    rotina: true,
  },
];

export const passos = [
  {
    n: "01",
    t: "Comece com uma conversa",
    d: "Conte seus objetivos, seus hábitos e o que você já usa. Uma foto pode completar — você decide.",
    tags: ["Objetivos e hábitos", "Produtos em uso", "Foto opcional"],
  },
  {
    n: "02",
    t: "Entenda cada escolha",
    d: "Cada item explica a função, o motivo da seleção e o que ficou de fora — com o custo total à vista.",
    tags: ["O papel de cada item", "Alternativas", "Custo total"],
  },
  {
    n: "03",
    t: "Encontre seu ritmo",
    d: "Conte como foi o uso e reveja o próximo passo. Um novo contexto pode mudar a recomendação.",
    tags: ["Check-in mensal", "Revisão do próximo passo", "Dados sob seu controle"],
  },
];

export const bento = [
  {
    k: "contexto",
    tag: "Contexto, não rótulos",
    t: "Você é mais do que um tipo de pele.",
    d: "Tempo, preferências e orçamento entram na conversa.",
  },
  { k: "porque", tag: "Escolhas explicadas", t: "O porquê vem junto." },
  { k: "essencial", tag: "Menos, com intenção", t: "Espaço para o essencial." },
  { k: "foto", tag: "Privacidade", t: "Sua foto. Sua escolha.", d: "Opcional, sempre. Remova quando quiser." },
  {
    k: "continuidade",
    tag: "Continuidade",
    t: "O cuidado não termina na primeira escolha.",
  },
];

export const ritualIcones = [
  { icon: "leaf", t: "Extratos botânicos" },
  { icon: "drop", t: "Óleos vegetais" },
  { icon: "noscent", t: "Sem fragrância" },
  { icon: "vegan", t: "Fórmula vegana" },
];

export const depoimentos = [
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
];

export const confianca = [
  {
    icon: "flask",
    t: "O que está no produto",
    d: "Fórmula completa, origem e responsável técnico na página de cada item.",
  },
  {
    icon: "spark",
    t: "O que orienta a escolha",
    d: "Catálogo revisado por farmacêutica e regras que você pode ler.",
  },
  {
    icon: "shield",
    t: "Onde estão os limites",
    d: "Skincare com contexto. Sem diagnóstico e sem promessa de pele perfeita.",
  },
];

export const ficha = [
  { k: "Responsável técnica", v: "Dra. Helena Vasques · CRF-SP 41.882" },
  { k: "Fabricação", v: "Vernier Cosmética Ltda · Jundiaí, SP" },
  { k: "Registro", v: "Notificado na Anvisa · consulta por lote" },
  { k: "Testes", v: "Dermatologicamente testado · não testado em animais" },
];

export const faq = [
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
];

export const precoPorId = Object.fromEntries(
  produtos.map((p) => [p.id, p.preco]),
) as Record<ProdutoId, number>;
