# Answer widgets

Use this skill when a comparison, a data visualization, a map/itinerary, a process diagram, a highlighted key idea, an interactive chart, or a proportional timeline would answer the user better than prose. DSH renders seven answer widgets from fenced JSON blocks in your final answer.

## How to include a widget

- Put **one fenced code block per widget** in the final answer. The language token is `dsh-compare`, `dsh-dashboard`, `dsh-map`, `dsh-flow`, `dsh-callout`, `dsh-plot`, or `dsh-timeline`.
- Do not label the fence `json`; a `json` fence stays a raw code block. The example blocks below use the real widget language tokens.
- The block body must be **valid JSON only** — no comments, no trailing commas, no Markdown inside it.
- DSH replaces the block with a card after the turn settles. Keep the surrounding prose short. No tool call is needed.
- If a widget would not help, or you lack the data it needs, answer normally. Do not emit a malformed block just to use a widget.
- These cards are client-side. Compare, dashboard, map, and plot have local controls; flow diagrams, callouts, and timelines are static. Use real data from the conversation or tools. State assumptions in `description`.

## Compare options — `dsh-compare`

```text
{
  "title": string,
  "description"?: string,
  "options": [
    {
      "id": string,
      "name": string,
      "subtitle"?: string,
      "price"?: string,
      "priceValue"?: number,
      "badge"?: string,
      "recommended"?: boolean,
      "attributes"?: { [attributeLabel: string]: string | number }
    }
  ]
}
```

- Use 2-8 options. Every option needs a unique `id` and a `name`.
- Give options the same `attributes` keys so the details table lines up. Values display as written; keep them short.
- Set `priceValue` only when it is numeric; the card uses it for sorting by price. `price` is the display string.
- Set `recommended: true` for at most one option. `badge` is a short optional label such as "Best battery".
- The card lets the user search options, toggle differences-only or selected-only, switch card/table views, sort by price, select an option, and send their choice.

Example:

```dsh-compare
{
  "title": "Pick a weekday project laptop",
  "description": "Approximate USD prices. Battery figures are manufacturer-rated video playback.",
  "options": [
    {
      "id": "air-m4",
      "name": "MacBook Air 13 (M4)",
      "subtitle": "Lightest and quietest",
      "price": "$999",
      "priceValue": 999,
      "badge": "Recommended",
      "recommended": true,
      "attributes": {"RAM": "16 GB", "Storage": "256 GB", "Weight": "1.24 kg", "Screen": "13.6-inch LCD"}
    },
    {
      "id": "x1-carbon",
      "name": "ThinkPad X1 Carbon Gen 13",
      "subtitle": "Best keyboard",
      "price": "$1,499",
      "priceValue": 1499,
      "attributes": {"RAM": "16 GB", "Storage": "512 GB", "Weight": "0.98 kg", "Screen": "14-inch OLED"}
    },
    {
      "id": "framework-13",
      "name": "Framework Laptop 13",
      "subtitle": "Most repairable",
      "price": "$1,100",
      "priceValue": 1100,
      "attributes": {"RAM": "16 GB", "Storage": "512 GB", "Weight": "1.30 kg", "Screen": "13.5-inch LCD"}
    }
  ]
}
```

## Data dashboard — `dsh-dashboard`

```text
{
  "title": string,
  "description"?: string,
  "unit"?: string,
  "labels": (string | number)[],
  "series": [
    { "name": string, "values": number[] }
  ]
}
```

- Use 2-24 labels and 1-4 series. Every series' `values` array must have the same length as `labels`.
- All values must be finite numbers. Put a display unit such as `"k USD"` or `"%"` in `unit` if useful.
- The dashboard links a chart/table toggle, an all/recent-half range selector, a series selector, and cards for total, average, and latest value.
- Do not invent numbers. If the user has not supplied data and no tool provided it, say what is missing instead.

Example:

