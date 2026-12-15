"use client";

import React from "react";
import { brlShort } from "@/lib/format";

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Valor em reais (centavos) que conta até o novo número quando muda.
 * `from` faz a primeira exibição já contar a partir dele (ex.: 0).
 * Leitores de tela recebem só o valor final; com "reduzir movimento", troca direto.
 */
export function AnimatedPrice({ value, from, duration = 650, className = "" }: { value: number; from?: number; duration?: number; className?: string }) {
  const [shown, setShown] = React.useState(from ?? value);
  const ref = React.useRef<HTMLSpanElement>(null);
  // Valor exato do último quadro: se o usuário alternar no meio, a contagem continua dali.
  const current = React.useRef(from ?? value);

  React.useEffect(() => {
    const start = current.current;
    if (start === value) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || rect.bottom <= 0 || rect.top >= window.innerHeight || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      current.current = value;
      setShown(value);
      return;
    }
    // Entre valores redondos, os quadros intermediários também ficam em reais inteiros.
    const step = start % 100 === 0 && value % 100 === 0 ? 100 : 1;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      const v = start + (value - start) * easeOutCubic(t);
      current.current = t < 1 ? v : value;
      setShown(t < 1 ? Math.round(v / step) * step : value);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      <span aria-hidden>{brlShort(shown)}</span>
      <span className="sr-only">{brlShort(value)}</span>
    </span>
  );
}
