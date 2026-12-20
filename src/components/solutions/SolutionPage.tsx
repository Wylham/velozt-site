import Image from "next/image";
import type { CSSProperties } from "react";
import type { Solution, SolutionDetail } from "@/content/solutions";
import { getSolution } from "@/content/solutions";
import { ScreenPanel } from "@/components/mockups/DeviceFrames";
import type { ScreenKey } from "@/components/vitrine/sizes";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JourneyVisual } from "@/components/solutions/visuals";
import { StepCards, type Step } from "@/components/ui/StepCards";
import { FileCheck2, Package, WalletCards, type LucideIcon } from "lucide-react";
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
  mesas: [[20.7, 32.9], [58.8, 21.1], [65, 15], [65, 95]],
  pedidos: [[60.9, 42.3], [19.3, 53.6], [66.4, 45.5], [93.5, 84.4]],
  pagamentos: [[70.4, 30], [6.6, 44.2], [51.6, 21.8], [70.4, 59.5]],
  relatorios: [[21.2, 40], [21.2, 70.6], [60.8, 70.6], [81.7, 27.5]],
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
        <ol className="mt-14 space-y-16 lg:mt-16 lg:space-y-20">
          {journey.steps.map(({ title, text, visual }, i) => (
            <li key={title} className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-20">
              <div className={i % 2 ? "lg:order-2" : ""}>
                <span className="text-[15px] font-medium text-brand-600">Etapa {i + 1} de {journey.steps.length}</span>
                <h3 className="mt-3 font-hero text-2xl font-semibold leading-snug sm:text-[1.75rem]">{title}</h3>
                <p className="mt-4 max-w-md text-[17px] leading-relaxed text-ink-soft">{text}</p>
              </div>
              <div className={i % 2 ? "lg:order-1" : ""}><JourneyVisual visual={visual} /></div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

const extras: { label: string; icon: LucideIcon }[] = [
  { label: "Estoque", icon: Package },
  { label: "Financeiro", icon: WalletCards },
  { label: "Fiscal", icon: FileCheck2 },
];

/** As quatro soluções em sequência, com a desta página marcada; as outras levam à sua página. */
function Flow({ flow, current }: { flow: SolutionDetail["flow"]; current: string }) {
  const steps = flow.steps.flatMap(({ slug, text }): Step[] => {
    const solution = getSolution(slug);
    if (!solution) return [];
    const here = slug === current;
    return [{ icon: solution.icon3d, title: solution.navLabel, text, current: here, href: here ? undefined : `/solucoes/${slug}` }];
  });
  return (
    <section aria-labelledby="fluxo" className="border-t border-line py-24 lg:py-28">
      <Container>
        <SectionHeading id="fluxo" title={<Emphasis {...flow} />}>{flow.text}</SectionHeading>
        <StepCards steps={steps} className="mt-14" />
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] text-ink-soft">
          <span className="w-full sm:w-auto">{flow.also}:</span>
          {extras.map(({ label, icon: Icon }) => (
            <span key={label} className="flex items-center gap-2 font-medium text-ink">
              <Icon className="size-[18px] text-brand-600" strokeWidth={1.5} aria-hidden />{label}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function SolutionPage({ solution }: { solution: Solution }) {
  return (
    <>
      <section className="-mt-[var(--header-h)] overflow-hidden bg-mist pb-16 pt-[calc(var(--header-h)+48px)] lg:pb-24 lg:pt-[calc(var(--header-h)+64px)]">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:gap-16">
            <div>
              <Breadcrumb
                items={[{ label: "Início", href: "/" }, { label: "Soluções" }, { label: solution.navLabel, href: `/solucoes/${solution.slug}` }]}
                className="mb-6"
              />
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

      <Overview overview={solution.detail.overview} screen={solution.screen} />
      <Journey journey={solution.detail.journey} />
      <Flow flow={solution.detail.flow} current={solution.slug} />

      <section id="faq" aria-labelledby="faq-titulo" className="border-t border-line py-24 lg:py-32">
        <Container className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <h2 id="faq-titulo" className="font-hero text-3xl font-semibold">Dúvidas sobre {solution.navLabel.toLowerCase()}?</h2>
          <Accordion defaultValue={[solution.faqs[0].q]} className="border-y border-line">
            {solution.faqs.map(({ q, a }) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger>{q}</AccordionTrigger>
                <AccordionContent>{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Container>
      </section>

      <section className="bg-gradient-to-b from-white via-brand-50 to-brand-100 pb-28 pt-20 lg:pb-36 lg:pt-24"><Container className="text-center"><p className="text-[15px] font-medium text-ink-mute">Conheça a Velozt na prática</p><h2 className="mx-auto mt-3 max-w-2xl font-hero text-3xl font-semibold text-ink sm:text-4xl">Veja como essa solução pode se encaixar <em className="not-italic text-brand-600">na rotina do seu restaurante</em></h2><ButtonLink href={site.contact.whatsapp.href} arrow className="mt-8">Solicitar demonstração</ButtonLink></Container></section>
    </>
  );
}
