"use client";

import type { ReactNode } from "react";
import { RefreshCwIcon } from "lucide-react";
import { Bar, BarChart, Cell, LabelList, XAxis, YAxis } from "recharts";
import { cn } from "cn";
import { Badge } from "@/components/vitrine/ui/badge";
import { Button } from "@/components/vitrine/ui/button";
import { ChartContainer, type ChartConfig } from "@/components/vitrine/ui/chart";
import { Field, FieldLabel } from "@/components/vitrine/ui/field";
import { Input } from "@/components/vitrine/ui/input";
import { cashDays, cashDrawer, cashExpectedCents, cashMethods, cashOperators, OPERATOR, operatorMethods } from "../lib/data";
import { formatBrl } from "../lib/format";
import { PdvShell, StaticDialog } from "../parts";
import { Card, Row } from "./cash-parts";

/* Relatório do PDV (cash-report-screen.tsx). Controle de caixa mostra a conferência cega com o diálogo de fechamento. */

const salesChart = { cents: { label: "Vendas", color: "var(--primary)" } } satisfies ChartConfig;
const salesTotal = cashMethods.reduce((total, method) => total + method.cents, 0);
const wholeReais = (cents: number) => Math.floor(cents / 100).toLocaleString("pt-BR");
const signed = (cents: number, sign: "+" | "−") => `${cents === 0 ? "" : `${sign} `}${formatBrl(cents)}`;

function SalesChart() {
  const last = cashDays.length - 1;
  const top = Math.max(...cashDays.map((day) => day.cents));
  return (
    <ChartContainer config={salesChart} className="aspect-auto h-52 w-full">
      <BarChart data={cashDays} margin={{ top: 24, left: 0, right: 0, bottom: 0 }} barCategoryGap="8%">
        <defs>
          <linearGradient id="vitrine-sales-today" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--brand-from)" />
            <stop offset="55%" stopColor="var(--brand-via)" />
            <stop offset="100%" stopColor="var(--brand-to)" />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          interval={0}
          tick={({ x, y, payload, index }) => (
            <text x={Number(x)} y={Number(y)} dy={12} textAnchor="middle" fontSize={12} className={index === last ? "fill-foreground font-semibold" : "fill-muted-foreground"}>
              {String(payload.value)}
            </text>
          )}
        />
        <YAxis hide domain={[0, top]} />
        <Bar dataKey="cents" radius={[10, 10, 0, 0]} minPointSize={4} isAnimationActive={false}>
          <LabelList
            dataKey="cents"
            content={({ x, y, width, value, index }) => (
              <text x={Number(x) + Number(width) / 2} y={Number(y) - 8} textAnchor="middle" fontSize={12} className={index === last ? "fill-primary font-semibold" : "fill-muted-foreground"}>
                {wholeReais(Number(value))}
              </text>
            )}
          />
          {cashDays.map((day, i) => (
            <Cell key={day.label} fill={i === last ? "url(#vitrine-sales-today)" : "color-mix(in oklab, var(--primary) 14%, var(--card))"} />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}

function CashReport({ blind = false, children }: { blind?: boolean; children?: ReactNode }) {
  const visibleMethods = blind ? cashMethods.filter((method) => method.label !== "Dinheiro") : cashMethods;
  return (
    <PdvShell screen="report" rail>
      <div className="min-h-0 flex-1 overflow-hidden">
        <div className="grid gap-4 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="h-8 rounded-lg bg-card px-3 font-normal">
              Dia 19/12/2026
            </Badge>
            <Badge variant="outline" className="h-8 rounded-lg bg-card px-3 font-normal">
              Aberto desde {cashDrawer.openedAt}
            </Badge>
            <Button type="button" variant="outline" className="ml-auto bg-card" tabIndex={-1}>
              <RefreshCwIcon data-icon="inline-start" />
              Atualizar
            </Button>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <Card title="Vendas por período" aside="R$" className="col-span-2">
              <SalesChart />
            </Card>
            <Card title="Conferência" brand>
              <ul className="divide-y">
                {!blind ? <Row label="Esperado agora" value={formatBrl(cashExpectedCents)} /> : null}
                <Row label="Contado" value="—" muted />
              </ul>
            </Card>
            <Card title="Vendas por forma" aside={blind ? undefined : formatBrl(salesTotal)}>
              <ul className="divide-y">
                {visibleMethods.map((method) => (
                  <Row key={method.label} label={method.label} value={formatBrl(method.cents)} />
                ))}
              </ul>
            </Card>
            <div className="grid content-start gap-4">
              <Card title="Dinheiro do caixa" aside={blind ? undefined : `Esperado ${formatBrl(cashExpectedCents)}`}>
                <ul className="divide-y">
                  <Row label="Fundo de troco" detail={`${OPERATOR.name} · ${cashDrawer.openedAt}`} value={formatBrl(cashDrawer.floatCents)} />
                  {!blind ? <Row label="Vendas em dinheiro" value={signed(cashDrawer.cashSalesCents, "+")} /> : null}
                  <Row label="Suprimentos" detail="Nenhum lançamento" value={signed(cashDrawer.depositsCents, "+")} />
                  <Row label="Sangrias" detail="1 lançamento" value={signed(cashDrawer.withdrawalsCents, "−")} />
                  {!blind ? <Row label="Troco" value={signed(cashDrawer.changeCents, "−")} /> : null}
                </ul>
              </Card>
              <Card title="Sangrias e suprimentos">
                <ul className="divide-y">
                  <Row label="Sangria · Depósito no cofre" detail={`14:20 · ${OPERATOR.name} · autorizada por Ana Souza`} value={signed(cashDrawer.withdrawalsCents, "−")} />
                </ul>
              </Card>
            </div>
            <Card title="Por operador" aside={blind ? undefined : "Vendas"}>
              <ul className="divide-y">
                {cashOperators.map((operator) => (
                  <li key={operator.name} className="grid gap-1.5 py-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm">{operator.name}</p>
                        <p className="truncate text-xs text-muted-foreground">{operator.role}</p>
                      </div>
                      {!blind ? <span className="shrink-0 text-sm font-semibold tabular-nums">{formatBrl(operator.cents)}</span> : null}
                    </div>
                    {!blind ? (
                      <dl className="grid gap-0.5 text-xs text-muted-foreground">
                        {operatorMethods[operator.name]?.map((method) => (
                          <div key={method.label} className="flex justify-between gap-3">
                            <dt>{method.label}</dt>
                            <dd className="tabular-nums">{formatBrl(method.cents)}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>
      {children}
    </PdvShell>
  );
}

export function PdvReportScreen() {
  return <CashReport />;
}

export function CaixaScreen() {
  return (
    <CashReport blind>
      <StaticDialog title="Fechar caixa" className="max-w-md">
        <div className="grid gap-4">
          <Field>
            <FieldLabel>Dinheiro contado (R$)</FieldLabel>
            <Input value="285,50" readOnly tabIndex={-1} className="h-12 text-lg tabular-nums" />
          </Field>
        </div>
        <div className="-mx-4 -mb-4 flex flex-row justify-end gap-2 rounded-b-xl border-t bg-muted/50 p-4">
          <Button type="button" variant="outline" className="h-11" tabIndex={-1}>
            Voltar
          </Button>
          <Button type="button" className="h-11" tabIndex={-1}>
            Continuar
          </Button>
        </div>
      </StaticDialog>
    </CashReport>
  );
}
