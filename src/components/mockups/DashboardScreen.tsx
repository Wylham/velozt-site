"use client";

import { AppShell } from "./AppShell";
import { BarChart, Card, Row } from "./mock-ui";
import { avgTicket, byMethod, byProduct, openTables, openTotal, peopleServed, revenue, sales, tableStatus, tableTotal, weekLabels, weekValues } from "@/lib/demo-data";
import { brl } from "@/lib/format";
import { useEffect, useState } from "react";

const short = (n: number) => `${Math.round(n / 100)}`;

function CountUp({ value, format, animate }: { value: number; format: (value: number) => string; animate: boolean }) {
  const [current, setCurrent] = useState(animate ? 0 : value);

  useEffect(() => {
    if (!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(value);
      return;
    }

    let frame = 0;
    const delay = window.setTimeout(() => {
      const start = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        setCurrent(Math.round(value * (1 - Math.pow(1 - progress, 4))));
        if (progress < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    }, 270);

    return () => {
      window.clearTimeout(delay);
      window.cancelAnimationFrame(frame);
    };
  }, [animate, value]);

  return <>{format(current)}</>;
}

export function DashboardScreen({ animate = false }: { animate?: boolean }) {
  const kpis = [
    { label: "Vendas de hoje", value: revenue, format: brl, hint: `${sales.length} vendas` },
    { label: "Ticket médio", value: avgTicket, format: brl, hint: "por venda" },
    { label: "Em aberto", value: openTotal, format: brl, hint: `${openTables.length} mesas abertas` },
    { label: "Pessoas atendidas", value: peopleServed, format: String, hint: "nas vendas de hoje" },
  ];
  return (
    <AppShell active="dashboard" title="Painel" subtitle="Resumo da operação de hoje">
      <div className="flex h-full flex-col gap-3">
        <div className="grid grid-cols-4 gap-3">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-xl border border-line bg-white px-3.5 py-3">
              <div className="text-[11px] text-ink-mute">{k.label}</div>
              <div className="mt-1 font-display text-[21px] font-semibold tabular-nums leading-none"><CountUp value={k.value} format={k.format} animate={animate} /></div>
              <div className="mt-1.5 text-[10.5px] text-ink-mute">{k.hint}</div>
            </div>
          ))}
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[1.45fr_1fr] gap-3">
          <div className="flex min-h-0 flex-col gap-3">
            <Card title="Vendas dos últimos 7 dias" aside="R$">
              <BarChart labels={weekLabels} values={weekValues} height={150} money={short} animate={animate} />
            </Card>
            <Card title="Mais vendidos" aside="Hoje" className="flex-1">
              {byProduct.slice(0, 3).map((p) => (
                <Row key={p.name} left={p.name} sub={`${p.qty} un.`} right={brl(p.total)} />
              ))}
            </Card>
          </div>
          <div className="flex min-h-0 flex-col gap-3">
            <Card title="Mesas abertas" aside={`${openTables.length} mesas`}>
              <div className="grid grid-cols-3 gap-1.5">
                {openTables.map((n) => {
                  const s = tableStatus(n);
                  return (
                    <div key={n} className={`rounded-lg border px-1.5 py-1.5 text-center ${s === "ocupada" ? "border-brand-200 bg-brand-50 text-brand-700" : "border-amber-200 bg-amber-50 text-amber-700"}`}>
                      <div className="font-display text-[13px] font-semibold leading-none">{n}</div>
                      <div className="mt-1 text-[9px] tabular-nums">{brl(tableTotal(n)).replace(",00", "")}</div>
                    </div>
                  );
                })}
              </div>
            </Card>
            <Card title="Pagamentos de hoje" className="flex-1">
              {byMethod.map((m) => (
                <Row key={m.name} left={m.name} right={brl(m.total)} />
              ))}
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/** Versão do painel para telas pequenas: menos blocos, em tamanho real (texto a partir de 11px). */
export function DashboardCompact() {
  const max = Math.max(...weekValues);
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-lift" aria-hidden>
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <div className="text-[14px] font-medium leading-tight">Painel</div>
          <div className="text-[11px] text-ink-mute">Resumo da operação de hoje</div>
        </div>
        <span className="text-[11px] text-ink-mute">Terminal PDV 01</span>
      </div>
      <div className="space-y-3 bg-mist/60 p-3">
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Vendas de hoje", value: brl(revenue), hint: `${sales.length} vendas` },
            { label: "Em aberto", value: brl(openTotal), hint: `${openTables.length} mesas abertas` },
          ].map((k) => (
            <div key={k.label} className="rounded-xl border border-line bg-white p-3">
              <div className="text-[11px] text-ink-mute">{k.label}</div>
              <div className="mt-1 text-[17px] font-medium leading-none tabular-nums">{k.value}</div>
              <div className="mt-1.5 text-[11px] text-ink-mute">{k.hint}</div>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-line bg-white p-3">
          <div className="flex items-baseline justify-between">
            <span className="text-[12px] font-medium">Vendas dos últimos 7 dias</span>
            <span className="text-[11px] font-medium tabular-nums text-brand-700">{brl(revenue)}</span>
          </div>
          <div className="mt-3 flex h-20 items-end gap-1.5">
            {weekValues.map((v, i) => (
              <div key={weekLabels[i]} className="flex h-full flex-1 flex-col justify-end gap-1">
                <div
                  className={`rounded-t-[4px] ${i === weekValues.length - 1 ? "bg-brand-600" : "bg-slate-200"}`}
                  style={{ height: `${(v / max) * 100}%` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-1.5 flex gap-1.5">
            {weekLabels.map((l, i) => (
              <span key={l} className={`flex-1 text-center text-[11px] ${i === weekLabels.length - 1 ? "font-medium text-ink" : "text-ink-mute"}`}>
                {l}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-line bg-white px-3 py-1">
          {byProduct.slice(0, 3).map((p) => (
            <div key={p.name} className="flex items-center justify-between gap-3 border-b border-line/70 py-2.5 last:border-0">
              <span className="min-w-0 truncate text-[12px]">{p.name} <span className="text-ink-mute">· {p.qty} un.</span></span>
              <span className="shrink-0 text-[11px] tabular-nums text-ink-mute">{brl(p.total)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
