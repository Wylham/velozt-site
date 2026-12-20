"use client";

import { useEffect, useRef, useState } from "react";
import type ScreenComponent from "./screens";
import { Skeleton } from "@/components/ui/skeleton";
import { SCREEN_SIZES, type ScreenKey } from "./sizes";

/**
 * Uma tela da vitrine, desenhada no tamanho real e reduzida por CSS até a largura disponível: o texto e os
 * traços continuam vetoriais, nítidos em qualquer tela. Reserva o espaço desde o HTML; o código das telas só
 * baixa quando a moldura chega perto da área visível (`eager`: na hora, para o topo da página). É só imagem:
 * fica fora da leitura de tela, do foco e do clique.
 */
export function Scaled({ screen, eager = false, className = "" }: { screen: ScreenKey; eager?: boolean; className?: string }) {
  const [width, height] = SCREEN_SIZES[screen];
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [Screen, setScreen] = useState<typeof ScreenComponent | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.ResizeObserver) return;
    let disposed = false;
    // Uma falha da ilustração não deve derrubar a página inteira.
    async function loadScreen() {
      try {
        const { default: Component } = await import("./screens");
        if (!disposed) setScreen(() => Component);
      } catch {
        if (!disposed) window.addEventListener("online", loadScreen, { once: true });
      }
    }
    const resize = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width));
    const start = () => {
      resize.observe(el);
      void loadScreen();
    };
    let observer: IntersectionObserver | null = null;
    if (eager || !window.IntersectionObserver) start();
    else {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer?.disconnect();
          start();
        },
        { rootMargin: "600px 0px" },
      );
      observer.observe(el);
    }
    return () => {
      disposed = true;
      window.removeEventListener("online", loadScreen);
      observer?.disconnect();
      resize.disconnect();
    };
  }, [width, eager]);

  return (
    <div ref={ref} aria-hidden inert className={`relative w-full overflow-hidden bg-white ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      {scale > 0 && Screen ? (
        <div className="vitrine pointer-events-none absolute top-0 left-0 origin-top-left select-none" style={{ width, height, transform: `scale(${scale})` }}>
          <Screen screen={screen} />
        </div>
      ) : (
        <ScreenSkeleton />
      )}
    </div>
  );
}

/**
 * Enquanto o código da tela baixa: um esboço genérico de tela do sistema (título, dois destaques e um grid),
 * em proporções da moldura, para a área não ficar em branco.
 */
function ScreenSkeleton() {
  return (
    <div className="absolute inset-0 flex flex-col gap-[3%] p-[2.5%]">
      <Skeleton className="h-[5%] w-[22%]" />
      <Skeleton className="h-[4%] w-[40%]" />
      <div className="grid h-[22%] grid-cols-2 gap-[2%]">
        <Skeleton className="h-full rounded-xl" />
        <Skeleton className="h-full rounded-xl" />
      </div>
      <Skeleton className="h-[12%] rounded-xl" />
      <div className="grid flex-1 grid-cols-2 gap-[2%]">
        <Skeleton className="h-full rounded-xl" />
        <Skeleton className="h-full rounded-xl" />
      </div>
    </div>
  );
}
