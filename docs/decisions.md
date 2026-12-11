# Decision log

A short record of the main decisions in StediAid and why they were made. Newest at the bottom.

## 1. Companion to a 999 call, not a replacement
**Decision:** The app starts a normal 999 call and shows guidance alongside it.
**Why:** Calling 999 is the safest action in an emergency. Call handlers use clinical protocols and adapt instructions to the situation. The app adds visuals, which are easier to follow than spoken instructions, but never competes with the call handler.

## 2. The call goes through the phone's dialler (`tel:` link)
**Decision:** The call button opens `tel:999`, which hands over to the iPhone's Phone app.
**Why:** Emergency calls must go over the mobile network so they're reliable and the caller's location is sent automatically. iOS also doesn't let apps place calls themselves or turn on speakerphone, so the user confirms the call and taps the speaker button.

## 3. Development builds never dial 999
**Decision:** The dialled number lives in `src/config/emergency.ts`. Release builds dial 999. Development builds dial a number from `.env.development.local` and block emergency numbers.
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

## 7. Hands-only CPR, based on Resuscitation Council UK 2025
**Decision:** The CPR guide shows hands-only CPR, with every step taken from the Resuscitation Council UK 2025 adult guidelines and St John Ambulance, and sources listed in the app.
**Why:** The 2025 guidelines say call handlers should assume the caller doesn't know CPR and give compression-only instructions, moving to 30:2 only if the caller says they can give rescue breaths. Matching that keeps the app consistent with the call handler. Content lives in `src/content/`, separate from the UI, so it can be reviewed on its own.

## 8. Metronome at 110 beats a minute, shown three ways
**Decision:** The beat runs at 110 a minute and is shown as a pulsing circle, a click and a vibration, each of which can be switched off except the visual pulse.
**Why:** The guidelines give a range of 100 to 120 compressions a minute, and 110 is the middle. Using three signals means the beat still works if the user can't hear the click (for example over the speakerphone) or isn't touching the phone.

## 9. Drift-corrected timing instead of setInterval
**Decision:** Each beat is scheduled relative to the start time (`src/lib/metronome-timing.ts`), not with a repeating `setInterval`.
**Why:** JavaScript timers always fire slightly late. With `setInterval` the delays add up, so the rate slowly falls below target. Scheduling each beat from the start time cancels out the error. The maths is in plain functions so it can be unit tested.

## 10. Keep the screen awake on the CPR guide
**Decision:** The CPR screen uses `useKeepAwake()`.
**Why:** The user's hands are on the patient's chest, so they can't tap to wake the screen. If it locked, they would lose the beat and the steps.

## 11. Diagrams with short captions, drawn in code
**Decision:** CPR steps are shown as diagrams with a one-line caption underneath, instead of paragraphs of text. The diagrams are drawn as SVG in code (`src/components/diagrams/`), and guide content refers to them by name.
**Why:** A picture of hand position is faster to follow than a description, especially under stress. The captions stay because screen readers can't read a picture, and because some steps (such as "keep going until help takes over") can't be drawn usefully. Drawing the diagrams in code keeps them sharp on every screen size, lets them use the app's colours, and avoids copying anyone else's illustrations. They are simple schematics, and could later be replaced by professional illustrations without changing the content files.

## 12. An openly licensed illustration for locked hands
**Decision:** The "lock your fingers" step uses a crop of an OpenStax textbook illustration (CC BY 3.0), credited in the app and README. The full illustration is not used.
**Why:** Drawing interlocked hands clearly as simple shapes didn't work. The textbook drawing shows the hands well. The full image is an anatomical cross-section (heart, spine, numbered vertebrae), which explains *why* compressions work but would be confusing and possibly distressing during an emergency, so only the hands are shown. The licence requires credit, a licence link and a note of changes, so the crop is stated.

## 13. AI-generated illustrations, checked against the guidelines
**Decision:** The hand position, body position, push and release, and defibrillator diagrams are now illustrations generated with Google Gemini, replacing the diagrams drawn in code (decision 11). The locked-hands step keeps the OpenStax crop (decision 12). The generated images are credited in the app and README, and the prompts are kept in `docs/illustration-prompts.md`.
**Why:** The code-drawn diagrams were too simple, and one placed the hands on the lower body. Each generated image was reviewed against a checklist from the Resuscitation Council UK guidance before use. Gemini's locked-hands image was rejected, because the fingers weren't clearly interlocked and the arms were at an angle. Images are resized to 1200×800 for the app (about 50–120 KB each instead of about 1 MB), and full-size originals are kept in `design/` so they can be re-exported. `react-native-svg` was removed, because nothing uses it any more.

