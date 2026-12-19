"use client";

import {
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
import { ChartContainer, type ChartConfig } from "@/components/vitrine/ui/chart";
import { Change, Choice, Highlight, Panel, ShareList, Stat, current, data, percent, plural, previous } from "./dashboard-parts";
import { formatBrl } from "../lib/format";
import { BackofficeShell } from "../parts";

/*
 * Cópia da tela Dashboard do sistema (veloztPdv, apps/web/src/app/(app)/dashboard/page.tsx) no leiaute do
 * computador, com a mesma amostra (lib/dashboard-sample.ts) no período "Este mês" de um dia fixo, para a tela
 * sair sempre igual. Sem as dicas dos gráficos, porque a vitrine não recebe o cursor.
 */

const axisReais = (cents: number) => {
  const reais = cents / 100;
  return reais >= 1000 ? `${(reais / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil` : reais.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
};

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
