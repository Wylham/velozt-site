import { ArrowLeftRight, Plus, Receipt, Send } from "lucide-react";
import { AppShell } from "./AppShell";
import { Btn, Row, StatusChip, statusLabel } from "./mock-ui";
import { openTables, openTotal, product, tabOf, tableStatus, tableTotal } from "@/lib/demo-data";
import { brl } from "@/lib/format";

const SELECTED = 4;

/** Salão como no PDV: só as mesas abertas, uma conta por mesa; a mesa abre pelo número. */
export function TableMapScreen() {
  const tab = tabOf(SELECTED);
  return (
    <AppShell active="mesas" title="Salão" subtitle={`${openTables.length} mesas abertas · ${brl(openTotal)}`}>
      <div className="flex h-full gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-[11px] text-ink-soft">
              {(["ocupada", "pre-conta"] as const).map((s) => (
                <span key={s} className="flex items-center gap-1.5">
                  <i className={`size-2.5 rounded-full ${s === "ocupada" ? "bg-brand-500" : "bg-amber-500"}`} />
                  {statusLabel[s]}
                </span>
              ))}
            </div>
            <Btn primary><Plus className="size-3.5" />Mesa</Btn>
          </div>
          <div className="grid grid-cols-3 content-start gap-3">
            {openTables.map((n) => {
              const t = tabOf(n);
              return (
                <div
                  key={n}
                  className={`flex h-[104px] flex-col justify-between rounded-xl border bg-white p-3 ${n === SELECTED ? "border-brand-500 ring-2 ring-brand-500/20" : "border-line"}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="font-display text-[22px] font-semibold leading-none">{n}</div>
                    <StatusChip status={tableStatus(n)} />
                  </div>
                  <div className="flex items-end justify-between">
                    <span className="text-[10.5px] text-ink-mute">{t.lines.reduce((s, l) => s + l.qty, 0)} itens</span>
                    <span className="font-display text-[14px] font-semibold tabular-nums">{brl(tableTotal(n))}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <aside className="flex w-[270px] shrink-0 flex-col rounded-xl border border-line bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="font-display text-[16px] font-semibold">Mesa {SELECTED}</div>
            <StatusChip status={tableStatus(SELECTED)} />
          </div>
          <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-[10.5px]">
            <span className="text-ink-mute">Responsável <span className="block text-[11.5px] text-ink">{tab.waiter}</span></span>
            <span className="text-ink-mute">Pessoas <span className="block text-[11.5px] text-ink">{tab.people}</span></span>
            <span className="text-ink-mute">Abertura <span className="block text-[11.5px] text-ink">12:24</span></span>
            <span className="text-ink-mute">Ocupação <span className="block text-[11.5px] text-ink">{tab.minutes} min</span></span>
          </div>
          <div className="mt-3 flex-1 border-t border-line pt-1">
            {tab.lines.map((l) => (
              <Row key={l.id} left={<span><span className="tabular-nums text-ink-mute">{l.qty}× </span>{product(l.id).name}</span>} sub={l.note} right={brl(product(l.id).price * l.qty)} />
            ))}
          </div>
          <div className="flex items-baseline justify-between border-t border-line pt-3">
            <span className="text-[11px] text-ink-mute">Total da mesa</span>
            <span className="font-display text-[20px] font-semibold tabular-nums">{brl(tableTotal(SELECTED))}</span>
          </div>
          <div className="mt-3 grid gap-2">
            <Btn primary><Send className="size-3.5" />Lançar e enviar</Btn>
            <div className="grid grid-cols-2 gap-2">
              <Btn><ArrowLeftRight className="size-3.5" />Transferir</Btn>
              <Btn><Receipt className="size-3.5" />Pré-conta</Btn>
            </div>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
