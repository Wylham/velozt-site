// Cópia de veloztPdv/apps/web/src/lib/dashboard-sample.ts (a amostra do Dashboard do sistema), para a vitrine
// do site manter os mesmos números nas soluções e usar uma amostra própria na home.
type PaymentMethodType = "CASH" | "PIX" | "CREDIT_CARD" | "DEBIT_CARD";
const PAYMENT_METHOD_TYPE_LABELS: Record<PaymentMethodType, string> = {
  CASH: "Dinheiro",
  PIX: "PIX",
  CREDIT_CARD: "Cartão de crédito",
  DEBIT_CARD: "Cartão de débito",
};

/**
 * Amostra do Dashboard (RF-GES-008, PEND-159): o painel foi adiantado como modelo visual, sem API nem banco,
 * porque as vendas só nascem com o fechamento (sprint 05) e o painel é da sprint 08. O painel é por período
 * (decisão do responsável em 15/12/2026): nada do momento, como mesas ocupadas ou produção. Cada dia tem números
 * inventados, mas fixos (saem do próprio dia), para qualquer período dar o mesmo resultado; hoje é o exemplo do
 * site na seção 14 da fonte (R$ 1.947,20 em 14 contas). Na sprint 08 os números vêm da API, com a fórmula única,
 * e este arquivo sai inteiro. A tela não mostra selo de amostra (decisão do responsável). Dinheiro em centavos (D-04).
 */

/** Período fechado nas duas pontas, em dias locais (AAAA-MM-DD). */
export type Period = { from: string; to: string };

type DayNumbers = { revenueCents: number; bills: number; guests: number; discountsCents: number; cancellations: number };

export type Totals = DayNumbers & { averageTicketCents: number };

/** Um ponto da evolução: o dia (ou a hora, num dia só) e os valores daquele ponto. */
export type EvolutionPoint = { key: string; label: string; detail: string; revenueCents: number; averageTicketCents: number };

export type DashboardData = {
  current: Totals;
  previous: Totals;
  /** Num dia só, a evolução é por hora e acumulada; em mais dias, é dia a dia. */
  byHour: boolean;
  evolution: EvolutionPoint[];
  hours: { hour: number; label: string; revenueCents: number }[];
  payments: { label: string; cents: number }[];
  topProducts: { name: string; quantity: number; cents: number }[];
};

/** O dia de hoje do exemplo do site (seção 14): R$ 1.947,20 em 14 contas, ticket médio de R$ 139,09. */
const TODAY: DayNumbers = { revenueCents: 194_720, bills: 14, guests: 38, discountsCents: 4_850, cancellations: 1 };

/** Movimento de cada dia da semana, de domingo a sábado. */
const WEEKDAY_FACTOR = [1.2, 0.65, 0.8, 0.85, 0.95, 1.3, 1.45];

/** Peso de cada hora no faturamento, das 11h às 23h: almoço e jantar. */
const FIRST_HOUR = 11;
const HOUR_WEIGHTS = [3, 9, 11, 6, 2, 1, 1, 2, 6, 10, 11, 8, 4];

/** Divisão das vendas por tipo de forma de pagamento. */
const PAYMENT_SHARES: readonly [PaymentMethodType, number][] = [
  ["CREDIT_CARD", 43],
  ["DEBIT_CARD", 27],
  ["PIX", 20],
  ["CASH", 10],
];

/** Cardápio da amostra: preço e quantas unidades saem, em média, por conta fechada. */
type SampleProduct = { name: string; priceCents: number; perBill: number };
const PRODUCTS: readonly SampleProduct[] = [
  { name: "Chopp 300 ml", priceCents: 1_290, perBill: 1.6 },
  { name: "Refrigerante lata", priceCents: 690, perBill: 0.9 },
  { name: "Batata frita", priceCents: 3_290, perBill: 0.45 },
  { name: "Picanha na chapa", priceCents: 8_990, perBill: 0.38 },
  { name: "Filé à parmegiana", priceCents: 6_490, perBill: 0.33 },
];

