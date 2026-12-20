import { SiteLink } from "@/components/ui/SiteLink";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "light";

const styles: Record<ButtonVariant, string> = {
  primary: "bg-brand-600 text-white hover:bg-brand-700",
  secondary: "border border-line bg-white text-ink hover:border-brand-200 hover:bg-brand-50",
  light: "bg-white text-brand-700 hover:bg-brand-50",
};

// lg: botões do hero, com texto maior na mesma altura (como na AbacatePay).
const sizes = {
  lg: "h-12 px-6 text-[18px] tracking-[-0.01em] sm:h-14 sm:px-7 sm:text-[20px]",
  md: "h-12 px-6 text-[16px]",
  sm: "h-10 px-4 text-[14px]",
} as const;

export type ButtonSize = keyof typeof sizes;

/** Classes do botão do site, para links (`ButtonLink`) e botões de verdade (ex.: o que abre a demonstração). */
export const buttonClass = ({ variant = "primary", size = "md", pill = true }: { variant?: ButtonVariant; size?: ButtonSize; pill?: boolean } = {}) =>
  `inline-flex items-center justify-center gap-2 ${pill ? "rounded-full" : "rounded-[10px]"} font-medium transition-[background-color,border-color,color,scale] duration-150 ease-[var(--ease-out)] active:scale-[0.98] ${sizes[size]} ${styles[variant]}`;

export const ButtonArrow = ({ size = "md" }: { size?: ButtonSize }) => <ArrowRight className={size === "lg" ? "size-5" : "size-4"} aria-hidden />;

export function ButtonLink({
  href, children, variant = "primary", size = "md", arrow = false, pill = true, className = "",
}: { href: string; children: ReactNode; variant?: ButtonVariant; size?: ButtonSize; arrow?: boolean; pill?: boolean; className?: string }) {
  // Links externos (ex.: WhatsApp) abrem em nova aba.
  const external = /^https?:\/\//.test(href);
  const Anchor = external ? "a" : SiteLink;
  return (
    <Anchor
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`${buttonClass({ variant, size, pill })} ${className}`}
    >
      {children}
      {arrow && <ButtonArrow size={size} />}
    </Anchor>
  );
}
