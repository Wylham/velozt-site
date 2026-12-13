import { Container } from "@/components/ui/Container";
import { DemoForm } from "./DemoForm";

export function FinalCta() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="relative overflow-hidden bg-brand-900 py-24 text-white lg:py-28"
    >
      <Container className="relative grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
        <div>
          <h2
            id="contato-titulo"
            className="max-w-xl font-hero text-3xl font-semibold leading-[1.12] sm:text-4xl lg:text-[2.5rem]"
          >
            Leve mais organização à rotina do seu Food Service
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">
            Conte como funciona a sua operação e mostramos a Velozt na rotina do seu salão, do pedido ao fechamento do caixa.
          </p>
        </div>
        <DemoForm />
      </Container>
    </section>
  );
}
