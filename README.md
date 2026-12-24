# Maggie’s world · Garden Arcade

A walkable digital shopping arcade with twelve storefronts, two full interiors and an OLIPOP stand. Follow the skylight to the garden court, try the skincare studio at Rhode or step inside the Our Place kitchen.

An independent concept. Shopify and the featured brands are unaffiliated with this project. The storefronts, products and campaign images are illustrative. No purchases or accounts are involved.

## Launch

Download the repository ZIP, extract it and open `index.html` in a browser with WebGL 2 enabled. The HTML includes all the images and code, so it works offline.

For a local web server, run `python3 -m http.server 8347 --bind 127.0.0.1` in the project folder and visit [the local arcade](http://127.0.0.1:8347/).

## Explore

Choose About me for Maggie’s Matcha or Entrepreneurial side for Maggie’s Muffins. Both are fictional personal concepts. Click either storefront to open the same story. The Mall returns to arrival. Skip movement or press Escape to finish a transition. Both stories are available without WebGL.

Select Explore the arcade for the original concourse or Directory for a specific merchant. Free exploration is optional.


- Drag to look around. Click or tap the floor to walk, or select a window to approach it.
- Use WASD to move and the left and right arrows to turn.
- Enter Rhode or Our Place through the open doorway or with the entrance button. Escape cancels an automatic walk or returns you to the concourse.
- Open the directory with M to jump to a destination. Automatic routes respect reduced motion preferences.

## Development

Run `python3 build.py index.html` to rebuild the standalone version using the Python standard library. Run `node test.cjs` for geometry, collision, routing and reduced motion tests. No package install is needed.

The 54-metre arcade uses a custom WebGL 2 renderer with a sun shadow map, screen-space contact shading and planar reflections. The scene is assembled at runtime from indexed meshes and four original AI-generated image sheets. The photographs on lightboxes and some rear walls are flat. Products and clothing use simplified geometry, especially at close range.

| File | Role |
| --- | --- |
| `src/registry.js` | Merchant IDs, storefront locations and approach points |
| `src/court.js`, `src/arcade.js`, `src/boutiques.js` | Architecture, planting, displays and interiors |
| `src/geometry.js`, `src/render.js` | Mesh generation, texture atlas and rendering |
| `src/controls.js`, `src/page.html` | Movement, routes, directory and accessibility |
| `assets/` | Display, campaign and garden artwork |
