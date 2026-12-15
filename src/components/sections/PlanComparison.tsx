import { Check, Minus, Sparkles } from "lucide-react";
import {
  addon, EXTRA_PDV_PRICE, EXTRA_TERMINAL_PRICE, INCLUDED_PDVS, INCLUDED_TERMINALS, INSTALLMENTS, perMonth, plans,
  type Frequency, type Plan,
} from "@/content/pricing";
import { AnimatedPrice } from "@/components/ui/AnimatedPrice";
import { ButtonLink } from "@/components/ui/Button";
import { brlShort } from "@/lib/format";
import { site } from "@/config/site";

/** true = incluso · false = não disponível · texto = condição (preço adicional, opcional etc.). */
type Cell = boolean | string;
type Row = { label: string; hint?: string; cells: [Cell, Cell, Cell] };

// Adicionais não têm desconto anual: o valor é o mesmo nas duas formas de cobrança.
const plus = (cents: number) => `+ ${brlShort(cents)}/mês`;

const groups: { title: string; rows: Row[] }[] = [
  {
    title: "Operação",
    rows: [
      { label: "PDV de balcão, mesas e delivery manual", cells: [true, true, true] },
      { label: "Cartão de consumo (Cartão comanda)", cells: [true, true, true] },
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
        cells: [plus(addon("delivery").price), true, false],
      },
      { label: "Integração iFood", cells: [plus(addon("ifood").price), true, false] },
    ],
  },
  {
    title: "Gestão",
    rows: [
      {
        label: "Estoque completo",
        hint: "Compras, fornecedores, ficha técnica, CMV, inventário, validade e lotes.",
        cells: [plus(addon("estoque").price), true, true],
      },
    ],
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
    title: "Acessos",
    rows: [
      { label: "PDVs inclusos", cells: [String(INCLUDED_PDVS), String(INCLUDED_PDVS), "Sob medida"] },
      { label: "Terminais multifunção inclusos", cells: [String(INCLUDED_TERMINALS), String(INCLUDED_TERMINALS), "Sob medida"] },
      { label: "PDV adicional", cells: [plus(EXTRA_PDV_PRICE), plus(EXTRA_PDV_PRICE), "Sob medida"] },
      { label: "Terminal multifunção adicional", cells: [plus(EXTRA_TERMINAL_PRICE), plus(EXTRA_TERMINAL_PRICE), "Sob medida"] },
    ],
  },
  {
    title: "Atendimento",
    rows: [
      { label: "Suporte técnico local", cells: [true, true, true] },
    ],
  },
];

function CellValue({ value }: { value: Cell }) {
  if (value === true) return <><Check className="mx-auto size-[18px] text-brand-600" strokeWidth={2} aria-hidden /><span className="sr-only">Incluso</span></>;
  if (value === false) return <><Minus className="mx-auto size-4 text-ink-mute/50" aria-hidden /><span className="sr-only">Não incluso</span></>;
  return <span className="whitespace-nowrap tabular-nums">{value}</span>;
}

function PlanPriceLine({ plan, frequency }: { plan: Plan; frequency: Frequency }) {
  if (!plan.price) return <>Sob consulta</>;
  return (
    <>
      {frequency === "yearly" && `${INSTALLMENTS}x `}
      <AnimatedPrice value={perMonth(plan.price, frequency)} />
      {frequency === "monthly" && "/mês"}
    </>
  );
}

export function PlanComparisonTable({ frequency }: { frequency: Frequency }) {
  return (
    <>
      <PlanComparisonCards frequency={frequency} />
      <PlanComparisonGrid frequency={frequency} />
    </>
  );
}

