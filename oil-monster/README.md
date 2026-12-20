# Oil Monster

A gamified mobile web app that rewards people for recycling used cooking oil (UCO). Every drop-off feeds your Oil Monster, which evolves through six stages as you earn points.

> **Hackathon prototype.** Everything runs in the browser on sample data: there is no backend, no real accounts, and the AI and camera features are simulated.

## Features

- **Login and onboarding.** Log in or sign up with email and password, use **Quick Demo Login** to jump straight in, or reset a password through a simulated forgot-password flow.
- **Six-stage Oil Monster.** Tiny Oil Drop, Grease Gremlin, Fryer Fiend, Bio-Slime Buddy, Eco-Fuel Golem and Biodiesel Leviathan. Its mood follows your streak, and tapping it shows an eco fact.
- **AI-verified kiosk QR scan.** A simulated scan runs a three-step verification, shows the volume, quality grade and points, then updates your stats. Crossing a stage threshold plays an evolution animation.
- **AI Oil Check.** Before heading to a kiosk, check whether your oil is donatable using three demo samples (pass, needs straining, reject) or your own photo.
- **Locations.** An illustrative map and a list of Smart Oil Kiosks, each with hours, accepted oil types, capacity and how its oil gets recycled.
- **Leaderboard.** Neighborhood and city rankings that update live after each donation.
- **Rewards.** Redeem vouchers with spendable points. Redeeming never shrinks the monster, because its stage follows lifetime points.
- **Learn.** Flip cards, a step-by-step storage guide and a three-question quiz worth up to 90 bonus points.

## Getting started

You need [Node.js](https://nodejs.org/) 20.19 or newer.

```bash
npm install
npm run dev        # start the dev server at http://localhost:5173
npm run build      # build for production into dist/
npm run preview    # preview the production build
```

### No-build version

`standalone/index.html` is the whole app in one file, with React, Tailwind and the icons loaded from CDNs. Open it in a browser and it runs. It's useful as a backup for a live demo.

## Deploying to GitHub Pages

The repo includes `.github/workflows/deploy.yml`, which builds the app and publishes it every time you push to `main`.

1. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions** (one time only).
2. Push to `main`. Progress shows in the **Actions** tab, and the site goes live at `https://<your-username>.github.io/oil-monster/`.

The build uses relative paths (`base: './'` in `vite.config.js`), so it works from that sub-path without changes.

## Project structure

```
src/
├── main.jsx               Entry point
├── App.jsx                App shell: state, tabs, scanner and overlays
├── data.js                Sample data, game rules and helpers
├── index.css              Tailwind layers, theme, animations
├── auth/
│   ├── Login.jsx          Login / Sign Up / Quick Demo Login
│   └── ResetFlow.jsx      Forgot-password flow
├── components/
│   ├── Monster.jsx        SVG mascot for all six stages
│   ├── Overlays.jsx       Evolution, fact popup, donation details
│   ├── QRCode.jsx         Decorative voucher QR pattern
│   └── ui.jsx             Sheet, Card, Header
├── scanner/
│   ├── Scanner.jsx        Modal with Kiosk QR / AI Oil Check toggle
│   ├── QrFlow.jsx         Kiosk QR scan and AI verification
│   └── OilCheck.jsx       Oil donatability check
└── screens/
    ├── Dashboard.jsx
    ├── Locations.jsx
    ├── Leaderboard.jsx
    ├── Rewards.jsx
    └── Learn.jsx
standalone/index.html      Single-file version (no build step)
```

## How the game rules work

All the tunable numbers live in `src/data.js`:

| Rule | Where | Default |
| --- | --- | --- |
| Stage thresholds | `STAGES` | 0, 100, 250, 500, 900, 1500 lifetime points |
| Points per drop-off | `QrFlow.jsx` | 20 per litre, +15 for grade A or +5 for grade B, +10 streak bonus |
| Quiz bonus | `App.jsx` (`finishQuiz`) | 30 for finishing + 20 per correct answer |
| Impact estimates | `IMPACT` | 1,000 L water protected, 0.9 L biodiesel, 2.4 kg CO₂ per litre |
| Demo starting profile | `DEFAULT` | 455 lifetime points, so the first scan triggers an evolution |

There are two point balances. `lifetime` only goes up and sets the monster's stage and leaderboard rank. `spendable` goes up with lifetime and goes down when you redeem rewards.

## What is simulated

- **Accounts.** Login, sign-up and password reset only check the form locally. No account is created and no email is sent.
- **AI and camera.** The kiosk verification and oil check play scripted results. An uploaded photo stays in the browser and is never sent anywhere.
- **Data.** Kiosks, leaderboard users, rewards and voucher codes are sample data. Progress resets when the page reloads.
- **Impact numbers.** These are rough per-litre estimates for illustration.

Swapping these for a real backend (auth, a kiosk API, an image model) would mainly mean replacing the timers in `QrFlow.jsx`, `OilCheck.jsx`, `Login.jsx` and `ResetFlow.jsx` with API calls.

## Tech stack

[React 18](https://react.dev/), [Vite](https://vite.dev/), [Tailwind CSS 3](https://tailwindcss.com/), [lucide-react](https://lucide.dev/) icons, and the Fredoka and Nunito fonts from Google Fonts.
