import { useMemo, useState } from "react";

export type Segment = {
  label: string;
  sub?: string;
  icon: string;
};

/** 8 segments, index 0 sits at the top and runs clockwise. */
export const SEGMENTS: Segment[] = [
  { label: "10", sub: "VEs", icon: "🪙" },
  { label: "2", sub: "Gems", icon: "💎" },
  { label: "30", sub: "VEs", icon: "🪙" },
  { label: "1", sub: "Spin", icon: "🔄" },
  { label: "₹2 RS", sub: "(Gift Card)", icon: "🎫" },
  { label: "₹5 RS", sub: "(Gift Card)", icon: "🎫" },
  { label: "30", sub: "XP", icon: "🔷" },
  { label: "Loose", sub: "Better Luck Next Time", icon: "🍀" },
];

const SEG = 360 / SEGMENTS.length;

export function SpinWheel({
  spinsLeft,
  onSpinStart,
}: {
  spinsLeft: number;
  onSpinStart: () => void;
}) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);

  const wheelBackground = useMemo(() => {
    const stops = SEGMENTS.map((_, i) => {
      const color =
        i % 2 === 0 ? "oklch(0.97 0.005 250)" : "oklch(0.2 0.05 265)";
      return `${color} ${i * SEG}deg ${(i + 1) * SEG}deg`;
    }).join(", ");
    return `conic-gradient(from ${-SEG / 2}deg, ${stops})`;
  }, []);

  const spin = () => {
    if (spinning || spinsLeft <= 0) return;
    setSpinning(true);
    onSpinStart();
    const target = Math.floor(Math.random() * SEGMENTS.length);
    const next = rotation + 360 * 5 + (360 - target * SEG) - (rotation % 360);
    setRotation(next);
    window.setTimeout(() => setSpinning(false), 4200);
  };

  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      {/* pointer */}
      <div className="relative z-20 mx-auto -mb-3 h-9 w-7 sm:h-11 sm:w-9">
        <div
          className="gold-surface h-full w-full gold-ring"
          style={{ clipPath: "polygon(50% 100%, 0 0, 100% 0)" }}
        />
      </div>

      {/* outer rim */}
      <div className="gold-surface gold-ring relative aspect-square w-full rounded-full p-[3%]">
        <div className="relative h-full w-full rounded-full bg-background p-[2.5%]">
          {/* rim dots */}
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-gold-soft"
              style={{
                transform: `rotate(${i * 30}deg) translateY(-48%) translate(-50%, -50%)`,
                transformOrigin: "0 0",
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
                className="absolute left-1/2 top-0 h-1/2 w-px origin-bottom bg-gold/30"
                style={{ transform: `rotate(${i * SEG + SEG / 2}deg)` }}
              />
            ))}

            {SEGMENTS.map((s, i) => (
              <div
                key={s.label + i}
                className="absolute left-1/2 top-1/2 h-1/2 w-24 origin-top -translate-x-1/2 sm:w-28"
                style={{ transform: `rotate(${i * SEG}deg) translateY(-100%)` }}
              >
                <div
                  className="flex flex-col items-center gap-0.5 pt-[10%] text-center"
                  style={{ transform: `rotate(${0}deg)` }}
                >
                  <span className="text-lg leading-none sm:text-2xl">{s.icon}</span>
                  <span
                    className={`text-[0.7rem] font-extrabold leading-tight sm:text-base ${
                      i % 2 === 0 ? "text-background" : "text-foreground"
                    }`}
                  >
                    {s.label}
                  </span>
                  {s.sub && (
                    <span
                      className={`max-w-[6rem] text-[0.55rem] leading-tight sm:text-xs ${
                        i % 2 === 0 ? "text-background/70" : "text-muted-foreground"
                      }`}
                    >
                      {s.sub}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* hub */}
          <div className="absolute inset-0 grid place-items-center">
            <button
              type="button"
              onClick={spin}
              disabled={spinning || spinsLeft <= 0}
              aria-label="Spin the wheel"
              className="gold-surface gold-ring grid aspect-square w-[32%] place-items-center rounded-full border-4 border-gold-soft/70 text-center text-sm font-black uppercase leading-tight tracking-wide transition-transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-70 sm:text-xl"
            >
              {spinsLeft <= 0 ? (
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
      <div className="relative mx-auto -mt-[6%] h-10 w-[70%] rounded-[50%] border border-gold/50 bg-surface shadow-[0_18px_40px_-20px_oklch(0_0_0/0.9)] sm:h-14" />
    </div>
  );
}
