import type { ReactNode } from "react";
import { ArrowLeftIcon, BanIcon, DeleteIcon, MinusIcon, PlusIcon, ReceiptTextIcon, TicketPercentIcon, UsersIcon, UtensilsIcon, XIcon } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/vitrine/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/vitrine/ui/field";
import { Input } from "@/components/vitrine/ui/input";
import { Textarea } from "@/components/vitrine/ui/textarea";
import { product } from "@/lib/demo-data";
import {
  OPERATOR,
  SERVICE_BASIS_POINTS,
  cashDrawer,
  cashExpectedCents,
  cashMethods,
  cashOperators,
  operatorMethods,
  paymentMethods,
  reversedSale,
  table4,
  table9,
  ticketBatch,
  type TabItem,
} from "./lib/data";
import { formatBrl } from "./lib/format";
import { Card, Row } from "./screens/cash-parts";
import { Change, Choice, Highlight, Panel, ShareList, Stat, percent, plural, today } from "./screens/dashboard-parts";
import { ItemList, TabPanel } from "./screens/Pdv";
import { ReversedSaleDetail, SaleCouponsAction, SaleSheet } from "./screens/Sales";

/*
 * Recortes das telas do sistema (veloztPdv, apps/web/src/components/pdv) para as jornadas das páginas de solução:
 * cada um é a peça que a pessoa vê no PDV naquela etapa (o painel da mesa, um diálogo, a bobina impressa), com os
 * mesmos componentes e o mesmo texto, em tamanho real, para continuar legível no celular. Os textos impressos
 * seguem ticketLines (packages/contracts/src/production.ts) e a pré-conta (apps/api/.../pre-bills.ts).
 */

/* ---------- Peças comuns ---------- */

/** O DialogContent do PDV (pdv-dialog.tsx sobre ui/dialog.tsx), parado no lugar, com o X de fechar. */
function DialogCard({ title, description, className, children }: { title: string; description?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <div className={cn("relative grid w-full grid-cols-1 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground shadow-lg ring-1 ring-foreground/10", className)}>
      <div className="flex flex-col gap-2 pr-8">
        <h2 className="font-heading text-base leading-none font-medium">{title}</h2>
        {description}
      </div>
      <Button variant="ghost" size="icon-sm" className="absolute top-2 right-2" tabIndex={-1}>
        <XIcon />
      </Button>
      {children}
    </div>
  );
}

function DialogFooter({ children }: { children: ReactNode }) {
  return <div className="-mx-4 -mb-4 flex flex-row justify-end gap-2 rounded-b-xl border-t bg-muted/50 p-4">{children}</div>;
}

/** Um pedaço de tela: fundo e borda do PDV, para o recorte não parecer solto. */
function Surface({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("overflow-hidden rounded-xl bg-background shadow-lg ring-1 ring-foreground/10", className)}>{children}</div>;
}

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

/** O teclado da tela (TableNumberDialog e CodePinPad). */
function Keypad() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {KEYS.map((key) => (
        <Button key={key} type="button" variant="outline" className="h-14 text-xl" tabIndex={-1}>
          {key}
        </Button>
      ))}
      <Button type="button" variant="ghost" className="h-14" tabIndex={-1}>
        Limpar
      </Button>
      <Button type="button" variant="outline" className="h-14 text-xl" tabIndex={-1}>
        0
      </Button>
      <Button type="button" variant="ghost" className="h-14" tabIndex={-1}>
        <DeleteIcon />
      </Button>
    </div>
  );
}

/* ---------- A bobina ---------- */

type TicketLine = { text: string; style: "title" | "inverse" | "bold" | "normal"; center?: boolean };

/** O papel de 58 mm (32 colunas) na produção e o de 80 mm (48) no caixa, como ticketColumnsOf. */
const COLUMNS = { production: 32, cashier: 48 } as const;

/** "Rótulo ....... valor" na largura da linha; o que não cabe, o valor vai para a linha de baixo (labeled). */
function labeled(label: string, value: string, width: number): string[] {
  const gap = width - label.length - value.length;
  return gap >= 1 ? [`${label}${" ".repeat(gap)}${value}`] : [label, value.padStart(width)];
}

