"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cn } from "cn";

/*
 * Tabs do shadcn (estilo base-nova, sobre o Base UI), com as cores do site. O Base UI cuida das funções
 * (tablist, setas, Home/End, ligação entre aba e painel); o visual de cada aba fica com quem usa, pelo
 * atributo `data-active` da aba selecionada.
 */

export function Tabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return <TabsPrimitive.Root data-slot="tabs" className={className} {...props} />;
}

/** As setas trocam de aba na hora (como antes): `activateOnFocus` ligado por padrão. */
export function TabsList({ className, activateOnFocus = true, ...props }: TabsPrimitive.List.Props) {
  return <TabsPrimitive.List data-slot="tabs-list" activateOnFocus={activateOnFocus} className={className} {...props} />;
}

export function TabsTab({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-tab"
      className={cn("outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2", className)}
      {...props}
    />
  );
}

export function TabsPanel({ className, ...props }: TabsPrimitive.Panel.Props) {
  return <TabsPrimitive.Panel data-slot="tabs-panel" className={cn("outline-none", className)} {...props} />;
}
