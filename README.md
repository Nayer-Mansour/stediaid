# StediAid

A first-aid companion for the moments during a 999 call. StediAid starts the call through the phone's own dialler, then shows clear visual guidance (such as CPR) that the caller can follow hands-free while the call handler talks them through it.

<p align="center">
  <img src="docs/screenshots/home.jpg" width="20.4%" alt="Home screen with the Call 999 button and location panel">
  <img src="docs/screenshots/guides.jpg" width="19%" alt="List of first-aid guides">
  <img src="docs/screenshots/cpr.jpg" width="19%" alt="CPR guide with illustrated steps">
  <img src="docs/screenshots/bleeding.jpg" width="19%" alt="Severe bleeding guide with warnings">
  <img src="docs/screenshots/recovery.jpg" width="19%" alt="Recovery position guide">
</p>

> **Prototype.** StediAid is a portfolio project, not a medical device, and it has not been clinically reviewed. In an emergency, always call 999 and follow the call handler's instructions.

## How it differs from existing apps

Most first-aid apps are reference guides or symptom checkers you use instead of, or before, getting help. StediAid is built for the moment *during* a 999 call:

- **It defers to the call handler.** The app doesn't diagnose anything. The user opens the guide that matches what the call handler tells them to do.
- **It's designed for hands-free use.** Large touch targets, minimal reading, and a CPR compression metronome with a visual pulse, click and vibration.
- **It helps the caller communicate.** A location panel shows the address to read out, with a one-line reminder of what else the call handler will ask.
- **Its guidance is UK-specific and cited.** Every instruction comes from Resuscitation Council UK and St John Ambulance guidance, and the sources are listed in the app.

## Tech stack

- [Expo](https://expo.dev) (SDK 58) and React Native
- TypeScript
- Expo Router for file-based navigation

## Running locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set a safe test number. Development builds never dial 999:
   ```bash
   cp .env.example .env.development.local
   # then edit .env.development.local and set EXPO_PUBLIC_TEST_DIAL_NUMBER to a number you own
   ```
3. Start the dev server and scan the QR code with your iPhone (Expo Go):
   ```bash
   npx expo start
   ```

## Sharing a preview

To open the app on your phone without running the dev server, publish an update with [EAS Update](https://docs.expo.dev/eas-update/introduction/):

```bash
npx eas-cli@latest update --branch preview --environment preview --message "Describe the change"
```

Then open the update on expo.dev, select **Preview**, and scan the QR code with a phone signed into the project's Expo account in Expo Go. Previews stay in test mode, and because the test number lives in `.env.development.local`, which Expo only loads for the dev server, a published preview dials nothing.

## Running tests

```bash
npm test
```

Unit tests cover the two safety-critical pieces of logic, the test-mode dial rules (development builds must never dial an emergency number) and the metronome timing (the beat must not drift), plus checks that every guide has sources and only links to guides that exist, and the formatting of addresses and coordinates for the location panel. Tests live next to the code they test, in `__tests__` folders. GitHub Actions runs the type check and tests on every push (`.github/workflows/checks.yml`).

## Project structure

```
src/
  app/            Screens. Each file is a route (Expo Router).
    _layout.tsx   Stack navigator wrapping every screen
    index.tsx     Home screen
    guides/       One screen, [guideId].tsx, that shows any guide
  components/     Reusable UI pieces (e.g. the call button, diagrams)
  config/         App configuration (which number to dial)
  constants/      Design tokens: colours, spacing, text sizes
  content/        First-aid guides as data (steps, warnings, sources), kept separate from UI
  hooks/          Reusable React logic (e.g. the metronome)
  lib/            Logic that isn't UI (e.g. starting a call, metronome timing)
assets/images/    Images bundled into the app (resized)
design/           Full-size originals of the illustrations (not bundled)
docs/
  decisions.md    Log of design decisions and the reasoning behind them
  screenshots/    Screenshots used in this README
AGENTS.md         Instructions for AI coding assistants working on this repo
```

## Safety: test mode by default

Calling 999 without a genuine emergency ties up a line someone else may need. So the app is in **test mode unless it is explicitly built as the real release**:

- In test mode, the call button dials the number in `.env.development.local` instead, and blocks emergency numbers (999, 112, 911, including disguised versions like `+999`). A yellow "TEST MODE" banner shows under the call button.
- Only a non-development build with `EXPO_PUBLIC_RELEASE_BUILD=true` dials 999. Shared previews (EAS Update, TestFlight) stay in test mode, so a demo copy can never call the real emergency services.

The rules live in `src/config/emergency.ts` and are covered by unit tests.

## Roadmap

- [x] Milestone 1: home screen, call button with safe test mode, placeholder CPR screen
- [x] Milestone 2: CPR guide with compression metronome (visual pulse, click, vibration), keep-screen-awake
- [x] Illustrations for the CPR steps
- [ ] Animated illustrations
- [ ] Test the metronome's click and vibration during a live call on speakerphone
- [x] Milestone 3: choking, severe bleeding and recovery position guides
- [x] Illustrations for every guide
- [x] Milestone 4: location panel to read out to the call handler
- [x] Unit tests for the dial rules and metronome timing
- [x] Run the type check and tests automatically on GitHub (continuous integration)

## Image credits

- All illustrations: generated with Google Gemini using the prompts in [docs/illustration-prompts.md](docs/illustration-prompts.md), then checked against Resuscitation Council UK guidance.

## How this was built

StediAid is built with AI assistance (Claude). I decide the features, design and priorities, review every change, and ask for the reasoning behind each approach. The main decisions and their reasoning are recorded in [docs/decisions.md](docs/decisions.md).

## Sources

All first-aid content is taken from UK guidance and cited in the app:
- [Resuscitation Council UK: Adult basic life support guidelines (2025)](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-basic-life-support-guidelines)
- [Resuscitation Council UK: First aid guidelines (2025)](https://www.resus.org.uk/library/2025-resuscitation-guidelines/first-aid-guidelines)
- [St John Ambulance: The recovery position](https://www.sja.org.uk/first-aid-advice/recovery-position/)
- [St John Ambulance: Choking](https://www.sja.org.uk/first-aid-advice/choking/)
- [St John Ambulance: Severe bleeding](https://www.sja.org.uk/first-aid-advice/severe-bleeding/)
- [St John Ambulance: Life-threatening bleed](https://www.sja.org.uk/first-aid-advice/life-threatening-bleed/)
- [London Ambulance Service: What happens when you call 999](https://www.londonambulance.nhs.uk/calling-us/what-happens-when-you-call-999/)
- [St John Ambulance: How to do CPR](https://www.sja.org.uk/first-aid-advice/cpr/)

## Licence

Copyright (c) 2026 Nayer Mansour. StediAid is licensed under the [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0): you're welcome to read, learn from and use the code for noncommercial purposes, but commercial use needs my permission. See [LICENSE](LICENSE). Versions up to and including commit `2463ee7` were released under the MIT License.
