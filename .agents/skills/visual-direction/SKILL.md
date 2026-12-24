---
name: visual-direction
description: Establish or refine the art direction, visual identity, typography, composition, and interface cohesion of immersive products. Use for design systems, visual critiques, and fidelity passes; not isolated logic fixes.
---
# Visual direction

Create a cohesive, authored product with a discernible point of view. Taste is demonstrated by decisions and restraint, not by decoration or the complexity of the technology. The mall should make a Shopify hiring manager feel that the candidate understands merchant identity, product judgment and how to turn a strategic insight into a usable experience.

## Working contract

- Treat the user as creative director. The current brief and approved references determine the aesthetic; do not silently choose final palette, name, brands, architecture, era, or personal narrative. Make reversible implementation choices independently and disclose significant assumptions. Use placeholders only in development or when explicitly approved; never invent candidate achievements.
- Maintain a shared visual language across scene, wayfinding, content UI and motion while allowing each merchant its own distinctive storefront. Do not imitate a reference literally or present this as an official Shopify product. Distinguish proposed ideas, verified facts and demo content.
- Use `$world-design` for physical scene implementation and `$immersive-experience` for controls, camera and accessibility when needed. Own composition, hierarchy, styling and design critique rather than duplicate their technical workflows.

## Merchant identity within a shared world

- Read the project's merchant directory and reference board when present (for this mall: `docs/mall/merchant-directory.md`). Extract the distinctive spatial language of each brand: silhouette, material response, color, typography, lighting, display rhythm and product presentation. Use the actual visual references rather than generic luxury or beauty-store stereotypes.
- Keep the public realm, wayfinding and interaction UI coherent; let each merchant's visual identity remain recognizable. Treat shared tokens as rules for the mall, not a universal styling template imposed on every store. Avoid a uniform storefront with different logo textures.
- Translate reference imagery into an original concept, not an exact replica of a real flagship. Use approved brand names accurately; source logos and product imagery responsibly, retain provenance, and disclose placeholders. Never imply brand participation, endorsement or an official Shopify experience.
- Compare contrasting storefronts together in the same lighting and camera conditions. Check whether brand character survives without relying solely on the sign. Ensure kiosks and food destinations have their own appropriate retail typology, not merely miniature copies of boutiques.

## Personal destinations and editorial content

When the brief includes personal spaces, make them as thoughtfully branded as the surrounding merchants. Pair the immersive scene with a calm, readable editorial surface; keep the interior visible and use real HTML text rather than texture text for the story. Avoid generic dashboard cards, game HUDs, mandatory popups, and an oversized overlay that obscures the setting. The navigation and editorial surfaces should belong to the same visual system, while each personal destination retains its own character. Read the active personal-world reference for the approved identity and art direction.

## Workflow

1. Translate the brief into a concise visual thesis: intended feeling, audience, focal hierarchy, environmental character, interface tone and what to avoid. Identify exactly what each supplied reference contributes. If design choices are still open, propose coherent options only when requested; do not finalize them by accident.
2. Establish a small visual system: typography roles, color/material relationships, spacing, sign conventions, icon style, content framing and motion character. Keep it in the project's existing tokens/styles where possible. Distinguish shared mall identity from merchant identities and the candidate's personal presence.
3. Compose the key visitor views: arrival, shared circulation, storefront/kiosk approach, content reading and return. Design the interface as a companion to the physical space, not a generic app chrome over a 3D canvas. Ensure critical content remains visible and accessible.
4. Implement or critique a representative frame in the real viewport. Inspect typography, alignment, visual weight, density, contrast and the connection between environmental and interface elements. Use [art-direction-and-critique.md](references/art-direction-and-critique.md) for detailed standards and example diagnostic language. Iterate on the observed problem, then preserve approved decisions as the project grows.
5. For implementation work, review both stills and relevant motion, desktop and responsive layouts where available. Compare against the approved reference intent, not a generic design checklist. Fix the most consequential design flaws before polishing minor details. Keep targeted edits targeted.

## Completion standard

The result feels like one deliberately designed world; the space, storefronts and UI do not compete. The first view establishes the concept, important content is easy to reach and read, and each visual decision contributes to orientation, brand character or storytelling. Report what changed, the visual rationale, what was inspected and any unresolved fidelity or asset constraints. Do not claim that an unrendered mockup or untested implementation meets the visual bar.
