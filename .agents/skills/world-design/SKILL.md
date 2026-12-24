---
name: world-design
description: Design, build, and refine believable browser-based 3D environments. Use for architecture, spatial layout, environment assets, materials, lighting, reflections, and rendering quality; not standalone UI or content writing.
---
# World design

Create a place that feels physically real and worth exploring, not a flat website dressed up as a game. The world must make its purpose legible through its architecture. For the Shopify mall project, shared circulation expresses cross-brand discovery, while independent storefronts express merchant autonomy. This is a proposed extension of existing discovery channels, not a claim that Shopify lacks them.

## Working contract

- Follow the current creative brief and approved references. Preserve existing assets, layout and design decisions unless the requested change requires otherwise. Do not invent final brands, personal content, mall identity, or architectural style when they remain undecided.
- Use `$visual-direction` for art direction and `$immersive-experience` for navigation and interactive behavior when those are in scope. Own the physical scene, not the content or interface. Coordinate world coordinates, collision surfaces, entrances, camera anchors and stable place IDs with interaction code.
- Choose the simplest rendering approach that achieves the intended visual result on the web. A custom renderer, real-time GI or Blender pipeline is an option, not a requirement. Explain consequential tradeoffs; handle reversible implementation decisions independently.

## Multi-merchant retail environments

- When the project includes a merchant directory (for this mall: `docs/mall/merchant-directory.md`), read it and its visual references before designing storefronts. Treat approved merchant identities and destination scope as inputs, not invitations to invent a final floor plan.
- Design a shared architectural shell and coherent public circulation, with independently composed storefronts and interiors. Use modular geometry, common service interfaces and reusable asset systems, but let approved brand-specific proportions, materials, fixtures and displays shape each space. Avoid identical rooms with swapped logos.
- Plan kiosks, sampling bars and food courts as credible public-space destinations: maintain clear circulation, appropriate human scale, sightlines, queue space and accessible approaches. Keep placement and quantity adjustable until approved.
- Establish one finished storefront and its public threshold as a benchmark, then test a contrasting brand and the transition between them. Inspect the complete approved destination set from public approaches and inside any implemented interiors; do not substitute facade-only mockups for requested walkable stores.

## Workflow

1. Establish the scene intent, physical scale, route, focal points, reference images, lighting conditions, and target devices. Work from real architectural and material references where available; distinguish aesthetic references from factual or asset provenance.
2. Block out the circulation and sightlines in real-world units. For a mall, make the entrance, shared concourse, independent storefronts and potential kiosk positions coherent; include only approved destinations. Make the main route obvious from eye level, not just from a floor plan.
3. Build a small, playable quality benchmark: one representative area with finished geometry, material transitions, lighting, reflections and a navigable threshold. For a build request, inspect it in the actual browser and improve it before extending the same design system across the requested footprint. A milestone is not permission to stop before the requested deliverable is complete.
4. Compose light, structure and surfaces together. Use consistent scale, physically based material behavior, architectural thickness, contact shadows, coherent reflection sources and restrained surface variation. Make the space believable when viewed from the opposite direction, up close and during movement. Consult [rendering-and-architecture.md](references/rendering-and-architecture.md) for detailed methods and diagnostic checks when implementing or reviewing a scene.
5. Expand using modular assets and shared material definitions without obvious repetition. Keep the scene editable and data-driven; package licensed or original assets with attribution. Keep preview performance and production delivery in mind from the first pass.
6. Verify the requested scene in the browser from representative viewpoints and along the actual route. Compare before/after at fixed camera and exposure for visual changes. Resolve visible defects and relevant functional failures rather than merely reporting them. For a design-only request, provide the design deliverable without implementing.

## Completion standard

A completed environment has credible spatial scale and material response, coherent light and shadow, recognizable landmarks, navigable openings and an intentional composition from more than one angle. It must not have visible floating geometry, pervasive texture tiling, broken reflections, clipping, black loading gaps or distracting rendering artifacts. Report what was built, how to run it, what was actually inspected, measured performance where available, and any remaining limitations. Do not claim photorealism, compatibility or performance that was not observed.
