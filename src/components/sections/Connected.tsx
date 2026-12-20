"use client";

import { useEffect, useRef, useState } from "react";
import { Icon3D, type Icon3DName } from "@/components/ui/Icon3D";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps: { icon: Icon3DName; title: string; text: string }[] = [
  {
    icon: "comanda",
    title: "Pedido",
    text: "Lançado na mesa, no balcão ou no delivery, já com as observações do cliente.",
  },
  {
    icon: "pedido",
    title: "Produção",
    text: "Chega sozinho à cozinha, ao bar ou à chapa. O garçom volta para o salão.",
  },
  {
    icon: "caixa",
    title: "Caixa",
    text: "A conta chega pronta: divida como a mesa quiser, receba em PIX, cartão ou dinheiro e feche o turno.",
  },
  {
    icon: "estoque",
    title: "Estoque",
    text: "Entradas e saídas de insumos no mesmo sistema, sem planilha à parte.",
  },
  {
    icon: "dashboard",
    title: "Gestão",
    text: "Vendas, caixa e financeiro na mesma base, com os números do dia na mão.",
  },
];

/** Quanto de rolagem cada passo ocupa enquanto a seção fica presa na tela. */
const STEP_SCROLL = 55; // svh

/**
 * A seção fica presa na tela enquanto a página rola, e o percurso da rolagem troca os passos
 * um a um, com a barra de progresso acompanhando. Sem JavaScript, mostra o primeiro passo.
 */
export function Connected() {
  const runRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const run = runRef.current;
    if (!run) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const distance = run.offsetHeight - window.innerHeight;
      const progress = distance > 0 ? Math.min(1, Math.max(0, -run.getBoundingClientRect().top / distance)) : 0;
      barRef.current?.style.setProperty("transform", `scaleX(${progress})`);
      setActive(Math.min(steps.length - 1, Math.floor(progress * steps.length)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    // Bloco no azul do rodapé, de ponta a ponta, com os cantos arredondados só no topo.
    <section aria-labelledby="conectado-titulo">
      <div
        ref={runRef}
        className="rounded-t-[28px] bg-brand-900 text-white sm:rounded-t-[40px] lg:rounded-t-[48px]"
        style={{ height: `calc(100svh + ${steps.length * STEP_SCROLL}svh)` }}
      >
        <div className="sticky top-0 flex h-svh items-center overflow-hidden">
          {/* No desktop, o passo ocupa a altura do texto da esquerda: o ícone começa na linha do título
              e a última linha do passo termina na do subtítulo. A barra fica fora dessa conta. */}
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="relative">
              <SectionHeading
                id="conectado-titulo"
                size="lg"
                invert
                title={
                  <>
                    Quando tudo se conecta, <em>tudo anda mais rápido.</em>
                  </>
                }
              >
                Na Velozt, o que o garçom lança segue sozinho para a produção e o caixa. Estoque e financeiro ficam na
                mesma base, e a gestão enxerga tudo junto. Sem papel passando de mão em mão.
              </SectionHeading>
              <span
                aria-hidden
                className="relative mt-10 block h-0.5 w-full max-w-[280px] overflow-hidden rounded-full bg-white/20 lg:absolute lg:left-0 lg:top-full"
              >
                <span
                  ref={barRef}
                  className="absolute inset-0 origin-left bg-white"
                  style={{ transform: "scaleX(0)" }}
                />
              </span>
            </div>

            {/* Os passos ocupam a mesma célula, e só o ativo aparece. A coluna encosta na margem direita do conteúdo. */}
            <ol className="grid lg:w-full lg:max-w-[500px] lg:justify-self-end">
              {steps.map(({ icon, title, text }, i) => {
                const state =
                  i === active
                    ? "opacity-100"
                    : i < active
                      ? "pointer-events-none opacity-0 -translate-y-4"
                      : "pointer-events-none opacity-0 translate-y-6";
                return (
                  <li
                    key={title}
                    aria-current={i === active ? "step" : undefined}
                    className={`flex flex-col justify-between [grid-area:1/1] transition-[opacity,translate] duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:transition-none ${state}`}
                  >
                    <Icon3D name={icon} size="showcase" align="top" />
                    <div className="mt-7 sm:mt-8 lg:mt-6">
                      <h3 className="font-hero text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.5rem]">
                        {title}
                      </h3>
                      <p className="mt-3 text-lg leading-relaxed text-white/75">{text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </Container>
        </div>
      </div>
    </section>
  );
}
