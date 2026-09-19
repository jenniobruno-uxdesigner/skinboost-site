/**
 * Conteúdo do site em um lugar só.
 *
 * Marca fictícia, case de portfólio. Tudo que aqui parece um dado de negócio
 * (preço, prazo, volume) é ficção de case e está listado em docs/conteudo-pendente.md.
 * Nada aqui afirma eficácia, diagnóstico ou certificação.
 */

export const brand = {
  nome: "SkinBoost",
  assinatura: "Ciência sensível. Cuidado pessoal.",
  promessa: "Clareza para escolher. Confiança para começar.",
  ano: 2026,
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
  frase: string;
  papel: string;
  /** O que este item NÃO faz. Ancoragem honesta — objeção do Lucas. */
  naoFaz: string;
  ficha: { k: string; v: string }[];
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
    frase: "O começo do ritual.",
    papel:
      "Tira o que o dia deixou sem desmontar a barreira da pele. É a única etapa que a rotina nunca dispensa.",
    naoFaz: "Não trata oleosidade nem marcas. Limpa — e essa é a função inteira.",
    ficha: [
      { k: "Uso", v: "Manhã e noite" },
      { k: "Rende", v: "≈ 60 aplicações" },
      { k: "Fragrância", v: "Não adicionada" },
    ],
  },
  {
    id: "balance",
    nome: "Balance",
    funcao: "Sérum",
    etapa: "02",
    volume: "30 ml",
    textura: "Fluido leve",
    preco: 169,
    frase: "Uma escolha com propósito.",
    papel:
      "A etapa que responde ao seu objetivo declarado. É o item mais caro da linha e o primeiro que a gente tira quando não faz sentido pra você.",
    naoFaz:
      "Não é para todo mundo e não precisa ser diário. Se sua pele reage fácil, entra em dias alternados.",
    ficha: [
      { k: "Uso", v: "Noite, ou conforme a rotina" },
      { k: "Rende", v: "≈ 45 aplicações" },
      { k: "Fragrância", v: "Não adicionada" },
    ],
  },
  {
    id: "comfort",
    nome: "Comfort",
    funcao: "Hidratação",
    etapa: "03",
    volume: "50 ml",
    textura: "Creme-gel",
    preco: 129,
    frase: "Seu momento de cuidado.",
    papel:
      "Sela a rotina e segura o conforto ao longo do dia. Quando existe sérum, vem depois dele.",
    naoFaz: "Não substitui protetor solar. Nenhum item da linha substitui.",
    ficha: [
      { k: "Uso", v: "Manhã e noite" },
      { k: "Rende", v: "≈ 50 aplicações" },
      { k: "Fragrância", v: "Não adicionada" },
    ],
  },
];

export const precoPorId = Object.fromEntries(
  produtos.map((p) => [p.id, p.preco]),
) as Record<ProdutoId, number>;

/**
 * As regras da demonstração, escritas para serem lidas pela visitante.
 * O conceito do site é "mostrar o trabalho" — então a recomendação publica
 * o próprio critério em vez de sugerir uma inteligência oculta.
 */
export const regras = [
  {
    id: "R1",
    texto: "A limpeza entra sempre. É a base de qualquer rotina, em qualquer objetivo.",
  },
  {
    id: "R2",
    texto:
      "Com menos de 2 minutos por dia, a rotina para em 2 itens. Rotina que não cabe no dia não é seguida.",
  },
  {
    id: "R3",
    texto:
      "O sérum só entra quando o objetivo declarado é oleosidade, marcas ou textura — e há tempo para ele.",
  },
  {
    id: "R4",
    texto:
      "Se a pele reage fácil, o sérum não sai da rotina: muda a frequência para dias alternados.",
  },
  {
    id: "R5",
    texto:
      "A hidratação entra sempre que o objetivo é ressecamento ou conforto, e sempre depois do sérum quando há sérum.",
  },
  {
    id: "R6",
    texto:
      "“Ainda não sei” não vira suposição. A rotina fica no essencial e a pergunta volta no primeiro check-in.",
  },
];

