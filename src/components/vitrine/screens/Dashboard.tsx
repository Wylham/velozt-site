"use client";

import type { ReactNode } from "react";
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
import { Change, Choice, Highlight, Panel, ShareList, Stat, data, homeData, percent, plural } from "./dashboard-parts";
import { CountMoney, CountUp, DASH_TIMING, Reveal, prefersReducedMotion, useInView } from "./dashboard-motion";
import type { DashboardData } from "../lib/dashboard-sample";
import { formatBrl } from "../lib/format";
import { BackofficeShell } from "../parts";

/*
 * Cópia da tela Dashboard do sistema (veloztPdv, apps/web/src/app/(app)/dashboard/page.tsx) no leiaute do
 * computador, com amostras fixas de "Este mês". A home usa os números de um restaurante de alto movimento.
 */

const axisReais = (cents: number) => {
  const reais = cents / 100;
  return reais >= 1000 ? `${(reais / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil` : reais.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
};

const evolutionChart = { revenueCents: { label: "Faturamento", color: "var(--primary)" } } satisfies ChartConfig;
const hoursChart = { revenueCents: { label: "Faturamento", color: "var(--primary)" } } satisfies ChartConfig;
const axisTick = { fontSize: 12, fill: "var(--muted-foreground)" };

export function HomeDashboardScreen() {
  return (
    <div className="h-full bg-background p-6">
      <DashboardContent companyName="Sua empresa" sample={homeData} motion />
    </div>
  );
}

export function DashboardScreen() {
  return (
    <BackofficeShell active="Dashboard" page="Dashboard">
      <DashboardContent sample={data} />
    </BackofficeShell>
  );
}

/** Contagem até o valor só na entrada animada; sem ela, o valor final formatado. */
function Count({ motion, value, format, step }: { motion: boolean; value: number; format: (n: number) => string; step?: number }) {
  return motion ? <CountUp value={value} format={format} step={step} /> : <>{format(value)}</>;
}

const int = (n: number) => n.toLocaleString("pt-BR");

/** `motion`: entrada animada (só no topo da página inicial). */
function DashboardContent({ companyName, sample, motion = false }: { companyName?: string; sample: DashboardData; motion?: boolean }) {
  const { current, previous, evolution, hours, payments, topProducts } = sample;
  const topProduct = topProducts[0];
  const peak = hours.reduce((best, hour) => (hour.revenueCents > best.revenueCents ? hour : best), hours[0]!);
  const chartMotion = motion && !prefersReducedMotion();

  return (
    <div className="flex w-full flex-col gap-6">
      {/* Cada bloco aparece quando entra na tela, conforme a rolagem; sem `motion`, fica parado. */}
      <Reveal enabled={motion} className="flex flex-col gap-6">
        <header>
          <h1 className="text-xl font-medium">Dashboard</h1>
          {companyName ? <p className="mt-1 text-sm text-muted-foreground">{companyName}</p> : null}
        </header>
        <Choice options={["Hoje", "Este mês", "Últimos 30 dias", "Personalizar"]} value="Este mês" />
      </Reveal>

      <Reveal enabled={motion} className="grid grid-cols-2 gap-6">
        <Highlight
          title="Faturamento"
          cents={current.revenueCents}
          previous={previous.revenueCents}
          icon="/vitrine/faturamento.webp"
          amount={motion ? <CountMoney cents={current.revenueCents} /> : undefined}
        />
        <Highlight
          title="Ticket médio"
          cents={current.averageTicketCents}
          previous={previous.averageTicketCents}
          icon="/vitrine/ticket-medio.webp"
          amount={motion ? <CountMoney cents={current.averageTicketCents} /> : undefined}
          className="border-l pl-6"
        />
      </Reveal>

      <Reveal enabled={motion} className="grid grid-cols-5 gap-x-4 gap-y-6 rounded-xl border bg-card p-4">
        <Stat icon={ReceiptTextIcon} title="Vendas" value={<Count motion={motion} value={current.bills} format={int} />} change={<Change current={current.bills} previous={previous.bills} />} />
        <Stat icon={UsersIcon} title="Pessoas atendidas" value={<Count motion={motion} value={current.guests} format={int} />} change={<Change current={current.guests} previous={previous.guests} />} />
        <Stat
          icon={UtensilsIcon}
          title="Mais vendido"
          value={topProduct?.name ?? "—"}
          change={topProduct ? <span className="text-xs text-muted-foreground tabular-nums">{plural(topProduct.quantity, "unidade", "unidades")}</span> : null}
        />
        <Stat
          icon={TicketPercentIcon}
          title="Descontos"
          value={<Count motion={motion} value={current.discountsCents} format={formatBrl} />}
          change={<Change current={current.discountsCents} previous={previous.discountsCents} inverse />}
        />
        <Stat
          icon={BanIcon}
          title="Cancelamentos"
          value={<Count motion={motion} value={current.cancellations} format={int} />}
          change={<Change current={current.cancellations} previous={previous.cancellations} inverse />}
        />
      </Reveal>

      <Reveal enabled={motion} className="grid grid-cols-2 gap-4">
        <Panel icon={TrendingUpIcon} title="Evolução" aside={<Choice options={["Faturamento", "Ticket médio"]} value="Faturamento" size="sm" />}>
          <EvolutionChart evolution={evolution} animate={chartMotion} />
        </Panel>
        <Panel icon={ClockIcon} title="Vendas por horário" aside={<span className="text-sm text-muted-foreground">Pico às {peak.label}</span>}>
          <HoursChart hours={hours} peakHour={peak.hour} animate={chartMotion} />
        </Panel>
      </Reveal>

      <Reveal enabled={motion} className="grid grid-cols-2 gap-4">
        <Panel icon={WalletIcon} title="Formas de pagamento" aside={<span className="text-sm text-muted-foreground tabular-nums">{formatBrl(current.revenueCents)}</span>}>
          <ShareList
            growFrom={motion ? DASH_TIMING.chartsDelay : undefined}
            rows={payments.map((p) => ({ key: p.label, label: p.label, value: formatBrl(p.cents), share: percent(p.cents, current.revenueCents), shareLabel: `${percent(p.cents, current.revenueCents)}%` }))}
          />
        </Panel>
        <Panel icon={UtensilsIcon} title="Mais vendidos">
          <ShareList
            ranked
            growFrom={motion ? DASH_TIMING.chartsDelay + 120 : undefined}
            rows={topProducts.map((p) => ({
              key: p.name,
              label: p.name,
              detail: plural(p.quantity, "unidade", "unidades"),
              value: formatBrl(p.cents),
              share: percent(p.quantity, topProduct?.quantity ?? 0),
            }))}
          />
        </Panel>
      </Reveal>
    </div>
  );
}

