/*
 * Planos e preços públicos — base: Proposta Comercial V1.0 (13/12/2026).
 * Valores em centavos, mensais, por estabelecimento.
 *
 * Fica de fora de propósito: referências de concorrentes, projeções de carteira e a
 * tabela de franquias fiscais (ainda preliminar, não liberada como tabela definitiva).
 * Quando a tabela fiscal for aprovada, ela entra aqui e na comparação dos planos.
 */

export type PlanId = "entrada" | "prato" | "premium";

export type Frequency = "monthly" | "yearly";

/**
 * Desconto da contratação anual, sobre toda a mensalidade (plano, equipamentos e módulos).
 * PROVISÓRIO: a Proposta V1.0 não define o percentual. Ajuste aqui; o site inteiro recalcula.
 */
export const ANNUAL_DISCOUNT = 0.15;

/** Total cobrado no ano para uma mensalidade (centavos). */
export const yearlyTotal = (monthly: number) => Math.round(monthly * 12 * (1 - ANNUAL_DISCOUNT));

/** Valor por mês na frequência escolhida: no anual, o total do ano dividido por 12. */
export const perMonth = (monthly: number, frequency: Frequency) =>
  frequency === "monthly" ? monthly : Math.round(yearlyTotal(monthly) / 12);

/** Quanto se economiza no ano contratando anual. */
export const yearlySavings = (monthly: number) => monthly * 12 - yearlyTotal(monthly);

/** Módulos e integrações contratáveis à parte. */
export type AddonId = "delivery" | "estoque" | "ifood" | "tef";

export type Plan = {
  id: PlanId;
  name: string;
  info: string;
  /** `null` = sob consulta. */
  price: number | null;
  features: string[];
  /** Linha curta sobre o que fica à parte. */
  footnote: string;
  /** Módulos que já vêm no plano. */
  includes: AddonId[];
  highlighted?: boolean;
};

export const INCLUDED_PDVS = 2;
export const INCLUDED_TERMINALS = 2;
export const EXTRA_PDV_PRICE = 5790;
export const EXTRA_TERMINAL_PRICE = 1930;

export const addons: { id: AddonId; name: string; description: string; price: number }[] = [
  { id: "delivery", name: "Delivery Online próprio", description: "Canal próprio de pedidos com cardápio online e gestão de entregadores.", price: 14990 },
  { id: "estoque", name: "Estoque completo", description: "Compras, fornecedores, ficha técnica, CMV, inventário, validade e lotes.", price: 9990 },
  { id: "ifood", name: "Integração iFood", description: "Pedidos do iFood direto no PDV e na produção.", price: 5000 },
  { id: "tef", name: "Integração TEF", description: "Cartão integrado ao caixa, sem digitar o valor na maquininha.", price: 3890 },
];

export const addon = (id: AddonId) => addons.find((a) => a.id === id)!;

export const plans: Plan[] = [
  {
    id: "entrada",
    name: "Entrada",
    info: "PDV completo e retaguarda para colocar a casa em ordem.",
    price: 16490,
    includes: [],
    features: [
      "PDV de balcão, mesas e delivery manual",
      "Caixa, produção e impressão por setor",
      "Financeiro, contas assinadas e relatórios",
      "Usuários e permissões",
      "2 PDVs e 2 terminais multifunção",
      "Suporte técnico local",
    ],
    footnote: "Delivery Online, iFood, estoque, fiscal e TEF podem ser contratados à parte.",
  },
  {
    id: "prato",
    name: "Prato principal",
    info: "Para vender em mais canais e controlar o estoque de perto.",
    price: 36690,
    highlighted: true,
    includes: ["delivery", "estoque", "ifood"],
    features: [
      "Tudo do plano Entrada",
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
      "Delivery Online e iFood, se fizer sentido",
      "Integrações conforme a necessidade",
    ],
    footnote: "Mais de uma unidade? Avaliamos o escopo com você.",
  },
];

export const plan = (id: PlanId) => plans.find((p) => p.id === id)!;

/** Economia do Prato principal frente a Entrada + os mesmos módulos avulsos. */
export const bundleSavings =
  plan("entrada").price! + plan("prato").includes.reduce((s, id) => s + addon(id).price, 0) - plan("prato").price!;
