---
name: environmental-storytelling
description: Design and implement personal portfolios, founder stories, and meaningful content within immersive digital environments. Use when physical destinations represent personal identity, projects, or ideas; not for standalone scene rendering or checkout.
---
# Environmental storytelling

Make an immersive world communicate something meaningful about its creator. The environment creates emotional connection; readable content communicates substance. Treat the experience as a personal website first and an explorable world second. A visitor must not have to play a game to understand the person.

## Working contract

- Read the current creative brief and approved personal content. For the mall, read `docs/mall/personal-world.md` and its visual references. Treat first-person copy as candidate-authored direction, not a license to invent achievements, credentials, personality traits, business results or endorsements.
- Identify the visitor's purpose and the one takeaway each destination should communicate. Different spaces must reveal different aspects of the same person rather than repeat a résumé. The world is a coherent metaphor, not a collection of unrelated exhibits.
- Distinguish actual work, personal observations, fictional concepts and business hypotheses. Show evidence or a tangible artifact where available; label fictional businesses and speculative strategy plainly. Do not turn inferred motives of brands into verified facts.
- Coordinate architecture with `$world-design`, navigation with `$immersive-experience`, and presentation with `$visual-direction`. Do not expand into commerce integration, elaborate game mechanics or unrelated project pages without approval.

## Workflow

1. Map each approved destination to its meaning, core message, narrative evidence and direct visitor route. Make the personal identity and connection to the surrounding world apparent at arrival, before any interaction.
2. Write a concise, natural first-person story with a concrete example rather than generic self-promotion. Prefer a specific observation, decision or action over claims such as innovative, entrepreneurial or passionate. Keep long-form detail optional.
3. Let architecture, branding, products and readable editorial content reinforce the same story. Use a stable DOM reading surface integrated with the scene; never rely solely on tiny in-world text, hidden objects, hovering or image-baked words. Do not turn every prop into a hotspot.
4. Implement a direct route from standard navigation and the corresponding physical storefront to the same destination state. Show the core story automatically on arrival, allow immediate access without animation, and provide an obvious way back. Make content usable on mobile, with keyboard navigation, reduced motion, and a non-3D fallback.
5. Test the first impression, a short visit to each destination, cross-destination navigation and exit. Inspect visual hierarchy and readability in actual browser views. Fix any case where a visitor must hunt for key information or the environment overwhelms the story.

## Completion standard

An unfamiliar visitor can explain who the creator is, what each destination represents, and why the world exists after a brief visit. Key text and proof are immediately accessible. No fictional store or concept is passed off as an actual business. The world is visually compelling without blocking the utility of a good website. Report what was actually implemented and tested, and distinguish approved content from proposed copy.
