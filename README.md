# VELOOP Rewards — Spin the Wheel

A premium, reward-focused redesign of the VELOOP Rewards **Spin the Wheel** experience.
Dark fintech-inspired UI with gold accents, glassmorphism panels, a fully functional
weighted spin wheel, and a polished reward-reveal flow.

## Features

- **Premium spin wheel** — dark metallic wheel with gold rim, pointer, and hub button.
  9 reward segments using the platform's real reward data and probabilities.
- **Weighted spin logic** — each segment lands according to its configured probability,
  with a smooth accelerate → momentum → decelerate animation that stops precisely on
  the selected reward.
- **Reward reveal** — "YOU WON!" result modal with the reward amount, remaining-spin
  counter, and a clear continue action. Rewards are credited to the on-screen balance.
- **Spin balance counter** — available spins are always visible and update live.
- **Rewards probabilities** — every reward listed with its real win chance.
- **How Spin Works** — clean 4-step rules section.
- **Get More Spins** — actionable cards (daily check-in, share, transactions) that
  grant spins.
- **Out-of-spins state** — the wheel hub shows a disabled state and the page explains
  how to earn more spins.
- **Fully responsive** — mobile, tablet, and desktop layouts; no horizontal scrolling;
  touch-friendly spin control.

## Tech Stack

- React 19 (JavaScript / JSX)
- Vite
- Tailwind CSS v4
- TanStack Router (file-based routing)
- Lucide React icons

## Installation

Requires Node.js 20+ (or Bun).

```sh
git clone <this-repository-url>
cd <repository-name>
npm install
```

## Development Commands

```sh
npm run dev       # start the dev server
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # lint the codebase
```

## Folder Structure

```
src/
├── components/
│   ├── SpinWheel.jsx     # wheel, segments, spin animation, weighted result
│   └── RewardBadge.jsx   # medallion-style reward icons (VEs, Gems, XP, …)
├── routes/
│   ├── __root.jsx        # app shell, fonts, global head metadata
│   ├── index.jsx         # redirects to /spin-wheel
│   └── spin-wheel.jsx    # the Spin the Wheel page
├── lib/                  # utilities and error reporting
├── hooks/                # reusable React hooks
├── router.jsx            # router setup
└── styles.css            # design tokens (deep navy #161827 + gold) and utilities
```

## Reward Data

The wheel uses the platform's existing rewards and probabilities:

| Reward        | Chance     |
| ------------- | ---------- |
| 10 VEs        | 29%        |
| 10 XP         | 22%        |
| Lose          | 12.9989%   |
| Free Spin     | 12%        |
| 30 XP         | 10%        |
| 2 Gems        | 9%         |
| 30 VEs        | 5%         |
| Gift Card ₹2  | 0.001%     |
| Gift Card ₹5  | 0.0001%    |

## Responsive Behavior

- **Mobile (< lg):** single column — spin counter, wheel, and history stack; the wheel
  fits the viewport and the spin button is touch-friendly; rewards grid is 3-up.
- **Tablet (md):** rewards grid 4-up, roomier panels.
- **Desktop (lg+):** three-column hero (balance + spins card, wheel, recent spins),
  rewards grid 9-up, two-column rules/earn section.

## Animation Details

- Wheel spin: 4.2s cubic-bezier ease-out with 5 full rotations, landing precisely on
  the weighted-random segment (slight jitter for a natural stop).
- Spin hub: hover elevation and press feedback; disabled state when out of spins.
- Panels: glassmorphism with subtle hover border highlights.
- Result modal: backdrop blur, scale-in reward badge, clear remaining-spin update.

## Notes

- Spin results and balances are currently simulated on the client for development.
  Wire `onResult` in `SpinWheel.jsx` to the backend spin endpoint when available.
