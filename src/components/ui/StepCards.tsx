import { Icon3D, type Icon3DName } from "@/components/ui/Icon3D";
import { SiteLink } from "@/components/ui/SiteLink";

export type Step = {
  icon: Icon3DName;
  title: string;
  text: string;
  /** Com link, o card ganha o hover da AbacatePay: sobe com sombra suave e o ícone inclina. */
  href?: string;
  /** Marca o passo da página atual. */
  current?: boolean;
};

/** A partir de onde cabem quatro colunas: títulos de uma palavra cabem em lg; títulos longos pedem xl. */
const fourColumns = { lg: "lg:grid-cols-4", xl: "xl:grid-cols-4" } as const;

/**
 * Passos numerados no padrão da AbacatePay: card branco com borda fina, ícone 3D e número no canto.
 * A partir de 640px o card é vertical, com o ícone acima do título. No celular vira uma linha, com o
 * ícone pequeno ao lado do texto (como a lista do checkout deles), para os passos não tomarem duas telas.
 */
export function StepCards({
  steps, wideFrom = "xl", hover = false, borderless = false, className = "",
}: {
  steps: Step[];
  wideFrom?: keyof typeof fourColumns;
  /** Dá o hover dos cards com link também aos cards sem link (faixa de passos da home). */
  hover?: boolean;
  /** Sem a borda fina: para fundos cinza, onde o card branco já se destaca sozinho. */
  borderless?: boolean;
  className?: string;
}) {
  return (
    <ol className={`grid gap-3 sm:grid-cols-2 sm:gap-5 ${fourColumns[wideFrom]} ${className}`}>
      {steps.map(({ icon, title, text, href, current }, i) => {
        const body = (
          <>
            <span aria-hidden className="absolute right-5 top-5 text-[13px] tabular-nums text-ink-mute sm:right-7 sm:top-7">
              {String(i + 1).padStart(2, "0")}
            </span>
            <Icon3D name={icon} size="step" className="transition-transform duration-500 ease-out motion-safe:group-hover:-rotate-3 motion-safe:group-hover:scale-[1.04]" />
            {/* No celular, o respiro à direita deixa o título longe do número. */}
            <div className="min-w-0 pr-8 sm:mt-6 sm:pr-0">
              <h3 className="text-[17px] font-medium leading-snug text-ink sm:text-xl">{title}</h3>
              {current && <p className="mt-1 text-[13px] font-medium text-brand-600">Você está aqui</p>}
              <p className="mt-1 text-[15px] leading-relaxed text-ink-soft sm:mt-2">{text}</p>
            </div>
          </>
        );
        const ring = current ? "ring-1 ring-inset ring-brand-200" : borderless ? "" : "ring-1 ring-inset ring-line";
        const card = `relative flex h-full items-start gap-4 rounded-[20px] bg-white p-5 sm:block sm:rounded-3xl sm:px-8 sm:py-9 ${ring}`;
        const lift = `group ${card} transition-[translate,box-shadow] duration-500 ease-out hover:shadow-[0_16px_32px_-16px_rgb(17_24_39/0.25)] motion-safe:hover:-translate-y-2`;
        return (
          <li key={title}>
            {href ? (
              <SiteLink href={href} className={lift}>
                {body}
              </SiteLink>
            ) : (
              <div className={hover ? lift : card}>{body}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