```dsh-dashboard
{
  "title": "Quarterly revenue",
  "description": "USD thousands, from the figures provided in this chat.",
  "unit": "k USD",
  "labels": ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  "series": [
    {"name": "Revenue", "values": [12, 14, 13, 17, 18, 22]},
    {"name": "Costs", "values": [7, 8, 8, 9, 10, 11]}
  ]
}
```

## Map and itinerary — `dsh-map`

```text
{
  "title": string,
  "description"?: string,
  "places": [
    { "id": string, "name": string, "lat": number, "lon": number, "note"?: string }
  ],
  "itinerary"?: string[]
}
```

- Use up to 30 places with unique ids and real decimal WGS84 coordinates. Round to 4-6 decimal places when guessing from memory is necessary, and say coordinates are approximate in `description`.
- `itinerary` lists place ids in visit order. It may be a subset; omit it to start with every place in the listed order.
- The card shows a schematic map with a dashed visit-order line, plus a list with add, remove, move-up, and move-down controls. It is not a street map or road routing. Do not promise travel times or driving directions.
- Only include places you can locate reliably. If a coordinate is uncertain, say so in `description` or leave that place out.

Example:

```dsh-map
{
  "title": "Rome weekend",
  "description": "Approximate coordinates for three central stops. The route is a planning sketch, not road directions.",
  "places": [
    {"id": "colosseum", "name": "Colosseum", "lat": 41.8902, "lon": 12.4922, "note": "Start early"},
    {"id": "pantheon", "name": "Pantheon", "lat": 41.8986, "lon": 12.4769, "note": "Free entry"},
    {"id": "trevi", "name": "Trevi Fountain", "lat": 41.9009, "lon": 12.4833, "note": "Evening visit"}
  ],
  "itinerary": ["colosseum", "pantheon", "trevi"]
}
```

## Flow diagram — `dsh-flow`

```text
{
  "title": string,
  "description"?: string,
  "nodes": [
    {
      "id": string,
      "title": string,
      "detail"?: string,
      "tone"?: "neutral" | "brand" | "success" | "warning" | "danger"
    }
  ],
  "rows"?: [[nodeId, ...]],
  "edges"?: [
    { "from": nodeId, "to": nodeId, "label"?: string, "tone"?: "neutral" | "brand" | "success" | "warning" | "danger" }
  ],
  "caption"?: string
}
```

- Use 2-18 nodes with unique `id`s and short titles/details. Keep each node's idea to a few words; details are truncated after two lines.
- `rows` lists node ids left to right, up to six per row. For a clean layout, use at most three or four rows. Omitted nodes are placed automatically in rows of four.
- `edges` are drawn left to right when they connect adjacent nodes in the same row. Other same-row edges loop beneath the row. Forward edges between different rows curve between them; upward feedback edges route around the outside of the diagram.
- If `edges` is omitted, each row is linked left to right automatically. Include `edges` for branches, jumps, and feedback loops.
- `tone` colors boxes and arrows: `brand` for emphasis, `success` for a good outcome, `warning`/`danger` for risks, `neutral` for ordinary steps.
- This is a static schematic diagram, not a full graph-layout engine. Keep node ids short, avoid duplicate boxes, and state the main takeaway in `description`.
- Use `caption` only for an extra takeaway or caveat that is not already in `description`; do not repeat the header text.

Example:

```dsh-flow
{
  "title": "One training loop",
  "description": "The model predicts, measures its error, and adjusts its weights.",
  "nodes": [
    {"id": "input", "title": "Input", "detail": "Give the model an example"},
    {"id": "prediction", "title": "Prediction", "detail": "The model produces an answer", "tone": "brand"},
    {"id": "loss", "title": "Loss function", "detail": "Compare prediction with target", "tone": "warning"},
    {"id": "gradients", "title": "Gradients", "detail": "Find how each weight affects loss"},
    {"id": "optimizer", "title": "Optimizer", "detail": "Adjust the weights", "tone": "success"}
  ],
  "rows": [["input", "prediction", "loss", "gradients", "optimizer"]],
  "edges": [
    {"from": "input", "to": "prediction"},
    {"from": "prediction", "to": "loss"},
    {"from": "loss", "to": "gradients"},
    {"from": "gradients", "to": "optimizer"},
    {"from": "optimizer", "to": "input", "label": "repeat with another batch"}
  ]
}
```

