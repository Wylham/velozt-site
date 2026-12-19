import { Scaled } from "@/components/vitrine/Scaled";
import type { ScreenKey } from "@/components/vitrine/sizes";

export function ScreenPanel({ screen, className = "" }: { screen: ScreenKey; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-line bg-white shadow-lift ${className}`}>
      <Scaled screen={screen} />
    </div>
  );
}
