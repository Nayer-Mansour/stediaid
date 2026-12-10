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

---

# Recovery position illustrations

Use the same Gemini chat as the CPR set if you still have it, or send the style prompt above first. All four show the same adult lying on the floor, viewed from directly above, with the rescuer kneeling on the person's right-hand side (the bottom of the image).

## Image 6: near arm out

```
Image 6, same style: View from directly above. An adult lies flat on their back on the floor with legs straight. A rescuer kneels beside them at the bottom of the image (show only the rescuer's knees and hands). The person's arm nearest the rescuer is placed out to the side at a right angle to the body, elbow bent upwards, palm facing up. Highlight that arm in red.
```

Checklist:
- [ ] The person is flat on their back, legs straight.
- [ ] The arm **nearest the rescuer** is out at a **right angle**, elbow bent, **palm up**.

## Image 7: hand to cheek and knee up

```
Image 7, same style, same view and same person: The near arm stays out at a right angle, palm up. The person's far arm is brought across their chest, with the back of that hand held against the cheek nearest the rescuer by the rescuer's hand. The rescuer's other hand pulls the person's far knee up so that foot is flat on the floor. Highlight the far arm and the raised far knee in red.
```

Checklist:
- [ ] The **back** of the far hand is against the **near** cheek.
- [ ] The **far** knee is raised, with the foot flat on the floor.
- [ ] The near arm is still out at a right angle.

## Image 8: roll towards you

```
Image 8, same style, same view: The rescuer pulls on the person's raised far knee to roll them towards the rescuer onto their side, while the person's hand stays against their cheek. Show a curved red arrow showing the direction of the roll, towards the rescuer.
```

Checklist:
- [ ] The person rolls **towards** the rescuer (not away).
- [ ] The hand stays against the cheek during the roll.

## Image 9: final position

```
Image 9, same style, side view: The person now lies on their side in the recovery position, facing the viewer. Their head is tilted back slightly with the chin lifted, resting on the back of their hand. Their top leg is bent so the hip and knee are both at right angles, stopping them rolling onto their front. The lower arm is out in front of them. Highlight the tilted-back head and the bent top leg in red.
```

Checklist:
- [ ] On their side, head **tilted back**, chin lifted (open airway).
- [ ] Top leg bent with **hip and knee at right angles**.
- [ ] Face is not pressed into the floor.

Save as `recovery-arm-out.png`, `recovery-hand-knee.png`, `recovery-roll.png` and `recovery-final.png` in `assets/images/recovery/` (any format is fine).

---

# Choking illustrations

Same style prompt as above. Both show an adult standing up, choking, with a rescuer.

## Image 10: back blows

```
Image 10, same style, side view: An adult stands leaning forwards at the waist. A rescuer stands slightly behind and to the side of them, supporting the person's chest with one hand. With the heel of their other hand, the rescuer strikes firmly between the person's shoulder blades. Highlight the rescuer's striking hand and the spot between the shoulder blades in red. Add short motion lines to show the blow.
```

Checklist:
- [ ] The person is **leaning forwards**, supported at the chest.
- [ ] The blow lands **between the shoulder blades**, with the **heel** of the hand.

## Image 11: abdominal thrusts

```
Image 11, same style, side view: A rescuer stands directly behind an adult who is choking, with both arms around the person's waist. The rescuer's fist is placed between the person's belly button and the bottom of their breastbone, held by the rescuer's other hand. A curved red arrow shows the fist being pulled sharply inwards and upwards. Highlight the fist in red.
```

Checklist:
- [ ] The rescuer stands **behind** the person.
- [ ] The fist is **between the belly button and the bottom of the chest**, not on the ribs.
- [ ] The arrow points **inwards and upwards**.

Save as `choking-back-blows.png` and `choking-abdominal-thrusts.png` in `assets/images/choking/`.

---

# Severe bleeding illustrations

Same style prompt as above. **Don't show blood**: the app is used under stress, and a clean diagram of the technique is clearer and less distressing.

## Image 12: direct pressure

```
Image 12, same style: Close-up of a person's forearm resting on the floor, with a folded cloth pad placed over a wound on the forearm. A rescuer's two hands, one on top of the other, press firmly down on the pad. Do not show any blood or the wound itself. Highlight the pressing hands in red, with three short red lines showing downward pressure.
```

Checklist:
- [ ] Hands press **directly on** the pad over the wound.
- [ ] **No blood** shown.

## Image 13: object in the wound

```
Image 13, same style: Close-up of a forearm with a small object (like a piece of glass) sticking out of it. A rescuer's fingers press down on either side of the object, pushing the edges of the skin together, without touching the object itself. Do not show blood. Highlight the rescuer's fingers in red.
```

Checklist:
- [ ] The object is **left in place**.
- [ ] Pressure is on **either side**, not on the object.
- [ ] **No blood** shown.

Save as `bleeding-pressure.png` and `bleeding-object.png` in `assets/images/bleeding/`.