## Highlighted callout — `dsh-callout`

```text
{
  "title": string,
  "tone"?: "neutral" | "brand" | "success" | "warning" | "danger",
  "body"?: string,
  "points"?: string[],
  "footer"?: string
}
```

- Use this for one central idea, definition, warning, or takeaway. The title gets a colored highlight and the card is static.
- Plain text only: no Markdown, HTML, or nested widgets inside `body`, `points`, or `footer`.
- Keep `body` to one or two short paragraphs and use at most eight points. Put qualifications or a small caveat in `footer`.
- Use `brand` for the main idea, `success` for a best practice, `warning`/`danger` for risks, and `neutral` for a quiet note.
- Prefer one callout per answer. If you also include a diagram, put the callout before or after it rather than inside a flow node.

Example:

```dsh-callout
{
  "title": "The basic idea",
  "tone": "brand",
  "body": "A loss function gives the model a number that measures how badly it performed on a training task.",
  "points": [
    "Lower loss usually means the prediction is closer to the desired result.",
    "Higher loss means it is further away.",
    "The training algorithm uses the loss to work out how to change the model's weights."
  ],
  "footer": "Think of loss as an error score. Training tries to reduce that score."
}
```

## Interactive chart — `dsh-plot`

```text
{
  "title": string,
  "description"?: string,
  "xLabel"?: string,
  "yLabel"?: string,
  "smooth"?: boolean,
  "slider": {
    "label"?: string,
    "unit"?: string,
    "decimals"?: number,
    "min"?: number,
    "max"?: number,
    "step"?: number,
    "value"?: number
  },
  "series": [
    {
      "name": string,
      "tone"?: "neutral" | "brand" | "success" | "warning" | "danger",
      "line"?: "solid" | "dashed" | "dotted",
      "markers"?: boolean
    }
  ],
  "metrics"?: [
    { "label": string, "unit"?: string, "decimals"?: number, "hint"?: string }
  ],
  "frames": [
    {
      "value": number,
      "series": [
        [[x: number, y: number], ...]
      ],
      "metrics"?: number[]
    }
  ],
  "caption"?: string
}
```

- A frame is a keyframe at one slider value. Provide 2-16 frames. The slider linearly interpolates every point and every numeric metric between neighbouring frames. The widget does not run a physics engine or JavaScript formulas.
- Use 1-4 series. Every frame's `series` array must follow the same order as the top-level `series` definitions, with the same number of `[x, y]` points per series across all frames. Keep each series to 60 points or fewer.
- Set `smooth: true` for curved trajectories. Leave it false for direct measurements. Use `line` to choose solid, dashed, or dotted strokes, and `markers` to show or hide the dots.
- Click a legend entry to show or hide a series. The slider and legend toggles only change what is displayed; they do not rewrite the supplied frames.
- `metrics` are numeric readouts. If top-level metrics exist, every frame needs a `metrics` array with the same length and numeric values. Use `unit` and `decimals` to control the display.
- Slider `min` and `max` default to the first and last frame values, and a wider requested range is clamped to the supplied frames so the readout never runs past the data. The initial value defaults to the midpoint. Percentages and multipliers look best with units `"%"` and `"×"`.
- Keep the frame count small and purposeful; add frames where the curve changes direction. Use `caption` for a short reading hint such as "Dots mark equal time steps."
- Keep the payload compact: 3-10 frames and 5-21 points per series is usually enough. Do not precompute every slider stop.
- Every frame must have the same number of points per series. A frame with a different shape is dropped rather than corrupting the whole chart.

Example:

