const brlFmt = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
/** Formata centavos como moeda brasileira. */
export const brl = (cents: number) => brlFmt.format(cents / 100);

const pctFmt = new Intl.NumberFormat("pt-BR", { style: "percent", maximumFractionDigits: 1 });
/** Fração (0.096) como percentual brasileiro ("9,6%"). */
export const pct = (fraction: number) => pctFmt.format(fraction);
