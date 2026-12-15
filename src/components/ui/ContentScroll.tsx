"use client";

import { useEffect } from "react";

/** Anima cada bloco uma vez, sem ocultar as seções antes da rolagem. */
export function ContentScroll() {
  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Basta a primeira interseção, inclusive para blocos mais altos que a tela.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-scroll-in-view", "");
        observer.unobserve(entry.target);
      }
    });

    const blocks = document.querySelectorAll(
      "#conteudo > section:not(#inicio):not(#faq):not(#contato) > .mx-auto > *",
    );
    for (const block of blocks) {
      const items = block.querySelectorAll(":scope > li");
      if (items.length) items.forEach((item) => observer.observe(item));
      else observer.observe(block);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