type TicketItem = { quantity: number; name: string; details?: string; note?: string };

/** O ticket da produção (ticketLines): o local, a mesa, o responsável, o lote e os itens com os detalhes. */
function productionLines({ sector, items, when, cancelled, reason, ref }: { sector: string; items: TicketItem[]; when: string; cancelled?: boolean; reason?: string; ref: string }): TicketLine[] {
  const width = COLUMNS.production;
  const lines: TicketLine[] = [{ text: sector.toUpperCase(), style: "title", center: true }];
  if (cancelled) lines.push({ text: " CANCELADO ", style: "inverse", center: true });
  lines.push({ text: `Mesa ${ticketBatch.table}`, style: "bold" });
  lines.push({ text: `Resp.: ${table4.responsible}`, style: "normal" });
  lines.push({ text: `Lote ${ticketBatch.batch}   ${when}   ${table4.responsible}`, style: "normal" });
  lines.push({ text: "-".repeat(width), style: "normal" });
  for (const item of items) {
    lines.push({ text: `${item.quantity}x ${item.name}`, style: "bold" });
    if (item.details) lines.push({ text: `   + ${item.details}`, style: "normal" });
    if (item.note) lines.push({ text: `   Obs: ${item.note}`, style: "normal" });
  }
  if (reason) lines.push({ text: `Motivo: ${reason}`, style: "normal" });
  lines.push({ text: "-".repeat(width), style: "normal" });
  lines.push({ text: `Ref: ${ref}`, style: "normal" });
  return lines;
}

/**
 * A prévia da bobina (Receipt de print-tickets.tsx): o mesmo texto que o ESC/POS imprime, no papel branco. A largura
 * é em colunas (ch); no celular estreito, a letra diminui para o papel inteiro caber.
 */