const HOME_HOUR_WEIGHTS = [4, 8, 10, 7, 3, 2, 1, 2, 7, 14, 13, 9, 3];
const HOME_PAYMENT_SHARES: readonly [PaymentMethodType, number][] = [
  ["CREDIT_CARD", 52],
  ["PIX", 24],
  ["DEBIT_CARD", 19],
  ["CASH", 5],
];
const HOME_PRODUCTS: readonly SampleProduct[] = [
  { name: "Chopp artesanal 300 ml", priceCents: 1_690, perBill: 1.2 },
  { name: "Filé à parmegiana", priceCents: 8_990, perBill: 0.62 },
  { name: "Risoto de cogumelos", priceCents: 7_890, perBill: 0.46 },
  { name: "Picanha na brasa", priceCents: 12_990, perBill: 0.37 },
  { name: "Tiramisù da casa", priceCents: 3_290, perBill: 0.35 },
];

const DAY_MS = 86_400_000;
const WEEKDAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

const toMs = (date: string) => Date.parse(`${date}T00:00:00Z`);
const toDate = (ms: number) => new Date(ms).toISOString().slice(0, 10);
export const addDays = (date: string, days: number) => toDate(toMs(date) + days * DAY_MS);
export const daysBetween = (period: Period) => Math.round((toMs(period.to) - toMs(period.from)) / DAY_MS) + 1;
const daysOf = (period: Period) => Array.from({ length: Math.max(0, daysBetween(period)) }, (_, i) => addDays(period.from, i));

/** Número fixo entre 0 e 1 para um texto (FNV-1a): o mesmo dia dá sempre a mesma amostra. */
function noise(text: string): number {
  let hash = 2_166_136_261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16_777_619);
  }
  return (hash >>> 0) / 2 ** 32;
}

/** Divide um total inteiro pelos pesos, sem perder centavo: os restos vão para as maiores frações. */
export function split(total: number, weights: readonly number[]): number[] {
  const sum = weights.reduce((a, b) => a + b, 0);
  if (sum === 0) return weights.map(() => 0);
  const exact = weights.map((w) => (total * w) / sum);
  const parts = exact.map(Math.floor);
  let rest = total - parts.reduce((a, b) => a + b, 0);
  const order = exact.map((value, i) => [value - Math.floor(value), i] as const).sort((a, b) => b[0] - a[0]);
  for (const [, i] of order) {
    if (rest <= 0) break;
    parts[i]! += 1;
    rest -= 1;
  }
  return parts;
}

function dayNumbers(date: string, today: string): DayNumbers {
  if (date === today) return TODAY;
  if (date > today) return { revenueCents: 0, bills: 0, guests: 0, discountsCents: 0, cancellations: 0 };
  const factor = WEEKDAY_FACTOR[new Date(toMs(date)).getUTCDay()]!;
  const bills = Math.max(4, Math.round((10 + 8 * noise(`${date}b`)) * factor));
  const ticket = 12_500 + Math.round(noise(`${date}t`) * 3_500);
  const revenueCents = bills * ticket + Math.round(noise(`${date}c`) * 900);
  return {
    revenueCents,
    bills,
    guests: bills * 2 + Math.round(noise(`${date}g`) * bills),
    discountsCents: Math.round(revenueCents * (0.01 + 0.02 * noise(`${date}d`))),
    cancellations: Math.floor(noise(`${date}x`) * 3),
  };
}

/** A home apresenta um restaurante de alto movimento, com mais vendas e consumo no mês atual. */
function homeDayNumbers(date: string, today: string): DayNumbers {
  if (date > today) return { revenueCents: 0, bills: 0, guests: 0, discountsCents: 0, cancellations: 0 };
  const currentMonth = date.slice(0, 7) === today.slice(0, 7);
  const weekday = new Date(toMs(date)).getUTCDay();
  const bills = Math.round(((currentMonth ? 148 : 131) + 22 * noise(`${date}b`)) * WEEKDAY_FACTOR[weekday]!);
  const ticketCents = (currentMonth ? 22_500 : 21_400) + Math.round(3_800 * noise(`${date}t`));
  const revenueCents = bills * ticketCents + Math.round(900 * noise(`${date}c`));

  return {
    revenueCents,
    bills,
    guests: Math.round(bills * (2.6 + 0.6 * noise(`${date}g`))),
    discountsCents: Math.round(revenueCents * ((currentMonth ? 0.009 : 0.014) + 0.006 * noise(`${date}d`))),
    cancellations: Math.round(bills * ((currentMonth ? 0.005 : 0.01) + 0.008 * noise(`${date}x`))),
  };
}

