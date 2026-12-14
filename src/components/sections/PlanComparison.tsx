import { Check, Minus } from "lucide-react";
import {
  addon, EXTRA_PDV_PRICE, EXTRA_TERMINAL_PRICE, INCLUDED_PDVS, INCLUDED_TERMINALS, perMonth, plans, type Frequency,
} from "@/content/pricing";
import { brl } from "@/lib/format";

/** true = incluso · false = não disponível · texto = condição (preço adicional, opcional etc.). */
type Cell = boolean | string;
type Row = { label: string; hint?: string; cells: [Cell, Cell, Cell] };

function groups(frequency: Frequency): { title: string; rows: Row[] }[] {
  const plus = (cents: number) => `+ ${brl(perMonth(cents, frequency))}/mês`;
  return [
    {
      title: "Operação",
      rows: [
        { label: "PDV de balcão, mesas e delivery manual", cells: [true, true, true] },
        { label: "Cartão de consumo", cells: ["Em breve", "Em breve", "Em breve"] },
        { label: "Caixa, produção e impressão por setor", cells: [true, true, true] },
        { label: "Retaguarda, financeiro e relatórios", cells: [true, true, true] },
        { label: "Contas assinadas, usuários e permissões", cells: [true, true, true] },
      ],
    },
    {
      title: "Canais de venda",
      rows: [
        { label: "Cardápio digital", cells: [false, true, true] },
        {
          label: "Delivery Online próprio",
          hint: "Seu canal de pedidos, com cardápio online e gestão de entregadores.",
          cells: [plus(addon("delivery").price), true, "Opcional"],
        },
        { label: "Integração iFood", cells: [plus(addon("ifood").price), true, "Opcional"] },
      ],
    },
    {
      title: "Gestão",
      rows: [{ label: "Estoque, compras, ficha técnica e CMV", cells: [plus(addon("estoque").price), true, true] }],
    },
    {
      title: "Pagamentos e fiscal",
      rows: [
        { label: "Integração TEF", cells: [plus(addon("tef").price), plus(addon("tef").price), "Adicional"] },
        {
          label: "Emissor fiscal",
          hint: "Cobrado por faixa de volume de documentos emitidos no mês.",
          cells: ["Conforme volume", "Conforme volume", "Conforme volume"],
        },
      ],
    },
    {
      title: "Equipamentos",
      rows: [
        { label: "PDVs inclusos", cells: [String(INCLUDED_PDVS), String(INCLUDED_PDVS), "Sob medida"] },
        { label: "Terminais multifunção inclusos", cells: [String(INCLUDED_TERMINALS), String(INCLUDED_TERMINALS), "Sob medida"] },
        { label: "PDV adicional", cells: [plus(EXTRA_PDV_PRICE), plus(EXTRA_PDV_PRICE), "Sob medida"] },
        { label: "Terminal multifunção adicional", cells: [plus(EXTRA_TERMINAL_PRICE), plus(EXTRA_TERMINAL_PRICE), "Sob medida"] },
      ],
    },
    {
      title: "Atendimento",
      rows: [{ label: "Suporte técnico local", cells: [true, true, true] }],
    },
  ];
}

function CellValue({ value }: { value: Cell }) {
  if (value === true) return <><Check className="mx-auto size-[18px] text-brand-600" strokeWidth={2} aria-hidden /><span className="sr-only">Incluso</span></>;
  if (value === false) return <><Minus className="mx-auto size-4 text-ink-mute/60" aria-hidden /><span className="sr-only">Não incluso</span></>;
  return <span className="tabular-nums">{value}</span>;
}

export function PlanComparisonTable({ frequency }: { frequency: Frequency }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white">
      <table className="w-full min-w-[680px] border-collapse text-left text-sm">
        <caption className="sr-only">Comparação entre os planos Entrada, Prato principal e Menu premium</caption>
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="w-[40%] p-5 font-medium text-ink-mute">Recurso</th>
            {plans.map((p) => (
              <th key={p.id} scope="col" className={`p-5 text-center align-bottom ${p.highlighted ? "bg-brand-50/60" : ""}`}>
                <div className="text-base font-medium text-ink">{p.name}</div>
                <div className="mt-0.5 font-normal tabular-nums text-ink-mute">
                  {p.price === null ? "Sob consulta" : `${brl(perMonth(p.price, frequency))}/mês`}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        {groups(frequency).map((g) => (
          <tbody key={g.title}>
            <tr>
              <th colSpan={4} scope="colgroup" className="bg-mist/70 px-5 pb-2 pt-5 text-[13px] font-medium text-ink">
                {g.title}
              </th>
            </tr>
            {g.rows.map((row) => (
              <tr key={row.label} className="border-t border-line">
                <th scope="row" className="px-5 py-3.5 font-normal text-ink-soft">
                  {row.label}
                  {row.hint && <span className="mt-0.5 block text-[13px] text-ink-mute">{row.hint}</span>}
                </th>
                {row.cells.map((c, i) => (
                  <td key={i} className={`px-5 py-3.5 text-center text-ink-soft ${plans[i].highlighted ? "bg-brand-50/40" : ""}`}>
                    <CellValue value={c} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}
