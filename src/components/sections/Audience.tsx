import { Beef, Beer, Flame, Pizza, Utensils, type LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";

const audiences: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Utensils,
    title: "Restaurantes, bistrôs e self-service",
    text: "Mesas, comandas, pedidos e pagamentos organizados do salão ao caixa",
  },
  {
    icon: Beer,
    title: "Bares, pubs e gastrobares",
    text: "Comandas ágeis, divisão de contas e atendimento fluido até o fechamento",
  },
  {
    icon: Beef,
    title: "Hamburguerias, lanchonetes, padarias e cafeterias",
    text: "Pedidos personalizados, adicionais e agilidade da produção à retirada",
  },
  {
    icon: Pizza,
    title: "Pizzarias",
    text: "Sabores, tamanhos, meios a meios e pedidos organizados em cada turno",
  },
  {
    icon: Flame,
    title: "Churrascarias, praças de alimentação e alto volume",
    text: "Mais controle do salão e dos pedidos, mesmo nos horários de maior movimento",
  },
];

export function Audience() {
  return (
    // Bloco escuro recuado das bordas, com cantos grandes: o momento de cor forte da página.
    <section id="segmentos" aria-labelledby="publico-titulo" className="scroll-mt-[var(--header-h)] px-2 py-2 sm:px-4 sm:py-4">
      <div className="relative overflow-hidden rounded-[28px] bg-brand-900 py-20 text-white sm:rounded-[40px] lg:rounded-[48px] lg:py-28">
      <Container className="relative grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        {/* O título acompanha a leitura da lista no desktop e leva à conversa com a equipe. */}
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:self-start">
          <SectionHeading id="publico-titulo" size="lg" title={<>Tecnologia para quem vive <em>a rotina do Food Service</em></>} invert>
            Cada operação tem o seu ritmo. A Velozt se adapta ao seu formato de atendimento, do balcão ao salão cheio.
          </SectionHeading>
          <ButtonLink href={site.contact.whatsapp.href} variant="light" arrow className="mt-8">
            Falar com um especialista
          </ButtonLink>
        </div>

        <ul className="divide-y divide-white/10 border-y border-white/10">
          {audiences.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-5 py-7 sm:gap-6 sm:py-8">
              <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[0.06] ring-1 ring-inset ring-white/10 sm:size-12">
                <Icon className="size-5 text-aqua" strokeWidth={1.5} />
              </span>
              <div className="pt-0.5">
                <h3 className="text-lg font-medium leading-snug sm:text-xl">{title}</h3>
                <p className="mt-1.5 max-w-lg text-[15px] leading-relaxed text-white/65">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
      </div>
    </section>
  );
}
