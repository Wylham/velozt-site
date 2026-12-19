import type { ReactNode } from "react";
import { cn } from "cn";

/** Cartão e linha do Relatório do PDV (cash-report-screen.tsx), para a tela inteira e os recortes das soluções. */

export function Card({ title, aside, brand, className, children }: { title: string; aside?: string; brand?: boolean; className?: string; children: ReactNode }) {
  return (
    <section
      className={cn(
        "flex flex-col gap-2 rounded-xl p-4",
        brand ? "bg-vz-gradient-text text-white shadow-sm [&_.text-muted-foreground]:text-white/90 [&_ul]:divide-white/20" : "border bg-card",
        className,
      )}
    >
      <header className="flex items-baseline justify-between gap-3">
        <h2 className="text-sm font-medium">{title}</h2>
        {aside ? <span className="text-xs text-muted-foreground tabular-nums">{aside}</span> : null}
      </header>
      {children}
    </section>
  );
}

export function Row({ label, detail, value, muted }: { label: string; detail?: string; value: string; muted?: boolean }) {
  return (
    <li className="flex items-center justify-between gap-3 py-2.5">
      <div className="min-w-0">
        <p className="truncate text-sm">{label}</p>
        {detail ? <p className="truncate text-xs text-muted-foreground">{detail}</p> : null}
      </div>
      <span className={cn("shrink-0 text-sm font-semibold tabular-nums", muted && "font-normal text-muted-foreground")}>{value}</span>
    </li>
  );
}
