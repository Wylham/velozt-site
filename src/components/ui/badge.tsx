import type { ComponentProps } from "react";
import { cn } from "cn";

/*
 * Badge do shadcn (estilo base-nova), com as cores do site: um só formato de selo para "Mais popular",
 * descontos e categorias do blog. Os tokens do shadcn só existem dentro de `.vitrine`, por isso as cores
 * aqui são as da marca.
 */

const variants = {
  /** Azul da marca, texto branco. */
  default: "bg-brand-600 text-white",
  /** Fundo azul-claro, texto azul: categorias e rótulos discretos. */
  soft: "bg-brand-50 text-brand-700",
  /** Branco com texto azul, para usar sobre fundos azuis. */
  light: "bg-white text-brand-700 ring-1 ring-brand-100",
  /** Verde de economia. */
  success: "bg-ok text-white",
} as const;

const sizes = {
  sm: "gap-1 px-2.5 py-0.5 text-xs",
  md: "gap-1.5 px-3 py-1 text-[13px]",
  lg: "gap-1.5 px-5 py-2 text-sm",
} as const;

export type BadgeVariant = keyof typeof variants;

export function Badge({
  variant = "default", size = "sm", className, ...props
}: ComponentProps<"span"> & { variant?: BadgeVariant; size?: keyof typeof sizes }) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex w-fit shrink-0 items-center justify-center whitespace-nowrap rounded-full font-semibold transition-colors duration-300 [&>svg]:pointer-events-none [&>svg]:shrink-0",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
