"use client";

import { useState, type CSSProperties } from "react";
import { Icon3D, type Icon3DName } from "@/components/ui/Icon3D";

/*
 * Painel de vendas do sistema Velozt (o mesmo da tela de login). Os números fecham entre si:
 * a soma dos dias e dos setores dá o faturamento, e o ticket médio é o faturamento dividido por 400 pedidos.
 */

const days = [
  { label: "Seg", value: 2140 },
  { label: "Ter", value: 2480 },
  { label: "Qua", value: 2760 },
  { label: "Qui", value: 3120 },
  { label: "Sex", value: 4580 },
  { label: "Sáb", value: 5340 },
  { label: "Dom", value: 3980 },
];
const PEAK = 5340;
const yOf = (v: number) => 140 - (v / PEAK) * 115;

const line =
  "M50,93.9 C100,93.9 100,86.6 150,86.6 C200,86.6 200,80.6 250,80.6 C300,80.6 300,72.8 350,72.8 C400,72.8 400,41.4 450,41.4 C500,41.4 500,25 550,25 C600,25 600,54.3 650,54.3";

const sectors = [
  { label: "Mesa", value: "R$ 13.420", share: 55, color: "bg-brand-600" },
  { label: "Delivery", value: "R$ 6.832", share: 28, color: "bg-aqua" },
  { label: "Balcão", value: "R$ 4.148", share: 17, color: "bg-slate-400" },
];
const payments = [
  { label: "Pix", share: 38, color: "bg-brand-600" },
  { label: "Crédito", share: 33, color: "bg-aqua" },
  { label: "Débito", share: 19, color: "bg-slate-400" },
  { label: "Dinheiro", share: 10, color: "bg-slate-300" },
];
const bestSellers = [
  { label: "X-Burger", qty: 212 },
  { label: "Batata frita", qty: 168 },
  { label: "Refrigerante", qty: 154 },
  { label: "X-Bacon", qty: 97 },
];

const icons = [
  "M5 20V11M12 20V4M19 20v-6",
  "M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10",
  "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6",
  "M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
];

function Bar({ share, color }: { share: number; color: string }) {
  return (
    <div className="h-1.5 rounded-full bg-mist">
      <div className={`h-1.5 rounded-full ${color}`} style={{ width: `${share}%` }} />
    </div>
  );
}

type KpiProps = { label: string; value: string; delta: string; icon: Icon3DName; delay: number; className?: string };

/**
 * Um número do painel. A partir de 1024px ganha um ícone 3D no canto direito da coluna, como no painel da AbacatePay:
 * longe do número, para não disputar com ele. O ícone é enfeite do site (o sistema não o mostra) e entra por último, num "pop".
 */
function Kpi({ label, value, delta, icon, delay, className = "" }: KpiProps) {
  return (
    <div className={`flex items-center justify-between gap-6 ${className}`}>
      <div className="flex flex-col gap-1 whitespace-nowrap">
        <span className="text-[13px] text-ink-mute">{label}</span>
        <span className="text-[26px] font-semibold leading-tight tabular-nums sm:text-[30px]">{value}</span>
        <span className="text-[12px] font-medium text-ok">{delta}</span>
      </div>
      <div className="anim-pop hidden lg:block" style={{ "--d": `${delay}ms` } as CSSProperties}>
        <Icon3D name={icon} size="kpi" align="center" />
      </div>
    </div>
  );
}

function Card({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`min-w-0 flex-col gap-3 rounded-2xl border border-line p-4 ${className}`}>
      <span className="text-[13px] font-semibold text-ink">{title}</span>
      {children}
    </div>
  );
}

