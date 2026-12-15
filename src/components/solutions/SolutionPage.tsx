import Image from "next/image";
import type { CSSProperties } from "react";
import { SiteLink } from "@/components/ui/SiteLink";
import { Check, FileCheck2, Package, WalletCards } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Solution, SolutionDetail } from "@/content/solutions";
import { getSolution } from "@/content/solutions";
import { ScreenPanel } from "@/components/mockups/DeviceFrames";
import type { ScreenKey } from "@/components/mockups/screens";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JourneyVisual } from "@/components/solutions/visuals";
import { site } from "@/config/site";

function PhotoSlot({ solution }: { solution: Solution }) {
  return (
    <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-line bg-mist">
      {/* Os rótulos fazem parte da foto. Mantemos o enquadramento e mais resolução em monitores de baixa densidade. */}
      <Image
        src={`/images/solucoes/${solution.imageFile}`}
        alt={solution.imageAlt}
        fill
        priority
        quality={92}
        sizes="(min-width: 1024px) and (max-resolution: 1.5dppx) 900px, (min-width: 1024px) 568px, 100vw"
        className="object-cover"
      />
    </div>
  );
}

/** Coloca em <em> (cor da marca) o trecho destacado do título. */
function Emphasis({ title, emphasis }: { title: string; emphasis?: string }) {
  const at = emphasis ? title.indexOf(emphasis) : -1;
  if (!emphasis || at < 0) return <>{title}</>;
  return <>{title.slice(0, at)}<em>{emphasis}</em>{title.slice(at + emphasis.length)}</>;
}

function Marker({ n, className = "", style }: { n: number; className?: string; style?: CSSProperties }) {
  return (
    <span aria-hidden style={style} className={`grid size-7 shrink-0 place-items-center rounded-full bg-brand-600 text-[13px] font-semibold tabular-nums text-white ${className}`}>
      {n}
    </span>
  );
}

/** Posição (% da largura e da altura) de cada marcador sobre a tela; a ordem segue a dos pontos. */
const markerSpots: Partial<Record<ScreenKey, [number, number][]>> = {
  mesas: [[30.6, 12.8], [31.9, 41.6], [73.6, 29.1], [73.6, 87]],
  pedidos: [[47.8, 21.8], [19.4, 37.6], [69.6, 23.5], [69.6, 84.6]],
  pagamentos: [[24.5, 11.7], [70, 11.7], [42.2, 85.8], [42.2, 94.7]],
  // O 3 fica no vão entre "Vendas por produto" e "Vendas por operador", que ele cobre.
  relatorios: [[26.6, 14], [80.5, 18.4], [37.95, 51.2], [83.6, 51.2]],
};