```dsh-plot
{
  "title": "Projectile pacing demonstration",
  "description": "Illustrative arcs for two launch settings. The slider interpolates between the supplied keyframes.",
  "xLabel": "Horizontal distance",
  "yLabel": "Height",
  "smooth": true,
  "slider": {
    "label": "Launch speed",
    "unit": "%",
    "min": 35,
    "max": 100,
    "step": 1,
    "value": 55
  },
  "series": [
    { "name": "Original", "tone": "neutral", "line": "dashed", "markers": true },
    { "name": "Assisted", "tone": "warning", "line": "solid", "markers": true }
  ],
  "metrics": [
    { "label": "Flight time", "unit": "s", "decimals": 2 },
    { "label": "Range", "unit": "%", "decimals": 0 }
  ],
  "frames": [
    {
      "value": 35,
      "series": [
        [[0, 0], [0.8, 1.1], [1.6, 1.5], [2.4, 1.0], [3.2, 0]],
        [[0, 0], [0.9, 1.0], [1.8, 1.35], [2.7, 0.9], [3.6, 0]]
      ],
      "metrics": [1.30, 58]
    },
    {
      "value": 100,
      "series": [
        [[0, 0], [1.6, 2.4], [3.2, 3.2], [4.8, 2.1], [6.4, 0]],
        [[0, 0], [1.8, 2.2], [3.6, 3.0], [5.4, 1.9], [7.2, 0]]
      ],
      "metrics": [2.40, 100]
    }
  ],
  "caption": "Dots mark equal time steps; the slider only interpolates the supplied keyframes."
}
```

## Timeline — `dsh-timeline`

```text
{
  "title": string,
  "description"?: string,
  "rows": [
    {
      "label": string,
      "note"?: string,
      "segments": [
        { "label": string, "duration": number, "tone"?: "neutral" | "brand" | "success" | "warning" | "danger" }
      ]
    }
  ],
  "metrics"?: [
    { "label": string, "value": string | number, "unit"?: string, "hint"?: string }
  ],
  "caption"?: string
}
```

- Use 1-5 rows with 1-8 positive durations per row. Two to four rows is usually clearest.
- Segments are proportional to their duration within a row. Rows share one common scale, so a row with a larger total duration draws a wider bar.
- Keep segment labels short; they are centered inside the colored bars and clipped if they do not fit. Hovering a segment shows its duration.
- Use tones to distinguish phases, such as `warning` for wind-up, `danger` for the attack, and `brand` for recovery.
- Put derived values in `metrics`, for example "2×" or "1.6×". A numeric value may carry a `unit`.
- This is a static proportional comparison, not a scheduling or Gantt tool. For a slider-driven chart, use `dsh-plot` instead.

Example:

```dsh-timeline
{
  "title": "Conceptual combat timeline",
  "description": "Illustrative durations using default anticipation and recovery multipliers.",
  "rows": [
    {
      "label": "Vanilla combat",
      "segments": [
        { "label": "Wind-up", "duration": 0.45, "tone": "warning" },
        { "label": "Attack", "duration": 0.35, "tone": "danger" },
        { "label": "Recovery", "duration": 0.65, "tone": "brand" }
      ]
    },
    {
      "label": "Assisted combat",
      "segments": [
        { "label": "Wind-up", "duration": 0.6, "tone": "warning" },
        { "label": "Attack", "duration": 0.35, "tone": "danger" },
        { "label": "Recovery", "duration": 1.05, "tone": "brand" }
      ]
    }
  ],
  "metrics": [
    { "label": "Reaction window", "value": "2×" },
    { "label": "Attack speed", "value": "1×" },
    { "label": "Recovery time", "value": "1.6×" }
  ]
}
```

## What the user sees

- Widgets are answer blocks, not tools and not editable data. They show after the assistant message settles. During streaming, the plain JSON fence is visible.
- If the JSON is invalid, the plain fence remains and a small parse notice is shown. Double-check quoting and trailing commas.
- Use one widget when that is enough. Two can work together, such as a callout and a flow diagram, but avoid stacking widgets unless the user asks for more. Keep the prose explanation outside the fences.
