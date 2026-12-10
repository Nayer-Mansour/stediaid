# Decision log

A short record of the main decisions in StediAid and why they were made. Newest at the bottom.

## 1. Companion to a 999 call, not a replacement
**Decision:** The app starts a normal 999 call and shows guidance alongside it.
**Why:** Calling 999 is the safest action in an emergency. Call handlers use clinical protocols and adapt instructions to the situation. The app adds visuals, which are easier to follow than spoken instructions, but never competes with the call handler.

## 2. The call goes through the phone's dialler (`tel:` link)
**Decision:** The call button opens `tel:999`, which hands over to the iPhone's Phone app.
**Why:** Emergency calls must go over the mobile network so they're reliable and the caller's location is sent automatically. iOS also doesn't let apps place calls themselves or turn on speakerphone, so the user confirms the call and taps the speaker button.

## 3. Development builds never dial 999
**Decision:** The dialled number lives in `src/config/emergency.ts`. Release builds dial 999. Development builds dial a number from `.env.local` and block emergency numbers.
**Why:** Testing the call button would otherwise risk real calls to emergency services. Keeping the number in one place makes the rule easy to check, and the yellow banner makes test mode visible.

## 4. React Native with Expo and TypeScript
**Decision:** Build with Expo (React Native), using TypeScript.
**Why:** It targets iOS first and Android later from one codebase. Expo handles device features (calling, location, keep-awake, haptics) and can build the app in the cloud. TypeScript catches mistakes before the code runs.

## 5. One high-contrast light theme
**Decision:** The app ignores the phone's dark mode and always uses one high-contrast light theme.
**Why:** In an emergency, readability matters more than matching system settings, and one theme halves the design and testing work. This can be revisited later.

## 6. Guides follow the call handler instead of diagnosing
**Decision:** The user picks the guide that matches what the call handler says, such as "CPR". The app doesn't ask questions to work out what's wrong.
**Why:** Diagnosis is the call handler's job. If the app diagnosed, it could contradict them and would be much harder to make clinically safe.