function Receipt({ lines, columns, className }: { lines: TicketLine[]; columns: number; className?: string }) {
  return (
    <div
      className={cn("w-fit max-w-full rounded-sm bg-white px-3 py-4 font-mono leading-snug text-neutral-900 shadow-md ring-1 ring-black/10", className)}
      style={{ fontSize: `min(11px, calc((100cqw - 24px) / ${columns * 0.61}))` }}
    >
      <div style={{ width: `${columns}ch` }}>
        {lines.map((line, index) => (
          <div key={index} className={cn("whitespace-pre-wrap", line.center && "text-center", (line.style === "title" || line.style === "inverse") && "text-[1.45em] font-bold", line.style === "bold" && "font-bold")}>
            {line.style === "inverse" ? <span className="bg-neutral-900 text-white">{line.text}</span> : line.text || " "}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Salão e mesas: a mesa 4 ---------- */

/** O painel da mesa 4 no PDV: quem atende, as pessoas, o tempo, os itens e o total. */
export function TabCrop() {
  return (
    <Surface className="mx-auto flex max-w-md flex-col">
      <TabPanel layout="computer" />
    </Surface>
  );
}

/** O chope do Rafael na mesa 7, depois da transferência. */
const table7Items: TabItem[] = [
  { quantity: 2, name: "Risoto de cogumelos", totalCents: 2 * product("risoto").price, sent: true },
  { quantity: 1, name: "Salada Caesar", totalCents: product("salada").price, sent: true },
  { quantity: 2, name: "Suco de laranja", details: "300 ml", totalCents: 2 * product("suco").price, sent: true },
  { quantity: 1, name: "Chopp", details: "300 ml", totalCents: product("chopp").price, sent: true, from: 4 },
];

/** Transferir: o número da mesa no teclado e, na mesa 7, o chope dizendo de onde veio (PEND-133). */
export function TransferCrop() {
  const items = table7Items.reduce((sum, item) => sum + item.totalCents, 0);
  const total = items + Math.round((items * SERVICE_BASIS_POINTS) / 10_000);
  return (
    <div className="flex flex-col items-center gap-4">
      <DialogCard title="Transferir 1 Chopp" className="max-w-xs">
        <div className="flex flex-col gap-4">
          <Input value="7" readOnly tabIndex={-1} className="h-14 text-center text-3xl font-semibold tabular-nums" />
          <Keypad />
          <Button type="button" size="lg" className="h-12 w-full" tabIndex={-1}>
            Transferir
          </Button>
        </div>
      </DialogCard>
      <Surface className="flex w-full max-w-md flex-col">
        <div className="p-4">
          <ItemList layout="computer" items={table7Items} />
        </div>
        <div className="flex items-center justify-between gap-2 border-t px-4 py-3">
          <h2 className="text-xl font-medium tracking-tight">Mesa 7</h2>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Total da mesa</p>
            <p className="text-2xl leading-tight font-semibold tracking-tight tabular-nums">{formatBrl(total)}</p>
          </div>
        </div>
      </Surface>
    </div>
  );
}

/** A conta da mesa 4 depois que um dos chopes foi para a mesa 7. */
const table4After = table4.items.filter((item, i, all) => !(item.name === "Chopp" && all.findIndex((other) => other.name === "Chopp") === i));
const preBillItems = table4After.reduce((sum, item) => sum + item.totalCents, 0);
const preBillService = Math.round((preBillItems * SERVICE_BASIS_POINTS) / 10_000);
const preBillTotal = preBillItems + preBillService;
const perPerson = preBillTotal - Math.floor(preBillTotal / table4.people) * (table4.people - 1);

/** A pré-conta impressa (preBillReceipt): as linhas, os totais, a mesa, quem pediu e o aviso de que não é fiscal. */
function preBillLines(): TicketLine[] {
  const width = COLUMNS.cashier;
  const rows: { label: string; value: string; strong?: boolean }[] = [
    ...table4After.map((item) => ({ label: `${item.quantity}x ${item.name}${item.details ? ` (${item.details})` : ""}`, value: formatBrl(item.totalCents) })),
    { label: "Subtotal", value: formatBrl(preBillItems) },
    { label: `Taxa de serviço ${SERVICE_BASIS_POINTS / 100}%`, value: formatBrl(preBillService) },
    { label: "TOTAL", value: formatBrl(preBillTotal), strong: true },
  ];
  const notes = [`Mesa ${table4.number} · Conta 1035`, `${table4.people} pessoas · ${formatBrl(perPerson)} por pessoa`, `Pedida por ${table4.responsible}`, "NÃO É DOCUMENTO FISCAL"];
  return [
    { text: "PRÉ-CONTA", style: "title", center: true },
    { text: "Salão 1   19/12 13:15", style: "normal", center: true },
    { text: "-".repeat(width), style: "normal" },
    ...rows.flatMap((row) => labeled(row.label, row.value, width).map((text): TicketLine => ({ text, style: row.strong ? "bold" : "normal" }))),
    { text: "-".repeat(width), style: "normal" },
    ...notes.map((text): TicketLine => ({ text, style: "normal" })),
    { text: "-".repeat(width), style: "normal" },
    { text: "Ref: 5e2a90c4", style: "normal" },
  ];
}

/** O valor da parte e o Dividir da tela de receber (receiving.tsx). */
function SplitField({ label, value, parts }: { label: string; value: string; parts: number }) {
  return (
    <div className="flex items-end gap-3">
      <Field className="min-w-0 flex-1">
        <FieldLabel>{label}</FieldLabel>
        <Input value={value} readOnly tabIndex={-1} className="h-14 text-2xl tabular-nums @max-[20rem]:text-xl" />
      </Field>
      <div className="flex shrink-0 flex-col gap-2">
        <span className="text-sm font-medium">Dividir</span>
        <div className="flex items-center gap-1">
          <Button type="button" variant="outline" size="icon" className="size-14 @max-[20rem]:size-10" tabIndex={-1}>
            <MinusIcon />
          </Button>
          <span className="w-10 text-center text-xl tabular-nums @max-[20rem]:w-8">{parts}</span>
          <Button type="button" variant="outline" size="icon" className="size-14 @max-[20rem]:size-10" tabIndex={-1}>
            <PlusIcon />
          </Button>
        </div>
      </div>
    </div>
  );
}

/** A pré-conta na bobina e, no caixa, a mesma conta dividida em duas partes. */
export function PreBillCrop() {
  return (
    <div className="flex flex-col items-center gap-5">
      <Receipt lines={preBillLines()} columns={COLUMNS.cashier} />
      <Surface className="w-full max-w-md p-4">
        <SplitField label="Parte 1 de 2" value={formatBrl(perPerson).replace("R$ ", "")} parts={2} />
      </Surface>
    </div>
  );
}

/* ---------- Pedidos e produção: o pedido do Rafael ---------- */

function OptionGroup({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 flex items-baseline gap-2 text-sm font-medium">
        {title}
        {hint ? <span className="text-xs font-normal text-muted-foreground">{hint}</span> : null}
      </legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function OptionButton({ selected = false, label, priceCents = 0 }: { selected?: boolean; label: string; priceCents?: number }) {
  return (
    <Button type="button" variant={selected ? "default" : "outline"} className="h-11" tabIndex={-1}>
      {label}
      {priceCents > 0 ? <span className="tabular-nums opacity-80">+{formatBrl(priceCents)}</span> : null}
    </Button>
  );
}

/** Montar o item (ItemBuilder): o ponto obrigatório, os adicionais, a observação e a quantidade junto do Adicionar. */
export function ItemBuilderCrop() {
  const burger = product("hamburguer");
  return (
    <DialogCard title={burger.name} className="mx-auto max-w-md">
      <div className="flex flex-col gap-5">
        <OptionGroup title="Ponto da carne" hint="1 obrigatória">
          <OptionButton label="Mal passado" />
          <OptionButton label="Ao ponto" />
          <OptionButton label="Bem passado" selected />
        </OptionGroup>
        <OptionGroup title="Adicionais" hint="até 2">
          <OptionButton label="Queijo extra" priceCents={400} />
          <OptionButton label="Bacon" priceCents={500} />
        </OptionGroup>
        <Field>
          <FieldLabel>Observação</FieldLabel>
          <Textarea value="Sem cebola" readOnly tabIndex={-1} rows={2} />
        </Field>
      </div>
      <div className="flex items-center gap-3 @max-[20rem]:flex-col @max-[20rem]:items-stretch">
        <div className="flex shrink-0 items-center gap-3">
          <Button type="button" variant="outline" size="icon-lg" disabled tabIndex={-1}>
            <MinusIcon />
          </Button>
          <span className="w-8 text-center text-xl font-semibold tabular-nums">1</span>
          <Button type="button" variant="outline" size="icon-lg" tabIndex={-1}>
            <PlusIcon />
          </Button>
        </div>
        <Button type="button" size="lg" className="h-12 min-w-0 @min-[20rem]:flex-1" tabIndex={-1}>
          <span className="truncate">Adicionar · {formatBrl(burger.price)}</span>
        </Button>
      </div>
    </DialogCard>
  );
}

const chapaItems: TicketItem[] = [
  { quantity: 1, name: "Hambúrguer da casa", details: "Bem passado", note: "Sem cebola" },
  { quantity: 1, name: "Batata rústica", details: "Porção" },
];
const barItems: TicketItem[] = [
  { quantity: 1, name: "Chopp", details: "300 ml" },
  { quantity: 1, name: "Chopp", details: "300 ml" },
];

/** Um envio, dois tickets: a chapa e o bar recebem só os seus itens, com a mesa, o lote e as observações. */
export function TicketsCrop() {
  return (
    <div className="flex flex-col items-center gap-5 @min-[29rem]:flex-row @min-[29rem]:items-start @min-[29rem]:justify-center">
      <Receipt lines={productionLines({ sector: "Chapa", items: chapaItems, when: ticketBatch.sentAt, ref: ticketBatch.ref })} columns={COLUMNS.production} />
      <Receipt lines={productionLines({ sector: "Bar", items: barItems, when: ticketBatch.sentAt, ref: "e81f6d03" })} columns={COLUMNS.production} className="@min-[29rem]:mt-8" />
    </div>
  );
}

/** Cancelar o chope: o PIN de um gerente (SupervisorDialog) e o ticket de cancelado no bar. */
export function CancelCrop() {
  const chopp = product("chopp");
  return (
    <div className="flex flex-col items-center gap-5">
      <DialogCard
        title="Cancelar 1 Chopp"
        className="max-w-sm"
        description={
          <p className="flex flex-col gap-1 text-sm text-muted-foreground">
            <span className="text-foreground">Desistência do cliente · {formatBrl(chopp.price)}</span>
            <span>Gerente ou dono</span>
          </p>
        }
      >
        <div className="flex flex-col gap-6">
          <FieldGroup className="grid grid-cols-2 gap-4">
            <Field>
              <FieldLabel>Código</FieldLabel>
              <Input value="2" readOnly tabIndex={-1} className="h-12 text-center text-xl tabular-nums" />
            </Field>
            <Field>
              <FieldLabel>PIN</FieldLabel>
              <Input value="••••" readOnly tabIndex={-1} className="h-12 border-ring text-center text-xl tracking-widest ring-3 ring-ring/50" />
            </Field>
          </FieldGroup>
          <Keypad />
          <Button type="button" size="lg" variant="destructive" className="h-12 w-full" tabIndex={-1}>
            Cancelar item
          </Button>
        </div>
      </DialogCard>
      <Receipt
        lines={productionLines({ sector: "Bar", items: [barItems[0]!], when: ticketBatch.cancelledAt, cancelled: true, reason: "Desistência do cliente", ref: ticketBatch.cancelRef })}
        columns={COLUMNS.production}
      />
    </div>
  );
}

/* ---------- Caixa e pagamentos: a mesa 9 ---------- */

function TotalsStat({ label, cents, strong, className }: { label: string; cents: number; strong?: boolean; className?: string }) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1", className)}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={cn("tracking-tight tabular-nums", strong ? "text-2xl font-semibold" : "text-lg")}>{formatBrl(cents)}</span>
    </div>
  );
}

/** O cabeçalho e os valores da tela de receber (ScreenHeader e ReceivingTotals). */
function ReceivingTop({ paid, change }: { paid: number; change: number }) {
  const hasChange = change > 0;
  return (
    <>
      <header className="flex items-center gap-2 border-b px-4 py-3">
        <Button type="button" variant="ghost" size="icon" tabIndex={-1}>
          <ArrowLeftIcon />
        </Button>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg font-medium">Receber · Mesa {table9.number}</h2>
          <p className="truncate text-xs text-muted-foreground tabular-nums">
            Conta {table9.billNumber} · {table9.people} pessoas
          </p>
        </div>
      </header>
      <section className="mx-4 mt-4 grid grid-cols-2 gap-x-4 gap-y-2 rounded-xl bg-muted/50 p-4">
        <TotalsStat label="Total" cents={table9.totalCents} />
        <TotalsStat label="Pago" cents={paid} />
        <TotalsStat
          label="Falta"
          cents={table9.totalCents - paid}
          strong={!hasChange}
          className={hasChange ? undefined : "col-span-2 flex-row items-center justify-between border-t pt-2"}
        />
        {hasChange ? <TotalsStat label="Troco" cents={change} strong /> : null}
      </section>
    </>
  );
}

/** Receber a mesa 9 dividida em três: a primeira parte no campo e as formas de pagamento. */
export function SplitCrop() {
  return (
    <Surface className="mx-auto max-w-lg">
      <ReceivingTop paid={0} change={0} />
      <div className="flex flex-col gap-4 p-4">
        <SplitField label="Parte 1 de 3" value={formatBrl(table9.parts[0]!).replace("R$ ", "")} parts={3} />
        <div className="grid grid-cols-2 gap-3 @min-[24rem]:grid-cols-3">
          {paymentMethods.map((method) => (
            <span key={method} className="flex min-h-16 items-center justify-center rounded-xl border bg-muted px-2 text-center text-sm font-medium @min-[24rem]:text-base">
              {method}
            </span>
          ))}
        </div>
      </div>
    </Surface>
  );
}

/** A conta quitada em três formas: o troco do dinheiro e, embaixo, o botão que finaliza com a NFC-e. */
export function PaymentsCrop() {
  const credit = { method: "Cartão de crédito", detail: `aut. 482913 · ${OPERATOR.name} · 13:43`, cents: table9.parts[2]! };
  const payments = [...table9.payments, credit];
  return (
    <Surface className="mx-auto max-w-lg">
      <ReceivingTop paid={table9.totalCents} change={table9.changeCents} />
      <section className="flex flex-col gap-2 p-4">
        <h3 className="text-sm font-medium">Pagamentos</h3>
        <div className="flex flex-col divide-y rounded-xl border">
          {payments.map((payment) => (
            <div key={payment.method} className="flex items-center gap-3 py-2.5 pr-1.5 pl-4">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{payment.method}</p>
                <p className="text-xs wrap-anywhere text-muted-foreground">{payment.detail}</p>
              </div>
              <span className="shrink-0 font-medium tabular-nums">{formatBrl(payment.cents)}</span>
              <Button type="button" variant="ghost" size="icon" tabIndex={-1}>
                <XIcon />
              </Button>
            </div>
          ))}
        </div>
      </section>
      <footer className="grid grid-cols-1 gap-3 border-t p-4">
        <Button type="button" size="lg" className="h-14 text-base" tabIndex={-1}>
          <ReceiptTextIcon data-icon="inline-start" />
          NFC-e
        </Button>
      </footer>
    </Surface>
  );
}

/** Fechar o caixa (cash-session.tsx): o dinheiro contado primeiro e, só depois, o esperado e a diferença. */
export function ShiftCloseCrop() {
  const methods = cashMethods.filter((method) => method.label !== "Dinheiro");
  return (
    <div className="flex flex-col gap-4">
      <DialogCard title="Fechar caixa" className="mx-auto max-w-md">
        <div className="grid gap-1 py-2 text-center">
          <p className="text-sm text-muted-foreground">Dinheiro contado</p>
          <p className="text-3xl font-semibold tabular-nums">{formatBrl(cashExpectedCents)}</p>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" className="h-11" tabIndex={-1}>
            Corrigir
          </Button>
          <Button type="button" className="h-11" tabIndex={-1}>
            Conferir
          </Button>
        </DialogFooter>
      </DialogCard>
      <DialogCard title="Fechar caixa" className="mx-auto max-w-md">
        <div className="grid gap-4">
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
            <dt className="text-muted-foreground">Esperado</dt>
            <dd className="text-right tabular-nums">{formatBrl(cashExpectedCents)}</dd>
            <dt className="text-muted-foreground">Contado</dt>
            <dd className="text-right tabular-nums">{formatBrl(cashExpectedCents)}</dd>
            <dt className="font-medium">Diferença</dt>
            <dd className="text-right font-medium tabular-nums">{formatBrl(0)}</dd>
            <dt className="text-muted-foreground">Conferido por</dt>
            <dd className="text-right">
              {OPERATOR.name} · <span className="tabular-nums">15:32</span>
            </dd>
          </dl>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t pt-4 text-sm">
            {methods.map((method) => (
              <div key={method.label} className="contents">
                <dt className="text-muted-foreground">{method.label}</dt>
                <dd className="text-right tabular-nums">{formatBrl(method.cents)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <DialogFooter>
          <Button type="button" className="h-11" tabIndex={-1}>
            Fechar caixa
          </Button>
        </DialogFooter>
      </DialogCard>
    </div>
  );
}

/* ---------- Gestão e relatórios ---------- */

/** O alto do Dashboard em "Hoje": o faturamento e os números do dia, comparados ao dia anterior. */
export function DayPanelCrop() {
  const { current, previous } = today;
  return (
    <Surface className="flex flex-col gap-6 p-5">
      <Choice options={["Hoje", "Este mês", "Últimos 30 dias", "Personalizar"]} value="Hoje" />
      <Highlight
        title="Faturamento"
        cents={current.revenueCents}
        previous={previous.revenueCents}
        icon="/vitrine/faturamento.webp"
        className="@max-[22rem]:gap-2 @max-[22rem]:[&>img]:size-14 @max-[22rem]:[&_.text-5xl]:text-3xl @max-[22rem]:[&_.text-3xl:first-child]:text-xl"
      />
      <section className="grid grid-cols-2 gap-x-4 gap-y-6 rounded-xl border bg-card p-4 @max-[22rem]:gap-x-2 @max-[22rem]:p-3">
        <Stat icon={ReceiptTextIcon} title="Vendas" value={current.bills.toLocaleString("pt-BR")} change={<Change current={current.bills} previous={previous.bills} />} />
        <Stat icon={UsersIcon} title="Pessoas atendidas" value={current.guests.toLocaleString("pt-BR")} change={<Change current={current.guests} previous={previous.guests} />} />
        <Stat icon={TicketPercentIcon} title="Descontos" value={formatBrl(current.discountsCents)} change={<Change current={current.discountsCents} previous={previous.discountsCents} inverse />} />
        <Stat icon={BanIcon} title="Cancelamentos" value={current.cancellations.toLocaleString("pt-BR")} change={<Change current={current.cancellations} previous={previous.cancellations} inverse />} />
      </section>
    </Surface>
  );
}

/** Os mais vendidos do dia no Dashboard e, no relatório do caixa, quanto cada operador recebeu em cada forma. */
export function ProductsOperatorsCrop() {
  return (
    <div className="flex flex-col gap-4">
      <Panel icon={UtensilsIcon} title="Mais vendidos">
        <ShareList
          ranked
          rows={today.topProducts.slice(0, 4).map((p) => ({
            key: p.name,
            label: p.name,
            detail: plural(p.quantity, "unidade", "unidades"),
            value: formatBrl(p.cents),
            share: percent(p.quantity, today.topProducts[0]!.quantity),
          }))}
        />
      </Panel>
      <Card title="Por operador" className="shadow-lg">
        <ul className="divide-y">
          {cashOperators.map((operator) => {
            const forms = operatorMethods[operator.name] ?? [];
            const detail = operator.name === OPERATOR.name ? `${operator.role} · Sangrias ${formatBrl(cashDrawer.withdrawalsCents)}` : operator.role;
            return (
              <li key={operator.name} className="grid gap-1.5 py-2.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm">{operator.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{detail}</p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold tabular-nums">{formatBrl(operator.cents)}</span>
                </div>
                <dl className="grid gap-0.5 text-xs text-muted-foreground">
                  {forms.map((form) => (
                    <div key={form.label} className="flex justify-between gap-3">
                      <dt className="truncate">{form.label}</dt>
                      <dd className="tabular-nums">{formatBrl(form.cents)}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}

/** As exceções com nome: a venda estornada na gaveta e a sangria no relatório do caixa, cada uma com quem autorizou. */
export function ExceptionsCrop() {
  return (
    <div className="flex flex-col gap-4">
      <SaleSheet
        number={reversedSale.number}
        status="Estornada"
        description={`${reversedSale.place} · ${reversedSale.time}`}
        footer={<SaleCouponsAction />}
        className="mx-auto w-full max-w-md rounded-xl ring-1 ring-foreground/10"
      >
        <ReversedSaleDetail />
      </SaleSheet>
      <Card title="Sangrias e suprimentos" className="mx-auto w-full max-w-md shadow-lg">
        <ul className="divide-y">
          <Row label="Sangria · Depósito no cofre" detail={`14:20 · ${OPERATOR.name} · autorizada por Ana Souza`} value={`− ${formatBrl(cashDrawer.withdrawalsCents)}`} />
        </ul>
      </Card>
    </div>
  );
}
