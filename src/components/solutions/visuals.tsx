import type { ReactNode } from "react";
import {
  CancelCrop,
  DayPanelCrop,
  ExceptionsCrop,
  ItemBuilderCrop,
  PaymentsCrop,
  PreBillCrop,
  ProductsOperatorsCrop,
  ShiftCloseCrop,
  SplitCrop,
  TabCrop,
  TicketsCrop,
  TransferCrop,
} from "@/components/vitrine/crops";

/*
 * Ilustrações das etapas da jornada nas páginas de solução: recortes das telas do sistema (components/vitrine/crops),
 * com os mesmos componentes e textos do PDV, em tamanho real, para continuarem legíveis no celular (as telas
 * inteiras, escaladas, não ficam). Contam a mesma história: a mesa 4 de Carla e Rafael e a mesa 9 dividida em três.
 * São só imagem: fora da leitura de tela, do foco e do clique.
 */

function Stage({ children }: { children: ReactNode }) {
  return (
    <div aria-hidden inert className="rounded-2xl bg-mist p-3 sm:p-8">
      {/* O tema do sistema vale só dentro de .vitrine; o fundo fica o do palco. */}
      <div className="vitrine @container pointer-events-none select-none" style={{ backgroundColor: "transparent" }}>
        {children}
      </div>
    </div>
  );
}

const visuals = {
  "conta-da-mesa": <TabCrop />,
  transferencia: <TransferCrop />,
  "pre-conta": <PreBillCrop />,
  "item-completo": <ItemBuilderCrop />,
  "tickets-por-setor": <TicketsCrop />,
  cancelamento: <CancelCrop />,
  divisao: <SplitCrop />,
  "pagamento-fracionado": <PaymentsCrop />,
  "fechamento-turno": <ShiftCloseCrop />,
  "painel-do-dia": <DayPanelCrop />,
  "produtos-e-operadores": <ProductsOperatorsCrop />,
  excecoes: <ExceptionsCrop />,
};

export type JourneyVisualKey = keyof typeof visuals;

export function JourneyVisual({ visual }: { visual: JourneyVisualKey }) {
  return <Stage>{visuals[visual]}</Stage>;
}
