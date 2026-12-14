/*
 * Planos e preços públicos — base: Proposta Comercial V1.0 (13/12/2026), valores revisados.
 * Valores em centavos, por estabelecimento.
 *
 * Fica de fora de propósito: referências de concorrentes, projeções de carteira e a
 * tabela de franquias fiscais (ainda preliminar, não liberada como tabela definitiva).
 * Quando a tabela fiscal for aprovada, ela entra aqui e na comparação dos planos.
 */

export type PlanId = "entrada" | "prato" | "premium";
export type Frequency = "monthly" | "yearly";
export type AddonId = "delivery" | "estoque" | "ifood" | "tef";

/** Parcelas do plano anual. */
export const INSTALLMENTS = 12;

export const INCLUDED_PDVS = 2;
export const INCLUDED_TERMINALS = 2;
export const EXTRA_PDV_PRICE = 5800;
export const EXTRA_TERMINAL_PRICE = 1900;

/** Adicionais: sempre mensais. O desconto anual vale só para a mensalidade do plano. */
export const addons: { id: AddonId; name: string; price: number }[] = [
  { id: "delivery", name: "Delivery Online próprio", price: 15000 },
  { id: "estoque", name: "Estoque completo", price: 10000 },
  { id: "ifood", name: "Integração iFood", price: 5000 },
  { id: "tef", name: "Integração TEF", price: 3900 },
];

export const addon = (id: AddonId) => addons.find((a) => a.id === id)!;

export type Price = { monthly: number; yearly: number };

export type Plan = {
  id: PlanId;
  name: string;
  info: string;
  /** Mensalidade e total do plano anual; `null` = sob consulta. */
  price: Price | null;
  features: string[];
  /** Plano anterior cujos recursos este inclui ("Tudo do plano X, e mais:"). */
  extends?: PlanId;
  /** O que fica à parte. */
  footnote: string;
  /** Módulos que já vêm no plano. */
  includes: AddonId[];
  highlighted?: boolean;
};

export const plans: Plan[] = [
  {
    id: "entrada",
    name: "Entrada",
    info: "PDV completo e retaguarda para colocar a casa em ordem.",
    price: { monthly: 16500, yearly: 180000 },
    includes: [],
    features: [
      "PDV de balcão, mesas e delivery manual",
      "Caixa, produção e impressão por setor",
      "Financeiro, contas assinadas e relatórios",
      "Usuários e permissões",
      "Suporte técnico local",
    ],
    footnote: "Delivery Online, iFood, estoque, fiscal e TEF podem ser contratados à parte.",
  },
  {
    id: "prato",
    name: "Prato principal",
    info: "Para vender em mais canais e controlar o estoque de perto.",
    price: { monthly: 36500, yearly: 396000 },
    highlighted: true,
    extends: "entrada",
    includes: ["delivery", "estoque", "ifood"],
    features: [
      "Cardápio digital",
      "Delivery Online próprio, com gestão de entregadores",
      "Integração iFood",
      "Estoque completo, compras e fornecedores",
      "Ficha técnica e CMV",
    ],
    footnote: "Fiscal e TEF podem ser contratados à parte.",
  },
  {
    id: "premium",
    name: "Menu premium",
    info: "Montado sob medida para operações maiores ou mais complexas.",
    price: null,
    includes: ["estoque"],
    features: [
      "PDV completo e retaguarda",
      "Cardápio digital",
      "Estoque com ficha técnica e CMV",
      "Equipamentos dimensionados para a operação",
      "Integrações conforme a necessidade",
    ],
    footnote: "Mais de uma unidade? Avaliamos o escopo com você.",
  },
];

export const plan = (id: PlanId) => plans.find((p) => p.id === id)!;

/** Valor de cada mês na frequência escolhida: no anual, a parcela (total ÷ 12). */
export const perMonth = (price: Price, frequency: Frequency) =>
  frequency === "monthly" ? price.monthly : Math.round(price.yearly / INSTALLMENTS);

/** Economia no ano contratando o plano anual. */
export const yearlySavings = (price: Price) => price.monthly * 12 - price.yearly;

/** Maior economia anual entre os planos, para o aviso junto da alternância. */
export const maxYearlySavings = Math.max(...plans.flatMap((p) => (p.price ? [yearlySavings(p.price)] : [])));

/** Maior percentual de economia do anual, para o selo da alternância. */
export const maxYearlySavingsPct = Math.max(
  ...plans.flatMap((p) => (p.price ? [yearlySavings(p.price) / (p.price.monthly * 12)] : [])),
);

/**
 * Quanto o Prato principal sai mais barato por mês do que o Entrada com os mesmos
 * módulos avulsos (adicionais não têm desconto anual).
 */
export const bundleSavings = (frequency: Frequency) => {
  const modules = plan("prato").includes.reduce((s, id) => s + addon(id).price, 0);
  return perMonth(plan("entrada").price!, frequency) + modules - perMonth(plan("prato").price!, frequency);
};
