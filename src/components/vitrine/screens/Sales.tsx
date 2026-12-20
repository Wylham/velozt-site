"use client";

import type { ReactNode } from "react";
import { PrinterIcon, ReceiptTextIcon, RefreshCwIcon, SquarePenIcon, Undo2Icon, XIcon } from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/vitrine/ui/badge";
import { Button } from "@/components/vitrine/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/vitrine/ui/table";
import { OPERATOR, TERMINAL, daySales, receiving, receivingDiscount, receivingServiceCents, receivingTotalCents, reversedSale, table4, table4ItemsCents } from "../lib/data";
import { formatBrl } from "../lib/format";
import { PdvShell } from "../parts";

/*
 * Cópia da tela Vendas do PDV (veloztPdv, components/pdv/sales-screen.tsx): as vendas do dia e, na gaveta, a venda
 * com o tipo de documento, os itens, os valores e os pagamentos. A gaveta também dá acesso aos cupons da venda.
 * O cupom da venda finalizada pelo botão NFC-e indica emissão pendente até a integração fiscal.
 */

/** Uma linha de valor da gaveta (Line): o rótulo à esquerda e o valor à direita. */
function Line({ label, value, strong, muted }: { label: ReactNode; value: ReactNode; strong?: boolean; muted?: boolean }) {
  return (
    <div className={cn("flex justify-between gap-3", muted && "text-muted-foreground")}>
      <dt className="min-w-0">{label}</dt>
      <dd className={cn("shrink-0 tabular-nums", strong && "font-semibold")}>{value}</dd>
    </div>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-2">
      <h3 className="text-sm font-medium">{title}</h3>
      <dl className="grid gap-1.5 text-sm">{children}</dl>
    </section>
  );
}

function ItemLabel({ quantity, name, details }: { quantity: number; name: string; details?: string }) {
  return (
    <>
      <span className="tabular-nums">{quantity}×</span> {name}
      {details ? <span className="block text-xs text-muted-foreground">{details}</span> : null}
    </>
  );
}

/**
 * A gaveta da venda (SaleSheet), parada no lugar: o SheetContent do shadcn, à direita, com o cabeçalho, o conteúdo
 * que rola e o rodapé com as ações. `className` decide a posição (na tela inteira) ou o tamanho (no recorte).
 */
export function SaleSheet({
  number,
  status,
  description,
  footer,
  className,
  children,
}: {
  number: number;
  status: "Finalizada" | "Estornada";
  description: string;
  footer?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col bg-popover text-sm text-popover-foreground shadow-lg", className)}>
      <div className="relative flex flex-col gap-0.5 border-b p-4 pr-12">
        <h2 className="flex items-center gap-2 font-heading text-base font-medium text-foreground">
          Venda {number}
          <Badge variant="outline" className="font-normal text-muted-foreground">
            {status}
          </Badge>
        </h2>
        <p className="text-sm text-muted-foreground">{description}</p>
        <Button variant="ghost" size="icon-sm" className="absolute top-3 right-3" tabIndex={-1}>
          <XIcon />
        </Button>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden p-4">{children}</div>
      {footer ? <div className="mt-auto flex flex-col gap-2 border-t p-4">{footer}</div> : null}
    </div>
  );
}

/** A venda da mesa 4 com NFC-e: a mesma conta recebida na tela de pagamento. */
function NfceSaleDetail() {
  return (
    <div className="grid gap-3 [&_dl]:gap-0.5 [&_dl]:leading-[18px] [&_section]:gap-1">
      <Block title="Venda">
        <Line label="Documento" value="NFC-e" muted />
        <Line label="Conta" value={receiving.billNumber} muted />
        <Line label="Operador" value={OPERATOR.name} muted />
        <Line label="Terminal" value={TERMINAL} muted />
      </Block>
      <Block title="Itens">
        {table4.items.map((item, i) => (
          <Line key={i} label={<ItemLabel {...item} />} value={formatBrl(item.totalCents)} />
        ))}
      </Block>
      <Block title="Valores">
        <Line label="Itens" value={formatBrl(table4ItemsCents)} muted />
        <Line label="Desconto" value={`− ${formatBrl(receivingDiscount.cents)}`} muted />
        <Line label="Taxa de serviço" value={formatBrl(receivingServiceCents)} muted />
        <Line label="Total" value={formatBrl(receivingTotalCents)} strong />
      </Block>
      <Block title="Pagamentos">
        {receiving.payments.map((payment) => (
          <Line key={payment.method} label={payment.method} value={formatBrl(payment.cents)} muted />
        ))}
        <Line label="Troco" value={formatBrl(receiving.changeCents)} muted />
      </Block>
    </div>
  );
}

export function SaleCouponsAction() {
  return (
    <Button type="button" variant="outline" className="h-10" tabIndex={-1}>
      <ReceiptTextIcon data-icon="inline-start" />
      Cupons
    </Button>
  );
}

