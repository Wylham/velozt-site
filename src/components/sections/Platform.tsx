import { ArrowRight, ChefHat, ClipboardList, CreditCard, LayoutGrid, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Ecosystem } from "@/components/mockups/Ecosystem";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: LayoutGrid,
    title: "Atendimento",
    text: "Mesas e comandas organizadas no salão",
  },
  {
    icon: ClipboardList,
    title: "Pedidos",
    text: "Lançamento com observações e modificadores",
  },
  {
    icon: ChefHat,
    title: "Produção",
    text: "Envio por setor: cozinha, bar e chapa",
  },
  {
    icon: CreditCard,
    title: "Pagamentos",
    text: "Divisão de contas e diferentes formas de pagamento",
  },
];

export function Platform() {
  return (
    <section id="plataforma" aria-labelledby="plataforma-titulo" className="bg-mist py-24 lg:py-32">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
          <SectionHeading id="plataforma-titulo" title={<>Operação conectada, <em>gestão organizada</em></>}>
            A Velozt reúne a operação e a gestão do Food Service em uma única plataforma. Do atendimento ao fechamento
            do caixa, do estoque ao financeiro, tenha mais visibilidade e controle sobre o seu estabelecimento.
          </SectionHeading>
          <Ecosystem className="-mx-4 sm:mx-0" />
        </div>

        <ol className="mt-12 lg:mt-16 border-y border-line md:grid md:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <li
              key={title}
              className={`relative px-7 py-9 sm:px-9 md:min-h-72 md:px-7 lg:px-9 lg:py-11 ${index < steps.length - 1 ? "border-b border-line md:border-r md:border-b-0" : ""}`}
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-white text-brand-600 ring-1 ring-brand-100">
                <Icon className="size-6" strokeWidth={1.5} />
              </span>

              <div className="mt-8 max-w-[13rem]">
                <h3 className="text-xl font-medium text-ink">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{text}</p>
              </div>

              {index < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute -bottom-5 left-1/2 z-10 grid size-10 -translate-x-1/2 place-items-center rounded-full border border-line bg-mist text-ink-mute md:-right-5 md:bottom-auto md:top-1/2 md:left-auto md:-translate-y-1/2 md:translate-x-0"
                >
                  <ArrowRight className="size-[18px] rotate-90 md:rotate-0" strokeWidth={1.5} />
                </span>
              )}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
