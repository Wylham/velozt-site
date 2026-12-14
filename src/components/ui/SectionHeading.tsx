import type { ReactNode } from "react";

export function SectionHeading({
  id, title, children, invert = false, className = "",
}: { id?: string; title: ReactNode; children?: ReactNode; invert?: boolean; className?: string }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      {/* O trecho em <em> leva a cor da marca: o título fica em dois tons. */}
      <h2
        id={id}
        className={`font-hero text-3xl font-semibold leading-[1.12] sm:text-4xl lg:text-[2.5rem] [&_em]:not-italic ${
          invert ? "text-white [&_em]:text-aqua" : "text-ink [&_em]:text-brand-600"
        }`}
      >
        {title}
      </h2>
      {children && <p className={`mt-5 text-lg leading-relaxed ${invert ? "text-white/75" : "text-ink-soft"}`}>{children}</p>}
    </div>
  );
}
