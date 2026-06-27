# Adding New Shapes

All 33 shapes live in `src/symbolPaths.ts`. They integrate with Recharts
via the `shape` prop on `<Scatter>`, positioned with a single SVG `<g transform>`.

This doc explains the full pipeline so new shapes can be added consistently.

---

## How the render transform works

```
translate(cx, cy)                          ← move to the data-point coordinates
  scale(size * visualScale / extent)       ← scale to target pip size
    translate(-ox, -oy)                    ← center the shape at the origin
```

Three values you supply per shape control this: `center`, `extent`, `visualScale`.

---

## Step 1 — Design in Figma

Use a **square canvas** — either **100 × 100** or **250 × 250**.

- **100 × 100** — simple polygons, clean straight or lightly-curved outlines. Coordinates stay readable when eyeballing them.
- **250 × 250** — complex Bezier shapes (snowflake, molecule, leaf, heart). More precision in control points without cramped numbers.

Leave **~10 % padding** on each side so the shape doesn't bleed to the canvas edge. Don't export the canvas frame — paths only. Disconnected sub-shapes (e.g. four lobes of a clover) export naturally as separate `<path>` elements; that's fine.

---

## Step 2 — Export SVG from Figma

Export as **SVG**. You'll get something like:

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <path d="M33.6 90L35.8 63.97..." fill="#000"/>
</svg>
```

Pull out just the `d` attribute from each `<path>`. Ignore `fill`, `stroke`, `opacity` — those are applied at render time.

---

## Step 3 — Add the entry to `src/symbolPaths.ts`

```ts
'sc-myshape-1': {
  viewSize: 100,        // match your Figma canvas (100 or 250)
  center: [50, 50],    // always [viewSize/2, viewSize/2]
  extent: 80,           // actual ink span — see Step 4
  // visualScale: 1.2,  // omit for dense solid shapes — see Step 5
  paths: [
    { d: 'M...' },
  ],
},
```

Place it in the correct section comment block (Geometric / Organic / Stars / Asterisks / Structural / Flowers & petals / Multi-path compound).

---

## Step 4 — Measure `extent`

`extent` is the largest dimension of the **actual drawn ink**, not the canvas. The scale formula divides by it: if extent is wrong the pip will render too large or too small.

**Quick estimate:** scan the raw `d` string for the min and max X and Y values.
Span = `max − min`. Take the larger of width vs height.

**Caveat for Bezier shapes:** cubic/quadratic control points inflate raw coordinate
ranges — the actual curve peak sits between the anchor and the control point. For
heavily curved shapes the true extent is 10–20 % smaller than the raw coordinate
range. Estimate conservatively and verify visually.

**Rule of thumb by canvas:**

| Canvas | Padding | Typical extent |
|--------|---------|----------------|
| 100 × 100 | ~10 % | ~80 |
| 250 × 250 | ~10 % | 115 – 160 (varies by shape complexity) |

**Visual sanity check:** render the full shape set in a simple test page — a fixed grid with one pip per shape works well. Compare the new pip against same-density neighbors. If it consistently reads larger or smaller, adjust `extent` by ±5–10 and reload.

---

## Step 5 — Assign `visualScale` (sparse shapes only)

Mirrors native Recharts' `VISUAL_SCALE` (star = 1.3, diamond = 1.35, triangle = 1.25).
Dense solid shapes read at their full bounding box and need no boost; sparse shapes
with thin arms or large open centers read visually smaller at the same bounding box.

| Shape character | visualScale |
|----------------|-------------|
| Dense / solid (hexagon, squircle, heart, plus, clover…) | omit — defaults to 1.0 |
| 4-lobe organic, X-cross, trefoil, petal variants | 1.1 |
| 4-blade pinwheel, snowflake, compass, flower, atom | 1.15 |
| Molecule, curved 4-pt star, open 4-pt forms | 1.2 |
| 6-arm curved asterisk, 8-pt star, 12-pt star | 1.3 |
| Thin-arm 6-point asterisk | 1.4 |

Rule of thumb: if a shape reads obviously lighter than a native circle at the same
grid position, nudge `visualScale` up by 0.05 until it matches.

---

## Step 6 — Multi-path shapes

List all disconnected `<path>` elements in `paths`. Each receives the same
fill/stroke at render time:

```ts
paths: [
  { d: 'M... (top lobe)' },
  { d: 'M... (right lobe)' },
  { d: 'M... (bottom lobe)' },
  { d: 'M... (left lobe)' },
],
```

The quatrefoil, clover, and circles shapes each use 4 paths.

---

## Step 7 — Naming convention

`sc-[shapename]-N`

- `sc-` prevents collision with Recharts built-in `symbolType` names (`circle`, `cross`, `diamond`, `square`, `star`, `triangle`, `wye`)
- `shapename` — lowercase, no spaces, describes the shape not the use case
- `-N` — increments within a family (`sc-star-1`, `sc-star-2`, `sc-star-3`, `sc-star-4`)

---

## Step 8 — Test

Render all shapes in a simple grid page — one data point per shape, 7 native Recharts symbols followed by all `sc-*` shapes. Check both filled and outline variants.

Checklist:
- [ ] Filled and outline variants render correctly
- [ ] Visual size reads close to same-density neighbors
- [ ] No clipping (extent not too small) and not oversized (extent not too large)

---

## Submitting a PR

Open a pull request with the new entry in `src/symbolPaths.ts`. Include a screenshot
of the new shape at `size={18}` in both filled and outline modes alongside a native
Recharts circle at the same size, so reviewers can verify visual weight parity.
