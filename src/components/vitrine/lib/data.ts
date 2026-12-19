import { formatBrl } from "./format";
import { linesTotal, product, products, tabOf, tabs, type Line } from "@/lib/demo-data";

/**
 * Dados das telas da vitrine. A conta das mesas, o cardápio e as vendas vêm de `@/lib/demo-data`, os mesmos
 * das jornadas do site; aqui ficam só o que as telas do sistema pedem a mais (mesas do salão, recebimento,
 * caixa, notas). Dinheiro em centavos, como no sistema.
 */

export { ESTABLISHMENT } from "@/lib/demo-data";
export const OPERATOR = { name: "Marina Costa", initials: "MC", role: "Caixa", email: "marina@cantinabella.com.br" };
export const TERMINAL = "Caixa 1";

/* ---------- Salão ---------- */

export type SalonTable = { number: number; totalCents: number; preBill: boolean; draftItems: number; movedFrom?: number };

/** As mesas com conta do demo-data e, em volta delas, outras abertas no almoço, só com o total. */
const others: SalonTable[] = [
  { number: 1, totalCents: 8_700, preBill: false, draftItems: 0 },
  { number: 3, totalCents: 12_400, preBill: false, draftItems: 0 },
  { number: 5, totalCents: 4_600, preBill: false, draftItems: 2 },
  { number: 6, totalCents: 21_350, preBill: true, draftItems: 0 },
  { number: 8, totalCents: 6_900, preBill: false, draftItems: 0 },
  { number: 10, totalCents: 15_800, preBill: false, draftItems: 0, movedFrom: 15 },
  { number: 12, totalCents: 9_300, preBill: false, draftItems: 0 },
  { number: 14, totalCents: 18_200, preBill: false, draftItems: 0 },
  { number: 16, totalCents: 3_600, preBill: false, draftItems: 1 },
  { number: 18, totalCents: 27_450, preBill: false, draftItems: 0 },
  { number: 20, totalCents: 11_000, preBill: true, draftItems: 0 },
];

export const salonTables: SalonTable[] = [
  ...tabs.map((tab) => ({
    number: tab.table,
    totalCents: linesTotal(tab.lines),
    preBill: tab.status === "pre-conta",
    // Mesa 4: os dois chopes ainda a enviar.
    draftItems: tab.table === 4 ? 2 : 0,
  })),
  ...others,
].sort((a, b) => a.number - b.number);

/* ---------- A conta da mesa 4 ---------- */

export type TabItem = {
  quantity: number;
  name: string;
  details?: string;
  note?: string;
  totalCents: number;
  sent: boolean;
  /** A mesa de onde o item veio, quando foi transferido. */
  from?: number;
  cancelled?: boolean;
};

/** O item como o PDV mostra: o nome do cardápio (sem a variação, que vai nos detalhes) e o total da linha. */
const itemOf = (line: Line, sent: boolean, details?: string, name = product(line.id).name): TabItem => ({
  quantity: line.qty,
  name,
  details,
  note: line.note,
  totalCents: product(line.id).price * line.qty,
  sent,
});

const mesa4 = tabOf(4);
const lineOf = (id: string) => mesa4.lines.find((line) => line.id === id)!;
/** Um chope de cada um: no PDV, cada toque no produto lança um item, e só o item inteiro muda de mesa. */
const chopp = (sent: boolean) => itemOf({ id: "chopp", qty: 1 }, sent, "300 ml", "Chopp");
/** O hambúrguer do Rafael: o ponto é um adicional obrigatório; o "sem cebola", a observação. */
const burger = (sent: boolean): TabItem => ({ ...itemOf(lineOf("hamburguer"), sent, "Bem passado"), note: "Sem cebola" });

export const table4 = {
  number: 4,
  responsible: "Diego Lima",
  people: mesa4.people,
  openedAt: "12:19",
  elapsed: `${mesa4.minutes} min`,
  items: [
    itemOf(lineOf("parmegiana"), true, "Individual"),
    itemOf(lineOf("suco"), true, "300 ml"),
    burger(true),
    itemOf(lineOf("batata"), true, "Porção"),
    chopp(false),
    chopp(false),
  ],
};

/** A mesma conta no momento do pedido do Rafael: o hambúrguer, a batata e os chopes ainda a enviar. */
export const table4Ordering: TabItem[] = [
  itemOf(lineOf("parmegiana"), true, "Individual"),
  itemOf(lineOf("suco"), true, "300 ml"),
  burger(false),
  itemOf(lineOf("batata"), false, "Porção"),
  chopp(false),
  chopp(false),
];

export const table4ItemsCents = linesTotal(mesa4.lines);
/** Taxa de serviço de 10% sobre os itens, como o padrão do PDV. */
export const SERVICE_BASIS_POINTS = 1_000;
const table4ServiceCents = Math.round((table4ItemsCents * SERVICE_BASIS_POINTS) / 10_000);
export const table4TotalCents = table4ItemsCents + table4ServiceCents;

