import { MessageCircle } from "lucide-react";
import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { DemoForm } from "./DemoForm";

export function FinalCta() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="relative overflow-hidden bg-gradient-to-b from-white via-brand-50 to-brand-100 pb-32 pt-24 lg:pb-40 lg:pt-28"
    >
      <Container className="relative grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
        <div>
          <h2
            id="contato-titulo"
            className="max-w-xl font-hero text-3xl font-semibold leading-[1.12] text-ink sm:text-4xl lg:text-[2.5rem]"
          >
            Leve mais organização à <em className="not-italic text-brand-600">rotina do seu Food Service</em>
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
            Conte como funciona a sua operação e mostramos a Velozt na rotina do seu salão, do pedido ao fechamento do caixa.
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-[16px] leading-6 text-ink-soft">
            Prefere conversar agora?
            <a
              href={site.contact.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-brand-600 underline-offset-4 transition-colors duration-150 hover:text-brand-700 hover:underline"
            >
              <MessageCircle className="size-[18px] shrink-0" strokeWidth={2} aria-hidden />
              Chame no WhatsApp
            </a>
          </p>
        </div>
        <DemoForm />
      </Container>
    </section>
  );
}
