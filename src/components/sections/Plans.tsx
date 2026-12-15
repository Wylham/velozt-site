"use client";

import React from "react";
import { Check, FolderInput, Headset, Rocket, Sparkles } from "lucide-react";
import { AnimatedPrice } from "@/components/ui/AnimatedPrice";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlanComparisonTable } from "@/components/sections/PlanComparison";
import {
  bundleSavings, INSTALLMENTS, maxYearlySavings, maxYearlySavingsPct, perMonth, plans, yearlySavings,
  plan as planById, type Frequency, type Plan, type PlanId,
} from "@/content/pricing";
import { brlShort, pct } from "@/lib/format";
import { site } from "@/config/site";

const planName = (id: PlanId) => planById(id).name;

export function Plans() {
  const [frequency, setFrequency] = React.useState<Frequency>("monthly");

  return (
    <section id="planos" aria-labelledby="planos-titulo" className="bg-white py-24 lg:py-32">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="planos-titulo" title={<>Planos para <em>cada momento</em> do seu negócio</>}>
            Preço claro, por estabelecimento. Comece pelo essencial e acrescente o que a operação pedir.
          </SectionHeading>
          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <FrequencyToggle frequency={frequency} setFrequency={setFrequency} />
            <p className="text-[13px] text-ink-mute">
              No plano anual, economize até <span className="font-medium text-ok">{brlShort(maxYearlySavings)} por ano</span>.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-4">
          {plans.map((plan) => <PricingCard plan={plan} key={plan.id} frequency={frequency} />)}
        </div>

        <Conditions />

        <div id="comparar" className="mt-24 scroll-mt-[var(--header-h)]">
          <h3 className="font-hero text-2xl font-semibold text-ink sm:text-[1.75rem]">
            Compare os planos<span className="hidden md:inline"> lado a lado</span>
          </h3>
          <p className="mt-3 max-w-2xl text-ink-soft">O que vem em cada plano e quanto custa o que é contratado à parte.</p>
          <div className="mt-8">
            <PlanComparisonTable frequency={frequency} />
          </div>
          <div className="mt-6 grid max-w-4xl gap-2 text-[13px] leading-relaxed text-ink-mute">
            <p>
              Valores por estabelecimento. No plano anual, o desconto vale para a mensalidade do plano, paga à vista ou em até{" "}
              {INSTALLMENTS}x; adicionais são cobrados mensalmente, à parte.
            </p>
            <p>
              A tela de delivery do PDV faz parte de todos os planos, sem cobrança extra. Delivery Online é o seu canal próprio de pedidos
              pela internet; a integração iFood é independente. Todo PDV conta como terminal, mas nem todo terminal é um PDV: os
              adicionais de cada tipo são cobrados separadamente, sem dupla cobrança.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function FrequencyToggle({ frequency, setFrequency }: { frequency: Frequency; setFrequency: (f: Frequency) => void }) {
  const yearly = frequency === "yearly";
  const button = "relative z-10 flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300";
  return (
    // Duas colunas iguais: a pílula azul desliza de uma para a outra.
    <div role="radiogroup" aria-label="Forma de pagamento" className="relative grid grid-cols-2 rounded-full border border-line bg-mist p-1">
      <span
        aria-hidden
        className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-brand-600 shadow-soft transition-transform duration-300 ease-[var(--ease-out)] motion-reduce:transition-none ${
          yearly ? "translate-x-full" : "translate-x-0"
        }`}
      />
      <button type="button" role="radio" aria-checked={!yearly} onClick={() => setFrequency("monthly")} className={`${button} ${yearly ? "text-ink-soft hover:text-ink" : "text-white"}`}>
        Mensal
      </button>
      <button type="button" role="radio" aria-checked={yearly} onClick={() => setFrequency("yearly")} className={`${button} ${yearly ? "text-white" : "text-ink-soft hover:text-ink"}`}>
        Anual
        <span
          className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold transition-colors duration-300 ${
            yearly ? "bg-white text-brand-700" : "bg-ok text-white"
          }`}
        >
          até {pct(maxYearlySavingsPct)} off
        </span>
      </button>
    </div>
  );
}

function PlanPrice({ plan, frequency }: { plan: Plan; frequency: Frequency }) {
  const mute = "text-ink-mute";
  const gain = "text-ok";

  if (!plan.price) {
    return (
      <div className="mt-7">
        <div className="text-[2.5rem] font-medium leading-none tracking-[-0.02em]">Sob consulta</div>
        <div className={`mt-3 text-sm ${mute}`}>Proposta montada para a sua operação</div>
        <div className={`mt-1 text-sm ${mute}`}>Acessos e integrações sob medida</div>
      </div>
    );
  }

  const { price } = plan;
  return (
    <div className="mt-7">
      <div className="flex items-baseline gap-1.5">
        {frequency === "yearly" && <span className={`text-lg font-medium ${mute}`}>{INSTALLMENTS}x</span>}
        <AnimatedPrice value={perMonth(price, frequency)} className="text-[2.5rem] font-medium leading-none tracking-[-0.02em]" />
        {frequency === "monthly" && <span className={`text-sm ${mute}`}>/mês</span>}
      </div>
      {frequency === "monthly" ? (
        <>
          <div className={`mt-3 text-sm ${mute}`}>Cobrança mensal, por estabelecimento</div>
          <div className={`mt-1 text-sm ${mute}`}>
            ou {INSTALLMENTS}x {brlShort(perMonth(price, "yearly"))} no plano anual
          </div>
        </>
      ) : (
        <>
          <div className={`mt-3 text-sm ${mute}`}>
            ou {brlShort(price.yearly)} à vista · <s className="tabular-nums">{brlShort(price.monthly)}/mês</s>
          </div>
          <div className={`mt-1 text-sm font-medium ${gain}`}>
            Economia de <AnimatedPrice value={yearlySavings(price)} from={0} /> no ano
          </div>
        </>
      )}
    </div>
  );
}

function PricingCard({ plan, frequency }: { plan: Plan; frequency: Frequency }) {
  const featured = !!plan.highlighted;
  return (
    <article
      className={`relative flex w-full flex-col rounded-[28px] bg-white p-7 text-ink sm:p-8 ${featured ? "pt-10 sm:pt-11" : ""} ${
        featured
          ? "border-2 border-brand-600 bg-[linear-gradient(180deg,var(--color-brand-50)_0%,#fff_38%)] shadow-lift"
          : "border border-line"
      }`}
    >
      {featured && (
        <span className="absolute -top-[18px] left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgb(10_95_214/0.55)] ring-4 ring-white">
          <Sparkles className="size-4" aria-hidden />
          Mais popular
        </span>
      )}
      <h3 className="text-xl font-medium">{plan.name}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{plan.info}</p>

      <PlanPrice plan={plan} frequency={frequency} />

      <ButtonLink href={site.contact.whatsapp.href} variant={featured ? "primary" : "secondary"} size="md" className="mt-7 w-full">
        {plan.price ? "Solicitar demonstração" : "Falar com um especialista"}
      </ButtonLink>

      <div className="mt-8 border-t border-line pt-7 text-[15px] text-ink-soft">
        {plan.extends && <p className="mb-4 font-medium text-ink">Tudo do plano {planName(plan.extends)}, e mais:</p>}
        <ul className="space-y-3.5">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <Check className="mt-0.5 size-[18px] shrink-0 text-brand-600" strokeWidth={2} aria-hidden />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto space-y-2 pt-7 text-[13px] leading-relaxed text-ink-mute">
        {featured && (
          <p>
            Sai <span className="font-medium text-ink"><AnimatedPrice value={bundleSavings(frequency)} />/mês</span> mais barato que o
            Entrada com os mesmos módulos avulsos.
          </p>
        )}
        <p>{plan.footnote}</p>
      </div>
    </article>
  );
}

function Conditions() {
  const items = [
    {
      icon: Rocket,
      title: "Implantação em até 7 dias úteis",
      text: "Da contratação à Velozt funcionando na sua operação.",
    },
    {
      icon: FolderInput,
      title: "Seus dados vêm com você",
      text: "A implantação inclui a migração do sistema atual e o treinamento da equipe.",
    },
    {
      icon: Headset,
      title: "Suporte técnico local",
      text: "Equipe própria e desenvolvimento próprio, perto da sua operação.",
    },
  ];
  return (
    <ul className="mt-4 grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-3">
      {items.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex gap-4 bg-mist p-6 sm:p-7">
          <Icon className="mt-0.5 size-5 shrink-0 text-brand-600" strokeWidth={1.75} aria-hidden />
          <div>
            <div className="font-medium text-ink">{title}</div>
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