/** Animação dos gráficos na entrada: começa logo que o bloco aparece. */
const chartAnimation = (animate: boolean) =>
  animate
    ? { isAnimationActive: true, animationBegin: DASH_TIMING.chartsDelay, animationDuration: DASH_TIMING.chartsDuration, animationEasing: "ease-out" as const }
    : { isAnimationActive: false };

/** O recharts anima ao montar: com animação, o gráfico só monta quando o bloco aparece (antes, o espaço fica reservado). */
function ChartSlot({ animate, children }: { animate: boolean; children: ReactNode }) {
  const inView = useInView();
  return animate && !inView ? <div className="h-64 w-full" /> : <>{children}</>;
}

function EvolutionChart({ evolution, animate = false }: { evolution: DashboardData["evolution"]; animate?: boolean }) {
  return (
    <ChartSlot animate={animate}>
      <ChartContainer config={evolutionChart} className="aspect-auto h-64 w-full">
        <AreaChart data={evolution} margin={{ top: 8, left: 0, right: 8, bottom: 0 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} minTickGap={16} tick={axisTick} />
          <YAxis tickLine={false} axisLine={false} width={56} tickFormatter={axisReais} tick={axisTick} />
          <Area dataKey="revenueCents" type="monotone" stroke="var(--color-revenueCents)" strokeWidth={2} fill="var(--color-revenueCents)" fillOpacity={0.1} {...chartAnimation(animate)} />
        </AreaChart>
      </ChartContainer>
    </ChartSlot>
  );
}

function HoursChart({ hours, peakHour, animate = false }: { hours: DashboardData["hours"]; peakHour: number; animate?: boolean }) {
  return (
    <ChartSlot animate={animate}>
      <ChartContainer config={hoursChart} className="aspect-auto h-64 w-full">
        <BarChart data={hours} margin={{ top: 8, left: 0, right: 0, bottom: 0 }} barCategoryGap="12%">
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} minTickGap={4} tick={axisTick} />
          <YAxis tickLine={false} axisLine={false} width={56} tickFormatter={axisReais} tick={axisTick} />
          <Bar dataKey="revenueCents" radius={[6, 6, 0, 0]} {...chartAnimation(animate)}>
            {hours.map((h) => (
              <Cell key={h.hour} fill={h.hour === peakHour ? "var(--primary)" : "color-mix(in oklab, var(--primary) 22%, var(--card))"} />
            ))}
          </Bar>
        </BarChart>
      </ChartContainer>
    </ChartSlot>
  );
}