/* Celular: um card por plano, sem rolagem lateral. */
function PlanComparisonCards({ frequency }: { frequency: Frequency }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:hidden">
      {plans.map((plan, i) => {
        const featured = !!plan.highlighted;
        return (
          <article
            key={plan.id}
            aria-labelledby={`comparar-${plan.id}`}
            className={`relative min-w-0 rounded-[24px] p-5 sm:p-6 ${
              featured
                ? "border-2 border-brand-600 bg-[linear-gradient(180deg,var(--color-brand-50)_0%,#fff_28%)]"
                : "border border-line bg-white"
            }`}
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h4 id={`comparar-${plan.id}`} className="text-xl font-medium text-ink">{plan.name}</h4>
              {featured && (
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-2.5 py-0.5 text-xs font-semibold text-white">
                  <Sparkles className="size-3.5" aria-hidden />
                  Mais popular
                </span>
              )}
            </div>
            <p className="mt-1.5 text-lg font-medium tabular-nums text-brand-700">
              <PlanPriceLine plan={plan} frequency={frequency} />
            </p>

            {groups.map((g) => (
              <div key={g.title} className="mt-6 border-t border-line pt-5">
                <h5 className="text-[13px] font-medium text-brand-700">{g.title}</h5>
                <ul className="mt-3 space-y-3 text-[15px]">
                  {g.rows.map((row) => {
                    const c = row.cells[i];
                    const off = c === false;
                    return (
                      <li key={row.label} className={`flex items-start gap-3 ${off ? "text-ink-mute/70" : "text-ink-soft"}`}>
                        {typeof c === "string" ? (
                          <span className="mt-[9px] size-[18px] shrink-0" aria-hidden>
                            <span className="mx-auto block size-1.5 rounded-full bg-brand-600/50" />
                          </span>
                        ) : off ? (
                          <Minus className="mt-0.5 size-[18px] shrink-0 text-ink-mute/50" aria-hidden />
                        ) : (
                          <Check className="mt-0.5 size-[18px] shrink-0 text-brand-600" strokeWidth={2} aria-hidden />
                        )}
                        <div className="min-w-0 flex-1">
                          {/* O valor fica à direita e desce para a linha de baixo quando não cabe. */}
                          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                            <span className="min-w-0">
                              {off && <span className="sr-only">Não incluso: </span>}
                              {row.label}
                            </span>
                            {typeof c === "string" && (
                              <span className="whitespace-nowrap text-sm font-medium tabular-nums text-ink">{c}</span>
                            )}
                          </div>
                          {row.hint && !off && <span className="mt-0.5 block text-[13px] text-ink-mute">{row.hint}</span>}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            <ButtonLink href={site.contact.whatsapp.href} variant={featured ? "primary" : "secondary"} size="md" className="mt-7 w-full">
              {plan.price ? "Solicitar demonstração" : "Falar com um especialista"}
            </ButtonLink>
          </article>
        );
      })}
    </div>
  );
}

/* Tablet e desktop: tabela lado a lado. */
function PlanComparisonGrid({ frequency }: { frequency: Frequency }) {
  return (
    <div className="relative hidden overflow-x-auto rounded-[20px] border border-line bg-white md:block">
      <table className="w-full min-w-[680px] border-collapse text-left text-sm">
        <caption className="sr-only">Comparação entre os planos Entrada, Prato principal e Menu premium</caption>
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="w-[40%] p-5 align-bottom text-[13px] font-medium text-ink-mute">Recursos</th>
            {plans.map((p) => (
              <th key={p.id} scope="col" className={`p-5 text-center align-bottom ${p.highlighted ? "bg-brand-50" : ""}`}>
                <div className="text-base font-medium text-ink">{p.name}</div>
                <div className="mt-0.5 font-normal tabular-nums text-ink-mute">
                  <PlanPriceLine plan={p} frequency={frequency} />
                </div>
              </th>
            ))}
          </tr>
        </thead>
        {groups.map((g) => (
          <tbody key={g.title}>
            <tr>
              <th colSpan={4} scope="colgroup" className="bg-mist px-5 py-2.5 text-[13px] font-medium text-ink">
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
                  <td key={i} className={`px-5 py-3.5 text-center text-ink-soft ${plans[i].highlighted ? "bg-brand-50/50" : ""}`}>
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
