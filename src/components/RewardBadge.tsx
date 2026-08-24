import { Clover, CreditCard, Gem, RefreshCw } from "lucide-react";

export type RewardKind = "ve" | "gem" | "xp" | "spin" | "gift" | "loose";

/** Circular medallion badges matching the VELOOP reward iconography. */
export function RewardBadge({ kind, size = 40 }: { kind: RewardKind; size?: number }) {
  const box = { width: size, height: size };
  const icon = Math.round(size * 0.5);

  if (kind === "ve") {
    return (
      <span
        className="coin-badge grid shrink-0 place-items-center rounded-full font-black"
        style={{ ...box, fontSize: Math.round(size * 0.45) }}
      >
        V
      </span>
    );
  }
  if (kind === "xp") {
    return (
      <span
        className="blue-badge grid shrink-0 place-items-center rounded-full font-black tracking-tight"
        style={{ ...box, fontSize: Math.round(size * 0.34) }}
      >
        XP
      </span>
    );
  }
  if (kind === "gem") {
    return (
      <span className="grid shrink-0 place-items-center" style={box}>
        <Gem style={{ width: icon * 1.5, height: icon * 1.5 }} className="text-[oklch(0.68_0.18_258)]" />
      </span>
    );
  }
  if (kind === "spin") {
    return (
      <span
        className="grid shrink-0 place-items-center rounded-full border-2 border-gold/60 bg-surface-2"
        style={box}
      >
        <RefreshCw style={{ width: icon, height: icon }} className="text-gold" />
      </span>
    );
  }
  if (kind === "gift") {
    return (
      <span className="coin-badge grid shrink-0 place-items-center rounded-lg" style={box}>
        <CreditCard style={{ width: icon, height: icon }} />
      </span>
    );
  }
  return (
    <span className="grid shrink-0 place-items-center" style={box}>
      <Clover style={{ width: icon * 1.5, height: icon * 1.5 }} className="text-gold" />
    </span>
  );
}
