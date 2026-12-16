import { Scaled } from "./Scaled";
import type { ScreenKey } from "./screens";

export function ScreenPanel({ screen, className = "" }: { screen: ScreenKey; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-line bg-white shadow-lift ${className}`}>
      <Scaled screen={screen} />
    </div>
  );
}
