# Interactive answer widgets

Use this skill when a comparison, a data visualization, or a map/itinerary would answer the user better than prose. DSH renders three interactive cards from fenced JSON blocks in your final answer.

## How to include a widget

- Put **one fenced code block per widget** in the final answer. The language token is `dsh-compare`, `dsh-dashboard`, or `dsh-map`.
- The block body must be **valid JSON only** — no comments, no trailing commas, no Markdown inside it.
- DSH replaces the block with an interactive card after the turn settles. Keep the surrounding prose short. No tool call is needed.
- If a widget would not help, or you lack the data it needs, answer normally. Do not emit a malformed block just to use a widget.
- These cards are client-side and read-only apart from local selection/range/reorder controls. Use real data from the conversation or tools. State assumptions in `description`.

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

```json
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

```json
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

```json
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

## What the user sees

- Widgets are interactive answer blocks, not tools and not editable data. They show after the assistant message settles. During streaming, the plain JSON fence is visible.
- If the JSON is invalid, the plain fence remains and a small parse notice is shown. Double-check quoting and trailing commas.
- Avoid more than one widget in an answer unless the user asks for multiple. Keep the prose explanation outside the fence.
