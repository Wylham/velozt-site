"use client";

import { useEffect, useRef, useState } from "react";

const businesses = ["Hamburguerias", "Pizzarias", "Lanchonetes", "Churrascarias", "Padarias", "Restaurantes"];

export function BusinessName() {
  const ref = useRef<HTMLSpanElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!ref.current || !window.IntersectionObserver) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let interval: number | undefined;
    const update = () => {
      window.clearInterval(interval);
      if (!visible || document.hidden || motion.matches) return;
      interval = window.setInterval(() => setIndex((i) => (i + 1) % businesses.length), 2000);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(ref.current);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);
    return () => {
      window.clearInterval(interval);
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  return (
    <span ref={ref} className="mt-1 block overflow-hidden pb-[0.12em] text-brand-700">
      <span key={index} className="hero-business block">{businesses[index]}</span>
    </span>
  );
}
