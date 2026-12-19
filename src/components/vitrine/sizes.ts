/** As telas da vitrine e o tamanho real de cada uma (em px CSS), antes da escala. */
export type ScreenKey =
  | "dashboard"
  | "mesas"
  | "pedidos"
  | "caixa"
  | "relatorios"
  | "relatorio-pdv"
  | "pagamentos"
  | "fiscal"
  | "notebook"
  | "tablet"
  | "telefone";

export const SCREEN_SIZES: Record<ScreenKey, readonly [number, number]> = {
  dashboard: [1536, 900],
  mesas: [1280, 800],
  pedidos: [1280, 800],
  caixa: [1280, 800],
  relatorios: [1280, 1180],
  "relatorio-pdv": [1280, 900],
  pagamentos: [1280, 800],
  fiscal: [1280, 800],
  // Telas dos aparelhos: o vão de cada moldura em public/dispositivos (MacBook 1449 × 946, iPad deitado 966 × 722,
  // iPhone 522 × 1106), em tamanho de tela real.
  notebook: [1440, 940],
  tablet: [1180, 882],
  telefone: [390, 826],
};
