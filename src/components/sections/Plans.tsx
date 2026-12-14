"use client";

import React from "react";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlanComparisonTable } from "@/components/sections/PlanComparison";
import {
  ANNUAL_DISCOUNT, bundleSavings, perMonth, plans, yearlySavings, yearlyTotal, type Frequency, type Plan,
} from "@/content/pricing";
import { brl } from "@/lib/format";

const discountLabel = `-${Math.round(ANNUAL_DISCOUNT * 100)}%`;

export function Plans() {
  const [frequency, setFrequency] = React.useState<Frequency>("monthly");

  return (
    <section id="planos" aria-labelledby="planos-titulo" className="bg-white py-24 lg:py-32">
      <Container>
        <SectionHeading id="planos-titulo" title={<>Planos para <em>cada momento</em> do seu negócio</>}>
          Valores por estabelecimento. Todos os planos já incluem dois PDVs, dois terminais multifunção e suporte técnico local.
        </SectionHeading>
        <div className="mt-10">
          <FrequencyToggle frequency={frequency} setFrequency={setFrequency} />
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {plans.map((plan) => <PricingCard plan={plan} key={plan.id} frequency={frequency} />)}
        </div>

        <div id="comparar" className="mt-20 scroll-mt-[var(--header-h)]">
          <h3 className="font-hero text-2xl font-semibold text-ink sm:text-[1.75rem]">Compare os planos lado a lado</h3>
          <p className="mt-3 max-w-2xl text-ink-soft">O que vem em cada plano e o que pode ser contratado à parte.</p>
          <div className="mt-8">
            <PlanComparisonTable frequency={frequency} />
          </div>
          <p className="mt-6 max-w-3xl text-[13px] leading-relaxed text-ink-mute">
            A tela de delivery do PDV faz parte de todos os planos, sem cobrança extra; Delivery Online (seu canal próprio de pedidos) e
            iFood são contratados separadamente no Entrada. Todo PDV conta como terminal, mas nem todo terminal é um PDV: os adicionais de
            cada tipo são cobrados à parte, sem dupla cobrança. No plano anual, o desconto de {Math.round(ANNUAL_DISCOUNT * 100)}% vale para
            toda a mensalidade, incluindo adicionais. Implantação e treinamento são combinados na proposta.
          </p>
        </div>
      </Container>
    </section>
  );
}

function FrequencyToggle({ frequency, setFrequency }: { frequency: Frequency; setFrequency: (f: Frequency) => void }) {
  const options: { value: Frequency; label: React.ReactNode }[] = [
    { value: "monthly", label: "Mensal" },
    {
      value: "yearly",
      label: (
        <>
          Anual
          <span className={`ml-1.5 rounded-full px-1.5 py-0.5 text-xs font-medium ${frequency === "yearly" ? "bg-white/20 text-white" : "bg-brand-100 text-brand-700"}`}>
            {discountLabel}
          </span>
        </>
      ),
    },
  ];
  return (
    <div role="radiogroup" aria-label="Forma de cobrança" className="flex w-fit rounded-full border border-line bg-mist p-1">
      {options.map((opt) => {
        const active = frequency === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setFrequency(opt.value)}
            className={`flex items-center rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-150 ${active ? "bg-brand-600 text-white" : "text-ink hover:text-brand-700"}`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

function PlanPrice({ monthly, frequency }: { monthly: number | null; frequency: Frequency }) {
  if (monthly === null) {
    return (
      <div className="mt-4">
        <div className="text-3xl font-medium">Sob consulta</div>
        <div className="mt-1 text-sm text-ink-mute">proposta montada para sua operação</div>
      </div>
    );
  }
  return (
    <div className="mt-4">
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-medium tabular-nums">{brl(perMonth(monthly, frequency))}</span>
        <span className="text-sm text-ink-mute">/mês</span>
        {frequency === "yearly" && <s className="text-sm tabular-nums text-ink-mute">{brl(monthly)}</s>}
      </div>
      <div className="mt-1 text-sm text-ink-mute">
        {frequency === "yearly" ? (
          <>
            <span className="tabular-nums">{brl(yearlyTotal(monthly))}</span> por ano ·{" "}
            <span className="font-medium text-ok">economize {brl(yearlySavings(monthly))}</span>
          </>
        ) : (
          "por estabelecimento"
        )}
      </div>
    </div>
  );
}

function PricingCard({ plan, frequency }: { plan: Plan; frequency: Frequency }) {
  return (
    <article className={`relative flex w-full flex-col overflow-hidden rounded-2xl border bg-white ${plan.highlighted ? "border-brand-500 shadow-soft" : "border-line"}`}>
      <div className={`border-b border-line p-6 ${plan.highlighted ? "bg-brand-50/60" : "bg-mist/50"}`}>
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-medium">{plan.name}</h3>
          {plan.highlighted && (
            <span className="rounded-full bg-brand-600 px-2.5 py-1 text-xs font-medium text-white">Melhor custo-benefício</span>
          )}
        </div>
        <p className="mt-1 min-h-10 text-sm text-ink-soft">{plan.info}</p>
        <PlanPrice monthly={plan.price} frequency={frequency} />
      </div>
      <ul className="space-y-3.5 px-6 py-6 text-sm text-ink-soft">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-brand-600" strokeWidth={2} aria-hidden />
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-auto space-y-2 px-6 pb-5 text-[13px] leading-relaxed text-ink-mute">
        {plan.highlighted && (
          <p>
            Sai <span className="font-medium tabular-nums text-ink">{brl(perMonth(bundleSavings, frequency))}/mês</span> mais barato que o
            Entrada com os mesmos módulos avulsos.
          </p>
        )}
        <p>{plan.footnote}</p>
      </div>
      <div className="w-full border-t border-line p-4">
        <ButtonLink href="/contato" variant={plan.highlighted ? "primary" : "secondary"} size="sm" className="w-full">
          {plan.price === null ? "Falar com um especialista" : "Solicitar demonstração"}
        </ButtonLink>
      </div>
    </article>
  );
}
