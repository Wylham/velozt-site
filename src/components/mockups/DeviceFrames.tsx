import { Scaled } from "./Scaled";
import type { ScreenKey } from "./screens";

export function ScreenPanel({ screen, className = "" }: { screen: ScreenKey; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-line bg-white shadow-lift ${className}`}>
      <Scaled screen={screen} />
    </div>
  );
}

export function LaptopFrame({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-[1750/1067] overflow-hidden ${className}`}>
      <Scaled screen="dashboard" frame={{
        src: "/dispositivos/macbook.png",
        screenClassName: "left-[8.5%] top-[1.1%] h-[88.7%] w-[83%]",
        imageClassName: "-left-[4.86%] -top-[22%] h-[135%] w-[109.72%]",
      }} />
    </div>
  );
}

export function TabletFrame({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-[1042/797] overflow-hidden ${className}`}>
      <Scaled screen="mesas" frame={{
        src: "/dispositivos/ipad-landscape.png",
        screenClassName: "left-[3.36%] top-[4.64%] flex h-[90.59%] w-[92.71%] items-center rounded-[3%] bg-white",
        imageClassName: "inset-0 h-full w-full",
      }} />
    </div>
  );
}

export function PhoneFrame({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-[556/1130] overflow-hidden ${className}`}>
      <Scaled screen="telefone" frame={{
        src: "/dispositivos/iphone.png",
        screenClassName: "left-[3.2%] top-[1%] h-[98%] w-[93.6%] rounded-[10%]",
        imageClassName: "-left-[122.7%] -top-[13.7%] h-[127.4%] w-[345.3%]",
      }} />
    </div>
  );
}
