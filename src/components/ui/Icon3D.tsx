import Image from "next/image";
import { icons3d, type Icon3DName } from "@/lib/icons-3d";

export type { Icon3DName };

/** Caixas em 1,4:1, como as da AbacatePay. O `sizes` acompanha a largura, para o navegador baixar só o necessário. */
const tokens = {
  sm: { box: "h-[46px] w-16", sizes: "64px" }, // listas
  md: { box: "h-[74px] w-[104px]", sizes: "104px" }, // cards de passo
  lg: { box: "h-[94px] w-[132px]", sizes: "132px" }, // cards de destaque
  // Card de passo que vira linha no celular: pequeno ao lado do texto, médio acima do título a partir de 640px.
  step: { box: "h-[46px] w-16 sm:h-[74px] sm:w-[104px]", sizes: "(min-width: 640px) 104px, 64px" },
  // Ao lado dos números do painel do hero: quadrado, com cerca de duas vezes a altura do número, como na AbacatePay.
  kpi: { box: "size-16", sizes: "64px" },
  // Um passo por vez em destaque, na seção de rolagem presa da home.
  showcase: { box: "h-[94px] w-[132px] sm:h-[126px] sm:w-[176px]", sizes: "(min-width: 640px) 176px, 132px" },
} as const;

export type Icon3DSize = keyof typeof tokens;

const position = { start: "object-left-bottom", center: "object-bottom", top: "object-left-top" } as const;

type Props = {
  name: Icon3DName;
  size?: Icon3DSize;
  /** "start" encosta a arte à esquerda, alinhada ao texto; "center" serve a cards centralizados; "top" encosta à esquerda e no alto, para alinhar o topo da arte a um título vizinho. */
  align?: "start" | "center" | "top";
  className?: string;
  /** Sozinho, sem título que o nomeie: usa o texto alternativo do registro. Ao lado de um título, fica decorativo. */
  standalone?: boolean;
};

/**
 * Ícone 3D da Velozt, estático, no padrão da AbacatePay.
 * Os arquivos vêm recortados rente à arte: dentro da caixa fixa (sem layout shift), todos ficam
 * com a mesma altura e apoiados na base. Carrega sob demanda (lazy), como toda imagem sem `priority`.
 */
export function Icon3D({ name, size = "md", align = "start", className = "", standalone = false }: Props) {
  const icon = icons3d[name];
  const token = tokens[size];
  return (
    <span aria-hidden={standalone ? undefined : true} className={`relative block shrink-0 ${token.box} ${className}`}>
      <Image
        src={icon.src}
        alt={standalone ? icon.alt : ""}
        fill
        sizes={token.sizes}
        draggable={false}
        className={`select-none object-contain ${position[align]}`}
      />
    </span>
  );
}