/** Ticket médio: faturamento ÷ contas fechadas, por conta e não por cota (seção 14), em centavos inteiros. */
const averageTicket = (revenueCents: number, bills: number) => (bills === 0 ? 0 : Math.round(revenueCents / bills));

function totalsOf(days: readonly DayNumbers[]): Totals {
  const sum = (key: keyof DayNumbers) => days.reduce((total, day) => total + day[key], 0);
  const revenueCents = sum("revenueCents");
  const bills = sum("bills");
  return {
    revenueCents,
    bills,
    guests: sum("guests"),
    discountsCents: sum("discountsCents"),
    cancellations: sum("cancellations"),
    averageTicketCents: averageTicket(revenueCents, bills),
  };
}

const hourLabel = (hour: number) => `${hour}h`;
const dayMonth = (date: string) => date.slice(8, 10) + "/" + date.slice(5, 7);

const systemSample = { numbersForDay: dayNumbers, hourWeights: HOUR_WEIGHTS, paymentShares: PAYMENT_SHARES, products: PRODUCTS };
const homeSample = { numbersForDay: homeDayNumbers, hourWeights: HOME_HOUR_WEIGHTS, paymentShares: HOME_PAYMENT_SHARES, products: HOME_PRODUCTS };

export function dashboardSample(period: Period, today: string, variant: "system" | "home" = "system"): DashboardData {
  const { numbersForDay, hourWeights, paymentShares, products } = variant === "home" ? homeSample : systemSample;
  const dates = daysOf(period);
  const days = dates.map((date) => numbersForDay(date, today));
  const length = dates.length;
  const previousDays = daysOf({ from: addDays(period.from, -length), to: addDays(period.from, -1) }).map((date) => numbersForDay(date, today));
  const current = totalsOf(days);

  const hourRevenue = split(current.revenueCents, hourWeights);
  const hours = hourRevenue.map((revenueCents, i) => ({ hour: FIRST_HOUR + i, label: hourLabel(FIRST_HOUR + i), revenueCents }));

  const byHour = length === 1;
  let evolution: EvolutionPoint[];
  if (byHour) {
    // Num dia só: o faturamento e o ticket médio acumulados até cada hora.
    const hourBills = split(current.bills, hourWeights);
    let revenue = 0;
    let bills = 0;
    evolution = hours.map((h, i) => {
      revenue += h.revenueCents;
      bills += hourBills[i]!;
      return { key: h.label, label: h.label, detail: `Até as ${h.hour + 1}h`, revenueCents: revenue, averageTicketCents: averageTicket(revenue, bills) };
    });
  } else {
    evolution = dates.map((date, i) => ({
      key: date,
      label: length <= 7 ? WEEKDAYS[new Date(toMs(date)).getUTCDay()]! : dayMonth(date),
      detail: `${WEEKDAYS[new Date(toMs(date)).getUTCDay()]}, ${dayMonth(date)}`,
      revenueCents: days[i]!.revenueCents,
      averageTicketCents: averageTicket(days[i]!.revenueCents, days[i]!.bills),
    }));
  }

  const paymentParts = split(
    current.revenueCents,
    paymentShares.map(([, share]) => share),
  );
  const payments = paymentShares.map(([type], i) => ({ label: PAYMENT_METHOD_TYPE_LABELS[type], cents: paymentParts[i]! }));

  const key = `${period.from}${period.to}`;
  const topProducts = products.map((product) => {
    const quantity = Math.round(current.bills * product.perBill * (0.9 + 0.2 * noise(key + product.name)));
    return { name: product.name, quantity, cents: quantity * product.priceCents };
  })
    .filter((product) => product.quantity > 0)
    .sort((a, b) => b.quantity - a.quantity);

  return { current, previous: totalsOf(previousDays), byHour, evolution, hours, payments, topProducts };
}
