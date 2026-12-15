"use client";

import type { CSSProperties } from "react";
import { Check, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SalesPanel } from "@/components/mockups/SalesPanel";
import { SectorChip } from "@/components/mockups/mock-ui";
import { tabsOf, tabTotal, tableTotal, tabs } from "@/lib/demo-data";
import { brl } from "@/lib/format";
import { site } from "@/config/site";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const businesses = ["Hamburguerias", "Pizzarias", "Lanchonetes", "Churrascarias", "Padarias", "Restaurantes"];

export function Hero() {
  const mesa9 = tabs.find((t) => t.table === 9)!;
  const comanda = tabsOf(4)[1];
  const [businessIndex, setBusinessIndex] = useState(0);
  useEffect(() => {
    const interval = window.setInterval(() => {
      setBusinessIndex((current) => (current + 1) % businesses.length);
    }, 2000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section id="inicio" className="relative overflow-hidden pb-20 pt-10 sm:pt-14 lg:pb-28 lg:pt-12">
      <Container className="hero-content relative">
        <div className="hero-copy max-w-[46rem]">
          <h1 className="hero-title font-hero text-[2.35rem] font-semibold leading-[1.05] sm:text-[2.75rem] lg:text-[3.6rem]">
            {/*
            Seu restaurante merece uma gestão mais inteligente.
            */}
            <span className="block">A tecnologia que faz</span>
            <span className="mt-1 block overflow-hidden pb-[0.12em] text-brand-700" aria-live="polite">
              <span key={businesses[businessIndex]} className="hero-business block">
                {businesses[businessIndex]}
              </span>
            </span>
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

        <div className="hero-product relative isolate mx-auto mt-14 w-full max-w-[1280px] pb-10 pt-3 sm:mt-16 lg:mt-20 lg:pt-5">
          {/* Painel real do sistema numa moldura em tom da marca, como a vitrine do produto. */}
          <div className="anim-rise relative rounded-[28px] border border-brand-100 bg-brand-50 p-2 shadow-lift sm:p-3" style={delay(250)}>
            <SalesPanel />
          </div>

          <div className="anim-rise absolute -right-4 -top-20 hidden w-[232px] rounded-2xl border border-line bg-white p-4 shadow-lift lg:block" style={delay(400)}>
            <div className="flex items-center gap-2 text-[13px] font-medium">
              <span className="grid size-6 place-items-center rounded-full bg-mist text-ink-soft"><Send className="size-3.5" strokeWidth={1.75} /></span>
              Pedido enviado
            </div>
            <div className="mt-1 text-[12px] text-ink-mute">Mesa 4 · Comanda 2</div>
            <div className="mt-3 flex gap-1.5">
              <SectorChip sector="Chapa" /><SectorChip sector="Bar" />
            </div>
            <div className="mt-3 flex items-baseline justify-between border-t border-line pt-3 text-[12px]">
              <span className="text-ink-mute">{comanda.lines.reduce((s, l) => s + l.qty, 0)} itens</span>
              <span className="font-medium tabular-nums text-ink">{brl(tabTotal(comanda))}</span>
            </div>
          </div>

          <div className="anim-rise absolute -bottom-10 -left-6 hidden w-[240px] rounded-2xl border border-line bg-white p-4 shadow-lift lg:block" style={delay(460)}>
            <div className="flex items-center justify-between text-[13px] font-medium">
              Mesa 9
              <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">Pré-conta</span>
            </div>
            <div className="mt-1 text-[12px] text-ink-mute">{mesa9.lines.reduce((s, l) => s + l.qty, 0)} itens · conferência</div>
            <div className="mt-3 flex items-baseline justify-between border-t border-line pt-3">
              <span className="flex items-center gap-1.5 text-[12px] text-ink-mute"><Check className="size-3.5 text-ok" strokeWidth={1.75} />Dividir em 3</span>
              <span className="text-[16px] font-medium tabular-nums">{brl(tableTotal(9))}</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
