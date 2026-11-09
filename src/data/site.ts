/**
 * Dados que não mudam com o idioma: marca, catálogo (nome, etapa, volume, preço).
 * Todo texto traduzível fica em src/i18n/pt.ts e en.ts.
 * O aviso do projeto fica só no rodapé.
 */

export const brand = {
  nome: "SkinBoost",
  instagram: "@skinboost.br",
};

export type ProdutoId = "cleanse" | "balance" | "comfort";

export type Produto = {
  id: ProdutoId;
  nome: string;
  etapa: string;
  volume: string;
  preco: number;
};

export const produtos: Produto[] = [
  { id: "cleanse", nome: "Cleanse", etapa: "01", volume: "150 ml", preco: 89 },
  { id: "balance", nome: "Balance", etapa: "02", volume: "30 ml", preco: 169 },
  { id: "comfort", nome: "Comfort", etapa: "03", volume: "50 ml", preco: 129 },
];

export const precoPorId = Object.fromEntries(
  produtos.map((p) => [p.id, p.preco]),
) as Record<ProdutoId, number>;
