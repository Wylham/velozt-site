"use client";

import Image from "next/image";
import { useState } from "react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/Tabs";
import { categories, ESTABLISHMENT, products } from "@/lib/demo-data";
import { brl } from "@/lib/format";

const tabs = categories.map((category) => ({ id: category.toLowerCase(), label: category }));

const descriptions: Record<string, string> = {
  salada: "Alface romana, parmesão, croutons e molho Caesar.",
  parmegiana: "Filé empanado, molho de tomate e queijo gratinado. Acompanha arroz.",
  risoto: "Arroz cremoso com cogumelos salteados e parmesão.",
  hamburguer: "Hambúrguer na chapa, queijo e molho da casa no pão brioche.",
  batata: "Batatas com casca, assadas com ervas.",
  suco: "Laranja espremida na hora.",
  refri: "Consulte os sabores disponíveis no dia.",
  chopp: "Chopp claro servido gelado.",
  tiramisu: "Creme de mascarpone, café e cacau.",
};

export function OnlineMenuPreview() {
  const [category, setCategory] = useState("pratos");

  return (
    <section aria-labelledby="menu-preview-title" className="@container overflow-hidden rounded-2xl border border-line bg-white shadow-lift">
      <header className="grid bg-brand-50 @min-[34rem]:grid-cols-[0.8fr_1.2fr]">
        <div className="flex flex-col justify-center px-5 py-6 @min-[34rem]:px-8">
          <p className="text-sm font-semibold text-brand-700">Cardápio online</p>
          <h4 id="menu-preview-title" className="mt-2 font-hero text-3xl font-semibold tracking-tight @min-[34rem]:text-4xl">{ESTABLISHMENT.name}</h4>
        </div>
        <div className="relative min-h-36 @min-[34rem]:min-h-48">
          <Image
            src="/images/cardapio/cantina-bella.webp"
            alt="Filé à parmegiana com arroz, risoto de cogumelos e salada Caesar"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1023px) 55vw, 500px"
            className="object-cover object-[center_58%]"
          />
        </div>
      </header>

      <Tabs value={category} onValueChange={(value) => setCategory(String(value))}>
        <TabsList aria-label="Categorias do cardápio" className="flex flex-wrap gap-2 border-b border-line px-4 py-4 @min-[34rem]:px-6">
          {tabs.map((tab) => (
            <TabsTab
              key={tab.id}
              value={tab.id}
              className="min-h-10 rounded-full border border-line px-3.5 text-sm font-semibold text-ink-soft transition-colors hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700 data-active:border-brand-600 data-active:bg-brand-600 data-active:text-white data-active:hover:text-white"
            >
              {tab.label}
            </TabsTab>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsPanel key={tab.id} value={tab.id} tabIndex={0} className="bg-mist p-4 @min-[34rem]:p-6">
            <ul className="grid gap-3 @min-[34rem]:grid-cols-2">
              {products
                .filter((product) => product.category.toLowerCase() === tab.id)
                .map((item) => (
                  <li key={item.id} className="flex flex-col gap-2 rounded-xl border border-line bg-white p-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="font-semibold text-ink">{item.name}</p>
                      <p className="text-sm font-semibold whitespace-nowrap text-brand-700 tabular-nums">
                        {item.variants ? `A partir de ${brl(item.price)}` : brl(item.price)}
                      </p>
                    </div>
                    <p className="text-sm text-ink-soft">{descriptions[item.id]}</p>
                    {item.variants ? <p className="mt-auto pt-1 text-xs text-ink-mute">{item.variants.join(" · ")}</p> : null}
                  </li>
                ))}
            </ul>
          </TabsPanel>
        ))}
      </Tabs>
    </section>
  );
}
