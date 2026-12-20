"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { Info } from "lucide-react";
import { cn } from "cn";
import type { ReactNode } from "react";

/*
 * Popover do shadcn (estilo base-nova, sobre o Base UI), com as cores do site. Abre ao passar o mouse e
 * também com toque ou teclado (o tooltip não funciona no toque), e fecha com Esc ou clique fora.
 */

export function InfoHint({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <PopoverPrimitive.Root>
      <PopoverPrimitive.Trigger
        openOnHover
        delay={120}
        closeDelay={80}
        aria-label={`Mais sobre ${label}`}
        className={cn(
          "inline-grid size-5 shrink-0 place-items-center rounded-full text-ink-mute outline-none transition-colors duration-150 hover:text-brand-600 focus-visible:ring-2 focus-visible:ring-brand-500 data-popup-open:text-brand-600",
          className,
        )}
      >
        <Info className="size-4" strokeWidth={1.75} aria-hidden />
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner side="top" sideOffset={8} collisionPadding={12} className="z-50">
          <PopoverPrimitive.Popup
            className="max-w-[18rem] origin-(--transform-origin) rounded-xl border border-line bg-white px-3.5 py-2.5 text-[13px] leading-relaxed text-ink-soft shadow-lift outline-none transition-[opacity,scale] duration-150 ease-[var(--ease-out)] data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
          >
            {children}
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
