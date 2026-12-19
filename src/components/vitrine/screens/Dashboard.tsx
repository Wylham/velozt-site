"use client";

import type { ComponentType, ReactNode } from "react";
import {
  ArrowDownRightIcon,
  ArrowUpRightIcon,
  BanIcon,
  ClockIcon,
  ReceiptTextIcon,
  TicketPercentIcon,
  TrendingUpIcon,
  UsersIcon,
  UtensilsIcon,
  WalletIcon,
} from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts";
import { cn } from "cn";
import { Button } from "@/components/vitrine/ui/button";
import { ChartContainer, type ChartConfig } from "@/components/vitrine/ui/chart";
import { dashboardSample } from "../lib/dashboard-sample";
import { formatBrl } from "../lib/format";
import { BackofficeShell } from "../parts";

/*
 * Cópia da tela Dashboard do sistema (veloztPdv, apps/web/src/app/(app)/dashboard/page.tsx) no leiaute do
 * computador, com a mesma amostra (lib/dashboard-sample.ts) no período "Este mês" de um dia fixo, para a tela
 * sair sempre igual. Sem as dicas dos gráficos, porque a vitrine não recebe o cursor.
 */

const TODAY = "2026-12-19";
const data = dashboardSample({ from: "2026-12-01", to: TODAY }, TODAY);
const { current, previous } = data;
const versus = "vs. período anterior";

const pad = (n: number) => String(n).padStart(2, "0");
const moneyParts = (cents: number) => [Math.floor(cents / 100).toLocaleString("pt-BR"), pad(cents % 100)] as const;
const axisReais = (cents: number) => {
  const reais = cents / 100;
  return reais >= 1000 ? `${(reais / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil` : reais.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
};
const plural = (count: number, one: string, many: string) => `${count.toLocaleString("pt-BR")} ${count === 1 ? one : many}`;
const percent = (part: number, whole: number) => (whole === 0 ? 0 : Math.round((part * 100) / whole));

const evolutionChart = { value: { label: "Valor", color: "var(--primary)" } } satisfies ChartConfig;
const hoursChart = { revenueCents: { label: "Faturamento", color: "var(--primary)" } } satisfies ChartConfig;
const axisTick = { fontSize: 12, fill: "var(--muted-foreground)" };

export function DashboardScreen() {
  return (
    <BackofficeShell active="Dashboard" page="Dashboard">
      <div className="flex w-full flex-col gap-6">
        <h1 className="text-xl font-medium">Dashboard</h1>

        <Choice options={["Hoje", "Este mês", "Últimos 30 dias", "Personalizar"]} value="Este mês" />

        <section className="grid grid-cols-2 gap-6">
          <Highlight title="Faturamento" cents={current.revenueCents} previous={previous.revenueCents} icon="/vitrine/faturamento.webp" />
          <Highlight title="Ticket médio" cents={current.averageTicketCents} previous={previous.averageTicketCents} icon="/vitrine/ticket-medio.webp" className="border-l pl-6" />
        </section>

        <section className="grid grid-cols-5 gap-x-4 gap-y-6 rounded-xl border bg-card p-4">
          <Stat icon={ReceiptTextIcon} title="Vendas" value={current.bills.toLocaleString("pt-BR")} change={<Change current={current.bills} previous={previous.bills} />} />
          <Stat icon={UsersIcon} title="Pessoas atendidas" value={current.guests.toLocaleString("pt-BR")} change={<Change current={current.guests} previous={previous.guests} />} />
          <Stat
            icon={UtensilsIcon}
            title="Mais vendido"
            value={data.topProducts[0]?.name ?? "—"}
            change={data.topProducts[0] ? <span className="text-xs text-muted-foreground tabular-nums">{plural(data.topProducts[0].quantity, "unidade", "unidades")}</span> : null}
          />
          <Stat icon={TicketPercentIcon} title="Descontos" value={formatBrl(current.discountsCents)} change={<Change current={current.discountsCents} previous={previous.discountsCents} inverse />} />
          <Stat icon={BanIcon} title="Cancelamentos" value={current.cancellations.toLocaleString("pt-BR")} change={<Change current={current.cancellations} previous={previous.cancellations} inverse />} />
        </section>

        <div className="grid grid-cols-2 gap-4">
          <Panel icon={TrendingUpIcon} title="Evolução" aside={<Choice options={["Faturamento", "Ticket médio"]} value="Faturamento" size="sm" />}>
            <EvolutionChart />
          </Panel>
          <Panel icon={ClockIcon} title="Vendas por horário" aside={<PeakHour />}>
            <HoursChart />
          </Panel>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Panel icon={WalletIcon} title="Formas de pagamento" aside={<span className="text-sm text-muted-foreground tabular-nums">{formatBrl(current.revenueCents)}</span>}>
            <ShareList
              rows={data.payments.map((p) => ({ key: p.label, label: p.label, value: formatBrl(p.cents), share: percent(p.cents, current.revenueCents), shareLabel: `${percent(p.cents, current.revenueCents)}%` }))}
            />
          </Panel>
          <Panel icon={UtensilsIcon} title="Mais vendidos">
            <ShareList
              ranked
              rows={data.topProducts.map((p) => ({
                key: p.name,
                label: p.name,
                detail: plural(p.quantity, "unidade", "unidades"),
                value: formatBrl(p.cents),
                share: percent(p.quantity, data.topProducts[0]!.quantity),
              }))}
            />
          </Panel>
        </div>
      </div>
    </BackofficeShell>
  );
}

