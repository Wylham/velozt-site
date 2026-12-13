"use client";

import React from "react";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { brl } from "@/lib/format";

type Frequency = "monthly" | "yearly";

const frequencies: { value: Frequency; label: string }[] = [
  { value: "monthly", label: "Mensal" },
  { value: "yearly", label: "Anual" },
];

type Plan = {
  name: string;
  info: string;
  /** Valor em centavos por período; `null` enquanto o preço não foi divulgado. */
  price: Record<Frequency, number | null>;
  features: { text: string; tooltip?: string }[];
  highlighted?: boolean;
};

const periodLabel: Record<Frequency, string> = { monthly: "/mês", yearly: "/ano" };

const plans: Plan[] = [
  {
    name: "Essencial",
    info: "Para começar a organizar sua operação",
    price: { monthly: null, yearly: null },
    features: [
      { text: "PDV e controle de caixa" }, { text: "Pedidos e comandas" },
      { text: "Gestão de produtos" }, { text: "Relatórios operacionais" },
    ],
  },
  {
    name: "Profissional",
    info: "Mais controle para operações em crescimento",
    price: { monthly: null, yearly: null },
    highlighted: true,
    features: [
      { text: "Tudo do plano Essencial" }, { text: "Produção integrada" },
      { text: "Controle de estoque" }, { text: "Gestão financeira" }, { text: "Controle de acessos" },
    ],
  },
  {
    name: "Sob medida",
    info: "Para operações com necessidades específicas",
    price: { monthly: null, yearly: null },
    features: [
      { text: "Tudo do plano Profissional" }, { text: "Configuração conforme sua operação" },
      { text: "Acompanhamento personalizado" }, { text: "Soluções para múltiplas unidades" },
    ],
  },
];

export function Plans() {
  const [frequency, setFrequency] = React.useState<Frequency>("monthly");

  return (
    <section id="planos" aria-labelledby="planos-titulo" className="bg-white py-24 lg:py-32">
      <Container>
        <div className="flex w-full flex-col items-center justify-center space-y-5">
          <div className="mx-auto max-w-xl space-y-4">
            <h2 id="planos-titulo" className="font-hero text-center text-3xl font-semibold leading-[1.12] sm:text-4xl lg:text-[2.5rem]">
              Planos para cada momento do seu negócio
            </h2>
            <p className="text-center text-lg leading-relaxed text-ink-soft">
              Escolha a estrutura que faz sentido para sua operação. Os valores serão divulgados em breve.
            </p>
          </div>
          <PricingFrequencyToggle frequency={frequency} setFrequency={setFrequency} />
          <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 md:grid-cols-3">
            {plans.map((plan) => <PricingCard plan={plan} key={plan.name} frequency={frequency} />)}
          </div>
        </div>
      </Container>
    </section>
  );
}

function PricingFrequencyToggle({ frequency, setFrequency }: { frequency: Frequency; setFrequency: React.Dispatch<React.SetStateAction<Frequency>> }) {
  return (
    <div className="mx-auto flex w-fit rounded-full border border-line bg-mist p-1">
      {frequencies.map((freq) => (
        <button key={freq.value} type="button" onClick={() => setFrequency(freq.value)} className="relative rounded-full px-4 py-1.5 text-sm font-medium text-ink">
          <span className={`relative z-10 transition-colors duration-150 ${frequency === freq.value ? "text-white" : ""}`}>{freq.label}</span>
          {frequency === freq.value && <span className="absolute inset-0 rounded-full bg-ink" />}
        </button>
      ))}
    </div>
  );
}

function PlanPrice({ value, frequency }: { value: number | null; frequency: Frequency }) {
  if (value === null) return <h3 className="mt-4 text-3xl font-medium">Em breve</h3>;
  return (
    <h3 className="mt-4 flex items-baseline gap-1">
      <span className="text-3xl font-medium tabular-nums">{brl(value)}</span>
      <span className="text-sm text-ink-mute">{periodLabel[frequency]}</span>
    </h3>
  );
}

function PricingCard({ plan, frequency }: { plan: Plan; frequency: Frequency }) {
  return (
    <article className={`relative flex w-full flex-col overflow-hidden rounded-2xl border bg-white ${plan.highlighted ? "border-brand-500" : "border-line"}`}>
      <div className={`relative border-b border-line p-6 ${plan.highlighted ? "bg-brand-50/60" : "bg-mist/50"}`}>
        <div className="text-lg font-medium">{plan.name}</div>
        <p className="mt-1 min-h-10 text-sm text-ink-soft">{plan.info}</p>
        <PlanPrice value={plan.price[frequency]} frequency={frequency} />
      </div>
      <div className="space-y-4 px-6 py-6 text-sm text-ink-soft">
        {plan.features.map((feature) => <div key={feature.text} className="flex items-center gap-2"><Check className="size-4 shrink-0 text-ink" strokeWidth={1.75} aria-hidden /><p title={feature.tooltip} className={feature.tooltip ? "cursor-help border-b border-dashed border-ink-mute" : ""}>{feature.text}</p></div>)}
      </div>
      <div className="mt-auto w-full border-t border-line p-4">
        <ButtonLink href="/contato" variant={plan.highlighted ? "primary" : "secondary"} size="sm" className="w-full">Solicitar demonstração</ButtonLink>
      </div>
    </article>
  );
}

