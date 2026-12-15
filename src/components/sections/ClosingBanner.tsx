import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";

// Faixa de fechamento da landing: foto do salão cheio, com o azul da marca escurecendo
// o lado do texto. O padding de baixo compensa o rodapé, que sobe por cima da seção.
export function ClosingBanner() {
  return (
    <section id="comecar" aria-labelledby="comecar-titulo" className="relative isolate overflow-hidden bg-brand-900">
      {/* No desktop a foto fica mais estreita (e limitada em largura) para não ampliar demais
          e cortar o grupo; o degradê dentro dela esconde a borda e protege o texto. */}
      <div className="absolute inset-0 -z-10 lg:left-auto lg:w-[58%] lg:max-w-[1100px]">
        <Image
          src="/images/cta-food-service.jpg"
          alt="Amigos conversando e rindo à mesa de um restaurante"
          fill
          sizes="(max-width: 1024px) 100vw, 1100px"
          className="object-cover object-[62%_center] lg:object-[center_45%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-brand-900 from-25% via-brand-900/70 to-brand-900/5 lg:bg-gradient-to-r lg:from-brand-900 lg:from-0% lg:via-brand-900/50 lg:via-[30%] lg:to-transparent lg:to-[65%]"
        />
      </div>
      <Container className="flex min-h-[460px] flex-col justify-end pb-20 pt-52 lg:min-h-[420px] lg:justify-center lg:pb-24 lg:pt-12">
        <div>
          <h2
            id="comecar-titulo"
            className="max-w-[14ch] font-hero text-4xl font-semibold leading-[1.06] tracking-[-0.02em] text-white sm:max-w-none sm:text-5xl lg:text-[3.25rem]"
          >
            Acelere agora mesmo <br className="hidden sm:block" />
            seu Food Service
          </h2>
          <ButtonLink href={site.contact.whatsapp.href} size="lg" arrow className="mt-7 lg:mt-8">
            Começar agora
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
