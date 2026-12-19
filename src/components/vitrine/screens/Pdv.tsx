"use client";

import type { ReactNode } from "react";
import {
  ArrowLeftIcon,
  ArrowRightLeftIcon,
  ChevronLeftIcon,
  HistoryIcon,
  PencilIcon,
  PlusIcon,
  ReceiptTextIcon,

  SearchIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/vitrine/ui/badge";
import { Button } from "@/components/vitrine/ui/button";
import { Input } from "@/components/vitrine/ui/input";
import {
  SERVICE_BASIS_POINTS,
  launchCategories,
  launchCategory,
  launchProducts,
  receiving,
  receivingPaidCents,
  receivingDiscount,
  receivingServiceCents,
  receivingTotalCents,
  salonTables,
  table4,
  table4Ordering,
  table4ItemsCents,
  table4TotalCents,
  type SalonTable,
  type TabItem,
} from "../lib/data";
import { formatBrl } from "../lib/format";
import { PdvBottomNav, PdvHeader, PdvShell, PreBillIcon, ProductionIcon, StaticDialog, TableIconSmall } from "../parts";

/*
 * Cópias das telas do PDV do sistema (veloztPdv, apps/web/src/components/pdv): o salão com as mesas abertas e a
 * conta da mesa (salon.tsx, tab-items.tsx), o lançamento (LaunchDialog e ItemBuilder) e o recebimento
 * (receiving.tsx, bill-panel.tsx). As variantes `pdv-touch:` e `pdv-phone:` do sistema estão resolvidas pela
 * prop `layout`: a vitrine não depende da largura da janela de quem visita o site.
 */

export type Layout = "computer" | "tablet" | "phone";
const touch = (layout: Layout) => layout !== "computer";

/* ---------- Salão ---------- */

const numberSize = (digits: number) => (digits <= 2 ? "text-4xl" : digits === 3 ? "text-3xl" : "text-2xl");

function TableTile({ table, selected, layout }: { table: SalonTable; selected: boolean; layout: Layout }) {
  return (
    <span
      className={cn(
        "relative flex aspect-[3/2] min-h-24 min-w-0 flex-col items-start justify-between rounded-xl border p-4 text-left",
        layout === "phone" && "p-3",
        table.preBill ? "border-pre-bill-border bg-pre-bill text-pre-bill-foreground" : "border-transparent bg-muted",
        selected && "ring-2 ring-primary",
      )}
    >
      <span className="flex w-full items-center gap-1.5">
        <span className={cn("min-w-0 leading-none font-semibold tabular-nums", numberSize(String(table.number).length))}>{table.number}</span>
        {table.draftItems > 0 ? (
          <span className="ml-auto shrink-0 rounded-full bg-attention px-1.5 py-0.5 text-xs leading-none font-semibold text-attention-foreground tabular-nums">
            {table.draftItems}
          </span>
        ) : (
          <TableIconSmall />
        )}
      </span>
      <span className="flex w-full flex-wrap items-center justify-between gap-x-2 tabular-nums">
        <span className="text-base font-semibold">{formatBrl(table.totalCents)}</span>
        {table.movedFrom ? (
          <span className="flex items-center gap-1 text-xs opacity-75">
            <ArrowRightLeftIcon className="size-3" />
            {table.movedFrom}
          </span>
        ) : null}
      </span>
    </span>
  );
}

function SalonTables({ layout, selected = 4, tables = salonTables }: { layout: Layout; selected?: number; tables?: SalonTable[] }) {
  return (
    <section className={cn("flex min-h-0 min-w-0 flex-1 flex-col gap-3 overflow-hidden p-4", layout === "phone" && "p-3")}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-medium">
          Mesas abertas<span className="ml-2 text-muted-foreground tabular-nums">{tables.length}</span>
        </h2>
        <Button type="button" size="lg" variant="outline" className="h-12 gap-2 px-6 text-base" tabIndex={-1}>
          <PlusIcon />
          Abrir mesa
        </Button>
      </div>
      <div
        className={cn(
          "grid gap-4",
          layout === "computer" ? "grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))]" : "grid-cols-[repeat(auto-fill,minmax(10rem,1fr))]",
        )}
      >
        {tables.map((table) => (
          <TableTile key={table.number} table={table} selected={table.number === selected} layout={layout} />
        ))}
      </div>
    </section>
  );
}

/* ---------- A conta da mesa ---------- */

function TabHeader({ layout }: { layout: Layout }) {
  return (
    <header className="shrink-0 space-y-2 border-b px-3 py-2.5">
      <div className="flex items-center gap-3">
        <Button type="button" variant="ghost" size="icon" className={cn("-ml-2 size-10", touch(layout) && "size-11")} tabIndex={-1}>
          <ChevronLeftIcon className="size-6" />
        </Button>
        <dl
          className={cn(
            "grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto_auto_auto] gap-x-4 text-sm font-medium tabular-nums @max-[22rem]:grid-cols-2 @max-[22rem]:gap-y-2 [&_dt]:text-xs [&_dt]:font-normal [&_dt]:text-muted-foreground",
            layout === "phone" && "gap-x-2",
          )}
        >
          <div>
            <dt>Responsável</dt>
            <dd className="truncate">{table4.responsible}</dd>
          </div>
          <div>
            <dt>Pessoas</dt>
            <dd>{table4.people}</dd>
          </div>
          <div>
            <dt>Abertura</dt>
            <dd>{table4.openedAt}</dd>
          </div>
          <div>
            <dt>Tempo</dt>
            <dd>{table4.elapsed}</dd>
          </div>
        </dl>
      </div>
    </header>
  );
}

/** Uma linha da conta (ItemList de tab-items.tsx): o transferido diz de onde veio; o cancelado fica riscado. */
export function ItemRow({ item, layout }: { item: TabItem; layout: Layout }) {
  const struck = item.cancelled && "text-muted-foreground line-through decoration-destructive";
  return (
    <li className="flex items-start gap-1 pr-1">
      <div className="flex min-w-0 flex-1 items-start gap-3 px-3 py-2.5 text-sm @max-[22rem]:gap-1.5 @max-[22rem]:px-2">
        <span className={cn("w-6 shrink-0 font-semibold tabular-nums @max-[22rem]:w-auto", struck)}>{item.quantity}</span>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className={cn("line-clamp-2 font-medium break-words @max-[22rem]:line-clamp-none", struck, item.cancelled && "decoration-2")}>{item.name}</span>
          {item.details ? <span className="text-xs text-muted-foreground">{item.details}</span> : null}
          {item.note ? <span className="text-xs text-muted-foreground">{item.note}</span> : null}
          {item.from ? (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <ArrowRightLeftIcon className="size-3" />
              Veio da mesa {item.from}
            </span>
          ) : null}
          {item.cancelled ? (
            <Badge variant="destructive" className="w-fit">
              Cancelado
            </Badge>
          ) : null}
        </span>
        <span className={cn("shrink-0 tabular-nums", struck)}>{formatBrl(item.totalCents)}</span>
      </div>
      {item.cancelled ? null : (
        <span className={cn("flex shrink-0 gap-0.5 py-1.5", touch(layout) && "gap-2 py-0.5")}>
          <Button type="button" variant="ghost" size="icon" className={cn("@max-[22rem]:size-6", touch(layout) && "size-11")} tabIndex={-1}>
            <ArrowRightLeftIcon />
          </Button>
          <Button type="button" variant="ghost" size="icon" className={cn("@max-[22rem]:size-6", touch(layout) && "size-11")} tabIndex={-1}>
            {item.sent ? <XIcon className="text-destructive" /> : <Trash2Icon />}
          </Button>
        </span>
      )}
    </li>
  );
}

export function ItemList({ layout, items }: { layout: Layout; items: TabItem[] }) {
  const sent = items.filter((item) => item.sent);
  const drafts = items.filter((item) => !item.sent);
  return (
    <div className="flex flex-col gap-4">
      <section className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <h3 className="px-1 text-xs font-medium text-muted-foreground">Enviados</h3>
          <Button type="button" variant="ghost" size="sm" className={cn("gap-1.5 text-xs text-muted-foreground", touch(layout) && "h-10")} tabIndex={-1}>
            <HistoryIcon />
            Histórico
          </Button>
        </div>
        <ul className="flex flex-col divide-y rounded-lg border bg-muted/40">
          {sent.map((item, i) => (
            <ItemRow key={i} item={item} layout={layout} />
          ))}
        </ul>
      </section>
      {drafts.length > 0 ? (
        <section className="flex flex-col gap-1.5">
          <h3 className="px-1 text-xs font-medium text-muted-foreground">A enviar</h3>
          <ul className="flex flex-col divide-y rounded-lg border">
            {drafts.map((item, i) => (
              <ItemRow key={i} item={item} layout={layout} />
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

function FooterAction({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <Button type="button" variant="ghost" className="h-14 min-w-0 flex-1 flex-col gap-1 px-1 text-xs leading-tight font-normal whitespace-normal" tabIndex={-1}>
      {icon}
      {label}
    </Button>
  );
}

/** O painel da mesa (TabPanel): identificação, itens, o total e as ações. */
export function TabPanel({ layout, items = table4.items }: { layout: Layout; items?: TabItem[] }) {
  const drafts = items.filter((item) => !item.sent).length;
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <TabHeader layout={layout} />
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden p-4">
        <ItemList layout={layout} items={items} />
      </div>
      <footer className={cn("flex shrink-0 flex-col gap-2 border-t p-3", layout === "phone" && "pb-3")}>
        <div className="flex items-center justify-between gap-2 px-1 pb-1">
          <h2 className={cn("text-xl font-medium tracking-tight", layout === "phone" && "text-lg")}>Mesa {table4.number}</h2>
          <div className="max-w-[65%] text-right">
            <p className="text-xs text-muted-foreground">Total da mesa</p>
            <p className={cn("text-4xl leading-tight font-semibold tracking-tight tabular-nums", layout === "phone" && "text-3xl")}>{formatBrl(table4TotalCents)}</p>
          </div>
        </div>
        <div className="grid grid-cols-[auto_1fr] gap-2">
          <Button type="button" size="lg" variant={drafts > 0 ? "outline" : "default"} className="h-12 px-5" tabIndex={-1}>
            <PlusIcon data-icon="inline-start" />
            Lançar
          </Button>
          <Button type="button" size="lg" variant={drafts > 0 ? "default" : "outline"} className="h-12 min-w-0" disabled={drafts === 0} tabIndex={-1}>
            <span className="truncate">Enviar pedido</span>
            {drafts > 0 ? <span className="relative shrink-0 rounded-full bg-primary-foreground/20 px-2 py-0.5 text-xs tabular-nums">{drafts}</span> : null}
            <ProductionIcon className="size-5" />
          </Button>
        </div>
        <div className="flex gap-1">
          <FooterAction icon={<PreBillIcon className="-my-1" />} label="Pré-conta" />
          <FooterAction icon={<PencilIcon />} label="Editar" />
          <FooterAction icon={<ArrowRightLeftIcon />} label="Trocar mesa" />
          <FooterAction icon={<XIcon className="text-destructive" />} label="Cancelar mesa" />
        </div>
      </footer>
    </div>
  );
}

/** O salão e, ao lado, a conta da mesa 4 (no computador e no tablet deitado). */
function SalonWithTab({ layout, items }: { layout: Layout; items?: TabItem[] }) {
  return (
    <div className="flex min-h-0 flex-1 flex-row">
      <SalonTables layout={layout} />
      <section className="flex min-h-0 max-w-md flex-1 flex-col border-l">
        <TabPanel layout={layout} items={items} />
      </section>
    </div>
  );
}

export function MesasScreen() {
  return (
    <PdvShell screen="tables" rail>
      <SalonWithTab layout="computer" />
    </PdvShell>
  );
}

export function NotebookScreen() {
  return (
    <PdvShell screen="tables">
      <SalonWithTab layout="computer" />
    </PdvShell>
  );
}

export function TabletScreen() {
  return (
    <PdvShell screen="tables" rail>
      <SalonWithTab layout="tablet" />
    </PdvShell>
  );
}

/** No celular, a mesa escolhida ocupa a tela e a barra de baixo leva às outras telas (PEND-152). */
export function TelefoneScreen() {
  return (
    <div className="flex h-full flex-col bg-background">
      <div className="flex h-12 shrink-0 items-end justify-between px-7 pb-1.5 text-sm font-semibold tabular-nums">
        <span>9:41</span>
        <span className="mb-0.5 flex items-center gap-1">
          <span className="flex items-end gap-[2px]">
            {[4, 6, 8, 10].map((h) => (
              <span key={h} className="w-[3px] rounded-[1px] bg-foreground" style={{ height: h }} />
            ))}
          </span>
          <span className="ml-1 h-[11px] w-[22px] rounded-[3px] border border-foreground/50 p-[1.5px]">
            <span className="block h-full w-4/5 rounded-[1.5px] bg-foreground" />
          </span>
        </span>
      </div>
      <PdvHeader title="Mesas" />
      <TabPanel layout="phone" />
      <PdvBottomNav screen="tables" />
    </div>
  );
}

/* ---------- Lançamento ---------- */

/**
 * O lançamento da mesa 4: a busca, os subgrupos e os produtos (LaunchDialog) e, ao lado, a conta com o pedido a
 * enviar. O diálogo fica sobre o salão, e não no centro da tela como no PDV, para a conta continuar à vista.
 */
export function PedidosScreen() {
  return (
    <PdvShell screen="tables" rail>
      <SalonWithTab layout="computer" items={table4Ordering} />
      <StaticDialog
        title="Mesa 4"
        description={<p className="min-h-5 text-sm text-muted-foreground tabular-nums">3 itens adicionados · {formatBrl(8_600)}</p>}
        className="left-[386px] flex w-[700px] max-w-[700px] flex-col gap-3"
      >
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="h-11 pl-9 text-sm" readOnly tabIndex={-1} />
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          {launchCategories.map((category) => (
            <Button key={category} type="button" variant={category === launchCategory ? "default" : "outline"} className="h-10 shrink-0" tabIndex={-1}>
              {category}
            </Button>
          ))}
        </div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(7rem,1fr))] gap-2">
          {launchProducts.map((product) => (
            <span
              key={product.id}
              className={cn("flex min-h-20 flex-col items-start justify-between gap-1 rounded-lg border bg-muted p-2.5 text-left text-sm", product.soldOut && "opacity-50")}
            >
              <span className="line-clamp-2 font-medium">{product.name}</span>
              <span className="text-xs tabular-nums">{product.soldOut ? "Esgotado" : formatBrl(product.priceCents)}</span>
            </span>
          ))}
        </div>
      </StaticDialog>
    </PdvShell>
  );
}

/* ---------- Recebimento ---------- */

function Stat({ label, cents, strong = false }: { label: string; cents: number; strong?: boolean }) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={cn("tracking-tight tabular-nums", strong ? "text-3xl font-semibold" : "text-xl")}>{formatBrl(cents)}</span>
    </div>
  );
}

function Row({ label, value, className }: { label: ReactNode; value: string; className?: string }) {
  return (
    <div className={cn("flex items-baseline justify-between gap-3", className)}>
      <span className="min-w-0">{label}</span>
      <span className="shrink-0 tabular-nums">{value}</span>
    </div>
  );
}

/** A tela de receber da mesa 4: a conta dividida em duas partes, a primeira já paga no PIX. */
export function PagamentosScreen() {
  const lines = table4.items;
  return (
    <PdvShell screen="tables" rail>
      <div className="flex min-h-0 flex-1 flex-row">
        <section className="flex min-h-0 flex-1 flex-col">
          <header className="flex items-center gap-2 border-b px-4 py-3">
            <Button type="button" variant="ghost" size="icon" tabIndex={-1}>
              <ArrowLeftIcon />
            </Button>
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-lg font-medium">Receber · Mesa {table4.number}</h2>
              <p className="truncate text-xs text-muted-foreground tabular-nums">
                Conta {receiving.billNumber} · {table4.people} pessoas
              </p>
            </div>
          </header>
          <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-hidden p-6">
            <section className="grid grid-cols-4 gap-x-4 gap-y-2 rounded-xl bg-muted/50 p-4">
              <Stat label="Total" cents={receivingTotalCents} />
              <Stat label="Pago" cents={receivingPaidCents} />
              <Stat label="Falta" cents={0} />
              <Stat label="Troco" cents={receiving.changeCents} strong />
            </section>
            <section className="flex flex-col gap-2">
              <h3 className="text-sm font-medium">Pagamentos</h3>
              <div className="flex flex-col divide-y rounded-xl border">
                {receiving.payments.map((payment) => (
                  <div key={payment.method} className="flex items-center gap-3 py-2.5 pr-1.5 pl-4">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{payment.method}</p>
                      <p className="text-xs text-muted-foreground">{payment.detail}</p>
                    </div>
                    <span className="shrink-0 font-medium tabular-nums">{formatBrl(payment.cents)}</span>
                    <Button type="button" variant="ghost" size="icon" tabIndex={-1}>
                      <XIcon />
                    </Button>
                  </div>
                ))}
              </div>
            </section>
          </div>
          <footer className="grid grid-cols-1 gap-3 border-t p-4">
            <Button type="button" size="lg" className="h-14 text-base" tabIndex={-1}>
              <ReceiptTextIcon data-icon="inline-start" />
              NFC-e
            </Button>
          </footer>
        </section>
        <aside className="flex min-h-0 w-96 flex-col border-l">
          <header className="flex items-center justify-between gap-2 border-b px-4 py-3">
            <h3 className="truncate text-lg font-medium">Itens</h3>
            <span className="text-sm text-muted-foreground tabular-nums">{lines.reduce((sum, line) => sum + line.quantity, 0)}</span>
          </header>
          <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden p-4">
            <ul className="flex flex-col divide-y">
              {lines.map((line, i) => (
                <li key={i} className="flex items-baseline gap-3 py-2 text-sm">
                  <span className="shrink-0 text-muted-foreground tabular-nums">{line.quantity}x</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate">{line.name}</span>
                    {line.details || line.note ? <span className="block truncate text-xs text-muted-foreground">{[line.details, line.note].filter(Boolean).join(" · ")}</span> : null}
                  </span>
                  <span className="shrink-0 tabular-nums">{formatBrl(line.totalCents)}</span>
                </li>
              ))}
            </ul>
            <section className="flex flex-col gap-1.5 rounded-lg bg-muted/50 p-3 text-sm">
              <p className="mb-1 text-xs text-muted-foreground">Pré-conta por Diego Lima às 12:58</p>
              <Row label="Subtotal" value={formatBrl(table4ItemsCents)} className="text-muted-foreground" />
              <Row
                label={
                  <span className="text-muted-foreground">
                    Desconto · <span className="text-foreground">{receivingDiscount.reason}</span>
                  </span>
                }
                value={`- ${formatBrl(receivingDiscount.cents)}`}
                className="text-muted-foreground"
              />
              <Row label={`Taxa de serviço ${SERVICE_BASIS_POINTS / 100}%`} value={formatBrl(receivingServiceCents)} className="text-muted-foreground" />
              <Row label="Total" value={formatBrl(receivingTotalCents)} className="text-base font-semibold" />
              <Row label="Pago" value={formatBrl(receivingPaidCents)} className="text-muted-foreground" />
              <Row label="Falta" value={formatBrl(0)} className="font-medium" />
              <Row label="Troco" value={formatBrl(receiving.changeCents)} className="text-base font-semibold" />
            </section>
          </div>
        </aside>
      </div>
    </PdvShell>
  );
}

