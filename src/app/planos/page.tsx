import type { Metadata } from "next";
import { MarketingRoute } from "@/components/layout/MarketingRoute";
import { Plans } from "@/components/sections/Plans";

export const metadata: Metadata = {
  title: "Planos e preços",
  description: "Compare os planos Entrada, Prato principal e Menu premium da Velozt, com valores mensais e anuais.",
};

export default function PlanosPage() {
  return <MarketingRoute><Plans /></MarketingRoute>;
}
