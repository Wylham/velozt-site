import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "light";

const styles: Record<Variant, string> = {
  primary: "bg-brand-600 text-white hover:bg-brand-700",
  secondary: "border border-line bg-white text-ink hover:border-brand-200 hover:bg-brand-50",
  light: "bg-white text-brand-700 hover:bg-brand-50",
};

const sizes = { md: "h-12 px-6 text-[15px]", sm: "h-10 px-4 text-[14px]" } as const;

export function ButtonLink({
  href, children, variant = "primary", size = "md", arrow = false, pill = false, className = "",
}: { href: string; children: ReactNode; variant?: Variant; size?: keyof typeof sizes; arrow?: boolean; pill?: boolean; className?: string }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 ${pill ? "rounded-full" : "rounded-[10px]"} font-medium transition-[background-color,border-color,color,scale] duration-150 ease-[var(--ease-out)] active:scale-[0.98] ${sizes[size]} ${styles[variant]} ${className}`}
    >
      {children}
      {arrow && <ArrowRight className="size-4" aria-hidden />}
    </a>
  );
}
