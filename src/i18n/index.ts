import type { AstroGlobal } from "astro";
import { pt, type Dict } from "./pt";
import { en } from "./en";
import { produtos as base, type ProdutoId } from "../data/site";

export type Lang = "pt" | "en";
export const langs: Lang[] = ["pt", "en"];
const dicts: Record<Lang, Dict> = { pt, en };

/** Caminho da home em cada idioma (o padrão, pt, fica na raiz). */
export const homePath: Record<Lang, string> = { pt: "/", en: "/en/" };

/** Idioma e textos da página atual. Funciona em qualquer componente. */
export function useT(astro: Pick<AstroGlobal, "currentLocale">) {
  const lang: Lang = astro.currentLocale === "en" ? "en" : "pt";
  return { lang, t: dicts[lang] };
}

/** Catálogo com os campos de texto no idioma pedido. Preços e volumes não mudam. */
export function produtosDe(t: Dict) {
  return base.map((p) => ({ ...p, ...t.produtos.itens[p.id as ProdutoId] }));
}

/** Troca {chave} por valor: fmt("Pergunta {n} de 3", { n: 1 }). */
export const fmt = (s: string, v: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));
