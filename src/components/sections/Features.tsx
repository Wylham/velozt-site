"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/Tabs";
import { ScreenPanel } from "@/components/mockups/DeviceFrames";
import { OnlineMenuPreview } from "@/components/mockups/OnlineMenuPreview";
import { features } from "@/content";

export function Features() {
  const [active, setActive] = useState<string>(features[0].id);

  return (
    <section id="funcionalidades" aria-labelledby="funcionalidades-titulo" className="py-24 lg:py-32">
      <Container>
        <SectionHeading id="funcionalidades-titulo" title={<><em>Tudo para a rotina do salão</em>, em um só lugar</>} />
        <Tabs
          value={active}
          onValueChange={(value) => setActive(String(value))}
          orientation="vertical"
          className="mt-14 grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12"
        >
          <TabsList aria-label="Funcionalidades" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
            {features.map((f) => (
              <TabsTab
                key={f.id}
                value={f.id}
                className="flex shrink-0 items-center gap-3 rounded-[10px] px-4 py-3 text-left text-[15px] font-medium text-ink-soft transition-colors duration-150 hover:bg-mist data-active:bg-brand-50 data-active:text-brand-700 lg:w-full"
              >
                <f.icon className="size-[18px] shrink-0" strokeWidth={1.5} aria-hidden />
                <span>{f.label}</span>
              </TabsTab>
            ))}
          </TabsList>
          {features.map((current) => (
            <TabsPanel key={current.id} value={current.id} className="min-w-0">
              <h3 className="max-w-2xl font-hero font-semibold text-2xl leading-snug sm:text-[1.75rem]">
                {current.headline}
              </h3>
              <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {current.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-[15px] text-ink-soft">
                    <Check className="mt-0.5 size-[18px] shrink-0 text-brand-600" strokeWidth={1.75} aria-hidden />
                    {h}
                  </li>
                ))}
              </ul>
              {current.preview === "cardapio" ? (
                <div className="mt-9">
                  <OnlineMenuPreview />
                  <p className="mt-3 text-[13px] text-ink-mute">Prévia do cardápio online com produtos e preços demonstrativos</p>
                </div>
              ) : (
                <div className="mt-9 hidden sm:block">
                  <ScreenPanel screen={current.screen} />
                  <p className="mt-3 text-[13px] text-ink-mute">Tela ilustrativa com dados demonstrativos</p>
                </div>
              )}
            </TabsPanel>
          ))}
        </Tabs>
      </Container>
    </section>
  );
}
