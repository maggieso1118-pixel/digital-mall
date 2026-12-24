# Interaction and verification playbook

## Visitor journey

For a portfolio world, optimize two paths, not a long compulsory cinematic sequence:

- Fast route: a visitor understands the premise shortly after arrival, finds the candidate's work through one obvious destination or directory, and can reach an evidence-rich project without mastering controls. As initial design targets, orient within roughly 10 seconds and reach key work within 30 seconds; measure with a cold visit rather than claim these as achieved.
- Exploratory route: landmarks, distinctive storefronts and readable environmental cues invite optional cross-brand discovery. The candidate's kiosk or other approved personal spaces should feel native to the world. Preserve spatial memory when returning from a detail view.

Treat the proposed mall as a product prototype and portfolio, not an actual merchant network. Do not require accounts, payment, fake transactions or a game tutorial to see the work. Only implement commerce flows requested in the brief; label simulated functions.

## Camera and locomotion

- A first-person mode can use human-scale eye height, predictable field of view, WASD/arrows, click-to-look or pointer lock after explicit activation, and a discoverable unlock path. Avoid forced pointer lock and capture only intended inputs. A third-person or guided mode can use visible path-following, click/tap destinations, and an unobstructed camera. Select what suits the audience rather than combining every mode by default.
- Use delta-time-consistent movement, bounded acceleration/deceleration and sensible collision geometry. Do not tunnel through thin walls at low frame rates. Use sweep tests or substeps if needed; ensure doorway clearances. Respect floors, steps and boundaries; provide a safe reset if stuck.
- Keep cameras out of geometry; use collision-aware offsets, short easing and legible orientation at arrival. Avoid aggressive head bob, roll, excessive camera sway, forced rapid spins and unskippable flythroughs. Keep manual controls interruptible during automatic navigation. If adding a cinematic introduction, it must be skippable, short and not necessary to comprehend the experience.
- Anchor focused views to real destinations, keep reading camera stable, and return to the prior position or a deliberate safe nearby anchor. Avoid teleport-like jumps unless a clearly labeled quick-jump mode or reduced-motion setting requests them. Use a single animation clock or coordinated timelines so inputs, camera and content do not conflict.

## State and input

Define explicit transitions as appropriate: loading -> exploring -> approaching -> focused -> exploring; overlays may be a separate state. Include cancellation and failure paths. Do not force this exact enum onto an existing architecture if another state model is clearer.

- Hover previews should be temporary; selected destinations or items stay selected until changed or dismissed. Use one source of truth for scene selection, DOM content, directory highlighting and action targets. A moving cursor should never change a previously selected action target unintentionally.
- Use visual and text feedback on interactable signs, doors, kiosks and products. Distinguish clickable and decorative elements without covering the environment in markers. Large invisible hit zones should match visible affordances and not intercept unrelated input. Occluded items should not be accidentally selected.
- Offer direct access through accessible DOM links/buttons. Make directory actions, back/close, Escape and browser history predictable where relevant. Restore focus to the invoking element when closing overlays. Prevent movement while typing or navigating a modal; handle loss of browser focus, touch cancellation, pointer unlock and resizing.
- Use touch-friendly controls and responsive content panels; do not map touch gestures in a way that traps scrolling. Provide meaningful labels, visible keyboard focus, adequate contrast, and reduced-motion alternatives. Allow audio only after deliberate user activation, with a mute control; preserve choice if useful. Do not require sound to understand the experience.
- Use actual asset readiness for progress indicators. Provide helpful retry or alternate content if loading fails. Avoid blocking indefinitely on optional assets. If WebGL is missing or context is lost, show a functional HTML directory and project content; retain navigation state where feasible.

## Implementation and acceptance tests

Prefer existing test tooling. Browser automation is useful for input and state assertions, screenshots for framing, and short recordings for movement; inspect the results, not just exit codes. When tools cannot exercise a mode, report that explicitly.

| Scenario | Expected behavior |
| --- | --- |
| Cold launch, slow loading | Visible progress or useful fallback, no blank dead end, no premature ready state |
| Keyboard exploration | Movement responds, stops on key release/blur, collision holds, controls explained |
| Destination click/tap | Correct destination, valid approach, cancellable transition, meaningful focus view |
| Hover then select then move away | Selected destination remains the action target |
| Open content and close / Escape | Correct content, restored camera and focus, controls resume |
| Directory fast path | Essential work reachable without 3D controls |
| Back/forward or direct link if supported | Predictable route and selected content, no stranded state |
| Resize/touch/narrow viewport | Legible and operable controls, no clipping or unwanted scroll capture |
| Reduced motion / no WebGL | Accessible equivalent route, no mandatory animation |
| Repeat entry/exit and route traversal | No state drift, stuck inputs, clipping, console errors or accumulating resources |

For motion defects, reproduce the precise start position, camera direction and input sequence. Use deterministic camera poses for screenshot comparisons and inspect the full transition for frame jumps. Measure real frame times on the available device where practical; record limitations rather than invent performance numbers.

## Research references

- Nexfield Academy, [Interactive Websites in GPT-6.3 Astra: Three Examples and Four Prompts](https://nexfield.academy/en/knowledge/gpt-astra-interactive-websites/): spatial portfolio navigation, a market with automatic approach, clear separation between preview and committed choice, and consistent content across 3D and interface.
- OpenAI, [Afterlight](https://developers.openai.com/blog/building-afterlight-with-astra): movement and ambience grounded in actual spatial behavior, plus visual regression checks at thresholds.
- OpenAI, [Strata](https://developers.openai.com/showcase/strata): continuity of camera movement as a narrative device.

Apply the patterns, not the references' visual styles or exact control schemes.