export const faq = [
  {
    q: "Preciso enviar uma foto?",
    a: "Não. A foto é opcional e fica para o fim do fluxo, depois de você já ter visto uma rotina. Ela complementa o que você contou — nunca substitui. Você pode seguir sem ela e mudar de ideia depois.",
  },
  {
    q: "Como a SkinBoost sugere uma rotina?",
    a: "Por regras declaradas, aplicadas ao que você contou sobre objetivo, tempo disponível e sensibilidade relatada. As regras ficam visíveis na própria demonstração — você pode ler todas antes de decidir se concorda.",
  },
  {
    q: "A SkinBoost faz diagnóstico?",
    a: "Não, e isso não é uma limitação temporária: skincare não diagnostica. Se algo no que você descrever sair do escopo de cosmético, a orientação é procurar avaliação profissional — sem forçar uma venda no meio do caminho.",
  },
  {
    q: "Posso mudar minhas escolhas depois?",
    a: "Sim. Toda resposta é editável, a rotina é revisável e o check-in existe justamente para isso: contar como foi e ajustar. Mudar de ideia faz parte do produto.",
  },
  {
    q: "Por que o sérum é o item mais caro?",
    a: "Porque é o item de ativo da linha, em menor volume. É também o primeiro que sai da recomendação quando o seu contexto não pede — e o site mostra exatamente quando isso acontece.",
  },
  {
    q: "Já posso comprar os produtos?",
    a: "Não. Esta é uma marca conceitual criada como case de design: os frascos, os preços e a linha existem como projeto, não como operação. Nenhum pedido é processado.",
  },
];

export const personas = [
  {
    nome: "Lucas",
    idade: 26,
    resumo: "Começar sem complicar.",
    fala: "Quero poucos passos e entender onde meu dinheiro está indo.",
    contexto: "Rotina corrida, oleosidade relatada. Receia gastar com item desnecessário.",
  },
  {
    nome: "Marina",
    idade: 29,
    resumo: "Confiar na escolha.",
    fala: "Quero entender se a indicação considera o que eu já uso e o que minha pele tolera.",
    contexto:
      "Já usa alguns produtos. Desconfia de recomendação genérica e de imagem que apaga textura.",
  },
  {
    nome: "Denise",
    idade: 48,
    resumo: "Manter o cuidado possível.",
    fala: "Quero cuidar da minha pele sem transformar minha rotina em uma obrigação difícil.",
    contexto: "Busca conforto e constância. Se perde em termo técnico e promessa de rejuvenescimento.",
  },
];

/** O que a página afirma sobre si mesma — cada item abre e mostra o que sustenta. */
export const honestidade = [
  {
    titulo: "Nenhum número de eficácia nesta página",
    corpo:
      "Você não vai encontrar “−38% de oleosidade” ou “+52% de hidratação” aqui. Um número desses só pode existir depois de um estudo do produto acabado, com método e amostra declarados. A SkinBoost conceitual não tem esse estudo — então não tem o número.",
    lacuna: "Estudo de desempenho · não obtido",
  },
  {
    titulo: "As pessoas nas fotos são personas de projeto",
    corpo:
      "Os retratos foram gerados por IA e as falas vêm das personas da pesquisa de concepção. Não são clientes, não são depoimentos e não representam resultado de uso. O aviso acompanha cada imagem, não só esta linha.",
    lacuna: "Depoimento real · depende de operação e autorização",
  },
  {
    titulo: "A recomendação publica as próprias regras",
    corpo:
      "A demonstração desta página aplica seis regras fixas, escritas em português e visíveis ao lado do resultado. Não há modelo rodando aqui. Em operação, a recomendação exigiria catálogo revisado, validação de saída e registro de versão para auditoria.",
    lacuna: "Catálogo revisado e trilha de auditoria · a construir",
  },
];

/** Passaporte do produto: a estrutura de informação proposta, com o que já existe e o que falta. */
export const passaporte = [
  { campo: "Responsável e fabricante", estado: "estrutura", valor: "Campo definido no projeto" },
  { campo: "Situação regulatória", estado: "estrutura", valor: "Consulta pública vinculada ao registro" },
  { campo: "Composição e advertências", estado: "estrutura", valor: "Lista completa na página do produto" },
  { campo: "Lote, validade e canal", estado: "estrutura", valor: "Verificação por código na embalagem" },
  { campo: "Estudos e seus limites", estado: "lacuna", valor: "Não obtido" },
  { campo: "Certificação de boas práticas", estado: "lacuna", valor: "Não obtida" },
  { campo: "Canal de dúvidas e reações", estado: "estrutura", valor: "Cosmetovigilância prevista" },
  { campo: "Versão do catálogo e das regras", estado: "estrutura", valor: "Registro por resposta" },
];