function Overview({ overview, screen }: { overview: SolutionDetail["overview"]; screen: ScreenKey }) {
  const spots = markerSpots[screen] ?? [];
  return (
    <section aria-labelledby="visao-geral" className="py-24 lg:py-32">
      <Container>
        <SectionHeading id="visao-geral" title={<Emphasis {...overview} />}>{overview.text}</SectionHeading>
        {/* No celular a tela escalada ficaria ilegível: a lista numerada carrega o conteúdo. */}
        <div className="relative mt-14 hidden sm:block">
          <ScreenPanel screen={screen} />
          <div aria-hidden className="pointer-events-none absolute inset-0">
            {spots.map(([x, y], i) => (
              <Marker key={i} n={i + 1} className="absolute -translate-x-1/2 -translate-y-1/2 shadow-[0_0_0_4px_rgb(255_255_255/0.9),0_6px_16px_-4px_rgb(10_95_214/0.5)]" style={{ left: `${x}%`, top: `${y}%` }} />
            ))}
          </div>
        </div>
        <p className="mt-3 hidden text-[13px] text-ink-mute sm:block">Tela ilustrativa com dados demonstrativos</p>
        <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {overview.points.map(({ title, text }, i) => (
            <li key={title} className="flex gap-4">
              <Marker n={i + 1} />
              <div>
                <h3 className="text-[17px] font-medium leading-snug">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Journey({ journey }: { journey: SolutionDetail["journey"] }) {
  return (
    <section aria-labelledby="jornada" className="border-t border-line py-24 lg:py-32">
      <Container>
        <SectionHeading id="jornada" title={<Emphasis {...journey} />}>{journey.text}</SectionHeading>
        <ol className="mt-16 space-y-20 lg:mt-20 lg:space-y-28">
          {journey.steps.map(({ title, text, visual }, i) => (
            <li key={title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
              <div className={i % 2 ? "lg:order-2" : ""}>
                <span className="text-[15px] font-medium text-brand-600">Etapa {i + 1} de {journey.steps.length}</span>
                <h3 className="mt-3 font-hero text-2xl font-semibold leading-snug sm:text-[1.75rem]">{title}</h3>
                <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-ink-soft">{text}</p>
              </div>
              <div className={i % 2 ? "lg:order-1" : ""}><JourneyVisual visual={visual} /></div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Scenarios({ scenarios }: { scenarios: SolutionDetail["scenarios"] }) {
  return (
    <section aria-labelledby="situacoes" className="bg-mist py-24 lg:py-32">
      <Container>
        <SectionHeading id="situacoes" title={<Emphasis {...scenarios} />}>{scenarios.text}</SectionHeading>
        <div className="mt-14 rounded-2xl border border-line bg-white px-6 sm:px-10">
          <div className="hidden grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-12 border-b border-line py-4 text-[13px] font-medium text-ink-mute md:grid">
            <span>A situação</span>
            <span>Na Velozt</span>
          </div>
          <ul className="divide-y divide-line">
            {scenarios.items.map(({ situation, answer }) => (
              <li key={situation} className="grid gap-2 py-7 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-12">
                <p className="text-[17px] font-medium leading-snug">{situation}</p>
                <p className="leading-relaxed text-ink-soft">{answer}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

function Roles({ roles }: { roles: SolutionDetail["roles"] }) {
  return (
    <section aria-labelledby="funcoes" className="py-24 lg:py-32">
      <Container>
        <SectionHeading id="funcoes" title={<Emphasis {...roles} />}>{roles.text}</SectionHeading>
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {roles.items.map(({ role, icon: Icon, summary, points }) => (
            <li key={role} className="flex flex-col rounded-2xl border border-line bg-white p-7">
              <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-700">
                <Icon className="size-[22px]" strokeWidth={1.5} aria-hidden />
              </span>
              <h3 className="mt-6 text-xl font-medium">{role}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{summary}</p>
              <ul className="mt-6 space-y-3 border-t border-line pt-6">
                {points.map((p) => (
                  <li key={p} className="flex gap-3 text-[15px] text-ink-soft">
                    <Check className="mt-0.5 size-[18px] shrink-0 text-brand-600" strokeWidth={1.75} aria-hidden />{p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function Flow({ flow, current }: { flow: SolutionDetail["flow"]; current: string }) {
  const extras: { label: string; icon: LucideIcon }[] = [
    { label: "Estoque", icon: Package },
    { label: "Financeiro", icon: WalletCards },
    { label: "Fiscal", icon: FileCheck2 },
  ];
  return (
    <section aria-labelledby="fluxo" className="bg-ink py-24 text-white lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading id="fluxo" invert title={<Emphasis {...flow} />}>{flow.text}</SectionHeading>
        <div>
          <ol className="relative">
            {flow.steps.map(({ slug, text }, i) => {
              const step = getSolution(slug);
              if (!step) return null;
              const here = slug === current;
              const StepIcon = step.icon;
              const body = (
                <>
                  <span className={`relative z-10 grid size-11 shrink-0 place-items-center rounded-xl ${here ? "bg-white text-ink" : "bg-white/10 text-white/80"}`}>
                    <StepIcon className="size-5" strokeWidth={1.5} aria-hidden />
                  </span>
                  <span className="min-w-0 pt-0.5">
                    <span className="flex flex-wrap items-center gap-x-2 font-medium">
                      {step.navLabel}
                      {here && <span className="text-[13px] font-normal text-aqua">Você está aqui</span>}
                    </span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-white/70">{text}</span>
                  </span>
                </>
              );
              return (
                <li key={slug} className="relative pb-3 last:pb-0">
                  {/* Linha que liga as etapas, do centro de um ícone ao próximo. */}
                  {i < flow.steps.length - 1 && <span aria-hidden className="absolute bottom-0 left-[38px] top-[38px] w-px bg-white/15" />}
                  {here ? (
                    <div className="flex gap-4 rounded-xl border border-white/30 bg-white/10 p-4">{body}</div>
                  ) : (
                    <SiteLink href={`/solucoes/${slug}`} className="flex gap-4 rounded-xl border border-transparent p-4 transition-colors duration-150 hover:border-white/15 hover:bg-white/5">{body}</SiteLink>
                  )}
                </li>
              );
            })}
          </ol>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-[15px] text-white/70">
            <span className="w-full">{flow.also}</span>
            {extras.map(({ label, icon: Icon }) => (
              <span key={label} className="flex items-center gap-2 font-medium text-white/85">
                <Icon className="size-[18px] text-white/60" strokeWidth={1.5} aria-hidden />{label}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function DetailSections({ solution, detail }: { solution: Solution; detail: SolutionDetail }) {
  return (
    <>
      <Overview overview={detail.overview} screen={solution.screen} />
      <Journey journey={detail.journey} />
      <Scenarios scenarios={detail.scenarios} />
      <Roles roles={detail.roles} />
      <Flow flow={detail.flow} current={solution.slug} />
    </>
  );
}

export function SolutionPage({ solution }: { solution: Solution }) {
  return (
    <>
      <section className="-mt-[var(--header-h)] overflow-hidden bg-mist pb-16 pt-[calc(var(--header-h)+48px)] lg:pb-24 lg:pt-[calc(var(--header-h)+64px)]">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:gap-16">
            <div>
              <h1 className="max-w-xl font-hero text-4xl font-semibold leading-[1.04] sm:text-5xl lg:text-[3.55rem]">{solution.title}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{solution.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={site.contact.whatsapp.href} arrow>Solicitar demonstração</ButtonLink>
              </div>
            </div>
            <PhotoSlot solution={solution} />
          </div>
        </Container>
      </section>

      <DetailSections solution={solution} detail={solution.detail} />

      <section id="faq" className="py-24 lg:py-32">
        <Container className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20"><div><h2 className="font-hero text-3xl font-semibold">Dúvidas sobre {solution.navLabel.toLowerCase()}?</h2></div><div className="divide-y divide-line border-y border-line">{solution.faqs.map(({ q, a }) => <details key={q} className="group py-5"><summary className="cursor-pointer list-none pr-8 font-display text-[17px] font-medium marker:content-none">{q}<span className="float-right text-ink-mute transition-transform duration-200 group-open:rotate-45">+</span></summary><p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{a}</p></details>)}</div></Container>
      </section>

      <section className="bg-gradient-to-b from-white via-brand-50 to-brand-100 pb-28 pt-20 lg:pb-36 lg:pt-24"><Container className="text-center"><p className="text-[15px] font-medium text-ink-mute">Conheça a Velozt na prática</p><h2 className="mx-auto mt-3 max-w-2xl font-hero text-3xl font-semibold text-ink sm:text-4xl">Veja como essa solução pode se encaixar <em className="not-italic text-brand-600">na rotina do seu restaurante</em></h2><ButtonLink href={site.contact.whatsapp.href} arrow className="mt-8">Solicitar demonstração</ButtonLink></Container></section>
    </>
  );
}
