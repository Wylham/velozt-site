import type { Metadata } from "next";
import { Differentials } from "@/components/sections/Differentials";

export const metadata: Metadata = {
  title: "Por que a Velozt?",
  description:
    "Suporte local em Goiás e região, atendimento com plantão até as 22h, implantação em até 7 dias úteis, migração e treinamento da equipe.",
};

export default function DiferenciaisPage() {
  return <Differentials />;
}
