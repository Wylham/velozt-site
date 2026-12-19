import type { ReactNode } from "react";
import { CashScreen } from "./CashScreen";
import { DashboardScreen } from "./DashboardScreen";
import { FiscalScreen } from "./FiscalScreen";
import { MenuScreen } from "./MenuScreen";
import { OrderScreen } from "./OrderScreen";
import { PaymentScreen } from "./PaymentScreen";
import { PhoneOrderScreen } from "./PhoneOrderScreen";
import { ReportsScreen } from "./ReportsScreen";
import { TableMapScreen } from "./TableMapScreen";

export type ScreenKey = "dashboard" | "mesas" | "pedidos" | "caixa" | "relatorios" | "cardapio" | "pagamentos" | "fiscal";

const screens: Record<ScreenKey | "telefone", ReactNode> = {
  dashboard: <DashboardScreen />,
  mesas: <TableMapScreen />,
  pedidos: <OrderScreen />,
  caixa: <CashScreen />,
  relatorios: <ReportsScreen />,
  cardapio: <MenuScreen />,
  pagamentos: <PaymentScreen />,
  fiscal: <FiscalScreen />,
  telefone: <PhoneOrderScreen />,
};

export default function Screen({ screen }: { screen: ScreenKey | "telefone" }) {
  return screens[screen];
}
