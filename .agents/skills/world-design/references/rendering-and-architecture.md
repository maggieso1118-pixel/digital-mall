# Rendering and architecture playbook

Use the relevant portions when building or diagnosing a real-time scene. These are adaptable techniques, not a mandatory renderer specification.

## Spatial credibility

- Start from a floor plan, eye-level sightlines and an architectural reference board. Use consistent meter-scale coordinates, human-sized doors, realistic ceiling heights and plausible structural spans. Place storefront frames, glazing, mullions, recesses, lighting fixtures, skirting, joints and edge details where the architecture needs them. Do not mistake ornament density for quality.
- Create a clear hierarchy: arrival / anchor view, shared circulation, identifiable destinations, secondary discoveries. Establish natural sightlines across multiple storefronts. The mall should convey that visitors arrive at a shared destination and can discover distinct merchants. Store signs, directories and storefront displays are navigation infrastructure, not decoration alone.
- Preserve unique merchant identities within a consistent architectural shell. Do not fill the world with invented real-brand affiliations. Keep future content slots editable; do not expose blank or fake storefronts as completed content.
- Start with a compact, convincing footprint; expand only to support the brief. Avoid unnecessary dead corridors, inaccessible-looking doors presented as usable, repetitive kiosks, or clutter that breaks paths. Provide non-walking access to key destinations through the interaction layer.

## Lighting and materials

- Establish plausible sources (skylights, storefront interiors, practical fixtures) and their relative intensity. Use consistent shadows, environmental illumination, physically plausible indirect light or baked approximation, and contact grounding. Use color temperature and exposure to create separation rather than indiscriminate bloom.
- For stable architecture, consider offline lightmaps, irradiance probes or baked GI, combined with dynamic lighting and shadows for moving elements. For changing time of day or movable walls, choose a strategy that supports those changes; do not bake incompatible assumptions into the world. Check light leaks around doors and partitions.
- Use linear lighting calculations, correct texture color spaces and coherent tone mapping. Albedo should describe the surface rather than contain baked specular highlights. Use normal/roughness maps and geometry where appropriate. Metal, stone, polished tile, glass, painted walls and textiles should respond distinctly to the same light.
- Surface variation should follow physical causes: edge wear, seams, traffic patterns, subtle differences in tile or stone, fingerprints only where appropriate. Avoid random grime in a premium clean environment. Break obvious repetition with UV variation or alternate texture samples. Add bevels where highlights reveal material thickness.
- Reflections should correspond to actual surroundings and viewer motion. Use environment maps/probes for general specular response and planar or other suitable techniques for prominent reflective floors or glass; use expensive screen-space or ray techniques only when justified. Check missing objects, view-dependent popping and doubled geometry. Avoid making every surface mirror-like.
- Glass needs thickness cues, consistent transmission/reflection, visible edges and legible interiors. Avoid expensive transparency layers that cause sorting errors. Atmosphere, depth of field, grain, vignette and bloom should be minimal and never hide deficiencies.

## Engineering choices and performance

- Three.js with TypeScript or React Three Fiber is a reasonable starting point when the repo has no renderer. Use the existing stack if it fits. Prefer a conventional asset pipeline (glTF/GLB, locally hosted textures, reusable modules) before adding custom GLSL, offline baking or native tools. If Blender is used, retain editable sources or reproducible asset generation where practical.
- Model colliders separately from visual meshes when useful. Expose stable world IDs, bounds, walkable regions and approach anchors. Define one consistent coordinate convention and units across rendering, physics and interaction code.
- Use instancing for repeated props, shared geometry/materials, texture compression and mipmaps, sensible light/shadow budgets, culling, LODs, lazy loading and adaptive device-pixel-ratio as appropriate. Dispose of unused GPU resources. Do not sacrifice text or product detail to save a few decorative draw calls.
- Aim for fluid interaction on a typical laptop (60 fps aspirational, a usable 30 fps quality tier where necessary). Measure rather than guarantee. Capture the actual canvas resolution, device/browser, viewport, loading conditions and frame time/FPS where tooling permits. A lower quality tier should maintain readability and interaction parity. Coordinate a useful HTML fallback if 3D is unavailable.

## Visual QA

Inspect a wide arrival view, eye-level main concourse, reverse view, kiosk/store approach, interior threshold and close material detail. Review different window sizes. Walk through transitions and look for flickering, z-fighting, light leaks, missing reflection content, incorrect scale, intersecting assets, repeated patterns, exposure jumps and obvious LOD swaps. Keep named camera poses for reproducible comparisons. If a threshold flickers, reproduce the route and compare adjacent views with randomness/motion disabled. Record evidence and fix issues relevant to the task.

## Research references

- OpenAI, [Building a photorealistic browser game with GPT-6.3 Astra (Afterlight)](https://developers.openai.com/blog/building-afterlight-with-astra): precedent for combining precomputed indirect illumination with responsive rendering, material-specific surface behavior and repeatable visual tests.
- OpenAI, [Architectural visualization with Astra](https://developers.openai.com/blog/architectural-visualization-with-astra): precedent for editable architecture and iterative scene inspection.
- OpenAI, [Strata](https://developers.openai.com/showcase/strata): precedent for coherent scale and continuity across environments.

These are technique references, not assets to copy or permission to reproduce their architecture. The mall should not inherit Afterlight's abandoned-pool aesthetic.
