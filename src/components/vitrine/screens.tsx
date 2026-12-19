import type { ReactNode } from "react";
import { CardapioScreen, FiscalScreen } from "./screens/Backoffice";
import { CaixaScreen } from "./screens/Cash";
import { DashboardScreen } from "./screens/Dashboard";
import { MesasScreen, NotebookScreen, PagamentosScreen, PedidosScreen, TabletScreen, TelefoneScreen } from "./screens/Pdv";
import type { ScreenKey } from "./sizes";

/** As telas da vitrine por chave; o Scaled carrega este arquivo só quando a tela vai aparecer. */
const screens: Record<ScreenKey, ReactNode> = {
  dashboard: <DashboardScreen />,
  relatorios: <DashboardScreen />,
  mesas: <MesasScreen />,
  pedidos: <PedidosScreen />,
  pagamentos: <PagamentosScreen />,
  caixa: <CaixaScreen />,
  cardapio: <CardapioScreen />,
  fiscal: <FiscalScreen />,
  notebook: <NotebookScreen />,
  tablet: <TabletScreen />,
  telefone: <TelefoneScreen />,
};

export default function Screen({ screen }: { screen: ScreenKey }) {
  return screens[screen];
}
