import { ArrowDown, Check, History, Minus, Plus, Send, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { SectorChip } from "@/components/mockups/mock-ui";
import {
  avgTicket, byMethod, byOperator, byProduct, cancellations, cancellationsTotal, cash, discounts, discountsTotal,
  linesTotal, openTotal, peopleServed, product, revenue, tabOf, tabTotal, weekLabels, weekValues,
  type Line, type Method, type Sector,
} from "@/lib/demo-data";
import { brl } from "@/lib/format";

/*
 * Ilustrações das etapas da jornada nas páginas de solução. São HTML de verdade, em
 * tamanho real, para continuarem legíveis no celular (as telas escaladas não ficam).
 * Todas partem dos dados demonstrativos da mesa 4: Carla e Rafael, na mesma conta, como no PDV.
 */

const mesa4 = tabOf(4);
const CHOPP = "chopp";

/** A conta da mesa 4 depois de um dos chopes ir para a mesa 7. */
const mesa4After: Line[] = mesa4.lines.map((l) => (l.id === CHOPP ? { ...l, qty: l.qty - 1 } : l));

function Stage({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl bg-mist p-5 sm:p-8" aria-hidden>{children}</div>;
}

function ItemRow({ line, highlight = false }: { line: Line; highlight?: boolean }) {
  const p = product(line.id);
  return (
    <li className={`flex items-start justify-between gap-3 py-2 ${highlight ? "-mx-2 rounded-md bg-brand-50 px-2 text-brand-700" : ""}`}>
      <span className="min-w-0">
        <span className="block">
          <span className={`tabular-nums ${highlight ? "" : "text-ink-mute"}`}>{line.qty}×</span> {p.name}
        </span>
        {line.note && <span className="mt-0.5 block text-[12px] text-ink-mute">{line.note}</span>}
      </span>
      <span className="shrink-0 tabular-nums">{brl(p.price * line.qty)}</span>
    </li>
  );
}

/** Mesa 4 aberta pelo número: os pedidos dos dois na mesma conta. */
function TableBill() {
  const info = [
    { label: "Responsável", value: mesa4.waiter },
    { label: "Pessoas", value: String(mesa4.people) },
    { label: "Ocupação", value: `${mesa4.minutes} min` },
  ];
  return (
    <Stage>
      <div className="rounded-xl border border-line bg-white p-4 text-[13px]">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[15px] font-medium">Mesa 4</span>
          <span className="rounded-full border border-brand-200 bg-brand-50 px-2.5 py-0.5 text-[12px] font-medium text-brand-700">Ocupada</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-[12px] text-ink-mute">
          {info.map((i) => (
            <span key={i.label}>{i.label}<span className="block text-[13px] text-ink">{i.value}</span></span>
          ))}
        </div>
        <ul className="mt-3 divide-y divide-line border-t border-line">
          {mesa4.lines.map((l) => <ItemRow key={l.id} line={l} />)}
        </ul>
      </div>
      <div className="mt-3 flex items-baseline justify-between rounded-xl border border-brand-200 bg-brand-50 px-4 py-3">
        <span className="text-[13px] text-brand-700">Total da mesa</span>
        <span className="text-[18px] font-semibold tabular-nums text-brand-700">{brl(tabTotal(mesa4))}</span>
      </div>
    </Stage>
  );
}

function Transfer() {
  const log = [
    { time: "13:12", what: `Transferiu 1× ${product(CHOPP).name}`, detail: "Mesa 4 → Mesa 7" },
    { time: "12:58", what: `Lançou 2× ${product(CHOPP).name}`, detail: "Mesa 4" },
  ];
  const ends = [
    { label: "De", table: 4, qty: "2× → 1×" },
    { label: "Para", table: 7, qty: "+ 1×" },
  ];
  return (
    <Stage>
      <div className="rounded-xl border border-line bg-white p-4 text-[13px]">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-medium">Transferir item</span>
          <span className="tabular-nums text-ink-mute">{brl(product(CHOPP).price)}</span>
        </div>
        <div className="mt-1 text-[15px]">1× {product(CHOPP).name}</div>
        <div className="mt-4 grid gap-1">
          {ends.map(({ label, table, qty }, i) => (
            <div key={label}>
              {i > 0 && <ArrowDown className="mx-auto my-1 size-4 text-ink-mute" strokeWidth={1.75} />}
              <div className={`flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 ${i ? "border-brand-200 bg-brand-50 text-brand-700" : "border-line"}`}>
                <span className="min-w-0 truncate">
                  <span className={i ? "" : "text-ink-mute"}>{label}</span> · Mesa {table}
                </span>
                <span className="shrink-0 tabular-nums">{qty}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 rounded-xl border border-line bg-white p-4 text-[13px]">
        <div className="flex items-center gap-2 font-medium">
          <History className="size-4 text-brand-600" strokeWidth={1.75} />Registro da mesa
        </div>
        <ul className="mt-2 divide-y divide-line">
          {log.map((r) => (
            <li key={r.time} className="grid grid-cols-[44px_minmax(0,1fr)] gap-x-3 py-2.5">
              <span className="font-mono text-[12px] tabular-nums text-ink-mute">{r.time}</span>
              <span className="min-w-0">
                <span className="block">{r.what}</span>
                <span className="mt-0.5 block text-[12px] text-ink-mute">{r.detail} · Diego, garçom</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Stage>
  );
}

/* Pré-conta impressa, como papel térmico, já sem o chope transferido. */
function PreBill() {
  const total = linesTotal(mesa4After);
  return (
    <Stage>
      <div className="mx-auto max-w-[300px] drop-shadow-[0_1px_1px_rgb(17_24_39/0.08)]">
        <div className="ticket-edge bg-white px-5 pb-8 pt-5 font-mono text-[12px] text-ink">
          <div className="text-center">
            <div className="text-[13px] font-medium tracking-wide">PRÉ-CONTA</div>
            <div className="mt-1 text-ink-mute">Mesa 4 · {mesa4.people} pessoas</div>
          </div>
          <ul className="mt-4 space-y-1.5 border-t border-dashed border-ink-mute/40 pt-3">
            {mesa4After.map((l) => (
              <li key={l.id} className="flex justify-between gap-3">
                <span className="min-w-0 truncate">{l.qty} {product(l.id).name}</span>
                <span className="tabular-nums">{(product(l.id).price * l.qty / 100).toFixed(2).replace(".", ",")}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex justify-between border-t border-dashed border-ink-mute/40 pt-3 text-[13px] font-medium">
            <span>TOTAL</span>
            <span className="tabular-nums">{brl(total)}</span>
          </div>
          <div className="mt-1 flex justify-between text-ink-mute">
            <span>Por pessoa ({mesa4.people})</span>
            <span className="tabular-nums">{brl(Math.round(total / mesa4.people))}</span>
          </div>
          <div className="mt-4 text-center text-[11px] leading-relaxed text-ink-mute">
            Atendente: {mesa4.waiter}<br />Conferência. Não é documento fiscal.
          </div>
        </div>
      </div>
    </Stage>
  );
}

/* ---------- Pedidos e produção: o pedido do Rafael ---------- */

const BURGER = "hamburguer";
const FRIES = "batata";
/** O pedido do Rafael: o lote enviado à produção com o hambúrguer, a batata e os chopes. */
const rafaelLines = mesa4.lines.filter((l) => [BURGER, FRIES, CHOPP].includes(l.id));
const burgerLine = rafaelLines.find((l) => l.id === BURGER)!;

/** Pedido montado no salão: adicionais, observação e variação escolhidos no item. */
function ItemBuilder() {
  const burger = product(BURGER);
  const fries = product(FRIES);
  return (
    <Stage>
      <div className="rounded-xl border border-line bg-white p-4 text-[13px]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[15px] font-medium">{burger.name}</div>
            <div className="mt-1"><SectorChip sector={burger.sector} /></div>
          </div>
          <span className="tabular-nums">{brl(burger.price)}</span>
        </div>
        <div className="mt-4 text-[12px] text-ink-mute">Adicionais</div>
        <div className="mt-1.5 flex flex-wrap gap-2">
          {burger.extras?.map((e) => (
            <span key={e} className="flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-ink-soft">
              <Plus className="size-3.5" strokeWidth={1.75} />{e}
            </span>
          ))}
        </div>
        <div className="mt-4 text-[12px] text-ink-mute">Observação</div>
        <div className="mt-1.5 rounded-lg border border-brand-500 px-3 py-2.5 ring-2 ring-brand-500/15">
          {burgerLine.note}<span className="ml-px inline-block h-[1.1em] w-px translate-y-[3px] bg-ink" />
        </div>
        <div className="mt-4 flex h-10 items-center justify-center gap-2 rounded-lg bg-brand-600 font-medium text-white">
          <Plus className="size-4" strokeWidth={2} />Adicionar ao pedido
        </div>
      </div>
      <div className="mt-3 rounded-xl border border-line bg-white p-4 text-[13px]">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-medium">{fries.name}</span>
          <span className="tabular-nums">{brl(fries.price)}</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-1 rounded-lg bg-mist p-1">
          {fries.variants?.map((v, i) => (
            <span key={v} className={`flex items-center justify-center gap-1.5 rounded-md py-1.5 ${i === 0 ? "bg-white font-medium shadow-soft" : "text-ink-mute"}`}>
              {i === 0 && <Check className="size-3.5 text-brand-600" strokeWidth={2} />}{v}
            </span>
          ))}
        </div>
      </div>
    </Stage>
  );
}

function Ticket({ sector, lines, className = "" }: { sector: Sector; lines: Line[]; className?: string }) {
  return (
    <div className={`drop-shadow-[0_1px_1px_rgb(17_24_39/0.08)] ${className}`}>
      <div className="ticket-edge bg-white px-3.5 pb-6 pt-3.5 font-mono text-[12px] text-ink sm:px-4">
        <div className="flex items-center justify-between gap-2">
          <SectorChip sector={sector} />
          <span className="text-[11px] text-ink-mute">13:04</span>
        </div>
        <div className="mt-3 text-[13px] font-medium">Mesa 4</div>
        <div className="text-[11px] text-ink-mute">Garçom: Diego</div>
        <div className="mt-3 space-y-2 border-t border-dashed border-ink-mute/40 pt-3">
          {lines.map((l) => (
            <div key={l.id}>
              <div>{l.qty}× {product(l.id).name}</div>
              {l.note && <div className="mt-0.5 text-[11px] text-ink-mute">» {l.note}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Um envio, dois tickets: cada setor recebe só os seus itens. */
function SectorTickets() {
  const bySector = (s: Sector) => rafaelLines.filter((l) => product(l.id).sector === s);
  const count = rafaelLines.reduce((s, l) => s + l.qty, 0);
  return (
    <Stage>
      <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-white px-4 py-3 text-[13px]">
        <span className="flex min-w-0 items-center gap-3">
          <Send className="size-4 shrink-0 text-brand-600" strokeWidth={1.75} />
          <span>
            <span className="block font-medium">Pedido enviado</span>
            <span className="block text-[12px] text-ink-mute">Mesa 4 · Diego, garçom</span>
          </span>
        </span>
        <span className="shrink-0 text-ink-mute">{count} itens</span>
      </div>
      <div className="mt-5 grid items-start gap-4 sm:grid-cols-2 sm:gap-5">
        <Ticket sector="Chapa" lines={bySector("Chapa")} />
        <Ticket sector="Bar" lines={bySector("Bar")} className="sm:mt-6" />
      </div>
    </Stage>
  );
}

/** Um chope cancelado depois de enviado, com autorização e registro. */
function Cancellation() {
  const kept: Line[] = mesa4After;
  const log = [
    { time: "13:21", what: `Cancelou 1× ${product(CHOPP).name}`, detail: "Diego, garçom · Autorizado pelo gerente" },
    { time: "13:04", what: "Enviou 4 itens para chapa e bar", detail: "Diego, garçom" },
  ];
  return (
    <Stage>
      <div className="rounded-xl border border-line bg-white p-4 text-[13px]">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-medium">Mesa 4</span>
        </div>
        <ul className="mt-2 divide-y divide-line">
          {kept.map((l) => <ItemRow key={l.id} line={{ id: l.id, qty: l.qty }} />)}
          <li className="flex items-center justify-between gap-3 py-2 text-ink-mute">
            <span className="min-w-0">
              <span className="line-through">1× {product(CHOPP).name}</span>
              <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[11px]">Cancelado</span>
            </span>
            <span className="shrink-0 tabular-nums line-through">{brl(product(CHOPP).price)}</span>
          </li>
        </ul>
        <div className="mt-1 flex items-baseline justify-between border-t border-line pt-2.5">
          <span className="text-[12px] text-ink-mute">Subtotal</span>
          <span className="font-medium tabular-nums">{brl(linesTotal(kept))}</span>
        </div>
      </div>
      <div className="mt-3 rounded-xl border border-line bg-white p-4 text-[13px]">
        <div className="flex items-center gap-2 font-medium">
          <ShieldCheck className="size-4 text-brand-600" strokeWidth={1.75} />Registro da mesa
        </div>
        <ul className="mt-2 divide-y divide-line">
          {log.map((r) => (
            <li key={r.time} className="grid grid-cols-[44px_minmax(0,1fr)] gap-x-3 py-2.5">
              <span className="font-mono text-[12px] tabular-nums text-ink-mute">{r.time}</span>
              <span className="min-w-0">
                <span className="block">{r.what}</span>
                <span className="mt-0.5 block text-[12px] text-ink-mute">{r.detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Stage>
  );
}

/* ---------- Caixa e pagamentos: a mesa 9 dividida em três ---------- */

const mesa9 = tabOf(9);
const billTotal = tabTotal(mesa9);
const third = Math.floor(billTotal / 3);
const billParts: { method: Method; value: number }[] = [
  { method: "PIX", value: third },
  { method: "Dinheiro", value: third },
  { method: "Crédito", value: billTotal - third * 2 },
];
const CASH_GIVEN = 10000;

/** Pré-conta da mesa 9 dividida em partes iguais. */
function SplitBill() {
  return (
    <Stage>
      <div className="rounded-xl border border-line bg-white p-4 text-[13px]">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-medium">Mesa 9</span>
          <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">Pré-conta</span>
        </div>
        <ul className="mt-2 divide-y divide-line">
          {mesa9.lines.map((l) => <ItemRow key={l.id} line={l} />)}
        </ul>
        <div className="mt-1 flex items-baseline justify-between border-t border-line pt-2.5">
          <span className="text-[12px] text-ink-mute">Total</span>
          <span className="text-[17px] font-semibold tabular-nums">{brl(billTotal)}</span>
        </div>
      </div>
      <div className="mt-3 rounded-xl border border-line bg-white p-4 text-[13px]">
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-mist p-1">
          {["Em partes iguais", "Valores livres"].map((v, i) => (
            <span key={v} className={`flex items-center justify-center gap-1.5 rounded-md py-1.5 ${i === 0 ? "bg-white font-medium shadow-soft" : "text-ink-mute"}`}>
              {i === 0 && <Check className="size-3.5 text-brand-600" strokeWidth={2} />}{v}
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-ink-soft">Dividir entre</span>
          <span className="flex items-center gap-3">
            <span className="grid size-7 place-items-center rounded-md border border-line text-ink-mute"><Minus className="size-3.5" /></span>
            <span className="w-16 text-center font-medium">3 pessoas</span>
            <span className="grid size-7 place-items-center rounded-md border border-line text-ink-mute"><Plus className="size-3.5" /></span>
          </span>
        </div>
        <ul className="mt-3 divide-y divide-line border-t border-line">
          {billParts.map((p, i) => (
            <li key={p.method} className="flex justify-between py-2">
              <span className="text-ink-soft">Parte {i + 1}</span>
              <span className="tabular-nums">{brl(p.value)}</span>
            </li>
          ))}
        </ul>
      </div>
    </Stage>
  );
}

/** Três partes, três formas de pagamento; a do meio em dinheiro, com troco. */
function SplitPayment() {
  const paid = billParts[0].value + billParts[1].value;
  return (
    <Stage>
      <div className="rounded-xl border border-line bg-white p-4 text-[13px]">
        <div className="flex items-baseline justify-between">
          <span className="font-medium">Mesa 9 · Pagamento</span>
          <span className="tabular-nums text-ink-mute">{brl(paid)} de {brl(billTotal)}</span>
        </div>
        <div className="mt-3 flex h-1.5 gap-0.5 overflow-hidden rounded-full">
          {billParts.map((p, i) => <i key={p.method} className={`flex-1 ${i < 2 ? "bg-brand-600" : "bg-slate-200"}`} />)}
        </div>
        <ul className="mt-3 space-y-2">
          {billParts.map((p, i) => (
            <li key={p.method} className={`rounded-lg border px-3 py-2.5 ${i === 1 ? "border-brand-200 bg-brand-50/60" : "border-line"}`}>
              <div className="flex items-center justify-between gap-3">
                <span>Parte {i + 1} · {p.method}</span>
                <span className="flex items-center gap-2 tabular-nums">
                  {brl(p.value)}
                  {i < 2 ? <Check className="size-4 text-ok" strokeWidth={2} /> : <span className="size-4 rounded-full border border-dashed border-ink-mute/60" />}
                </span>
              </div>
              {i === 1 && (
                <div className="mt-2 grid grid-cols-2 gap-2 border-t border-brand-200 pt-2 text-[12px]">
                  <span className="text-ink-mute">Recebido <span className="block text-[13px] tabular-nums text-ink">{brl(CASH_GIVEN)}</span></span>
                  <span className="text-ink-mute">Troco <span className="block text-[13px] font-semibold tabular-nums text-brand-700">{brl(CASH_GIVEN - p.value)}</span></span>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Stage>
  );
}

/** Fechamento do turno com contagem cega: primeiro o dinheiro contado, depois o esperado e a diferença. */
function ShiftClose() {
  const rows = [
    { label: "Fundo de troco", value: cash.opening },
    { label: "Vendas em dinheiro", value: cash.cashSales },
    { label: "Suprimentos", value: cash.supplies },
    { label: "Sangrias", value: -cash.withdrawals },
  ];
  return (
    <Stage>
      <div className="rounded-xl border border-line bg-white p-4 text-[13px]">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-medium">Fechamento do turno</span>
          <span className="text-[12px] text-ink-mute">Marina · 11:00 às 15:30</span>
        </div>
        <div className="mt-3 flex items-baseline justify-between rounded-lg bg-brand-50 px-3 py-2.5 text-brand-700">
          <span><span className="mr-1.5 tabular-nums">1</span>Dinheiro contado</span>
          <span className="text-[16px] font-semibold tabular-nums">{brl(cash.expected)}</span>
        </div>
        <div className="mt-3 text-[12px] text-ink-mute"><span className="mr-1.5 tabular-nums">2</span>Esperado, mostrado depois da contagem</div>
        <ul className="mt-1 divide-y divide-line">
          {rows.map((r) => (
            <li key={r.label} className="flex justify-between py-2">
              <span className="text-ink-soft">{r.label}</span>
              <span className="tabular-nums">{brl(r.value)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-1 grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-line px-3 py-2">
            <span className="block text-[12px] text-ink-mute">Esperado</span>
            <span className="tabular-nums">{brl(cash.expected)}</span>
          </div>
          <div className="rounded-lg border border-line px-3 py-2">
            <span className="block text-[12px] text-ink-mute">Diferença</span>
            <span className="flex items-center gap-1.5 tabular-nums text-ok"><Check className="size-4" strokeWidth={2} />{brl(0)}</span>
          </div>
        </div>
      </div>
      <div className="mt-3 rounded-xl border border-line bg-white p-4 text-[13px]">
        <div className="flex items-baseline justify-between">
          <span className="font-medium">Recebimentos do turno</span>
          <span className="tabular-nums text-ink-mute">{brl(revenue)}</span>
        </div>
        <ul className="mt-3 space-y-2.5">
          {byMethod.map((m) => (
            <li key={m.name}>
              <div className="flex justify-between"><span className="text-ink-soft">{m.name}</span><span className="tabular-nums">{brl(m.total)}</span></div>
              <div className="mt-1 h-1.5 rounded-full bg-slate-100"><div className="h-full rounded-full bg-brand-600" style={{ width: `${(m.total / revenue) * 100}%` }} /></div>
            </li>
          ))}
        </ul>
      </div>
    </Stage>
  );
}

/* ---------- Gestão e relatórios: o mesmo dia, lido pelo gestor ---------- */

/** Resumo do dia e a semana até hoje. */
function DayPanel() {
  const kpis = [
    { label: "Vendas de hoje", value: brl(revenue) },
    { label: "Pessoas atendidas", value: String(peopleServed) },
    { label: "Ticket médio", value: brl(avgTicket) },
    { label: "Em aberto agora", value: brl(openTotal) },
  ];
  const max = Math.max(...weekValues);
  return (
    <Stage>
      <div className="grid grid-cols-2 gap-3">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl border border-line bg-white p-4">
            <div className="text-[12px] text-ink-mute">{k.label}</div>
            <div className="mt-1 text-[18px] font-semibold tabular-nums">{k.value}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-xl border border-line bg-white p-4 text-[13px]">
        <div className="flex items-baseline justify-between">
          <span className="font-medium">Vendas dos últimos 7 dias</span>
          <span className="text-[12px] text-ink-mute">Hoje até 15:30</span>
        </div>
        <div className="mt-4 flex h-28 items-end gap-2">
          {weekValues.map((v, i) => (
            <i key={weekLabels[i]} className={`flex-1 rounded-t-md ${i === weekValues.length - 1 ? "bg-brand-600" : "bg-slate-200"}`} style={{ height: `${(v / max) * 100}%` }} />
          ))}
        </div>
        <div className="mt-2 flex gap-2">
          {weekLabels.map((l, i) => (
            <span key={l} className={`flex-1 text-center text-[12px] ${i === weekLabels.length - 1 ? "font-medium text-ink" : "text-ink-mute"}`}>{l}</span>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/** Produtos mais vendidos e vendas por operador. */
function ProductsAndOperators() {
  const top = byProduct.slice(0, 4);
  const maxProduct = top[0].total;
  const maxOperator = byOperator[0].total;
  return (
    <Stage>
      <div className="rounded-xl border border-line bg-white p-4 text-[13px]">
        <div className="flex items-baseline justify-between">
          <span className="font-medium">Vendas por produto</span>
          <span className="text-[12px] text-ink-mute">Hoje</span>
        </div>
        <ul className="mt-3 space-y-3">
          {top.map((p) => (
            <li key={p.name}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="min-w-0">{p.name} <span className="text-[12px] text-ink-mute">· {p.qty} un.</span></span>
                <span className="shrink-0 tabular-nums">{brl(p.total)}</span>
              </div>
              <div className="mt-1 h-1.5 rounded-full bg-slate-100"><div className="h-full rounded-full bg-brand-600" style={{ width: `${(p.total / maxProduct) * 100}%` }} /></div>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-3 rounded-xl border border-line bg-white p-4 text-[13px]">
        <span className="font-medium">Vendas por operador</span>
        <ul className="mt-3 space-y-3">
          {byOperator.map((o) => (
            <li key={o.name} className="grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-3">
              <span>{o.name}</span>
              <span className="h-1.5 rounded-full bg-slate-100"><span className="block h-full rounded-full bg-slate-400" style={{ width: `${(o.total / maxOperator) * 100}%` }} /></span>
              <span className="tabular-nums">{brl(o.total)}</span>
            </li>
          ))}
        </ul>
      </div>
    </Stage>
  );
}

/** Cancelamentos e descontos do dia, com quem fez e quem autorizou. */
function Exceptions() {
  const rows = [
    ...cancellations.map((c) => ({ time: c.time, kind: "Cancelamento", what: `${c.item} · Mesa ${c.table}`, who: c.operator, by: c.authorizedBy, value: c.value })),
    ...discounts.map((d) => ({ time: d.time, kind: "Desconto", what: `${d.pct}% na conta`, who: d.operator, by: d.authorizedBy, value: d.value })),
  ].sort((a, b) => a.time.localeCompare(b.time));
  return (
    <Stage>
      <div className="rounded-xl border border-line bg-white p-4 text-[13px]">
        <div className="flex items-center gap-2 font-medium">
          <ShieldCheck className="size-4 text-brand-600" strokeWidth={1.75} />Cancelamentos e descontos · hoje
        </div>
        <ul className="mt-2 divide-y divide-line">
          {rows.map((r) => (
            <li key={r.time} className="grid grid-cols-[44px_minmax(0,1fr)_auto] gap-x-3 py-2.5">
              <span className="font-mono text-[12px] tabular-nums text-ink-mute">{r.time}</span>
              <span className="min-w-0">
                <span className="block"><span className="text-ink-mute">{r.kind} ·</span> {r.what}</span>
                <span className="mt-0.5 block text-[12px] text-ink-mute">{r.who} · Autorizado pelo {r.by.toLowerCase()}</span>
              </span>
              <span className="tabular-nums">{brl(r.value)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-1 grid grid-cols-2 gap-2 border-t border-line pt-3">
          <span className="text-[12px] text-ink-mute">Cancelamentos <span className="block text-[14px] font-medium tabular-nums text-ink">{brl(cancellationsTotal)}</span></span>
          <span className="text-[12px] text-ink-mute">Descontos <span className="block text-[14px] font-medium tabular-nums text-ink">{brl(discountsTotal)}</span></span>
        </div>
      </div>
    </Stage>
  );
}

const visuals = {
  "painel-do-dia": <DayPanel />,
  "produtos-e-operadores": <ProductsAndOperators />,
  excecoes: <Exceptions />,
  divisao: <SplitBill />,
  "pagamento-fracionado": <SplitPayment />,
  "fechamento-turno": <ShiftClose />,
  "conta-da-mesa": <TableBill />,
  transferencia: <Transfer />,
  "pre-conta": <PreBill />,
  "item-completo": <ItemBuilder />,
  "tickets-por-setor": <SectorTickets />,
  cancelamento: <Cancellation />,
};

export type JourneyVisualKey = keyof typeof visuals;

export function JourneyVisual({ visual }: { visual: JourneyVisualKey }) {
  return visuals[visual];
}
