"use client";

import type { ComponentType, ReactNode } from "react";
import {
  BadgePercentIcon,
  BanIcon,
  BoxesIcon,
  CalendarIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  CopyIcon,
  EyeIcon,
  FileTextIcon,
  Layers2Icon,
  LayersIcon,
  MessageSquareTextIcon,
  PackageIcon,
  PencilIcon,
  PlusIcon,
  PrinterIcon,
  ReceiptTextIcon,
  RulerIcon,
  SearchIcon,
  ShoppingCartIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/vitrine/ui/badge";
import { Button } from "@/components/vitrine/ui/button";
import { Field, FieldLabel } from "@/components/vitrine/ui/field";
import { Input } from "@/components/vitrine/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/vitrine/ui/table";
import { invoices, productGroups, type InvoiceStatus } from "../lib/data";
import { formatBrl } from "../lib/format";
import { BackofficeShell, type BackofficeSection } from "../parts";

/*
 * Telas da retaguarda: o cadastro de produtos (veloztPdv, components/menu/products-table.tsx sobre a
 * components/data-table/data-table.tsx) e a prévia das notas fiscais, desenhada no mesmo padrão das listas do
 * sistema (o relatório de caixa), porque a NFC-e ainda não tem tela.
 */

type Column = { header: string; align?: "left" | "center" | "right"; width?: string };
const ALIGN = { left: "text-left", center: "text-center", right: "text-right" } as const;

function Toolbar({ placeholder, action }: { placeholder: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative w-72">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder={placeholder} className="pl-8 text-sm" readOnly tabIndex={-1} />
      </div>
      {action}
    </div>
  );
}

function TableFrame({ columns, children }: { columns: Column[]; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-lg border">
      <Table className="table-fixed">
        <colgroup>
          {columns.map((column) => (
            <col key={column.header} style={column.width ? { width: column.width } : undefined} />
          ))}
        </colgroup>
        <TableHeader className="bg-muted/40">
          <TableRow className="hover:bg-transparent">
            {columns.map((column) => (
              <TableHead key={column.header} className={cn("px-3", ALIGN[column.align ?? "left"])}>
                {column.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>{children}</TableBody>
      </Table>
    </div>
  );
}

function GroupRow({ span, level, title, label, count }: { span: number; level: number; title: string; label: string; count: number }) {
  return (
    <TableRow className="bg-muted/60 hover:bg-muted/60">
      <TableCell colSpan={span} className="py-1.5">
        <span className="flex items-center gap-1.5 text-left font-semibold" style={{ paddingLeft: `${level * 1.25}rem` }}>
          <ChevronDownIcon className="size-4" />
          {title}: {label}
          <span className="font-normal text-muted-foreground">({count})</span>
        </span>
      </TableCell>
    </TableRow>
  );
}

function Actions({ icons }: { icons: { icon: ComponentType<{ className?: string }>; destructive?: boolean; hidden?: boolean }[] }) {
  return (
    <TableCell className="py-1">
      <div className="flex items-center justify-center gap-0.5">
        {icons.map(({ icon: Icon, destructive, hidden }, i) => (
          <Button key={i} variant="ghost" size="icon-sm" className={cn(destructive && "text-destructive", hidden && "invisible")} tabIndex={-1}>
            <Icon />
          </Button>
        ))}
      </div>
    </TableCell>
  );
}

function Pagination({ count }: { count: number }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-muted-foreground">
      <span className="tabular-nums">{count} registros</span>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <div className="flex items-center gap-2">
          <span>Linhas por página</span>
          <Button variant="outline" size="sm" className="w-20 justify-between font-normal text-foreground" tabIndex={-1}>
            25
            <ChevronDownIcon className="text-muted-foreground" />
          </Button>
        </div>
        <span className="tabular-nums">Página 1 de 1</span>
        <nav className="flex items-center gap-1">
          {[ChevronsLeftIcon, ChevronLeftIcon, ChevronRightIcon, ChevronsRightIcon].map((Icon, i) => (
            <Button key={i} variant="outline" size="icon-sm" disabled tabIndex={-1}>
              <Icon />
            </Button>
          ))}
        </nav>
      </div>
    </div>
  );
}

/* ---------- Produtos ---------- */

const productsSection: BackofficeSection = {
  title: "Cadastros",
  group: { title: "Venda e Compra", icon: ShoppingCartIcon },
  children: [
    { title: "Produtos", icon: PackageIcon, active: true },
    { title: "Grupos", icon: LayersIcon },
    { title: "Subgrupos", icon: Layers2Icon },
    { title: "Unidades", icon: RulerIcon, soon: true },
    { title: "Combos", icon: BoxesIcon, soon: true },
    { title: "Promoções", icon: BadgePercentIcon, soon: true },
    { title: "Observações", icon: MessageSquareTextIcon },
    { title: "Motivo de cancelamento", icon: BanIcon, soon: true },
    { title: "Classificação Fiscal", icon: ReceiptTextIcon, soon: true },
  ],
};

const productColumns: Column[] = [
  { header: "Ações", align: "center", width: "7.5rem" },
  { header: "Código", align: "center", width: "6rem" },
  { header: "Nome" },
  { header: "Preço", align: "right", width: "11rem" },
  { header: "Unidade", align: "center", width: "6rem" },
  { header: "Ordem", align: "center", width: "5.5rem" },
  { header: "Local de impressão", align: "center", width: "10rem" },
];

export function CardapioScreen() {
  const count = productGroups.reduce((sum, g) => sum + g.subgroups.reduce((s, sub) => s + sub.rows.length, 0), 0);
  return (
    <BackofficeShell active="" section={productsSection} page="Produtos">
      <h1 className="text-xl font-medium">Produtos</h1>
      <div className="flex flex-col gap-3">
        <Toolbar
          placeholder="Buscar por código, nome ou subgrupo"
          action={
            <Button className="ml-auto" tabIndex={-1}>
              <PlusIcon data-icon="inline-start" />
              Novo
            </Button>
          }
        />
        <TableFrame columns={productColumns}>
          {productGroups.map((group) => (
            <GroupRows key={group.group} group={group} />
          ))}
        </TableFrame>
        <Pagination count={count} />
      </div>
    </BackofficeShell>
  );
}

function GroupRows({ group }: { group: (typeof productGroups)[number] }) {
  const span = productColumns.length;
  const total = group.subgroups.reduce((s, sub) => s + sub.rows.length, 0);
  return (
    <>
      <GroupRow span={span} level={0} title="Grupo" label={group.group} count={total} />
      {group.subgroups.map((sub) => (
        <SubgroupRows key={sub.name} sub={sub} span={span} />
      ))}
    </>
  );
}

function SubgroupRows({ sub, span }: { sub: (typeof productGroups)[number]["subgroups"][number]; span: number }) {
  return (
    <>
      <GroupRow span={span} level={1} title="Subgrupo" label={sub.name} count={sub.rows.length} />
      {sub.rows.map((row) => (
        <TableRow key={row.code}>
          <Actions icons={[{ icon: PencilIcon }, { icon: Trash2Icon, destructive: true }, { icon: CopyIcon }]} />
          <TableCell className="px-3 text-center">{row.code}</TableCell>
          <TableCell className="truncate px-3">
            <span className="flex items-center gap-1.5 truncate">
              {row.name}
              {row.soldOut ? <Badge variant="destructive">Esgotado</Badge> : null}
            </span>
          </TableCell>
          <TableCell className="px-3 text-right">{row.price}</TableCell>
          <TableCell className="px-3 text-center">{row.unit}</TableCell>
          <TableCell className="px-3 text-center">{row.position}</TableCell>
          <TableCell className="px-3 text-center">{row.sector}</TableCell>
        </TableRow>
      ))}
    </>
  );
}

/* ---------- Notas fiscais ---------- */

const fiscalSection: BackofficeSection = {
  title: "Emissores fiscais",
  children: [
    { title: "NFC-e", icon: ReceiptTextIcon, active: true },
    { title: "NF-e", icon: FileTextIcon, soon: true },
  ],
};

const invoiceColumns: Column[] = [
  { header: "Ações", align: "center", width: "7.5rem" },
  { header: "Número", width: "7rem" },
  { header: "Venda", width: "6.5rem" },
  { header: "Mesa" },
  { header: "Emissão", width: "7rem" },
  { header: "Situação", align: "center", width: "10rem" },
  { header: "Total", align: "right", width: "9rem" },
];

function StatusBadge({ status }: { status: InvoiceStatus }) {
  if (status === "Rejeitada") return <Badge variant="destructive">{status}</Badge>;
  if (status === "Cancelada") return <Badge variant="secondary">{status}</Badge>;
  return (
    <Badge variant="outline" className="font-normal">
      {status}
    </Badge>
  );
}

export function FiscalScreen() {
  return (
    <BackofficeShell active="" section={fiscalSection} page="NFC-e">
      <h1 className="text-xl font-medium">NFC-e</h1>
      <div className="flex flex-wrap items-end gap-3">
        {[
          ["De", "19/12/2026"],
          ["Até", "19/12/2026"],
        ].map(([label, value]) => (
          <Field key={label} className="w-40">
            <FieldLabel>{label}</FieldLabel>
            <div className="relative">
              <Input value={value} readOnly tabIndex={-1} className="pr-8 text-sm" />
              <CalendarIcon className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </Field>
        ))}
        <div className="ml-auto flex rounded-lg bg-muted p-[3px]">
          {["Todas", "Autorizadas", "Pendentes"].map((label, i) => (
            <span key={label} className={cn("rounded-md px-2.5 py-1 text-sm", i === 0 ? "bg-background font-medium shadow-sm" : "text-muted-foreground")}>
              {label}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <Toolbar placeholder="Buscar por número, venda ou mesa" />
        <TableFrame columns={invoiceColumns}>
          {invoices.map((invoice) => (
            <TableRow key={invoice.number} className={cn(invoice.status === "Cancelada" && "text-muted-foreground")}>
              <Actions icons={[{ icon: EyeIcon }, { icon: PrinterIcon }, { icon: XIcon, destructive: true, hidden: invoice.status !== "Autorizada" }]} />
              <TableCell className="px-3 tabular-nums">{invoice.number}</TableCell>
              <TableCell className="px-3 tabular-nums">{invoice.sale}</TableCell>
              <TableCell className="px-3">{invoice.table}</TableCell>
              <TableCell className="px-3 tabular-nums">{invoice.time}</TableCell>
              <TableCell className="px-3 text-center">
                <StatusBadge status={invoice.status} />
              </TableCell>
              <TableCell className={cn("px-3 text-right tabular-nums", invoice.status === "Cancelada" && "line-through")}>{formatBrl(invoice.cents)}</TableCell>
            </TableRow>
          ))}
        </TableFrame>
        <Pagination count={invoices.length} />
      </div>
    </BackofficeShell>
  );
}
