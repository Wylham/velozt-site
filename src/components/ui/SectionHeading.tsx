import type { ReactNode } from "react";

export function SectionHeading({
  id, title, children, invert = false, size = "md", className = "",
}: {
  id?: string;
  title: ReactNode;
  children?: ReactNode;
  invert?: boolean;
  /** lg: título de destaque, para seções em que ele divide a tela com uma lista longa. */
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      {/* O trecho em <em> leva a cor da marca: o título fica em dois tons. */}
      <h2
        id={id}
        className={`font-hero font-semibold [&_em]:not-italic ${
          size === "lg" ? "text-4xl leading-[1.08] sm:text-5xl lg:text-[3.25rem]" : "text-3xl leading-[1.12] sm:text-4xl lg:text-[2.5rem]"
        } ${
          invert ? "text-white [&_em]:text-aqua" : "text-ink [&_em]:text-brand-600"
        }`}
      >
        {title}
      </h2>
      {children && <p className={`mt-5 text-lg leading-relaxed ${invert ? "text-white/75" : "text-ink-soft"}`}>{children}</p>}
    </div>
  );
}
