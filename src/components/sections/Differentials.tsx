import Image from "next/image";
import { Clock, Code, FolderInput, MapPin, Puzzle, Rocket, type LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";

/* Só o que a Velozt garante na contratação: os mesmos fatos dos planos e das dúvidas frequentes. */
const items: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: MapPin,
    title: "Suporte local em Goiás e região",
    text: "Equipe própria que atende em todo o estado de Goiás e região, perto da sua operação.",
  },
  {
    icon: Clock,
    title: "Atendimento até as 22h",
    text: "Das 8h às 18h, com plantão das 18h às 22h, inclusive em fins de semana e feriados.",
  },
  {
    icon: Rocket,
    title: "Implantação em até 7 dias úteis",
    text: "Da contratação à Velozt funcionando na sua operação.",
  },
  {
    icon: FolderInput,
    title: "Migração e treinamento",
    text: "Trazemos os dados do seu sistema atual e preparamos a equipe para o dia a dia.",
  },
  {
    icon: Code,
    title: "Desenvolvimento próprio",
    text: "Quem faz o sistema é a mesma empresa que atende você, sem intermediários.",
  },
  {
    icon: Puzzle,
    title: "Só o que a operação pede",
    text: "No plano Entrada, você adiciona módulos conforme a necessidade e não paga pelo que não usa.",
  },
];

/** Degradê do azul do bloco (brand-900) para transparente, em degraus que imitam uma curva suave, sem ponta marcada. */
const fade = (direction: string) =>
  `linear-gradient(${direction}, rgb(11 31 92) 0%, rgb(11 31 92 / 0.96) 8%, rgb(11 31 92 / 0.86) 17%, rgb(11 31 92 / 0.68) 27%, rgb(11 31 92 / 0.46) 38%, rgb(11 31 92 / 0.25) 50%, rgb(11 31 92 / 0.1) 62%, rgb(11 31 92 / 0.02) 74%, rgb(11 31 92 / 0) 85%)`;

export function Differentials() {
  return (
    // Fundo azul de ponta a ponta da tela: a foto ocupa a esquerda e se dissolve no azul.
    <section id="diferenciais" aria-labelledby="diferenciais-titulo">
      <div className="@container relative overflow-hidden bg-brand-900 text-white lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* No desktop a foto passa um pouco da coluna e some por baixo do início do texto: o chef aparece inteiro, com menos zoom. */}
        <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:w-[56%]">
          <Image
            src="/images/chef-cozinha.jpg"
            alt="Chef sorrindo, com a mão apoiada no fogão da cozinha do restaurante"
            fill
            priority
            quality={92}
            // A foto (recortada em 1,26:1, com o chef à esquerda) cobre a altura do bloco e fica mais larga que a área dela. No celular, a caixa 4:3
            // também corta as laterais. O `sizes` pede a largura que a foto ocupa de fato.
            sizes="(min-width: 1024px) 1400px, 100vw"
            className="object-cover object-[30%_center] lg:object-left"
          />
          {/* A foto se dissolve no azul em degraus suaves: para baixo no celular, para a direita no desktop. */}
          <div aria-hidden className="absolute inset-0 lg:hidden" style={{ backgroundImage: fade("to top") }} />
          <div aria-hidden className="absolute inset-0 hidden lg:block" style={{ backgroundImage: fade("to left") }} />
          {/* Vidro claro no estilo da Apple: branco translúcido sobre a foto desfocada, borda clara fina e brilho no alto. */}
          <span className="absolute bottom-6 left-5 flex items-center gap-2.5 rounded-full bg-white/80 py-2 pl-2.5 pr-4 text-[14px] font-medium text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_12px_32px_-8px_rgb(0_0_0/0.35)] ring-1 ring-inset ring-white/60 backdrop-blur-xl backdrop-brightness-[1.3] backdrop-saturate-[1.8] sm:left-8 lg:bottom-10 lg:left-10">
            <img src="/brand/icongradient-velozt.svg" alt="" className="size-6" />
            Equipe local em Goiás e região
          </span>
        </div>

        {/* À direita, o conteúdo termina na mesma margem das outras seções do site. */}
        <div className="relative px-5 pb-14 pt-10 sm:px-8 sm:pb-16 lg:col-start-2 lg:py-20 lg:pl-12 lg:pr-[max(2.5rem,calc(50cqw-568px))]">
          <SectionHeading
            id="diferenciais-titulo"
            size="lg"
            invert
            title={
              <>
                Do primeiro dia ao último pedido da noite, <em>a gente está por perto</em>
              </>
            }
          >
            Uma equipe própria em Goiás e região, que implanta, treina e atende o seu Food Service de perto.
          </SectionHeading>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-12">
            {items.map(({ icon: Icon, title, text }) => (
              // O mesmo hover dos cards de passos (StepCards): o card sobe com sombra suave e o ícone inclina.
              <li
                key={title}
                className="group flex gap-3 rounded-[20px] bg-white p-5 text-ink transition-[translate,box-shadow] duration-500 ease-out hover:shadow-[0_16px_32px_-16px_rgb(0_0_0/0.45)] motion-safe:hover:-translate-y-2 sm:p-6"
              >
                <Icon
                  className="mt-0.5 size-5 shrink-0 text-brand-600 transition-transform duration-500 ease-out motion-safe:group-hover:-rotate-3 motion-safe:group-hover:scale-[1.04]"
                  strokeWidth={1.75}
                  aria-hidden
                />
                <div>
                  <h3 className="text-[17px] font-medium leading-snug">{title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <ButtonLink href={site.contact.whatsapp.href} variant="light" arrow className="mt-10">
            Falar com um especialista
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