## 14. Gemini illustration for locked hands too
**Decision:** The locked-hands step now uses the Gemini illustration as well, replacing the OpenStax crop (decision 12), so all CPR illustrations share one style.
**Why:** On review, the Gemini image was judged clear enough: the heel of the lower hand is on the chest with the other hand on top. One consistent style is easier to read than a mix of line drawings and flat illustrations. The OpenStax image and its credit were removed, since it is no longer used.

## 15. Unit tests for the safety-critical logic first
**Decision:** The first automated tests cover the test-mode dial rules and the metronome timing, using Jest with Expo's `jest-expo` preset. The dial decision was moved into a plain function, `resolveDialNumber(isTestMode, configuredTestNumber)`, so it can be tested without depending on the build type or environment.
**Why:** These are the two places where a bug could do real harm: dialling 999 during development, or a beat that slowly drifts off the guideline rate. Writing the tests found a real bug: a test number of `+999` was not blocked, because the leading `+` stopped it matching the blocked list. Blocked numbers are now compared on digits only.

## 16. Continuous integration with GitHub Actions
**Decision:** A GitHub Actions workflow runs the TypeScript check and the unit tests on every push to `main` and on every pull request.
**Why:** Tests only help if they're run. Running them automatically means a change that breaks the dial rules or the timing is caught on GitHub even if nobody ran `npm test` locally, and the green tick on each commit shows the project is maintained.

## 17. One guide screen, with guides as data
**Decision:** Each guide is a data object (`Guide` in `src/content/types.ts`) listing its title, warnings, steps, sources and image credits, and whether it needs the metronome. A single screen, `src/app/guides/[guideId].tsx`, shows any guide, and the home screen lists guides from `src/content/guides.ts`.
**Why:** With a second guide on the way, copying the CPR screen would have meant two screens to keep in sync. Now adding a guide means writing one content file and adding it to the list, with no new UI code. Tests check that every guide has sources and that links between guides point to guides that exist.

## 18. Recovery position guide leads with when *not* to use it
**Decision:** The recovery position guide opens with two warnings: use CPR instead if the person isn't breathing normally (with a button straight to the CPR guide), and don't move someone who may be injured unless the call handler says to. The steps follow St John Ambulance, and the warnings follow Resuscitation Council UK's 2025 first aid guidelines.
**Why:** The biggest risk with this guide is using it on the wrong person. Someone gasping rather than breathing normally needs CPR, and the 2025 guidelines say not to move a person into the recovery position after trauma. Putting these first, in red, makes them hard to miss.

## 19. Choking guide follows the guidelines' escalation
**Decision:** The adult choking guide follows the Resuscitation Council UK 2025 order (cough, then up to 5 back blows, then up to 5 abdominal thrusts, then alternate), using St John Ambulance's technique for each. It warns not to start back blows while coughing still works, links to CPR if the person becomes unresponsive, says not to sweep fingers inside the mouth, and ends by saying the person still needs checking after abdominal thrusts.
**Why:** Each of these comes straight from the guidelines. The two alerts capture the decisions that change what to do. The after-care step is there because abdominal thrusts can cause injuries that aren't obvious, which a relieved bystander might not think about once the choking stops.

## 20. Severe bleeding: pressure first, tourniquets via the call handler
**Decision:** The bleeding guide centres on firm, direct pressure with any clean material, from Resuscitation Council UK 2025, with St John Ambulance's details on gloves, objects in the wound and securing the dressing. Tourniquets appear only as something the call handler may guide the user through, with the key safety facts (5 to 7 cm above the wound, not over a joint, note the time, never loosen) but no step-by-step technique.
**Why:** Direct pressure controls most bleeding and needs no equipment or training. RCUK's 2025 first aid guidelines say to use only equipment you've been trained to use, so the app leaves tourniquet technique to the call handler, who can judge whether one is needed. An alert at the top covers the signs of life-threatening bleeding (blood pumping out or soaking through), so the user tells the call handler straight away.

## 21. Recovery position illustrations: one regenerated before use
**Decision:** All four Gemini illustrations are used. The first version of the final position was rejected and regenerated.
**Why:** In the first final-position image the face pointed down towards the floor and the whole head was coloured red. That shows the opposite of an open airway, and red on the head could look like an injury. The regenerated image shows the face in profile resting on the hand, the head tilted back (marked with a small arrow instead of red colouring), and the top leg bent. All four match the St John Ambulance steps.

