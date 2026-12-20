import type { ReactNode } from "react";
import { CaixaScreen, PdvReportScreen } from "./screens/Cash";
import { DashboardScreen, HomeDashboardScreen } from "./screens/Dashboard";
import { MesasScreen, NotebookScreen, PagamentosScreen, PedidosScreen, TabletScreen, TelefoneScreen } from "./screens/Pdv";
import { VendasScreen } from "./screens/Sales";
import type { ScreenKey } from "./sizes";

/** As telas da vitrine por chave; o Scaled carrega este arquivo só quando a tela vai aparecer. */
const screens: Record<ScreenKey, ReactNode> = {
  dashboard: <HomeDashboardScreen />,
  relatorios: <DashboardScreen />,
  "relatorio-pdv": <PdvReportScreen />,
  mesas: <MesasScreen />,
  pedidos: <PedidosScreen />,
  pagamentos: <PagamentosScreen />,
  caixa: <CaixaScreen />,
  // A tela Vendas do PDV reúne o tipo de documento e os cupons da venda.
  fiscal: <VendasScreen />,
  notebook: <NotebookScreen />,
  tablet: <TabletScreen />,
  telefone: <TelefoneScreen />,
};

export default function Screen({ screen }: { screen: ScreenKey }) {
  return screens[screen];
}
