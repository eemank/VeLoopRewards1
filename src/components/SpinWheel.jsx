import { useMemo, useRef, useState } from "react";
import { RewardBadge } from "@/components/RewardBadge";

/** 9 segments, index 0 sits at the top and runs clockwise. */
export const SEGMENTS = [
  { label: "10", sub: "VEs", kind: "ve", title: "10 VEs", chance: 29, reward: { ves: 10 } },
  { label: "2", sub: "Gems", kind: "gem", title: "2 Gems", chance: 9, reward: { gems: 2 } },
  { label: "30", sub: "VEs", kind: "ve", title: "30 VEs", chance: 5, reward: { ves: 30 } },
  { label: "1", sub: "Spin", kind: "spin", title: "Free Spin", chance: 12, reward: { spins: 1 } },
  {
    label: "₹2 RS",
    sub: "(Gift Card)",
    kind: "gift",
    title: "Gift Card ₹2",
    chance: 0.001,
    reward: {},
  },
  {
    label: "₹5 RS",
    sub: "(Gift Card)",
    kind: "gift",
    title: "Gift Card ₹5",
    chance: 0.0001,
    reward: {},
  },
  { label: "10", sub: "XP", kind: "xp", title: "10 XP", chance: 22, reward: { xp: 10 } },
  { label: "30", sub: "XP", kind: "xp", title: "30 XP", chance: 10, reward: { xp: 30 } },
  {
    label: "Lose",
    sub: "Better Luck Next Time",
    kind: "loose",
    title: "Lose",
    chance: 12.9989,
    reward: {},
  },
];

const SEG = 360 / SEGMENTS.length;
const SPIN_MS = 4200;

function pickWeightedIndex() {
  const total = SEGMENTS.reduce((sum, s) => sum + s.chance, 0);
  let roll = Math.random() * total;
  for (let i = 0; i < SEGMENTS.length; i += 1) {
    roll -= SEGMENTS[i].chance;
    if (roll <= 0) return i;
  }
  return SEGMENTS.length - 1;
}

export function SpinWheel({ spinsLeft, onSpinStart, onResult }) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const timer = useRef(null);

  const wheelBackground = useMemo(() => {
    const stops = SEGMENTS.map((_, i) => {
      const color = i % 2 === 0 ? "oklch(0.19 0.045 265)" : "oklch(0.95 0.005 250)";
      return `${color} ${i * SEG}deg ${(i + 1) * SEG}deg`;
    }).join(", ");
    return `conic-gradient(from ${-SEG / 2}deg, ${stops})`;
  }, []);

  const spin = () => {
    if (spinning || spinsLeft <= 0) return;
    setSpinning(true);
    onSpinStart?.();

    const target = pickWeightedIndex();
    // land the winning segment under the top pointer, with a small random offset
    const jitter = (Math.random() - 0.5) * (SEG * 0.6);
    const next = rotation - (rotation % 360) + 360 * 5 + (360 - target * SEG) + jitter;
    setRotation(next);

    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setSpinning(false);
      onResult?.(SEGMENTS[target]);
    }, SPIN_MS);
  };

  return (
    <div className="relative mx-auto w-full max-w-[32rem]">
      {/* pointer */}
      <div className="relative z-20 mx-auto -mb-3 h-9 w-7 sm:h-12 sm:w-9">
        <div
          className="gold-surface gold-ring h-full w-full rounded-b-full"
          style={{ clipPath: "polygon(50% 100%, 0 0, 100% 0)" }}
        />
      </div>

      {/* outer rim */}
      <div className="gold-surface gold-ring relative aspect-square w-full rounded-full p-[2%]">
        <div className="relative h-full w-full rounded-full bg-[oklch(0.14_0.035_265)] p-[3%] shadow-[inset_0_0_40px_oklch(0_0_0/0.7)]">
          {/* rim dots */}
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-gold-soft shadow-[0_0_8px_var(--gold)]"
              style={{
                transform: `translate(-50%, -50%) rotate(${i * 30}deg) translateY(-48.5%)`,
              }}
            />
          ))}

          <div
            className="relative h-full w-full rounded-full transition-transform duration-[4000ms] ease-[cubic-bezier(0.15,0.9,0.15,1)]"
            style={{ background: wheelBackground, transform: `rotate(${rotation}deg)` }}
          >
            {/* dividers */}
            {SEGMENTS.map((_, i) => (
              <span
                key={`d-${i}`}
                className="absolute bottom-1/2 left-1/2 h-1/2 w-px origin-bottom bg-gold/25"
                style={{ transform: `rotate(${i * SEG + SEG / 2}deg)` }}
              />
            ))}

            {/* labels: placed radially, then counter-rotated to stay upright */}
            {SEGMENTS.map(({ label, sub, kind }, i) => (
              <div
                key={label + i}
                className="pointer-events-none absolute inset-0"
                style={{ transform: `rotate(${i * SEG}deg)` }}
              >
                <div
                  className="absolute left-1/2 top-[6%] flex w-20 flex-col items-center gap-1 text-center sm:w-28"
                  style={{ transform: `translateX(-50%) rotate(${-i * SEG}deg)` }}
                >
                  <RewardBadge kind={kind} size={26} />
                  <span
                    className={`text-[0.7rem] font-extrabold leading-tight sm:text-base ${
                      i % 2 === 0 ? "text-foreground" : "text-[oklch(0.16_0.04_265)]"
                    }`}
                  >
                    {label}
                  </span>
                  {sub && (
                    <span
                      className={`text-[0.5rem] leading-tight sm:text-[0.7rem] ${
                        i % 2 === 0
                          ? "text-muted-foreground"
                          : "text-[oklch(0.16_0.04_265)]/70"
                      }`}
                    >
                      {sub}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* hub */}
          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <button
              type="button"
              onClick={spin}
              disabled={spinning || spinsLeft <= 0}
              aria-label="Spin the wheel"
              className="coin-badge pointer-events-auto grid aspect-square w-[34%] place-items-center rounded-full border-[3px] border-gold-soft/80 text-center text-xs font-black uppercase leading-tight tracking-wide transition-transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-70 sm:text-xl"
            >
              {spinning ? (
                <span>Spinning…</span>
              ) : spinsLeft <= 0 ? (
                <span>No Spins</span>
              ) : (
                <span>
                  Spin
                  <br />
                  Now
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* pedestal */}
      <div className="relative -mt-[7%]">
        <div className="mx-auto h-8 w-[62%] rounded-[50%] border-2 border-gold/70 shadow-[0_0_35px_-6px_var(--gold)] sm:h-12" />
        <div className="mx-auto -mt-4 h-6 w-[54%] rounded-[50%] bg-[oklch(0.18_0.04_265)] shadow-[0_18px_40px_-16px_oklch(0_0_0/0.9)] sm:h-8" />
      </div>
    </div>
  );
}
