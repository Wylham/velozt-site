import type { CSSProperties } from "react";
import Image from "next/image";
import { BusinessName } from "./BusinessName";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-10 sm:pt-14 lg:pt-12">
      <Container className="hero-content relative">
        <div className="hero-copy max-w-[46rem]">
          <h1 className="hero-title font-hero text-[2.35rem] font-semibold leading-[1.05] sm:text-[2.75rem] lg:text-[3.6rem]">
            <span className="block">A tecnologia que faz</span>
            <BusinessName />
            <span className="block">faturarem mais</span>
          </h1>
          <p className="mt-6 max-w-[39rem] text-lg leading-relaxed text-ink-soft">
            Centralize atendimento, pedidos, estoque e financeiro em uma plataforma desenvolvida para simplificar e fazer crescer o seu Food Service.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={site.contact.whatsapp.href} size="lg" arrow>Solicitar demonstração</ButtonLink>
            <ButtonLink href="/plataforma" size="lg" variant="secondary">Conhecer a plataforma</ButtonLink>
          </div>
        </div>

        {/* Painel real do sistema numa moldura aberta embaixo: a seção termina e corta o painel, como na vitrine da AbacatePay. */}
        <div className="hero-product mx-auto mt-14 w-full max-w-[1280px] sm:mt-16 lg:mt-20">
          <div
            className="anim-rise rounded-t-[20px] bg-ink/[0.04] p-1.5 pb-0 sm:rounded-t-[32px] sm:p-3 sm:pb-0"
            style={delay(250)}
          >
            <div className="overflow-hidden rounded-t-[14px] bg-white shadow-[0_0_0_1px_rgb(17_24_39/0.05)] sm:rounded-t-[22px]">
              <Image
                src="/images/dashboard-velozt.png"
                alt="Dashboard da Velozt com faturamento, ticket médio, vendas por horário e evolução do mês"
                width={1920}
                height={1044}
                priority
                quality={92}
                sizes="(min-width: 1280px) 1280px, 100vw"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
