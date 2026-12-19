import { ArrowDownToLine, ArrowUpFromLine, EyeOff, Lock } from "lucide-react";
import { AppShell } from "./AppShell";
import { Btn, Card, Row } from "./mock-ui";
import { cash } from "@/lib/demo-data";
import { brl } from "@/lib/format";

/** Fechamento com contagem cega: o operador informa o dinheiro contado antes de ver o esperado. */
export function CashScreen() {
  const stats = [
    { label: "Fundo de troco", value: cash.opening },
    { label: "Suprimentos", value: cash.supplies },
    { label: "Sangrias", value: -cash.withdrawals },
  ];
  return (
    <AppShell active="caixa" title="Painel de caixa" subtitle="Turno aberto às 11:00 · Marina">
      <div className="flex h-full flex-col gap-3">
        <div className="flex justify-end gap-2">
          <Btn><ArrowUpFromLine className="size-3.5" />Sangria</Btn>
          <Btn><ArrowDownToLine className="size-3.5" />Suprimento</Btn>
          <Btn primary><Lock className="size-3.5" />Fechar turno</Btn>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_1.1fr] items-start gap-3">
          <Card title="Contagem do caixa" aside="Contagem cega">
            {stats.map((s) => (
              <Row key={s.label} left={s.label} right={<span className={s.value < 0 ? "text-ink-soft" : ""}>{brl(s.value)}</span>} />
            ))}
            <div className="mt-3 rounded-lg border border-brand-500 px-3 py-2.5 ring-2 ring-brand-500/15">
              <span className="block text-[11px] text-ink-mute">Dinheiro contado</span>
              <span className="font-display text-[19px] font-semibold tabular-nums">R$ 0,00</span>
            </div>
            <div className="mt-2 flex items-center gap-2 rounded-lg border border-dashed border-line px-3 py-2.5 text-[11.5px] text-ink-mute">
              <EyeOff className="size-3.5 shrink-0" />O esperado e a diferença aparecem depois da contagem
            </div>
          </Card>
          <Card title="Histórico de movimentações">
            {cash.movements.map((m) => (
              <Row key={m.time} left={m.type} sub={`${m.time} · ${m.detail} · ${m.operator}`} right={<span className={m.value < 0 ? "text-ink-soft" : ""}>{brl(m.value)}</span>} />
            ))}
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
