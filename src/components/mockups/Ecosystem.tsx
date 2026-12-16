import type { CSSProperties } from "react";
import { ChartNoAxesColumn, CircleDollarSign, Monitor, Package, ReceiptText, type LucideIcon } from "lucide-react";

/* Ecossistema da tela de login: os módulos da Velozt em volta da marca. */
const modules: { label: string; icon: LucideIcon; pos: CSSProperties }[] = [
  { label: "PDV", icon: Monitor, pos: { left: "14%", top: "10%" } },
  { label: "Gestão", icon: ChartNoAxesColumn, pos: { right: "8%", top: "24%" } },
  { label: "Financeiro", icon: CircleDollarSign, pos: { left: "2%", top: "60%" } },
  { label: "Estoque", icon: Package, pos: { right: "2%", top: "66%" } },
  { label: "Emissão fiscal", icon: ReceiptText, pos: { left: "26%", top: "84%" } },
];

export function Ecosystem({ className = "" }: { className?: string }) {
  return (
    <div className={`relative h-[360px] overflow-hidden sm:h-[420px] ${className}`} role="img" aria-label="PDV, gestão, financeiro, estoque e emissão fiscal conectados na Velozt">
      {/* Os anéis somem antes da borda do bloco, para não aparecerem cortados. */}
      <div aria-hidden className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,#000_40%,transparent_70%)]">
      <svg className="absolute left-1/2 top-1/2 -ml-[400px] -mt-[300px]" width="800" height="600" viewBox="0 0 800 600">
        {[100, 150, 220, 290, 360].map((r, i) => (
          <circle key={r} cx="400" cy="300" r={r} fill="none" stroke="#0042bf" strokeOpacity={0.08 - i * 0.012} strokeWidth="1.5" />
        ))}
      </svg>
      </div>

      {/* A marca num bloco branco, do mesmo material dos módulos: sem degradê nem brilho. */}
      <div className="absolute left-1/2 top-1/2 -ml-16 -mt-16 grid size-32 place-items-center rounded-[32px] bg-white shadow-[0_16px_32px_-12px_rgb(17_24_39/0.16)] sm:-ml-[72px] sm:-mt-[72px] sm:size-36 sm:rounded-[36px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/icongradient-velozt.svg" alt="" className="w-14 sm:w-16" />
      </div>

      {modules.map(({ label, icon: Icon, pos }) => (
        <div
          key={label}
          aria-hidden
          className="absolute flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-white px-4 py-3 text-[14px] font-semibold text-ink shadow-[0_12px_32px_-8px_rgb(0_27_110/0.16)] sm:gap-2.5 sm:px-5 sm:py-4 sm:text-[15px]"
          style={pos}
        >
          <Icon className="size-[18px] text-brand-700 sm:size-5" strokeWidth={1.75} />
          {label}
        </div>
      ))}
    </div>
  );
}
