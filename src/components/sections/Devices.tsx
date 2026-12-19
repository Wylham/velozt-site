import Image from "next/image";
import { Laptop, Smartphone, Tablet, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Scaled } from "@/components/vitrine/Scaled";
import type { ScreenKey } from "@/components/vitrine/sizes";

const labels: { icon: LucideIcon; title: string }[] = [
  { icon: Laptop, title: "Computadores" },
  { icon: Tablet, title: "Tablets" },
  { icon: Smartphone, title: "Celulares" },
];

/** O palco tem 1000 × 500 unidades; as posições abaixo estão nessa escala e viram porcentagem. */
const STAGE = { width: 1000, height: 500 };

type Device = {
  screen: ScreenKey;
  frame: string;
  /** Tamanho da imagem da moldura, em pixels. */
  size: [number, number];
  /** O vão transparente da tela na moldura, em pixels: x, y, largura e altura. */
  hole: [number, number, number, number];
  /** Onde a moldura inteira fica no palco: esquerda, topo e largura, em unidades. */
  place: [number, number, number];
};

// O notebook atrás, à direita; o tablet à esquerda; o celular na frente, entre os dois.
const devices: Device[] = [
  { screen: "notebook", frame: "/dispositivos/macbook.png", size: [1920, 1440], hole: [235, 248, 1449, 946], place: [276.5, -92.6, 756.6] },
  { screen: "tablet", frame: "/dispositivos/ipad-landscape.png", size: [1042, 797], hole: [35, 37, 966, 722], place: [0, 150, 440] },
  { screen: "telefone", frame: "/dispositivos/iphone.png", size: [1920, 1440], hole: [699, 167, 522, 1106], place: [162.7, 90.6, 611.7] },
];

const pct = (value: number, total: number) => `${(value / total) * 100}%`;

function DeviceOnStage({ screen, frame, size: [frameWidth, frameHeight], hole: [x, y, w], place: [left, top, width] }: Device) {
  const k = width / frameWidth;
  return (
    <>
      <div className="absolute" style={{ left: pct(left + x * k, STAGE.width), top: pct(top + y * k, STAGE.height), width: pct(w * k, STAGE.width) }}>
        <Scaled screen={screen} />
      </div>
      <Image
        src={frame}
        alt=""
        width={frameWidth}
        height={frameHeight}
        sizes="(min-width: 900px) 660px, 75vw"
        className="pointer-events-none absolute h-auto max-w-none select-none"
        style={{ left: pct(left, STAGE.width), top: pct(top, STAGE.height), width: pct(width, STAGE.width) }}
      />
    </>
  );
}

export function Devices() {
  return (
    <section aria-labelledby="dispositivos-titulo" className="overflow-hidden py-24 lg:py-32">
      <Container>
        <SectionHeading
          id="dispositivos-titulo"
          title={
            <>
              <em>Liberdade</em> para acompanhar sua operação
            </>
          }
        >
          Acompanhe e registre pedidos utilizando diferentes dispositivos, com uma experiência pensada para a rotina de
          atendimento.
        </SectionHeading>

        {/* As molduras dos três aparelhos com as telas do PDV desenhadas por cima, em vetor (componentes da vitrine). */}
        <div
          role="img"
          aria-label="PDV da Velozt no tablet, no celular e no notebook: salão com as mesas abertas e a conta da mesa ao lado"
          className="relative isolate mx-auto mt-10 w-full max-w-[860px] md:mt-14"
          style={{ aspectRatio: `${STAGE.width} / ${STAGE.height}` }}
        >
          {devices.map((device) => (
            <DeviceOnStage key={device.screen} {...device} />
          ))}
        </div>

        <ul className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-3">
          {labels.map(({ icon: Icon, title }) => (
            <li key={title} className="flex items-center gap-2 text-[15px] font-medium text-ink-soft">
              <Icon className="size-[18px] text-ink-mute" strokeWidth={1.5} aria-hidden />
              {title}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center text-[13px] text-ink-mute">Telas reais do sistema, com dados de demonstração.</p>
      </Container>
    </section>
  );
}
