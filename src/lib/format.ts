const brlFmt = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
/** Formata centavos como moeda brasileira. */
export const brl = (cents: number) => brlFmt.format(cents / 100);

const brlWholeFmt = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
/** Como `brl`, mas sem ",00" quando o valor é inteiro (R$ 165 em vez de R$ 165,00). */
const pctFmt = new Intl.NumberFormat("pt-BR", { style: "percent", maximumFractionDigits: 1 });
/** Fração (0.096) como percentual brasileiro ("9,6%"). */
export const pct = (fraction: number) => pctFmt.format(fraction);

export const brlShort = (cents: number) => (cents % 100 === 0 ? brlWholeFmt.format(cents / 100) : brl(cents));
