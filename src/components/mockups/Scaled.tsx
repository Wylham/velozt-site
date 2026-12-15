"use client";

import { useEffect, useRef, useState } from "react";
import type ScreenComponent from "./screens";
import type { ScreenKey } from "./screens";

type Frame = {
  src: string;
  screenClassName: string;
  imageClassName: string;
};

/**
 * Reserva o espaço da ilustração desde o HTML. Só baixa e monta as telas quando
 * a moldura está próxima da área visível (e não está oculta no celular).
 */
export function Scaled({ screen, frame }: { screen: ScreenKey | "telefone"; frame?: Frame }) {
  const [width, height] = screen === "telefone" ? [360, 740] : [1000, 620];
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [Screen, setScreen] = useState<typeof ScreenComponent | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.IntersectionObserver || !window.ResizeObserver) return;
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
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      resize.observe(el);
      void loadScreen();
    }, { rootMargin: "600px 0px" });
    observer.observe(el);
    return () => {
      disposed = true;
      window.removeEventListener("online", loadScreen);
      observer.disconnect();
      resize.disconnect();
    };
  }, [width]);

  const content = (
    <div
      ref={ref}
      aria-hidden
      className="relative w-full overflow-hidden bg-mist"
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {scale > 0 && Screen ? (
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{ width, height, transform: `scale(${scale})` }}
        >
          <Screen screen={screen} />
        </div>
      ) : (
        <div className="absolute inset-0 grid place-items-center text-sm font-semibold text-brand-700">Velozt</div>
      )}
    </div>
  );

  if (!frame) return content;
  return (
    <>
      <div className={`absolute overflow-hidden ${frame.screenClassName}`}>{content}</div>
      {/* A moldura usa o mesmo observador da tela para evitar downloads antecipados. */}
      {scale > 0 && (
        <img
          src={frame.src}
          alt=""
          aria-hidden
          decoding="async"
          className={`pointer-events-none absolute max-w-none ${frame.imageClassName}`}
        />
      )}
    </>
  );
}