/* ---------- Lançamento ---------- */

export const launchCategories = ["Entradas", "Pratos", "Chapa", "Bebidas", "Sobremesas"];
export const launchCategory = "Chapa";
export const launchProducts = [
  ...products.filter((p) => p.category === launchCategory),
  { id: "x-salada", name: "X-salada", price: 3_200 },
  { id: "x-bacon", name: "X-bacon", price: 3_800 },
  { id: "picanha", name: "Picanha na chapa", price: 8_990 },
  { id: "frango", name: "Frango grelhado", price: 4_200 },
  { id: "linguica", name: "Linguiça acebolada", price: 3_400 },
  { id: "provolone", name: "Provolone na chapa", price: 2_900 },
  { id: "pao-alho", name: "Pão de alho", price: 1_600 },
  { id: "onion", name: "Onion rings", price: 2_500, soldOut: true },
].map((p) => ({ id: p.id, name: p.name, priceCents: p.price, soldOut: "soldOut" in p && p.soldOut === true }));

/* ---------- Recebimento da mesa 4 ---------- */

/**
 * Na hora de receber, a conta ganhou um desconto de R$ 6,00 (a taxa de serviço incide sobre os itens menos o
 * desconto, como em `billTotalsOf`) e foi dividida em duas partes: a primeira no PIX, a segunda em dinheiro, com
 * troco. Quitada, a tela mostra o troco e o botão NFC-e para finalizar a venda.
 */
export const receivingDiscount = { reason: "Cliente frequente", cents: 600 };
export const receivingServiceCents = Math.round(((table4ItemsCents - receivingDiscount.cents) * SERVICE_BASIS_POINTS) / 10_000);
export const receivingTotalCents = table4ItemsCents - receivingDiscount.cents + receivingServiceCents;
const pixCents = Math.floor(receivingTotalCents / 2);
const cashCents = receivingTotalCents - pixCents;
const cashReceivedCents = 10_000;
export const receiving = {
  billNumber: 1035,
  payments: [
    { method: "PIX", detail: "confirmado por Marina Costa · 13:02", cents: pixCents },
    { method: "Dinheiro", detail: `recebido ${formatBrl(cashReceivedCents)} · troco ${formatBrl(cashReceivedCents - cashCents)} · Marina Costa · 13:03`, cents: cashCents },
  ],
  changeCents: cashReceivedCents - cashCents,
};
export const receivingPaidCents = receiving.payments.reduce((sum, p) => sum + p.cents, 0);

/* ---------- Caixa (relatório do PDV) ---------- */

export const cashDays = [
  { label: "Sáb", cents: 412_380 },
  { label: "Dom", cents: 368_940 },
  { label: "Seg", cents: 152_210 },
  { label: "Ter", cents: 187_650 },
  { label: "Qua", cents: 203_120 },
  { label: "Qui", cents: 241_870 },
  { label: "Hoje", cents: 194_720 },
];

export const cashMethods = [
  { label: "Cartão de crédito", cents: 83_730 },
  { label: "PIX", cents: 52_570 },
  { label: "Cartão de débito", cents: 31_450 },
  { label: "Dinheiro", cents: 26_970 },
];

export const cashDrawer = {
  openedAt: "10:58",
  floatCents: 20_000,
  cashSalesCents: 26_970,
  depositsCents: 0,
  withdrawalsCents: 15_000,
  changeCents: 3_420,
};
export const cashExpectedCents =
  cashDrawer.floatCents + cashDrawer.cashSalesCents + cashDrawer.depositsCents - cashDrawer.withdrawalsCents - cashDrawer.changeCents;

export const cashOperators = [
  { name: "Marina Costa", role: "Caixa", cents: 112_480 },
  { name: "Diego Lima", role: "Garçom", cents: 47_960 },
  { name: "Lucas Prado", role: "Garçom", cents: 34_280 },
];

/* ---------- Vendas do PDV ---------- */

/**
 * As vendas do dia na tela Vendas do PDV (sales-screen.tsx), da mais nova para a mais antiga. A 1035 é a mesa 4
 * recebida acima pela opção NFC-e. A venda 1028 foi estornada com o PIN da gerente.
 */