/** As ações que aparecem no rodapé da venda finalizada. */
function NfceSaleActions() {
  return (
    <>
      <SaleCouponsAction />
      <div className="grid grid-cols-[auto_1fr] gap-2">
        <Button type="button" variant="outline" className="h-10" tabIndex={-1}>
          <PrinterIcon data-icon="inline-start" />
          Reimprimir
        </Button>
        <Button type="button" variant="destructive" className="h-10" tabIndex={-1}>
          <Undo2Icon data-icon="inline-start" />
          Estornar e cancelar NFC-e
        </Button>
      </div>
    </>
  );
}

/** A venda estornada: os itens, o total e o estorno, com quem fez, quem autorizou e o motivo. */
export function ReversedSaleDetail() {
  const { reversal } = reversedSale;
  return (
    <div className="grid gap-6">
      <Block title="Venda">
        <Line label="Documento" value="NFC-e" muted />
        <Line label="Conta" value={reversedSale.tabNumber} muted />
        <Line label="Operador" value={OPERATOR.name} muted />
        <Line label="Terminal" value={TERMINAL} muted />
      </Block>
      <Block title="Itens">
        {reversedSale.items.map((item) => (
          <Line key={item.name} label={<ItemLabel {...item} />} value={formatBrl(item.totalCents)} />
        ))}
      </Block>
      <Block title="Valores">
        <Line label="Itens" value={formatBrl(reversedSale.itemsCents)} muted />
        <Line label="Total" value={formatBrl(reversedSale.itemsCents)} strong />
      </Block>
      <Block title="Pagamentos">
        <Line label="Dinheiro" value={formatBrl(reversedSale.itemsCents)} muted />
      </Block>
      <Block title="Estorno">
        <Line label="Horário" value={reversal.time} muted />
        <Line label="Operador" value={reversal.by} muted />
        <Line label="Autorizado por" value={reversal.authorizedBy} muted />
        <Line label="Dinheiro devolvido" value={formatBrl(reversal.cashCents)} muted />
        <div className="grid gap-0.5 text-muted-foreground">
          <dt>Motivo</dt>
          <dd className="text-foreground">{reversal.reason}</dd>
        </div>
      </Block>
    </div>
  );
}

/** A tela Vendas do PDV com a venda da mesa 4 aberta na gaveta. */
export function VendasScreen() {
  return (
    <div className="relative h-full">
      <PdvShell screen="sales" rail>
        <div className="min-h-0 flex-1 overflow-hidden">
          <div className="grid gap-4 p-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="h-8 rounded-lg bg-card px-3 font-normal">
                Dia 19/12/2026
              </Badge>
              <Button type="button" variant="outline" className="ml-auto bg-card" tabIndex={-1}>
                <RefreshCwIcon data-icon="inline-start" />
                Atualizar
              </Button>
            </div>
            <div className="overflow-hidden rounded-lg border">
              <Table>
                <TableHeader className="bg-muted/40">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-14 text-center" />
                    <TableHead className="px-3">Venda</TableHead>
                    <TableHead className="px-3">Hora</TableHead>
                    <TableHead className="px-3">Mesa</TableHead>
                    <TableHead className="px-3">Operador</TableHead>
                    <TableHead className="px-3">Pagamento</TableHead>
                    <TableHead className="px-3">Situação</TableHead>
                    <TableHead className="px-3 text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {daySales.map((sale) => {
                    const reversed = sale.status === "Estornada";
                    return (
                      <TableRow key={sale.number} className={cn(reversed && "text-muted-foreground")}>
                        <TableCell className="py-1 text-center">
                          <Button type="button" variant="ghost" size="icon" tabIndex={-1}>
                            <SquarePenIcon />
                          </Button>
                        </TableCell>
                        <TableCell className="px-3 font-medium tabular-nums">{sale.number}</TableCell>
                        <TableCell className="px-3 tabular-nums">{sale.time}</TableCell>
                        <TableCell className="px-3">{sale.place}</TableCell>
                        <TableCell className="max-w-40 truncate px-3">{sale.by}</TableCell>
                        <TableCell className="max-w-48 truncate px-3">{sale.forms}</TableCell>
                        <TableCell className="px-3">{sale.status}</TableCell>
                        <TableCell className={cn("px-3 text-right font-semibold tabular-nums", reversed && "font-normal line-through")}>{formatBrl(sale.cents)}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </PdvShell>
      <div className="absolute inset-0 z-40 bg-black/10" />
      <SaleSheet
        number={daySales[0]!.number}
        status="Finalizada"
        description={`Mesa ${table4.number} · ${daySales[0]!.time}`}
        footer={<NfceSaleActions />}
        className="absolute inset-y-0 right-0 z-50 w-full max-w-md border-l"
      >
        <NfceSaleDetail />
      </SaleSheet>
    </div>
  );
}
