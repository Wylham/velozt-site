import { formatBrl } from "./format";
import { linesTotal, product, products, tabOf, tabs, type Line } from "@/lib/demo-data";

/**
 * Dados das telas da vitrine. A conta das mesas, o cardápio e as vendas vêm de `@/lib/demo-data`, os mesmos
 * das jornadas do site; aqui ficam só o que as telas do sistema pedem a mais (mesas do salão, recebimento,
 * caixa, notas). Dinheiro em centavos, como no sistema.
 */

export const ESTABLISHMENT = { name: "Cantina Bella", code: "240799" };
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
    // Mesa 4: os chopes ainda a enviar (um item, com quantidade 2).
    draftItems: tab.table === 4 ? 1 : 0,
  })),
  ...others,
].sort((a, b) => a.number - b.number);

/* ---------- A conta da mesa 4 ---------- */

export type TabItem = { quantity: number; name: string; details?: string; note?: string; totalCents: number; sent: boolean };

const itemOf = (line: Line, sent: boolean, details?: string): TabItem => ({
  quantity: line.qty,
  name: product(line.id).name,
  details,
  note: line.note,
  totalCents: product(line.id).price * line.qty,
  sent,
});

const mesa4 = tabOf(4);
const lineOf = (id: string) => mesa4.lines.find((line) => line.id === id)!;

export const table4 = {
  number: 4,
  responsible: mesa4.waiter,
  people: mesa4.people,
  openedAt: "12:19",
  elapsed: `${mesa4.minutes} min`,
  items: [
    itemOf(lineOf("parmegiana"), true, "Individual"),
    itemOf(lineOf("suco"), true, "300 ml"),
    itemOf(lineOf("hamburguer"), true),
    itemOf(lineOf("batata"), true, "Porção"),
    itemOf(lineOf("chopp"), false, "300 ml"),
  ],
};

/** A mesma conta no momento do pedido do Rafael: o hambúrguer, a batata e os chopes ainda a enviar. */
export const table4Ordering: TabItem[] = [
  itemOf(lineOf("parmegiana"), true, "Individual"),
  itemOf(lineOf("suco"), true, "300 ml"),
  itemOf(lineOf("hamburguer"), false),
  itemOf(lineOf("batata"), false, "Porção"),
  itemOf(lineOf("chopp"), false, "300 ml"),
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
 * troco. Quitada, a tela mostra o troco e o botão de emitir a NFC-e.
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

/* ---------- Cadastro de produtos ---------- */

export type ProductRow = { code: string; name: string; price: string; unit: string; position: number; sector: string; soldOut?: boolean };
export const productGroups: { group: string; subgroups: { name: string; rows: ProductRow[] }[] }[] = [
  {
    group: "Cozinha",
    subgroups: [
      {
        name: "Entradas",
        rows: [
          { code: "1", name: "Salada Caesar", price: "R$ 28,00", unit: "UN", position: 1, sector: "Cozinha" },
        ],
      },
      {
        name: "Pratos",
        rows: [
          { code: "5", name: "Filé à parmegiana", price: "a partir de R$ 58,00", unit: "UN", position: 1, sector: "Cozinha" },
          { code: "6", name: "Risoto de cogumelos", price: "R$ 52,00", unit: "UN", position: 2, sector: "Cozinha" },
        ],
      },
      {
        name: "Chapa",
        rows: [
          { code: "10", name: "Hambúrguer da casa", price: "R$ 36,00", unit: "UN", position: 1, sector: "Chapa" },
          { code: "11", name: "Batata rústica", price: "a partir de R$ 14,00", unit: "UN", position: 2, sector: "Chapa" },
          { code: "12", name: "Onion rings", price: "R$ 25,00", unit: "UN", position: 3, sector: "Chapa", soldOut: true },
        ],
      },
    ],
  },
  {
    group: "Bar",
    subgroups: [
      {
        name: "Bebidas",
        rows: [
          { code: "20", name: "Chopp", price: "a partir de R$ 14,00", unit: "UN", position: 1, sector: "Bar" },
          { code: "21", name: "Suco de laranja", price: "a partir de R$ 12,00", unit: "UN", position: 2, sector: "Bar" },
        ],
      },
    ],
  },
];

/* ---------- Notas fiscais (prévia da NFC-e) ---------- */

export type InvoiceStatus = "Autorizada" | "Em contingência" | "Rejeitada" | "Cancelada";
export const invoices: { number: number; sale: number; table: string; time: string; status: InvoiceStatus; cents: number }[] = [
  { number: 4821, sale: 1035, table: "Mesa 4", time: "13:04", status: "Autorizada", cents: 16_500 },
  { number: 4820, sale: 1034, table: "Mesa 11", time: "12:58", status: "Autorizada", cents: 8_800 },
  { number: 4819, sale: 1033, table: "Mesa 2", time: "12:51", status: "Em contingência", cents: 9_000 },
  { number: 4818, sale: 1032, table: "Mesa 7", time: "12:44", status: "Autorizada", cents: 18_400 },
  { number: 4817, sale: 1031, table: "Mesa 9", time: "12:37", status: "Autorizada", cents: 20_600 },
  { number: 4816, sale: 1030, table: "Mesa 1", time: "12:30", status: "Rejeitada", cents: 8_700 },
  { number: 4815, sale: 1029, table: "Mesa 12", time: "12:22", status: "Autorizada", cents: 9_300 },
  { number: 4814, sale: 1028, table: "Mesa 6", time: "12:15", status: "Cancelada", cents: 5_400 },
  { number: 4813, sale: 1027, table: "Mesa 3", time: "12:09", status: "Autorizada", cents: 12_400 },
  { number: 4812, sale: 1026, table: "Mesa 14", time: "12:02", status: "Autorizada", cents: 18_200 },
];
