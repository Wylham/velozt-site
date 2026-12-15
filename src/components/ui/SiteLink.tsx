"use client";

import Link, { useLinkStatus } from "next/link";
import { useState, type ComponentProps } from "react";
import { createPortal } from "react-dom";

// O menu pode fechar antes da resposta. O indicador fica fora dele e só
// aparece se a navegação demorar, sem cobrir o conteúdo que já está na tela.
function NavigationStatus() {
  const { pending } = useLinkStatus();
  if (!pending) return null;

  return createPortal(
    <div role="status" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1 bg-brand-gradient transition-opacity delay-150 starting:opacity-0">
      <span className="sr-only">Carregando página…</span>
    </div>,
    document.body,
  );
}

// Evita baixar todas as páginas do menu e do rodapé ao mesmo tempo.
export function SiteLink({ children, ...props }: Omit<ComponentProps<typeof Link>, "prefetch">) {
  const [intent, setIntent] = useState(false);
  return (
    <Link
      {...props}
      prefetch={intent ? null : false}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setIntent(true);
        props.onPointerEnter?.(event);
      }}
      onFocus={(event) => {
        setIntent(true);
        props.onFocus?.(event);
      }}
    >
      {children}
      <NavigationStatus />
    </Link>
  );
}
