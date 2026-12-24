---
name: immersive-experience
description: Implement and validate navigation, camera movement, spatial interactions, transitions, and accessibility in browser-based explorable experiences. Skip for static visual design or standalone content edits.
---
# Immersive experience

Make the world enjoyable to explore and efficient to understand. A visitor should be able to discover something naturally, act on it, and return to exploration without confusion. For the Shopify mall, the experience should work both as a brief hiring-manager visit and as a deeper exploration, without requiring the visitor to play a game to see the candidate's work.

## Working contract

- Respect the approved environment, visual direction and content. Use `$world-design` for scene geometry and `$visual-direction` for interface and art direction when needed. Do not choose a final first-person, third-person or guided camera style if the creative brief has not settled it; implement the appropriate mode for the current scope and document assumptions.
- Keep spatial navigation optional for reaching essential content. All important destinations must also be reachable through a concise directory or equivalent standard accessible navigation. Preserve the same content and state across routes.
- Treat exploration, focus and reading as different interaction modes. Do not confuse hover with selection, or an animated transition with successful completion of an action.

## Website-first navigation (when requested by the project brief)

- Make selecting a destination the primary interaction, not controlling a camera. A visible storefront and persistent standard navigation must lead to the same destination state in one activation. Do not require floor clicks, drag-to-look, WASD, a directory modal, or a second Enter action to reach essential content.
- Movement is presentation, not a prerequisite: use short, interruptible camera transitions with immediate access to content; allow skipping, and use instant changes for reduced motion. Never lock navigation during a tour. Keep location and return affordances visible. Retain free exploration only as an optional secondary mode if it does not compete with the primary route.
- Treat the scene as the visual layer of a normal website, with accessible HTML content, predictable navigation and a usable fallback. Test from a cold arrival with no instructions or prior familiarity. See the active project brief for exact destinations and scope.

## Multi-store discovery and movement

- Read the project merchant directory when present (for this mall: `docs/mall/merchant-directory.md`). Use stable destination IDs and consistent display names across spatial signs, directory, navigation, content and return paths. Do not create duplicate destinations merely because one merchant has more than one possible format.
- Make window shopping a distinct, low-commitment interaction: visitors can recognize or preview a store from the concourse, choose to enter or focus on it, explore the requested content, and return without losing orientation. Avoid automatic entry on hover, forced camera tours and redundant click steps.
- Coordinate believable thresholds and approach anchors with the world layer. Preserve cross-store discovery through sightlines and understandable wayfinding; do not make twelve isolated scenes feel like unrelated webpages. Food stands and kiosks should be discoverable without obstructing circulation or requiring an account.
- Test a representative cross-brand journey, storefront entry and exit, kiosk or food destination, and directory shortcut. Check all approved destinations for correct identity, reachable content, and predictable return; do not imply shopping actions or checkout are live unless implemented and verified.

## Workflow

1. Define the visitor's goal, first impression, free-exploration route, fast route and exit/return paths. Identify interaction affordances and content endpoints before implementing motion. Choose control schemes appropriate to the experience, including desktop and touch where applicable.
2. Establish a shared state model for the scene, controls, destination focus and overlays. Agree on stable IDs and approach anchors with the world layer. Keep content data separate from camera and rendering implementation.
3. Implement one complete representative interaction: discover a destination, approach or select it, see meaningful content, return to exploration with predictable position and focus. Test it in-browser before propagating the pattern. Build the rest of the requested experience rather than stopping at the first slice.
4. Tune movement, collisions, camera framing and easing to the physical environment. Let spatial transitions explain where the visitor is going. Keep movement interruptible, controls discoverable, and reading states steady. Consult [interaction-and-qa.md](references/interaction-and-qa.md) for implementation patterns, input details and test scenarios.
5. Add accessibility and recovery behavior: keyboard, focus, touch, reduced motion, audio opt-in, loading/error states and a usable non-3D route. Prioritize responsive, stable interactions over expensive decorative animation.
6. Launch the actual experience and exercise the paths relevant to the request using real input. Capture evidence where tooling permits; fix broken behavior and visual motion defects. For a narrow edit, verify only the affected interactions and likely regressions.

## Completion standard

The visitor can orient, move or jump to a destination, discover what is interactive, open meaningful content, back out, and access essential content without 3D navigation. There are no dead-end controls, stuck camera modes, accidental actions, unreadable overlays or unexplained state changes. Report tested inputs/routes, launch instructions and limitations. Never represent a simulated checkout, external integration, or interaction as live if it is not.
