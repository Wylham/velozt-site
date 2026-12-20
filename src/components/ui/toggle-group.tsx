"use client";

import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { cn } from "cn";

/*
 * Toggle Group do shadcn (estilo base-nova, sobre o Base UI), com as cores do site. Fica a cargo de quem usa
 * o visual de cada item; aqui vêm o comportamento (setas, foco, aria-pressed) e a escolha única.
 */

/** Grupo de escolha única: clicar no item já marcado não desmarca (sempre há um valor). */
export function ToggleGroup<T extends string>({
  value, onValueChange, className, children, ...props
}: Omit<ToggleGroupPrimitive.Props, "value" | "onValueChange" | "multiple"> & { value: T; onValueChange: (value: T) => void }) {
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      value={[value]}
      onValueChange={(next) => {
        if (next[0]) onValueChange(next[0] as T);
      }}
      className={cn("flex items-center", className)}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive>
  );
}

export function ToggleGroupItem({ className, ...props }: Toggle.Props) {
  return <Toggle data-slot="toggle-group-item" className={cn("outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2", className)} {...props} />;
}