function Choice({ options, value, size }: { options: string[]; value: string; size?: "sm" }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Button
          key={option}
          type="button"
          variant="outline"
          size={size ?? "default"}
          tabIndex={-1}
          className={cn(option === value && "border-transparent bg-sidebar-active text-sidebar-active-foreground hover:bg-sidebar-active hover:text-sidebar-active-foreground")}
        >
          {option}
        </Button>
      ))}
    </div>
  );
}

function Change({ current, previous, inverse, versus }: { current: number; previous: number; inverse?: boolean; versus?: string }) {
  if (previous === 0) return null;
  const change = Math.round(((current - previous) * 100) / previous);
  const Arrow = change < 0 ? ArrowDownRightIcon : ArrowUpRightIcon;
  const good = inverse ? change < 0 : change > 0;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs">
      <span className={cn("inline-flex items-center gap-0.5 font-medium tabular-nums", change === 0 ? "text-muted-foreground" : good ? "text-(--toast-success)" : "text-destructive")}>
        {change === 0 ? null : <Arrow className="size-3.5" aria-hidden />}
        {change > 0 ? "+" : change < 0 ? "−" : ""}
        {Math.abs(change)}%
      </span>
      {versus ? <span className="text-muted-foreground">{versus}</span> : null}
    </span>
  );
}

function Highlight({ title, cents, previous, icon, className }: { title: string; cents: number; previous: number; icon: string; className?: string }) {
  const [reais, centavos] = moneyParts(cents);
  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      <div className="flex min-w-0 flex-col gap-2">
        <h2 className="text-sm font-medium">{title}</h2>
        <p className="flex items-baseline gap-1.5 font-semibold tabular-nums">
          <span className="text-3xl text-muted-foreground">R$</span>
          <span className="text-5xl tracking-tight">{reais}</span>
          <span className="text-base text-muted-foreground">,{centavos}</span>
        </p>
        <Change current={cents} previous={previous} versus={versus} />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={icon} alt="" width={112} height={112} className="size-28 shrink-0" />
    </div>
  );
}

function Stat({ icon: Icon, title, value, change }: { icon: ComponentType<{ className?: string }>; title: string; value: string; change: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <p className="flex items-center gap-2 text-sm">
        <Icon className="size-4 shrink-0 text-muted-foreground" />
        {title}
      </p>
      <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="truncate text-xl font-semibold tabular-nums">{value}</span>
        {change}
      </p>
    </div>
  );
}

function Panel({ icon: Icon, title, aside, children }: { icon: ComponentType<{ className?: string }>; title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className="flex min-w-0 flex-col gap-4 rounded-xl border bg-card p-4">
      <header className="flex min-h-8 flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-sm font-medium">
          <Icon className="size-4 text-muted-foreground" />
          {title}
        </h2>
        {aside}
      </header>
      {children}
    </section>
  );
}

function EvolutionChart() {
  const rows = data.evolution.map((p) => ({ ...p, value: p.revenueCents }));
  return (
    <ChartContainer config={evolutionChart} className="aspect-auto h-64 w-full">
      <AreaChart data={rows} margin={{ top: 8, left: 0, right: 8, bottom: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} minTickGap={16} tick={axisTick} />
        <YAxis tickLine={false} axisLine={false} width={56} tickFormatter={axisReais} tick={axisTick} />
        <Area dataKey="value" type="monotone" stroke="var(--color-value)" strokeWidth={2} fill="var(--color-value)" fillOpacity={0.1} isAnimationActive={false} />
      </AreaChart>
    </ChartContainer>
  );
}

const peak = data.hours.reduce((best, h) => (h.revenueCents > best.revenueCents ? h : best), data.hours[0]!);

function PeakHour() {
  return <span className="text-sm text-muted-foreground">Pico às {peak.label}</span>;
}

function HoursChart() {
  return (
    <ChartContainer config={hoursChart} className="aspect-auto h-64 w-full">
      <BarChart data={data.hours} margin={{ top: 8, left: 0, right: 0, bottom: 0 }} barCategoryGap="12%">
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} minTickGap={4} tick={axisTick} />
        <YAxis tickLine={false} axisLine={false} width={56} tickFormatter={axisReais} tick={axisTick} />
        <Bar dataKey="revenueCents" radius={[6, 6, 0, 0]} isAnimationActive={false}>
          {data.hours.map((h) => (
            <Cell key={h.hour} fill={h.hour === peak.hour ? "var(--primary)" : "color-mix(in oklab, var(--primary) 22%, var(--card))"} />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}

function ShareList({ rows, ranked }: { rows: { key: string; label: string; detail?: string; value: string; share: number; shareLabel?: string }[]; ranked?: boolean }) {
  return (
    <ul className="divide-y">
      {rows.map((row, i) => (
        <li key={row.key} className="flex items-center gap-3 py-2.5">
          {ranked ? <span className="w-5 shrink-0 text-sm text-muted-foreground tabular-nums">{i + 1}º</span> : null}
          <div className="grid min-w-0 flex-1 gap-2">
            <div className="flex items-baseline justify-between gap-3">
              <span className="truncate text-sm">
                {row.label}
                {row.detail ? <span className="ml-2 text-xs text-muted-foreground tabular-nums">{row.detail}</span> : null}
              </span>
              <span className="shrink-0 text-sm font-semibold tabular-nums">{row.value}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full" style={{ width: `${row.share}%`, background: "color-mix(in oklab, var(--primary) 60%, var(--card))" }} />
              </div>
              {row.shareLabel ? <span className="w-9 shrink-0 text-right text-xs text-muted-foreground tabular-nums">{row.shareLabel}</span> : null}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