## 22. Location panel: asked for on tap, readable even offline
**Decision:** The home screen has a "Where you are" panel showing the address in large text, plus coordinates and how accurate the reading is. Location permission is requested when the user taps "Show my location", not when the app opens; if permission was given before, the location loads automatically. If the address lookup fails (it needs the internet), the coordinates are still shown. If location is unavailable, the panel suggests looking for a street sign or landmark.
**Why:** Ambulance services say the location of the emergency is one of the first things they ask, and people often don't know the exact address, especially outdoors or somewhere unfamiliar. A permission prompt that appears out of nowhere is easy to refuse, and iOS only asks once, so the request comes from a clear button. The formatting (address, coordinates, accuracy) is in plain functions with unit tests.

## 23. One line about the call handler's other questions, not a card
**Decision:** Under the location, a single line says the call handler will also ask what happened, whether the person is awake and breathing, and for your phone number. It is based on London Ambulance Service's page on what happens when you call 999. An earlier version had a full "What they'll ask you" card with a "While you wait" section; it was cut.
**Why:** In an emergency the call handler leads the conversation and asks the questions anyway, so a detailed list adds reading without adding much help, and pushes the guides further down the screen. Location is the one answer people often can't give from memory, so it gets the panel; everything else gets one line.

## 24. Choking and bleeding illustrations: one regenerated before use
**Decision:** All four illustrations are used: direct pressure and an embedded object for bleeding, back blows and abdominal thrusts for choking. The first abdominal thrusts image was rejected and regenerated.
**Why:** In the first abdominal thrusts image the fist sat around the waistband, at or below the belly button, and the arrow pointed straight inwards. The guidance is to place the fist between the belly button and the bottom of the chest and pull inwards *and upwards*. Fist position is the key safety detail of the technique, so a picture showing it too low could cause harm. The regenerated image places the fist above the belly button, with an arrow curving inwards and upwards.

## 25. Test mode is the default; 999 only in an explicit release build
**Decision:** The app is in test mode unless it is a non-development build with `EXPO_PUBLIC_RELEASE_BUILD` set to exactly `"true"`. Previously, test mode meant "development build" (`__DEV__`), so any other build dialled 999.
**Why:** Shared previews, such as an EAS Update opened in Expo Go or a TestFlight build, are not development builds. Under the old rule, handing someone a demo copy and letting them tap the button would have called the real emergency services. Now forgetting a setting, or misspelling it, fails safe. Unit tests cover development builds, previews without the flag, several wrong spellings, and the one case that dials 999.

## 26. EAS Update for previews, with only the permissions the app needs
**Decision:** Previews are published with EAS Update to a `preview` branch, using the `preview` environment, and opened in Expo Go. While setting it up, the app config was trimmed: the microphone permission and background audio that `expo-audio` adds by default are switched off, and a duplicated list of Android permissions that the setup tool had written into `app.json` was removed.
**Why:** EAS Update lets the app be shown on a phone without the Mac running the dev server. Previews stay in test mode (decision 25). The app only plays a short click while it's open, so it has no reason to ask for the microphone or to run audio in the background. Asking for permissions an app doesn't use is a privacy red flag and a common reason for App Store rejection.

## 27. Test number moved to `.env.development.local`
**Decision:** The personal test number now lives in `.env.development.local` instead of `.env.local`.
**Why:** The first published preview showed "TEST MODE: dials" followed by the developer's own number. Expo loads `.env.local` for every kind of bundle, including published updates, so the number was bundled into the preview and uploaded to Expo's servers. The assumption that previews leave it out was wrong. Expo only loads `.env.development.local` when running the dev server, so local testing still dials the test number, but published previews contain no number and dial nothing. Test mode itself was never affected: the preview could not dial 999.

## 28. PolyForm Noncommercial licence instead of MIT
**Decision:** From this version on, StediAid is licensed under the PolyForm Noncommercial License 1.0.0 instead of MIT. Earlier versions, up to commit `2463ee7`, remain under MIT, because an MIT grant can't be withdrawn for copies already published.
**Why:** The project may become a startup. MIT would let anyone build a commercial product from the code. PolyForm Noncommercial keeps the code public, so recruiters and other developers can still read it and learn from it, while commercial use needs permission. The change was made before the repository was shared publicly, so in practice nobody had the MIT version.
