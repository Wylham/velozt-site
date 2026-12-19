import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";

// Faixa de fechamento da landing. A foto tem gente de ponta a ponta (o garçom fica à
// esquerda), então no desktop ela começa depois da coluna do texto e a borda esquerda se
// funde no azul da marca; no celular ela ocupa o topo e o texto vem embaixo.
export function ClosingBanner() {
  return (
    <section id="comecar" aria-labelledby="comecar-titulo" className="relative isolate overflow-hidden bg-brand-950">
      <div className="absolute inset-x-0 top-0 -z-10 h-[64%] md:inset-y-0 md:left-[28%] md:h-auto">
        <Image
          src="/images/cta-food-service.jpg"
          alt="Garçom mostrando o pedido no tablet para um grupo de amigos à mesa de um bar"
          fill
          unoptimized
          className="object-cover object-[42%_20%] md:object-[center_12%]"
        />
        {/* Celular: a foto se funde no azul onde começa o texto. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-brand-950 via-brand-950/35 via-[30%] to-transparent md:hidden"
        />
        {/* Desktop: a borda esquerda some suave no azul, sem cobrir o garçom. */}
        <div
          aria-hidden
          className="absolute inset-0 hidden bg-linear-to-r from-brand-950 via-brand-950/45 via-[14%] to-transparent to-[34%] md:block"
        />
        {/* Desktop: leve escurecida geral para a foto conversar com o azul do rodapé. */}
        <div aria-hidden className="absolute inset-0 hidden bg-brand-950/15 md:block" />
      </div>
      <Container className="flex min-h-[560px] flex-col justify-end pb-10 pt-64 sm:min-h-[620px] sm:pt-80 md:min-h-[clamp(440px,34vw,560px)] md:justify-center md:py-14">
        <div className="max-w-md md:max-w-[22rem] lg:max-w-md">
          <h2
            id="comecar-titulo"
            className="text-[2rem] font-medium leading-[1.1] tracking-[-0.02em] text-white sm:text-[2.5rem] lg:text-[2.75rem]"
          >
            Acelere agora mesmo seu Food Service
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-white/70 lg:text-base">
            Mesas, pedidos, conta e pagamento no mesmo sistema. Fale com a gente e comece hoje.
          </p>
          <ButtonLink href={site.contact.whatsapp.href} arrow className="mt-6 lg:mt-7">
            Começar agora
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
