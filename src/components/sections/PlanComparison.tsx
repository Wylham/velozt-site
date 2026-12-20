import { Check, Minus, Sparkles } from "lucide-react";
import {
  INCLUDED_PDVS,
  INCLUDED_TERMINALS,
  INSTALLMENTS,
  perMonth,
  plans,
  type Frequency,
  type Plan,
} from "@/content/pricing";
import { AnimatedPrice } from "@/components/ui/AnimatedPrice";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/badge";
import { InfoHint } from "@/components/ui/popover";
import { site } from "@/config/site";

/*
 * Só check (incluso) ou traço (não vem no plano): a comparação mostra o que cada plano entrega,
 * sem preço de adicional. Valores de módulos avulsos, fiscal e TEF ficam para a proposta.
 */
type Row = { label: string; hint?: string; cells: [boolean, boolean, boolean] };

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
        cells: [false, true, false],
      },
      { label: "Integração iFood", cells: [false, true, false] },
    ],
  },
  {
    title: "Gestão",
    rows: [
      {
        label: "Estoque completo",
        hint: "Compras, fornecedores, ficha técnica, CMV, inventário, validade e lotes.",
        cells: [false, true, true],
      },
    ],
  },
  {
    title: "Acessos",
    rows: [
      {
        label: "PDVs e terminais multifunção",
        hint: `${INCLUDED_PDVS} PDVs e ${INCLUDED_TERMINALS} terminais multifunção inclusos.`,
        cells: [true, true, true],
      },
    ],
  },
  {
    title: "Atendimento",
    rows: [{ label: "Suporte técnico local", cells: [true, true, true] }],
  },
];

/** Cor do check de cada plano: no Prato principal, que é azul, o círculo é branco. */
const checkTone: Record<Plan["id"], string> = {
  entrada: "bg-aqua/15 text-[#007ea3]",
  prato: "bg-white text-brand-600",
  premium: "bg-brand-900 text-aqua",
};

/** Check dentro de um círculo, na cor do plano. */
function CheckDot({ plan, className = "" }: { plan: Plan; className?: string }) {
  return (
    <span
      aria-hidden
      className={`grid size-[22px] shrink-0 place-items-center rounded-full ${checkTone[plan.id]} ${className}`}
    >
      <Check className="size-3.5" strokeWidth={3} />
    </span>
  );
}

function CellValue({ value, plan }: { value: boolean; plan: Plan }) {
  if (value)
    return (
      <>
        <CheckDot plan={plan} className="mx-auto" />
        <span className="sr-only">Incluso</span>
      </>
    );
  return (
    <>
      <Minus className={`mx-auto size-4 ${plan.highlighted ? "text-white/50" : "text-ink-mute/50"}`} aria-hidden />
      <span className="sr-only">Não incluso</span>
    </>
  );
}

