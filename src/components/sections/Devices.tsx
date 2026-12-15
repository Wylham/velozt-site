import { Laptop, Smartphone, Tablet, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LaptopFrame, PhoneFrame, TabletFrame } from "@/components/mockups/DeviceFrames";

const labels: { icon: LucideIcon; title: string }[] = [
  { icon: Laptop, title: "Computadores" },
  { icon: Tablet, title: "Tablets" },
  { icon: Smartphone, title: "Celulares" },
];

export function Devices() {
  return (
    <section aria-labelledby="dispositivos-titulo" className="overflow-hidden py-24 lg:py-32">
      <Container>
        <SectionHeading id="dispositivos-titulo" title={<><em>Liberdade</em> para acompanhar sua operação</>}>
          Acompanhe e registre pedidos utilizando diferentes dispositivos, com uma experiência pensada para a rotina de atendimento.
        </SectionHeading>

        <div className="mx-auto mt-12 grid max-w-[1180px] gap-10 md:mt-16 md:flex md:items-end md:justify-center md:gap-[2%]">
          <LaptopFrame className="md:w-[58%] md:shrink-0" />
          <div className="flex items-end justify-center gap-2 md:contents">
            <TabletFrame className="w-[64%] md:w-[24%] md:shrink-0" />
            <PhoneFrame className="w-[34%] md:w-[11%] md:shrink-0" />
          </div>
        </div>

        <ul className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-3">
          {labels.map(({ icon: Icon, title }) => (
            <li key={title} className="flex items-center gap-2 text-[15px] font-medium text-ink-soft">
              <Icon className="size-[18px] text-ink-mute" strokeWidth={1.5} aria-hidden />{title}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center text-[13px] text-ink-mute">Telas ilustrativas com dados demonstrativos</p>
      </Container>
    </section>
  );
}