export function SalesPanel() {
  const [day, setDay] = useState(5);
  const active = days[day];

  return (
    <div className="flex overflow-hidden rounded-[20px] border border-line bg-white text-ink" aria-label="Painel de vendas da Velozt" role="img">
      <div aria-hidden className="hidden w-16 flex-none flex-col gap-3 border-r border-line px-3 py-4 sm:flex">
        {icons.map((d, i) => (
          <span
            key={d}
            className={`grid size-10 place-items-center rounded-xl ${i === 0 ? "bg-brand-50 text-brand-700" : "text-ink-mute"}`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d={d} />
            </svg>
          </span>
        ))}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-5">
        <div className="flex gap-2 text-[12px]">
          <span className="whitespace-nowrap rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 font-semibold text-brand-700">
            Últimos 7 dias
          </span>
          <span className="whitespace-nowrap rounded-full border border-line px-3.5 py-1.5 text-ink-soft">Este mês</span>
          <span className="hidden whitespace-nowrap rounded-full border border-line px-3.5 py-1.5 text-ink-soft sm:inline">Personalizar</span>
        </div>

        {/* Uma coluna por número, separadas por um fio. O painel termina de subir aos 750ms; os ícones vêm logo depois. */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-0">
          <Kpi label="Faturamento" value="R$ 24.400,00" delta="+8% vs. 7 dias anteriores" icon="financeiro" delay={800} className="sm:pr-8" />
          <Kpi label="Ticket médio" value="R$ 61,00" delta="+3% vs. 7 dias anteriores" icon="nfce" delay={950} className="sm:border-l sm:border-line sm:pl-8" />
        </div>

        <Card title="Vendas por dia" className="flex">
          <div className="relative h-[168px]">
            <svg width="100%" height="150" viewBox="0 0 700 150" preserveAspectRatio="none" aria-hidden className="block">
              <defs>
                <linearGradient id="sales-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#0a5fd6" stopOpacity="0.32" />
                  <stop offset="1" stopColor="#0a5fd6" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[25, 82, 140].map((y) => (
                <line key={y} x1="0" x2="700" y1={y} y2={y} stroke="#e3e9f2" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              ))}
              <path d={`${line} L650,150 L50,150 Z`} fill="url(#sales-area)" />
              <path d={line} fill="none" stroke="#0a5fd6" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <span
              aria-hidden
              className="pointer-events-none absolute -ml-[7px] -mt-[7px] size-3.5 rounded-full border-[3px] border-brand-600 bg-white transition-[left,top] duration-200 ease-[var(--ease-out)]"
              style={{ left: `${((day + 0.5) * 100) / 7}%`, top: yOf(active.value) }}
            />
            <span
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-[135%] whitespace-nowrap rounded-lg bg-ink px-2.5 py-1 text-[12px] font-semibold tabular-nums text-white transition-[left,top] duration-200 ease-[var(--ease-out)]"
              style={{ left: `${((day + 0.5) * 100) / 7}%`, top: yOf(active.value) }}
            >
              R$ {active.value.toLocaleString("pt-BR")}
            </span>
            <div className="absolute inset-0 grid grid-cols-7">
              {days.map((d, i) => (
                <button
                  key={d.label}
                  type="button"
                  tabIndex={-1}
                  onMouseEnter={() => setDay(i)}
                  onClick={() => setDay(i)}
                  className={`flex items-end justify-center text-[12px] ${i === day ? "font-semibold text-ink" : "text-ink-mute"}`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        </Card>

        <div className="grid gap-3 sm:grid-cols-3">
          <Card title="Por setor" className="hidden sm:flex">
            {sectors.map((s) => (
              <div key={s.label} className="flex flex-col gap-1.5">
                <div className="flex justify-between gap-2 whitespace-nowrap text-[12px]">
                  <span className="text-ink-mute">{s.label}</span>
                  <span className="font-semibold tabular-nums">{s.value}</span>
                </div>
                <Bar share={s.share} color={s.color} />
              </div>
            ))}
          </Card>
          <Card title="Pagamentos" className="flex">
            {payments.map((p) => (
              <div key={p.label} className="flex flex-col gap-1.5">
                <div className="flex justify-between gap-2 whitespace-nowrap text-[12px]">
                  <span className="text-ink-mute">{p.label}</span>
                  <span className="font-semibold tabular-nums">{p.share}%</span>
                </div>
                <Bar share={p.share} color={p.color} />
              </div>
            ))}
          </Card>
          <Card title="Mais vendidos" className="hidden sm:flex">
            {bestSellers.map((b, i) => (
              <div key={b.label} className="flex items-center gap-2 text-[12px]">
                <span className="grid size-[22px] flex-none place-items-center rounded-[7px] bg-brand-50 font-semibold text-brand-700">{i + 1}</span>
                <span className="min-w-0 flex-1 truncate">{b.label}</span>
                <span className="font-semibold tabular-nums">{b.qty}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