/** Azul do Prato principal, o mesmo do card em destaque. */
const featuredBg = "bg-[linear-gradient(160deg,#0039be_0%,#0a5fd6_58%,#0879e8_100%)]";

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
              featured ? `${featuredBg} text-white` : "border border-line bg-white"
            }`}
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h4 id={`comparar-${plan.id}`} className={`text-xl font-medium ${featured ? "text-white" : "text-ink"}`}>
                {plan.name}
              </h4>
              {featured && (
                <Badge variant="light" className="ring-0">
                  <Sparkles className="size-3.5" aria-hidden />
                  Mais popular
                </Badge>
              )}
            </div>
            <p className={`mt-1.5 text-lg font-medium tabular-nums ${featured ? "text-white" : "text-brand-700"}`}>
              <PlanPriceLine plan={plan} frequency={frequency} />
            </p>

            {groups.map((g) => (
              <div key={g.title} className={`mt-6 border-t pt-5 ${featured ? "border-white/20" : "border-line"}`}>
                <h5 className={`text-[13px] font-medium ${featured ? "text-brand-100" : "text-brand-700"}`}>
                  {g.title}
                </h5>
                <ul className="mt-3 space-y-3 text-[15px]">
                  {g.rows.map((row) => {
                    const off = !row.cells[i];
                    return (
                      <li
                        key={row.label}
                        className={`flex items-start gap-3 ${
                          featured
                            ? off
                              ? "text-white/55"
                              : "text-white/90"
                            : off
                              ? "text-ink-mute/70"
                              : "text-ink-soft"
                        }`}
                      >
                        {off ? (
                          <span className="grid h-6 w-[22px] shrink-0 place-items-center" aria-hidden>
                            <Minus className={`size-4 ${featured ? "text-white/50" : "text-ink-mute/50"}`} />
                          </span>
                        ) : (
                          <CheckDot plan={plan} className="mt-px" />
                        )}
                        <div className="min-w-0 flex-1">
                          <span>
                            {off && <span className="sr-only">Não incluso: </span>}
                            {row.label}
                          </span>
                          {row.hint && !off && (
                            <span
                              className={`mt-0.5 block text-[13px] ${featured ? "text-white/75" : "text-ink-mute"}`}
                            >
                              {row.hint}
                            </span>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            <ButtonLink
              href={site.contact.whatsapp.href}
              variant={featured ? "light" : "secondary"}
              size="md"
              className="mt-7 w-full"
            >
              {plan.price ? "Solicitar demonstração" : "Falar com um especialista"}
            </ButtonLink>
          </article>
        );
      })}
    </div>
  );
}

/* Tablet e desktop: tabela lado a lado.
   A coluna do Prato principal é um bloco azul de cantos redondos, desenhado atrás da tabela e
   descolado meio pixel de cada lado das colunas vizinhas. As larguras das colunas são fixas para o
   bloco cair exatamente sobre ela. */
const COLS = { label: 40, plan: 20 };

function PlanComparisonGrid({ frequency }: { frequency: Frequency }) {
  const featuredIndex = plans.findIndex((p) => p.highlighted);
  const featuredLeft = COLS.label + COLS.plan * featuredIndex;
  return (
    <div className="hidden overflow-x-auto rounded-[20px] border border-line bg-white md:block">
      <div className="relative min-w-[680px]">
        {featuredIndex >= 0 && (
          <div
            aria-hidden
            className="absolute inset-y-2 rounded-[18px] bg-brand-600"
            style={{ left: `calc(${featuredLeft}% + 0.5px)`, width: `calc(${COLS.plan}% - 1px)` }}
          />
        )}
        <table className="relative w-full table-fixed border-collapse text-left text-sm">
          <caption className="sr-only">Comparação entre os planos Entrada, Prato principal e Menu premium</caption>
          <colgroup>
            <col style={{ width: `${COLS.label}%` }} />
            {plans.map((p) => (
              <col key={p.id} style={{ width: `${COLS.plan}%` }} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th scope="col" className="p-5 pt-7 align-bottom text-[13px] font-medium text-ink-mute">
                Recursos
              </th>
              {plans.map((p) => (
                <th
                  key={p.id}
                  scope="col"
                  className={`p-5 pt-7 text-center align-bottom ${p.highlighted ? "text-white" : "text-ink"}`}
                >
                  <div className="text-base font-medium">{p.name}</div>
                  <div
                    className={`mt-0.5 font-normal tabular-nums ${p.highlighted ? "text-white/80" : "text-ink-mute"}`}
                  >
                    <PlanPriceLine plan={p} frequency={frequency} />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((g, gi) => (
            <tbody key={g.title}>
              {/* A faixa do grupo não corta a coluna azul: cada plano tem a sua célula. */}
              <tr>
                <th
                  colSpan={2}
                  scope="colgroup"
                  className="border-t border-line bg-mist px-5 py-2.5 text-[13px] font-medium text-ink"
                >
                  {g.title}
                </th>
                {plans.slice(1).map((p) => (
                  <td
                    key={p.id}
                    aria-hidden
                    className={
                      p.highlighted ? "border-t border-white/15 bg-brand-900/20" : "border-t border-line bg-mist"
                    }
                  />
                ))}
              </tr>
              {g.rows.map((row, ri) => {
                // Última linha: o bloco azul termina 8px antes do fim da tabela; o respiro extra
                // embaixo mantém o conteúdo centrado no azul e deixa o canto redondo aparecer.
                const pad = gi === groups.length - 1 && ri === g.rows.length - 1 ? "pt-3.5 pb-[22px]" : "py-3.5";
                return (
                  <tr key={row.label}>
                    <th scope="row" className={`border-t border-line px-5 ${pad} font-normal text-ink-soft`}>
                      {/* A explicação fica no ícone "i": a tabela fica limpa e o texto aparece no hover, toque ou foco. */}
                      <span className="inline-flex items-center gap-1.5">
                        {row.label}
                        {row.hint && <InfoHint label={row.label}>{row.hint}</InfoHint>}
                      </span>
                    </th>
                    {row.cells.map((c, i) => (
                      <td
                        key={i}
                        className={`px-5 ${pad} text-center ${plans[i].highlighted ? "border-t border-white/15 text-white" : "border-t border-line text-ink-soft"}`}
                      >
                        <CellValue value={c} plan={plans[i]} />
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          ))}
        </table>
      </div>
    </div>
  );
}
