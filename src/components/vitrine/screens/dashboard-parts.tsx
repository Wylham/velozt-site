import type { ComponentType, CSSProperties, ReactNode } from "react";
import { ArrowDownRightIcon, ArrowUpRightIcon } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/vitrine/ui/button";
import { dashboardSample } from "../lib/dashboard-sample";

/*
 * Peças da tela Dashboard do sistema sem gráfico (os números, as listas e os painéis), para a tela inteira e os
 * recortes das páginas de solução, que assim não carregam o recharts. A amostra é a mesma do sistema, no período
 * "Este mês" de um dia fixo.
 */

const TODAY = "2026-12-19";
const month = { from: "2026-12-01", to: TODAY };
export const data = dashboardSample(month, TODAY);
export const homeData = dashboardSample(month, TODAY, "home");
export const versus = "vs. período anterior";
/** O mesmo dia no período "Hoje": R$ 1.947,20, o total do relatório do caixa. */
export const today = dashboardSample({ from: TODAY, to: TODAY }, TODAY);

const pad = (n: number) => String(n).padStart(2, "0");
const moneyParts = (cents: number) => [Math.floor(cents / 100).toLocaleString("pt-BR"), pad(cents % 100)] as const;
export const plural = (count: number, one: string, many: string) => `${count.toLocaleString("pt-BR")} ${count === 1 ? one : many}`;
export const percent = (part: number, whole: number) => (whole === 0 ? 0 : Math.round((part * 100) / whole));

export function Choice({ options, value, size }: { options: string[]; value: string; size?: "sm" }) {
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

export function Change({ current, previous, inverse, versus }: { current: number; previous: number; inverse?: boolean; versus?: string }) {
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

/** Valor em destaque: "R$" e centavos menores, reais grandes. */
export function MoneyAmount({ cents }: { cents: number }) {
  const [reais, centavos] = moneyParts(cents);
  return (
    <>
      <span className="text-3xl text-muted-foreground">R$</span>
      <span className="text-5xl tracking-tight">{reais}</span>
      <span className="text-base text-muted-foreground">,{centavos}</span>
    </>
  );
}

export function Highlight({
  title, cents, previous, icon, amount, className,
}: { title: string; cents: number; previous: number; icon: string; /** Troca o valor exibido (ex.: contagem animada). */ amount?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      <div className="flex min-w-0 flex-col gap-2">
        <h2 className="text-sm font-medium">{title}</h2>
        <p className="flex items-baseline gap-1.5 font-semibold tabular-nums">{amount ?? <MoneyAmount cents={cents} />}</p>
        <Change current={cents} previous={previous} versus={versus} />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={icon} alt="" width={112} height={112} className="size-28 shrink-0" />
    </div>
  );
}

export function Stat({ icon: Icon, title, value, change }: { icon: ComponentType<{ className?: string }>; title: string; value: ReactNode; change: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <p className="flex items-center gap-2 text-sm @max-[22rem]:gap-1 @max-[22rem]:text-xs">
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

export function Panel({ icon: Icon, title, aside, children }: { icon: ComponentType<{ className?: string }>; title: string; aside?: ReactNode; children: ReactNode }) {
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

export function ShareList({
  rows, ranked, growFrom,
}: {
  rows: { key: string; label: string; detail?: string; value: string; share: number; shareLabel?: string }[];
  ranked?: boolean;
  /** Atraso (ms) para as barras crescerem na entrada; sem ele, ficam paradas. */
  growFrom?: number;
}) {
  return (
    <ul className="divide-y">
      {rows.map((row, i) => (
        <li key={row.key} className="flex items-center gap-3 py-2.5">
          {ranked ? <span className="w-5 shrink-0 text-sm text-muted-foreground tabular-nums">{i + 1}º</span> : null}
          <div className="grid min-w-0 flex-1 gap-2">
            <div className="flex items-baseline justify-between gap-3">
              <span className="truncate text-sm">
                {row.label}
                {row.detail ? <span className="ml-2 text-xs text-muted-foreground tabular-nums @max-[22rem]:ml-0 @max-[22rem]:block">{row.detail}</span> : null}
              </span>
              <span className="shrink-0 text-sm font-semibold tabular-nums">{row.value}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                <div
                  className={cn("h-full rounded-full", growFrom !== undefined && "dash-grow")}
                  style={{
                    width: `${row.share}%`,
                    background: "color-mix(in oklab, var(--primary) 60%, var(--card))",
                    ...(growFrom !== undefined && ({ "--d": `${growFrom + i * 80}ms` } as CSSProperties)),
                  }}
                />
              </div>
              {row.shareLabel ? <span className="w-9 shrink-0 text-right text-xs text-muted-foreground tabular-nums">{row.shareLabel}</span> : null}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
