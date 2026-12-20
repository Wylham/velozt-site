"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "cn";
import { MoneyAmount } from "./dashboard-parts";

/*
 * Entrada do Dashboard da página inicial, guiada pela rolagem: cada bloco aparece quando entra na tela e,
 * nesse momento, os números dele contam até o valor final e os gráficos se desenham. Sem espera longa.
 * Com "reduzir movimento", tudo aparece pronto.
 */

export const DASH_TIMING = {
  /** Contagem dos números, a partir de quando o bloco aparece. */
  countDelay: 150,
  countDuration: 1600,
  /** Gráficos, a partir de quando o bloco aparece. */
  chartsDelay: 150,
  chartsDuration: 1200,
} as const;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Se o bloco em volta já apareceu. Fora de um `Reveal` (telas sem animação), vale sempre `true`. */
const InView = createContext(true);
export const useInView = () => useContext(InView);

/**
 * Bloco que aparece ao entrar na tela (uma vez só). `enabled` falso: só o elemento, parado.
 * O IntersectionObserver usa a posição real na tela, então funciona mesmo com a vitrine reduzida por CSS.
 */
export function Reveal({ enabled, className, children }: { enabled: boolean; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(!enabled);

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    if (prefersReducedMotion() || !window.IntersectionObserver) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setShown(true);
      },
      // Dispara um pouco antes da borda de baixo, para o bloco já estar subindo quando fica bem visível.
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [enabled]);

  return (
    <div ref={ref} className={cn(className, enabled && (shown ? "dash-in" : "dash-pending"))}>
      <InView.Provider value={shown}>{children}</InView.Provider>
    </div>
  );
}

/** Conta de 0 até `value` quando o bloco aparece; com `step` > 1, os quadros intermediários andam em múltiplos dele. */
export function useCountUp(value: number, { step = 1 } = {}) {
  const inView = useInView();
  const [shown, setShown] = useState(() => (prefersReducedMotion() ? value : 0));

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setShown(value);
      return;
    }
    let raf = 0;
    const timer = window.setTimeout(() => {
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / DASH_TIMING.countDuration);
        // Arredonda para baixo: a contagem nunca passa do valor final.
        setShown(t < 1 ? Math.floor((value * easeOutCubic(t)) / step) * step : value);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, DASH_TIMING.countDelay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [inView, value, step]);

  return shown;
}

/** Número que conta até o valor, já formatado. */
export function CountUp({ value, format, step }: { value: number; format: (n: number) => string; step?: number }) {
  return <>{format(useCountUp(value, { step }))}</>;
}

/** Valor em destaque contando em reais inteiros; os centavos certos aparecem no último quadro. */
export function CountMoney({ cents }: { cents: number }) {
  return <MoneyAmount cents={useCountUp(cents, { step: 100 })} />;
}
