import Image from "next/image";
import { Laptop, Smartphone, Tablet, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const labels: { icon: LucideIcon; title: string }[] = [
  { icon: Laptop, title: "Computadores" },
  { icon: Tablet, title: "Tablets" },
  { icon: Smartphone, title: "Celulares" },
];

export function Devices() {
  return (
    <section aria-labelledby="dispositivos-titulo" className="overflow-hidden py-24 lg:py-32">
      <Container>
        <SectionHeading
          id="dispositivos-titulo"
          title={
            <>
              <em>Liberdade</em> para acompanhar sua operação
            </>
          }
        >
          Acompanhe e registre pedidos utilizando diferentes dispositivos, com uma experiência pensada para a rotina de
          atendimento.
        </SectionHeading>

        {/* Foto dos três aparelhos com telas reais do PDV, já montadas na imagem (perspectiva do notebook inclusa). */}
        <Image
          src="/dispositivos/pdv-dispositivos.jpg"
          alt="PDV da Velozt no tablet, no celular e no notebook: salão com as mesas abertas e a comanda da mesa ao lado"
          width={2400}
          height={1117}
          quality={92}
          sizes="(min-width: 900px) 860px, 100vw"
          className="mx-auto mt-10 h-auto w-full max-w-[860px] md:mt-14"
        />

        <ul className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-3">
          {labels.map(({ icon: Icon, title }) => (
            <li key={title} className="flex items-center gap-2 text-[15px] font-medium text-ink-soft">
              <Icon className="size-[18px] text-ink-mute" strokeWidth={1.5} aria-hidden />
              {title}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center text-[13px] text-ink-mute">Telas reais do sistema, com dados de demonstração.</p>
      </Container>
    </section>
  );
}
