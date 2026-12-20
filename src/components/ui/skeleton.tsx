import type { ComponentProps } from "react";
import { cn } from "cn";

/** Skeleton do shadcn com as cores do site: bloco que pulsa de leve enquanto o conteúdo carrega. */
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="skeleton" aria-hidden className={cn("animate-pulse rounded-md bg-mist", className)} {...props} />;
}