export type SaleStatus = "Finalizada" | "Estornada";
export const daySales: { number: number; time: string; place: string; by: string; forms: string; status: SaleStatus; cents: number }[] = [
  { number: 1035, time: "13:04", place: "Mesa 4", by: OPERATOR.name, forms: "PIX, Dinheiro", status: "Finalizada", cents: receivingTotalCents },
  { number: 1034, time: "12:58", place: "Mesa 11", by: OPERATOR.name, forms: "Cartão de crédito", status: "Finalizada", cents: 8_800 },
  { number: 1033, time: "12:51", place: "Mesa 2", by: OPERATOR.name, forms: "Cartão de débito", status: "Finalizada", cents: 9_000 },
  { number: 1032, time: "12:44", place: "Mesa 7", by: OPERATOR.name, forms: "PIX", status: "Finalizada", cents: 18_400 },
  { number: 1031, time: "12:37", place: "Mesa 15", by: OPERATOR.name, forms: "Cartão de crédito, PIX", status: "Finalizada", cents: 20_600 },
  { number: 1030, time: "12:30", place: "Mesa 1", by: OPERATOR.name, forms: "Cartão de crédito", status: "Finalizada", cents: 8_700 },
  { number: 1029, time: "12:22", place: "Mesa 12", by: OPERATOR.name, forms: "PIX", status: "Finalizada", cents: 9_300 },
  { number: 1028, time: "12:15", place: "Mesa 6", by: OPERATOR.name, forms: "Dinheiro", status: "Estornada", cents: 5_400 },
  { number: 1027, time: "12:09", place: "Mesa 3", by: OPERATOR.name, forms: "Cartão de débito", status: "Finalizada", cents: 12_400 },
  { number: 1026, time: "12:02", place: "Mesa 14", by: OPERATOR.name, forms: "Cartão de crédito", status: "Finalizada", cents: 18_200 },
  { number: 1025, time: "11:51", place: "Mesa 5", by: OPERATOR.name, forms: "PIX", status: "Finalizada", cents: 7_200 },
];

/** A venda estornada, aberta na gaveta: o estorno com horário, quem fez, quem autorizou e o motivo. */
export const reversedSale = {
  number: 1028,
  place: "Mesa 6",
  time: "12:15",
  tabNumber: 1028,
  items: [
    { quantity: 2, name: "Refrigerante lata", totalCents: 1_800 },
    { quantity: 1, name: "Hambúrguer da casa", details: "Ao ponto", totalCents: 3_600 },
  ],
  itemsCents: 5_400,
  reversal: { time: "12:31", by: OPERATOR.name, authorizedBy: "Ana Souza", cashCents: 5_400, reason: "Conta lançada na mesa errada" },
};

/* ---------- Recortes das páginas de solução ---------- */

/** Mesa 9: três amigos, a conta com a taxa de serviço e a divisão em três partes iguais (splitEvenly do sistema). */
const mesa9 = tabOf(9);
const table9ItemsCents = linesTotal(mesa9.lines);
const table9ServiceCents = Math.round((table9ItemsCents * SERVICE_BASIS_POINTS) / 10_000);
const table9TotalCents = table9ItemsCents + table9ServiceCents;
const third = Math.floor(table9TotalCents / 3);
const table9Parts = [table9TotalCents - third * 2, third, third];
const table9CashReceived = 10_000;
export const table9 = {
  number: 9,
  billNumber: 1041,
  people: mesa9.people,
  itemsCents: table9ItemsCents,
  serviceCents: table9ServiceCents,
  totalCents: table9TotalCents,
  parts: table9Parts,
  payments: [
    { method: "PIX", detail: `confirmado por ${OPERATOR.name} · 13:41`, cents: table9Parts[0]! },
    { method: "Dinheiro", detail: `recebido ${formatBrl(table9CashReceived)} · troco ${formatBrl(table9CashReceived - table9Parts[1]!)} · ${OPERATOR.name} · 13:42`, cents: table9Parts[1]! },
  ],
  changeCents: table9CashReceived - table9Parts[1]!,
};

/** As formas de pagamento do PDV, na ordem do cadastro. */
export const paymentMethods = ["Dinheiro", "PIX", "Cartão de crédito", "Cartão de débito", "Vale-refeição", "Cortesia"];

/** O que cada operador recebeu hoje, forma por forma; as somas batem com `cashMethods` e `cashOperators`. */
export const operatorMethods: Record<string, { label: string; cents: number }[]> = {
  "Marina Costa": [
    { label: "Cartão de crédito", cents: 51_230 },
    { label: "PIX", cents: 24_890 },
    { label: "Dinheiro", cents: 20_520 },
    { label: "Cartão de débito", cents: 15_840 },
  ],
  "Diego Lima": [
    { label: "Cartão de crédito", cents: 19_860 },
    { label: "PIX", cents: 16_420 },
    { label: "Cartão de débito", cents: 8_230 },
    { label: "Dinheiro", cents: 3_450 },
  ],
  "Lucas Prado": [
    { label: "Cartão de crédito", cents: 12_640 },
    { label: "PIX", cents: 11_260 },
    { label: "Cartão de débito", cents: 7_380 },
    { label: "Dinheiro", cents: 3_000 },
  ],
};

/** Os tickets do lote 2 da mesa 4 (o pedido do Rafael) e o do chope cancelado, no papel de 58 mm. */
export const ticketBatch = { table: 4, batch: 2, sentAt: "19/12 13:04", cancelledAt: "19/12 13:21", ref: "7c41e9a2", cancelRef: "b3d05f18" };
