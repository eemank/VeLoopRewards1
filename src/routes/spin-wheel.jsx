import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  Bell,
  CalendarCheck,
  ChevronDown,
  CreditCard,
  Disc3,
  Gift,
  Info,
  LayoutDashboard,
  Lock,
  PartyPopper,
  PlusCircle,
  Receipt,
  Share2,
  Target,
  Ticket,
  TrendingUp,
  X,
} from "lucide-react";
import { SpinWheel, SEGMENTS } from "@/components/SpinWheel";
import { RewardBadge } from "@/components/RewardBadge";

export const Route = createFileRoute("/spin-wheel")({
  head: () => ({
    meta: [
      { title: "Spin the Wheel — VELOOP Rewards" },
      {
        name: "description",
        content:
          "Spin the VELOOP Rewards wheel to win VEs, gems, XP and gift cards. Track your spins and unlock more with daily check-ins.",
      },
      { property: "og:title", content: "Spin the Wheel — VELOOP Rewards" },
      {
        property: "og:description",
        content:
          "Spin the VELOOP Rewards wheel to win VEs, gems, XP and gift cards instantly.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SpinWheelPage,
});

const NAV = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Missions", icon: Target },
  { label: "Spin & Win", icon: PlusCircle, active: true },
  { label: "Rewards", icon: Gift },
  { label: "Transactions", icon: Receipt },
];

const REWARDS = SEGMENTS.map((s) => ({
  kind: s.kind,
  title: s.title,
  chance: `${s.chance}%`,
}));

const STEPS = [
  {
    n: "01",
    icon: Ticket,
    title: "Get a Spin",
    body: "Complete eligible activities to earn spins.",
  },
  {
    n: "02",
    icon: Disc3,
    title: "Spin the Wheel",
    body: "Use your spins to turn the wheel and discover rewards.",
  },
  {
    n: "03",
    icon: Gift,
    title: "Discover Your Reward",
    body: "The wheel stops on your reward instantly.",
  },
  {
    n: "04",
    icon: TrendingUp,
    title: "Keep Earning",
    body: "Complete more tasks and missions to earn more spins.",
  },
];

const EARN = [
  {
    id: "checkin",
    icon: CalendarCheck,
    title: "Daily Check-in",
    body: "Check-in daily to earn 1 spin",
    gain: "+1 Spin",
    cta: "Check-in",
    spins: 1,
    once: true,
  },
  {
    id: "share",
    icon: Share2,
    title: "Share VELOOP",
    body: "Share VELOOP with your friends",
    gain: "+1 Spin",
    cta: "Share",
    spins: 1,
    once: true,
  },
  {
    id: "transact",
    icon: CreditCard,
    title: "Make a Transaction",
    body: "Make any transaction to earn spins",
    gain: "+2 Spins",
    cta: "Transact",
    spins: 2,
    once: false,
  },
];

function SpinWheelPage() {
  const [spins, setSpins] = useState(3);
  const [balances, setBalances] = useState({ ves: 0, gems: 0, xp: 0 });
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [claimed, setClaimed] = useState([]);

  const handleResult = (segment) => {
    const r = segment.reward || {};
    setBalances((b) => ({
      ves: b.ves + (r.ves || 0),
      gems: b.gems + (r.gems || 0),
      xp: b.xp + (r.xp || 0),
    }));
    if (r.spins) setSpins((s) => s + r.spins);
    setResult(segment);
    setHistory((h) => [{ title: segment.title, at: Date.now() }, ...h].slice(0, 5));
  };

  const earn = (item) => {
    if (item.once && claimed.includes(item.id)) return;
    setSpins((s) => s + item.spins);
    if (item.once) setClaimed((c) => [...c, item.id]);
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-[#161827]/70 backdrop-blur-xl">
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-6">
            <a href="/spin-wheel" className="flex min-w-0 shrink-0 items-center gap-2">
              <span className="gold-surface grid h-9 w-9 shrink-0 place-items-center rounded-lg text-base font-black">
                V
              </span>
              <span className="min-w-0 leading-none">
                <span className="block truncate text-base font-black tracking-wide">VELOOP</span>
                <span className="block text-[0.6rem] tracking-[0.35em] text-muted-foreground">
                  REWARDS
                </span>
              </span>
            </a>
            <nav className="hidden items-center gap-1 lg:flex">
              {NAV.map(({ label, icon: Icon, active }) => (
                <button
                  key={label}
                  className={`flex items-center gap-2 rounded-md px-3 py-4 text-sm font-medium transition-colors ${
                    active
                      ? "border-b-2 border-gold text-gold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {label}
                </button>
              ))}
            </nav>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <button className="relative rounded-full p-2 text-muted-foreground hover:text-foreground">
              <Bell className="h-5 w-5" />
              <span className="gold-surface absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full text-[0.6rem] font-bold">
                2
              </span>
            </button>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-secondary text-xs font-bold">
                EA
              </span>
              <span className="hidden text-sm font-medium sm:block">Eeman Anjum</span>
              <ChevronDown className="hidden h-4 w-4 text-muted-foreground sm:block" />
            </div>
          </div>
        </div>
        <nav className="flex gap-1 overflow-x-auto border-t border-border/60 px-3 py-2 lg:hidden">
          {NAV.map(({ label, icon: Icon, active }) => (
            <button
              key={label}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
                active ? "gold-surface" : "bg-secondary text-muted-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-10">
        <h1 className="sr-only">VELOOP Rewards Spin &amp; Win</h1>

        {/* Hero copy */}
        <section className="text-center">
          <p className="text-xs font-bold tracking-[0.4em] text-gold">SPIN &amp; WIN</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Spin. Discover. <span className="gold-text">Get Rewarded.</span>
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Use your available spins and discover the reward waiting for you.
          </p>
        </section>

        {/* Hero */}
        <section className="grid items-center gap-6 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_minmax(0,15rem)]">
          <div className="order-2 flex flex-col gap-4 lg:order-1">
            <div className="glass rounded-2xl p-5">
              <p className="text-[0.7rem] font-semibold tracking-widest text-muted-foreground">
                YOUR BALANCE
              </p>
              <ul className="mt-4 space-y-3">
                {[
                  { kind: "ve", label: "VEs", value: balances.ves },
                  { kind: "gem", label: "Gems", value: balances.gems },
                  { kind: "xp", label: "XP", value: balances.xp },
                ].map((b) => (
                  <li key={b.label} className="flex items-center gap-3">
                    <RewardBadge kind={b.kind} size={30} />
                    <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">
                      {b.label}
                    </span>
                    <span className="text-lg font-black">{b.value}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass rounded-2xl p-5">
              <div className="flex items-center gap-4">
                <Ticket className="h-10 w-10 shrink-0 text-gold" />
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 text-[0.7rem] font-semibold tracking-widest text-muted-foreground">
                    AVAILABLE SPINS
                    <Info
                      className="h-3.5 w-3.5 cursor-help"
                      aria-label="Spins are earned by completing eligible activities. Each spin uses one credit."
                    />
                  </p>
                  <p className="flex items-baseline gap-2">
                    <span className="text-4xl font-black">
                      {String(spins).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-bold text-gold">SPINS</span>
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-start gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <p>Spin and win exciting rewards instantly.</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <SpinWheel
              spinsLeft={spins}
              onSpinStart={() => setSpins((s) => Math.max(0, s - 1))}
              onResult={handleResult}
            />
          </div>

          <div className="glass order-3 rounded-2xl p-5 lg:min-h-[34rem]">
            <p className="text-[0.7rem] font-semibold tracking-widest text-muted-foreground">
              RECENT SPINS
            </p>
            {history.length === 0 ? (
              <p className="mt-4 text-sm text-muted-foreground">
                No spins yet — give the wheel a turn.
              </p>
            ) : (
              <ul className="mt-4 space-y-2">
                {history.map((h) => (
                  <li
                    key={h.at}
                    className="glass flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm"
                  >
                    <span className="truncate font-semibold">{h.title}</span>
                    <span className="shrink-0 text-[0.7rem] text-muted-foreground">
                      {new Date(h.at).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Possible rewards */}
        <section className="glass rounded-2xl p-5 sm:p-7">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
            <div className="min-w-0">
              <h2 className="flex items-center gap-2 text-base font-black tracking-wide sm:text-xl">
                Rewards Probabilities:
                <Info
                  className="h-4 w-4 shrink-0 cursor-help text-muted-foreground"
                  aria-label="Each reward shows its real probability of being won on a single spin."
                />
              </h2>
            </div>
            <button className="flex shrink-0 items-center gap-2 rounded-lg border border-gold/50 px-3 py-2 text-xs font-semibold text-gold transition-colors hover:bg-gold/10 sm:px-4 sm:text-sm">
              View All Rewards <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <ul className="mt-6 grid grid-cols-3 gap-3 md:grid-cols-4 xl:grid-cols-9">
            {REWARDS.map((r) => (
              <li
                key={r.title + r.chance}
                className="glass flex flex-col items-center gap-2 rounded-xl p-4 text-center transition-colors hover:border-gold/40"
              >
                <RewardBadge kind={r.kind} size={44} />
                <p className="text-sm font-bold">{r.title}</p>
                <p className="mt-auto text-[0.7rem] text-muted-foreground">
                  <span className="font-semibold text-foreground">{r.chance}</span>{" "}
                  <span className="text-gold">Chance</span>
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* How spin works + earn more */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="glass rounded-2xl p-5 sm:p-7">
            <h2 className="text-lg font-black tracking-wide">HOW SPIN WORKS</h2>
            <span className="mt-2 block h-0.5 w-10 rounded-full bg-gold" />
            <ol className="mt-6 space-y-5">
              {STEPS.map(({ n, icon: Icon, title, body }) => (
                <li key={n} className="grid grid-cols-[auto_auto_minmax(0,1fr)] items-start gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/60 text-xs font-bold text-gold">
                    {n}
                  </span>
                  <Icon className="mt-1 h-7 w-7 shrink-0 text-gold" />
                  <div className="min-w-0">
                    <p className="font-bold">{title}</p>
                    <p className="text-sm text-muted-foreground">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="glass rounded-2xl p-5 sm:p-7">
            <h2 className="text-lg font-black tracking-wide">HOW TO GET MORE SPINS</h2>
            <span className="mt-2 block h-0.5 w-10 rounded-full bg-gold" />
            <ul className="mt-6 space-y-4">
              {EARN.map((item) => {
                const Icon = item.icon;
                const done = item.once && claimed.includes(item.id);
                return (
                  <li
                    key={item.title}
                    className="glass grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-xl p-4 sm:grid-cols-[auto_minmax(0,1fr)_auto_auto]"
                  >
                    <span className="glass-gold grid h-10 w-10 shrink-0 place-items-center rounded-lg">
                      <Icon className="h-5 w-5 text-gold" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-bold">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.body}</p>
                    </div>
                    <span className="text-sm font-semibold text-success">{item.gain}</span>
                    <button
                      onClick={() => earn(item)}
                      disabled={done}
                      className="glass rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:border-gold/60 hover:text-gold disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {done ? "Claimed" : item.cta}
                    </button>
                  </li>
                );
              })}
            </ul>
            <button className="mx-auto mt-6 flex items-center gap-2 text-sm font-semibold text-info hover:underline">
              View All Activities <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* Out of spins */}
        <section className="glass grid grid-cols-1 items-center gap-6 overflow-hidden rounded-2xl bg-[linear-gradient(110deg,oklch(0.22_0.06_265),oklch(0.26_0.1_262))] p-6 sm:p-8 md:grid-cols-[auto_minmax(0,1fr)]">
          <div className="relative mx-auto grid h-28 w-28 shrink-0 place-items-center rounded-2xl bg-info/15">
            <Ticket className="h-14 w-14 text-info" />
            <span className="absolute bottom-2 right-2 grid h-9 w-9 place-items-center rounded-full bg-info">
              <X className="h-5 w-5 text-background" />
            </span>
          </div>
          <div className="min-w-0 text-center md:text-left">
            <h2 className="text-xl font-bold sm:text-2xl">Out of Spins?</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Complete eligible activities to unlock more opportunities.
            </p>
            <button className="glass mt-4 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors hover:border-gold/60 hover:text-gold">
              Earn More Spins <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </main>

      <footer className="flex items-center justify-center gap-2 px-4 pb-8 text-center text-xs text-muted-foreground">
        <Lock className="h-3.5 w-3.5 shrink-0" />
        VELOOP Rewards is a secure and trusted platform. Your data is safe with us.
      </footer>

      {/* Reward reveal */}
      {result && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-[oklch(0.08_0.02_265)]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setResult(null)}
        >
          <div
            className="glass w-full max-w-sm rounded-2xl p-7 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setResult(null)}
              aria-label="Close"
              className="ml-auto flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
            {result.kind === "loose" ? (
              <div className="grid place-items-center gap-4">
                <RewardBadge kind={result.kind} size={72} />
                <h2 className="text-2xl font-black">Better Luck Next Time!</h2>
                <p className="text-sm text-muted-foreground">
                  This spin didn't land a reward. Use your remaining spins and try again.
                </p>
              </div>
            ) : (
              <div className="grid place-items-center gap-3">
                <span className="glass-gold grid h-12 w-12 place-items-center rounded-full">
                  <PartyPopper className="h-6 w-6 text-gold" />
                </span>
                <h2 className="text-2xl font-black tracking-wide">YOU WON!</h2>
                <div className="grid place-items-center gap-2">
                  <RewardBadge kind={result.kind} size={64} />
                  <p className="text-2xl font-black text-gold">+ {result.title}</p>
                </div>
                <p className="text-sm text-muted-foreground">
                  Added to your rewards.{" "}
                  <span className="text-xs">(Demo — simulated locally)</span>
                </p>
              </div>
            )}
            <div className="mt-5 flex items-center justify-center gap-2 border-t border-border pt-4 text-sm">
              <span className="text-muted-foreground">Remaining Spins</span>
              <span className="text-lg font-black text-gold">
                {String(spins).padStart(2, "0")}
              </span>
            </div>
            <button
              onClick={() => setResult(null)}
              className="gold-surface mt-4 w-full rounded-lg px-5 py-2.5 text-sm font-bold"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
