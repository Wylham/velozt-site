import Image from "next/image";
import { SiteLink } from "@/components/ui/SiteLink";
import { Check, FileCheck2, Package, WalletCards } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Solution } from "@/content/solutions";
import { solutions } from "@/content/solutions";
import { ScreenPanel } from "@/components/mockups/DeviceFrames";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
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

export function SolutionPage({ solution }: { solution: Solution }) {
  const connectedAreas: { slug?: string; label: string; icon: LucideIcon }[] = [
    ...solutions.map(({ slug, navLabel, icon }) => ({ slug, label: navLabel, icon })),
    { label: "Estoque", icon: Package },
    { label: "Financeiro", icon: WalletCards },
    { label: "Fiscal", icon: FileCheck2 },
  ];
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

      <section id="como-funciona" className="py-24 lg:py-32">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-[15px] font-medium text-ink-mute">A solução na prática</p>
            <h2 className="mt-3 font-hero text-3xl font-semibold sm:text-4xl">Uma rotina mais simples de acompanhar</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">{solution.intro}</p>
            <ul className="mt-8 space-y-4">
              {solution.howItHelps.map((item) => <li key={item} className="flex gap-3 text-[15px] text-ink-soft"><Check className="mt-0.5 size-[18px] shrink-0 text-brand-600" strokeWidth={1.75} aria-hidden />{item}</li>)}
            </ul>
          </div>
          <div className="hidden sm:block"><ScreenPanel screen={solution.screen} /><p className="mt-3 text-[13px] text-ink-mute">Tela ilustrativa com dados demonstrativos</p></div>
        </Container>
      </section>

      <section id="diferenciais" className="bg-mist py-24 lg:py-32">
        <Container>
          <p className="text-[15px] font-medium text-ink-mute">Diferenciais</p>
          <h2 className="mt-3 max-w-2xl font-hero text-3xl font-semibold sm:text-4xl">Mais organização para a equipe, mais contexto para a gestão</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {solution.differentiators.map(({ title, text }, index) => <article key={title} className="rounded-2xl border border-line bg-white p-7"><span className="text-sm tabular-nums text-ink-mute">0{index + 1}</span><h3 className="mt-6 text-xl font-medium">{title}</h3><p className="mt-3 leading-relaxed text-ink-soft">{text}</p></article>)}
          </div>
        </Container>
      </section>

      <section id="resultados" className="py-24 lg:py-32">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div><p className="text-[15px] font-medium text-ink-mute">O que muda no dia a dia</p><h2 className="mt-3 font-hero text-3xl font-semibold sm:text-4xl">Processos que acompanham o ritmo do seu restaurante</h2></div>
          <div className="grid gap-4 sm:grid-cols-3">{solution.outcomes.map((outcome, index) => <div key={outcome} className="rounded-2xl border border-line p-6"><span className="text-sm tabular-nums text-ink-mute">0{index + 1}</span><p className="mt-8 font-medium leading-snug">{outcome}</p></div>)}</div>
        </Container>
      </section>

      <section id="integracao" className="bg-ink py-24 text-white lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div><p className="text-[15px] font-medium text-white/60">Uma plataforma conectada</p><h2 className="mt-3 font-hero text-3xl font-semibold sm:text-4xl">A operação inteira, vista como um só negócio</h2><p className="mt-5 leading-relaxed text-white/70">Atendimento, produção e caixa alimentam a gestão. E a mesma base ajuda a acompanhar estoque, financeiro e obrigações fiscais, sem depender de controles desconectados.</p></div>
          <div className="grid gap-3 sm:grid-cols-2">{connectedAreas.map(({ slug, label, icon: AreaIcon }) => slug ? <SiteLink key={slug} href={`/solucoes/${slug}`} className={`flex items-center gap-4 rounded-xl border p-5 transition-colors duration-150 hover:bg-white/10 ${slug === solution.slug ? "border-white/40 bg-white/10" : "border-white/15"}`}><span className="grid size-10 place-items-center rounded-lg bg-white/10 text-white/70"><AreaIcon className="size-5" strokeWidth={1.5} /></span><span className="font-medium">{label}</span></SiteLink> : <div key={label} className="flex items-center gap-4 rounded-xl border border-white/15 p-5"><span className="grid size-10 place-items-center rounded-lg bg-white/10 text-white/70"><AreaIcon className="size-5" strokeWidth={1.5} /></span><span className="font-medium">{label}</span></div>)}</div>
        </Container>
      </section>

      <section id="faq" className="py-24 lg:py-32">
        <Container className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20"><div><h2 className="font-hero text-3xl font-semibold">Dúvidas sobre {solution.navLabel.toLowerCase()}?</h2></div><div className="divide-y divide-line border-y border-line">{solution.faqs.map(({ q, a }) => <details key={q} className="group py-5"><summary className="cursor-pointer list-none pr-8 font-display text-[17px] font-medium marker:content-none">{q}<span className="float-right text-ink-mute transition-transform duration-200 group-open:rotate-45">+</span></summary><p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{a}</p></details>)}</div></Container>
      </section>

      <section className="bg-gradient-to-b from-white via-brand-50 to-brand-100 pb-28 pt-20 lg:pb-36 lg:pt-24"><Container className="text-center"><p className="text-[15px] font-medium text-ink-mute">Conheça a Velozt na prática</p><h2 className="mx-auto mt-3 max-w-2xl font-hero text-3xl font-semibold text-ink sm:text-4xl">Veja como essa solução pode se encaixar <em className="not-italic text-brand-600">na rotina do seu restaurante</em></h2><ButtonLink href={site.contact.whatsapp.href} arrow className="mt-8">Solicitar demonstração</ButtonLink></Container></section>
    </>
  );
}
