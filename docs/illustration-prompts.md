# Illustration prompts (Gemini)

Prompts used to generate the CPR guide illustrations, kept so the set can be regenerated or extended in the same style. Every image must pass its checklist (based on Resuscitation Council UK 2025 adult BLS guidance) before it goes into the app.

Generate all images in **one Gemini chat**, starting with the style prompt, so the style stays consistent.

## Style prompt (send first)

```
I'm making a set of 5 instructional illustrations for a first-aid app that guides someone through adult CPR during an emergency call. They must be clear enough to understand at a glance by someone who is panicking.

Use this exact style for every image in this chat:
- Flat vector illustration, clean and minimal, like a modern medical safety pictogram.
- Plain white background. No scenery, shadows, gradients or textures.
- Even, medium-thick outlines in dark charcoal (#101828).
- People drawn as simple, gender-neutral figures with light grey fill (#E4E7EC). No facial expressions, no clothing details, no blood or injuries.
- Use red (#C8102E) ONLY to highlight the one key detail in each image.
- No text, letters, numbers or labels anywhere in the image.
- Landscape format, 3:2 aspect ratio. Keep the subject centred with some space around the edges.
- Anatomically accurate proportions. Hands must have five fingers and look natural.

Reply "ready" and wait for my first image request.
```

## Image 1: hand position

```
Image 1: Top-down view looking straight down at the bare chest of an adult lying on their back, from the hips up to the top of the head. Show the breastbone (sternum) as a subtle vertical line in the middle of the chest. Mark one spot in red: the centre of the chest, on the lower half of the breastbone, roughly level with the nipples. Show it as a red circle with a small red dot in the middle. No hands in this image.
```

Checklist:
- [ ] The red target is on the **lower half of the breastbone**, in the centre of the chest.
- [ ] It is **not** on the stomach, the bottom tip of the breastbone, or the ribs to either side.
- [ ] No text or labels.

## Image 2: locked hands

```
Image 2, same style: Close-up, side-on view of a rescuer's two hands on a person's chest during CPR. The heel of the lower hand rests on the centre of the chest. The second hand is placed directly on top of the first, and the fingers of both hands are interlocked. Highlight the heel of the lower hand, where it touches the chest, in red. Show only hands, wrists and the chest surface.
```

Checklist:
- [ ] Only the **heel** of the lower hand presses on the chest, not the palm or fingers.
- [ ] The upper hand is **directly on top** of the lower hand.
- [ ] The fingers are **interlocked**, and each hand has five natural-looking fingers.
- [ ] No text or labels.

## Image 3: body position

```
Image 3, same style: Side view of a rescuer kneeling on the floor beside an adult lying flat on their back, doing chest compressions. The rescuer's knees are close to the person's side. The rescuer's arms are completely straight, elbows locked, and their shoulders are directly above their hands. The hands are on the centre of the person's chest, between the shoulders and the bottom of the ribcage, NOT on the stomach. Highlight the rescuer's straight arms in red. Optionally, add a thin dashed vertical line from the shoulders down to the hands.
```

Checklist:
- [ ] Hands on the **centre of the chest**, clearly above the stomach (this was wrong in an earlier version).
- [ ] Arms **straight**, elbows not bent.
- [ ] Shoulders **directly above** the hands.
- [ ] The person is **flat on their back** on the floor.
- [ ] No text or labels.

## Image 4: push down and release

```
Image 4, same style: Two side-by-side panels showing a side-on cross-section of a chest with stacked, interlocked hands on it. Left panel: the hands push the chest straight down, with a bold red arrow pointing down above the hands and the chest visibly compressed. Right panel: the chest has risen back to its full normal height, with a charcoal arrow pointing up, and the hands still touching the chest. Use a thin dashed horizontal line across both panels to mark the chest's normal resting height. No text or numbers.
```

Checklist:
- [ ] Left: the chest is **pushed straight down**, with a red arrow pointing down.
- [ ] Right: the chest is **fully back up** to the dashed line.
- [ ] The hands **stay in contact** with the chest when it rises.
- [ ] No text or numbers. The app's caption gives "5 to 6 cm".

## Image 5: defibrillator

```
Image 5, same style: A portable automated external defibrillator (AED) unit, open, with its two adhesive electrode pads connected by wires and laid out next to it. Show a lightning bolt symbol on the unit in red. Do not show the pads on a person's body. No brand names or text.
```

Checklist:
- [ ] Clearly recognisable as an AED, with two pads.
- [ ] Pads are **not** shown on a body. Pad placement varies, and the AED itself tells the user where to put them.
- [ ] No brand names or text.

## Tips

- If an image is wrong, reply in the same chat with the specific fix, e.g. "Same image, but move the hands up to the centre of the chest" or "Make the elbows completely straight". Don't start over.
- If the style drifts, reply: "Redo this in exactly the same style as image 1."
- Download each image at full size and save it to `assets/images/cpr/` as `hand-position.png`, `locked-hands.png`, `body-position.png`, `push-release.png` and `defibrillator.png`.
