# recharts-extra-symbols

33 additional SVG pip shapes for [Recharts](https://recharts.org) scatter plots and multi-series line charts. Drop-in additions to the 7 built-in Recharts symbols, with visual-weight compensation so every shape reads at the same perceptual size.

Recharts ships with 7 built-in symbols (`circle`, `cross`, `diamond`, `square`, `star`, `triangle`, `wye`). That's not enough for dense multi-series charts. This package adds 33 more — geometric primitives, organic shapes, stars, asterisks, snowflakes, flowers, and compound multi-path shapes — all normalised to the same visual weight as the native set.

![Filled pips — all 40 shapes (7 native + 33 sc-*) in filled variant](assets/FilledPips.png)

![Outline pips — all 40 shapes in outline variant](assets/OutlinePips.png)

## Install

```bash
npm install recharts-extra-symbols
# or
yarn add recharts-extra-symbols
```

Peer dependencies: `react >=17`, `recharts >=2`.

## Usage

### With `<Scatter>`

```tsx
import { ScatterChart, Scatter, XAxis, YAxis } from 'recharts';
import { ScSymbol } from 'recharts-extra-symbols';

<ScatterChart>
  <XAxis dataKey="x" />
  <YAxis dataKey="y" />
  <Scatter
    data={data}
    shape={(props) => (
      <ScSymbol
        id="sc-star-1"
        cx={props.cx}
        cy={props.cy}
        size={18}
        fill="#E69F00"
      />
    )}
  />
</ScatterChart>
```

### Outline (unfilled) variant

```tsx
<ScSymbol
  id="sc-hexagon-1"
  cx={props.cx}
  cy={props.cy}
  size={18}
  fill="none"
  stroke="#56B4E9"
  strokeWidth={1.5}
/>
```

### With `<Line>` (custom dot)

```tsx
import { LineChart, Line } from 'recharts';
import { ScSymbol } from 'recharts-extra-symbols';

<Line
  dataKey="value"
  dot={(props) => (
    <ScSymbol
      id="sc-compass-1"
      cx={props.cx}
      cy={props.cy}
      size={18}
      fill={props.stroke}
    />
  )}
/>
```

### Raw shape data (framework-agnostic)

```ts
import { SYMBOL_PATHS } from 'recharts-extra-symbols';

const sym = SYMBOL_PATHS['sc-quatrefoil-1'];
// sym.paths    — array of { d: string }
// sym.extent   — actual drawn size in viewBox units
// sym.center   — [cx, cy] of the viewBox
// sym.visualScale — perceptual weight multiplier (undefined = 1.0)

const scale = (targetSize * (sym.visualScale ?? 1)) / sym.extent;
```

## Available shapes

| Key | Family |
|-----|--------|
| `sc-triangle-1` | Geometric |
| `sc-diamond-1` | Geometric |
| `sc-pentagon-1` | Geometric |
| `sc-hexagon-1` | Geometric |
| `sc-parallelogram-1` | Geometric |
| `sc-plus-1` | Geometric |
| `sc-squircle-1` | Geometric |
| `sc-bowtie-1` | Geometric |
| `sc-heart-1` | Organic |
| `sc-teardrop-1` | Organic |
| `sc-leaf-1` | Organic |
| `sc-star-1` | Stars |
| `sc-star-2` | Stars |
| `sc-star-3` | Stars |
| `sc-star-4` | Stars |
| `sc-asterisk-1` | Asterisks |
| `sc-asterisk-2` | Asterisks |
| `sc-snowflake-1` | Structural |
| `sc-atom-1` | Structural |
| `sc-gear-1` | Structural |
| `sc-xcross-1` | Structural |
| `sc-knot-1` | Structural |
| `sc-trefoil-1` | Flowers & petals |
| `sc-compass-1` | Flowers & petals |
| `sc-pinwheel-1` | Flowers & petals |
| `sc-petal-1` | Flowers & petals |
| `sc-petal-2` | Flowers & petals |
| `sc-petal-3` | Flowers & petals |
| `sc-flower-1` | Flowers & petals |
| `sc-molecule-1` | Flowers & petals |
| `sc-quatrefoil-1` | Multi-path compound |
| `sc-clover-1` | Multi-path compound |
| `sc-circles-1` | Multi-path compound |

All keys are exported as the `SYMBOL_KEYS` const array and the `SymbolKey` union type.

## Visual weight normalisation

Recharts' built-in symbols apply per-shape scale multipliers so sparse shapes (star, diamond, triangle) don't look tiny next to solid ones. This package does the same thing via the `visualScale` field — set automatically per shape, applied internally by `ScSymbol`. You don't need to tune anything; just pass `size` and the rest is handled.

## `ScSymbol` props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `SymbolKey` | — | Shape key, e.g. `"sc-star-1"` |
| `cx` | `number` | — | X coordinate of the data point |
| `cy` | `number` | — | Y coordinate of the data point |
| `size` | `number` | `18` | Diameter in pixels (= 2 × Recharts `r`) |
| `fill` | `string` | `"currentColor"` | Fill colour |
| `stroke` | `string` | `"none"` | Stroke colour |
| `strokeWidth` | `number` | `0` | Stroke width in pixels (pre-scale) |

## Adding new shapes

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full Figma → SVG → extent → visualScale pipeline.

## License

MIT

---

Made with love for [Salary Confidential](https://www.salaryconfidential.com), where we use a lot of charts.
