import { ArrowDownLeft, ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectorChip } from "@/components/mockups/mock-ui";
import { cancellations, product, sales, tableTotal, tabOf, type Line, type Method, type Sector } from "@/lib/demo-data";
import { brl } from "@/lib/format";

/* Ticket de produção, como sai na impressora de cada setor. */
function ProductionTicket({ sector, lines, minutes, className = "" }: { sector: Sector; lines: Line[]; minutes: number; className?: string }) {
  return (
    <div className={`drop-shadow-[0_1px_1px_rgb(17_24_39/0.08)] ${className}`}>
      <div className="ticket-edge bg-white px-4 pb-6 pt-4 font-mono text-[12px] text-ink">
        <div className="flex items-center justify-between">
          <SectorChip sector={sector} />
          <span className="text-[11px] text-ink-mute">há {minutes} min</span>
        </div>
        <div className="mt-3 text-[13px] font-medium">Mesa 4</div>
        <div className="mt-3 space-y-2 border-t border-dashed border-ink-mute/40 pt-3">
          {lines.map((l) => (
            <div key={l.id}>
              <div>
                {l.qty}× {product(l.id).name}
              </div>
              {l.note && <div className="mt-0.5 text-[11px] text-ink-mute">{l.note}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TicketsVisual() {
  const lines = tabOf(4).lines.filter((l) => product(l.id).sector !== "Cozinha");
  const bySector = (s: Sector) => lines.filter((l) => product(l.id).sector === s);
  return (
    <div className="flex items-start justify-center gap-4 rounded-xl bg-mist px-6 pb-8 pt-6" aria-hidden>
      <ProductionTicket sector="Chapa" lines={bySector("Chapa")} minutes={6} className="w-[52%] max-w-[230px]" />
      <ProductionTicket sector="Bar" lines={bySector("Bar")} minutes={3} className="mt-6 w-[44%] max-w-[200px]" />
    </div>
  );
}

/* Mesa 9 em pré-conta, dividida em três pagamentos. */
function SplitVisual() {
  const total = tableTotal(9);
  const part = Math.round(total / 3);
  const parts: { method: Method; value: number; paid: boolean }[] = [
    { method: "PIX", value: part, paid: true },
    { method: "Crédito", value: part, paid: true },
    { method: "Dinheiro", value: total - part * 2, paid: false },
  ];
  const paid = parts.filter((p) => p.paid).reduce((s, p) => s + p.value, 0);
  return (
    <div className="rounded-xl bg-mist p-6" aria-hidden>
      <div className="rounded-lg border border-line bg-white p-4">
        <div className="flex items-baseline justify-between">
          <span className="text-[13px] font-medium">Mesa 9 · Pré-conta</span>
          <span className="text-[16px] font-medium tabular-nums">{brl(total)}</span>
        </div>
        <div className="mt-3 flex h-1.5 gap-0.5 overflow-hidden rounded-full">
          {parts.map((p) => (
            <i key={p.method} className={`flex-1 ${p.paid ? "bg-brand-600" : "bg-slate-200"}`} />
          ))}
        </div>
        <ul className="mt-3 divide-y divide-line text-[13px]">
          {parts.map((p, i) => (
            <li key={p.method} className="flex items-center justify-between py-2">
              <span className="text-ink-soft">
                Parte {i + 1} · {p.method}
              </span>
              <span className="flex items-center gap-2 tabular-nums">
                {brl(p.value)}
                {p.paid ? (
                  <Check className="size-4 text-ok" strokeWidth={1.75} />
                ) : (
                  <span className="size-4 rounded-full border border-dashed border-ink-mute/60" />
                )}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-1 flex justify-between border-t border-line pt-3 text-[12px] text-ink-mute">
          <span>Recebido</span>
          <span className="tabular-nums">
            {brl(paid)} de {brl(total)}
          </span>
        </div>
      </div>
    </div>
  );
}

/* Registro de ações do dia: quem fez, em qual mesa e quem autorizou. */
function AuditVisual() {
  const first = sales[0];
  const rows = [
    ...cancellations
      .slice()
      .reverse()
      .map((c) => ({
        time: c.time,
        who: `${c.operator} · Garçom`,
        what: `Cancelou ${c.item} · Mesa ${c.table}`,
        note: `Autorizado por ${c.authorizedBy}`,
      })),
    { time: first.time, who: `${first.operator} · Caixa`, what: `Fechou a venda #${first.no}`, note: first.method },
  ];
  return (
    <div className="rounded-xl bg-mist p-6" aria-hidden>
      <div className="rounded-lg border border-line bg-white p-4">
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-medium">Registro de ações · hoje</span>
          <ShieldCheck className="size-4 text-brand-600" strokeWidth={1.75} />
        </div>
        <ul className="mt-3 divide-y divide-line text-[13px]">
          {rows.map((r) => (
            <li key={r.time} className="grid grid-cols-[44px_minmax(0,1fr)] gap-x-3 py-2.5">
              <span className="font-mono text-[12px] tabular-nums text-ink-mute">{r.time}</span>
              <span className="min-w-0">
                <span className="block truncate text-ink">{r.what}</span>
                <span className="mt-0.5 block truncate text-[12px] text-ink-mute">
                  {r.who} · {r.note}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* Movimento de insumos e a próxima conta a pagar. */
function StockVisual() {
  const moves = [
    { kind: "in" as const, item: "Pão de hambúrguer", qty: "+120 un", origin: "Entrada · Padaria Central" },
    { kind: "out" as const, item: "Carne 180 g", qty: "−36 un", origin: "Saída · Chapa" },
    { kind: "out" as const, item: "Barril de chopp", qty: "−18 L", origin: "Saída · Bar" },
  ];
  return (
    <div className="rounded-xl bg-mist p-6" aria-hidden>
      <div className="rounded-lg border border-line bg-white p-4">
        <span className="text-[13px] font-medium">Estoque de insumos</span>
        <ul className="mt-3 divide-y divide-line text-[13px]">
          {moves.map((m) => (
            <li key={m.item} className="flex items-center gap-3 py-2.5">
              <span
                className={`grid size-7 flex-none place-items-center rounded-lg ${
                  m.kind === "in" ? "bg-brand-50 text-brand-700" : "bg-mist text-ink-soft"
                }`}
              >
                {m.kind === "in" ? <ArrowDownLeft className="size-4" strokeWidth={1.75} /> : <ArrowUpRight className="size-4" strokeWidth={1.75} />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-ink">{m.item}</span>
                <span className="mt-0.5 block truncate text-[12px] text-ink-mute">{m.origin}</span>
              </span>
              <span className={`tabular-nums ${m.kind === "in" ? "text-brand-700" : "text-ink"}`}>{m.qty}</span>
            </li>
          ))}
        </ul>
        <div className="mt-1 flex items-baseline justify-between border-t border-line pt-3 text-[12px]">
          <span className="text-ink-mute">A pagar hoje · Distribuidora de bebidas</span>
          <span className="text-[13px] font-medium tabular-nums text-ink">{brl(124000)}</span>
        </div>
      </div>
    </div>
  );
}

const featured = [
  {
    title: "Cada pedido no setor certo",
    text: "Os itens seguem para cozinha, bar ou chapa com as observações do cliente, sem ruído no atendimento",
    visual: <TicketsVisual />,
  },
  {
    title: "Contas e pagamentos flexíveis",
    text: "Divida a conta em partes iguais ou em valores livres e receba em PIX, cartão, dinheiro ou cortesia",
    visual: <SplitVisual />,
  },
  {
    title: "Acesso e rastreabilidade",
    text: "Cada usuário acessa o que cabe à sua função, e ações importantes ficam registradas e identificadas",
    visual: <AuditVisual />,
  },
  {
    title: "Clientes, estoque e financeiro",
    text: "Cadastro de clientes, entradas e saídas de insumos, contas a pagar e a receber e fluxo de caixa",
    visual: <StockVisual />,
  },
];

const items = [
  {
    title: "Operação centralizada",
    text: "Atendimento, pedidos, produção, pagamentos e caixa na mesma plataforma, com telas claras para a equipe no ritmo do salão",
  },
  {
    title: "Informações para decidir",
    text: "Relatórios de vendas, formas de pagamento, cancelamentos e caixa",
  },
];

export function Differentials() {
  return (
    <section id="diferenciais" aria-labelledby="diferenciais-titulo" className="py-24 lg:py-32">
      <Container>
        <SectionHeading id="diferenciais-titulo" title={<>Gestão organizada <em>em cada detalhe</em></>}>
          Da rotina do salão ao financeiro, a Velozt conecta o que move seu Food Service para você operar melhor e crescer com segurança.
        </SectionHeading>
        <ul className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {featured.map((d) => (
            <li key={d.title} className="flex min-w-0 flex-col gap-8 rounded-2xl border border-line bg-white p-7">
              <div>
                <h3 className="text-xl font-medium leading-snug">{d.title}</h3>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-ink-soft">{d.text}</p>
              </div>
              <div className="mt-auto">{d.visual}</div>
            </li>
          ))}
        </ul>
        <ul className="mt-12 grid gap-y-8 border-t border-line pt-8 sm:grid-cols-2 sm:gap-x-8">
          {items.map((d) => (
            <li key={d.title}>
              <h3 className="text-[17px] font-medium leading-snug">{d.title}</h3>
              <p className="mt-2 max-w-md text-[15px] leading-relaxed text-ink-soft">{d.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
