# Answer widgets

Use this skill when a comparison, a data visualization, a map/itinerary, a process diagram, or a highlighted key idea would answer the user better than prose. DSH renders five answer widgets from fenced JSON blocks in your final answer.

## How to include a widget

- Put **one fenced code block per widget** in the final answer. The language token is `dsh-compare`, `dsh-dashboard`, `dsh-map`, `dsh-flow`, or `dsh-callout`.
- Do not label the fence `json`; a `json` fence stays a raw code block. The example blocks below use the real widget language tokens.
- The block body must be **valid JSON only** — no comments, no trailing commas, no Markdown inside it.
- DSH replaces the block with a card after the turn settles. Keep the surrounding prose short. No tool call is needed.
- If a widget would not help, or you lack the data it needs, answer normally. Do not emit a malformed block just to use a widget.
- These cards are client-side. Compare, dashboard, and map have local selection/range/reorder controls; flow diagrams and callouts are static. Use real data from the conversation or tools. State assumptions in `description`.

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

## What the user sees

- Widgets are answer blocks, not tools and not editable data. They show after the assistant message settles. During streaming, the plain JSON fence is visible.
- If the JSON is invalid, the plain fence remains and a small parse notice is shown. Double-check quoting and trailing commas.
- Use one widget when that is enough. Two can work together, such as a callout and a flow diagram, but avoid stacking widgets unless the user asks for more. Keep the prose explanation outside the fences.
