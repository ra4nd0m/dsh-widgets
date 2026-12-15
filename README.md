# Answer widgets

Adds seven answer blocks to DSH's Chat flow: four interactive cards plus a static flow diagram, a highlighted callout, and a proportional timeline. The assistant emits a fenced JSON block; after the turn settles the DSH client replaces the block with a component.

| Widget | Fence language | What you can do |
|---|---|---|
| **Compare & choose** | `dsh-compare` | Search options, switch card/table views, show differences only or the selected option only, sort by numeric price, select an option, and send that choice back as a message. |
| **Data dashboard** | `dsh-dashboard` | Switch series, choose all data or the recent half, toggle chart/table views, and read linked total/average/latest summaries with the unit you supplied. |
| **Map & itinerary** | `dsh-map` | See a schematic map with a dashed visit-order line, add or remove places, move stops up/down, open a stop in OpenStreetMap, and toggle places by clicking their map dots or list button. |
| **Flow diagram** | `dsh-flow` | Draw boxes in rows with straight arrows, curved cross-row links, and loop-back arrows; style boxes and edges with tones and add short labels. |
| **Highlighted callout** | `dsh-callout` | Show one key idea, definition, warning, or takeaway with a colored highlighted title, short body, bullet points, and an optional footer. |
| **Interactive chart** | `dsh-plot` | Drag a slider across precomputed keyframes; curve points and numeric readouts interpolate live. Click legend entries to toggle series, with numeric axis ticks, multiple line styles, markers, tones, and labels. |
| **Timeline** | `dsh-timeline` | Compare rows of proportional phase bars on one shared scale, with optional metrics and hover durations. |

The full schemas and examples are in [`skill.md`](skill.md), which the Host registers as the runtime skill `interactive-widgets`.

## Host behavior

- Registers `interactive-widgets` through `ctx.skills.register(...)`. The skill is available in Standard presets with skill tooling.
- Chat mode intentionally has no skill tool, so the Host also watches human `user/message` events. When a message looks like a comparison, data-visualisation, map/itinerary, process-diagram, key-idea, interactive-chart, or timeline request, the next step gets one user-role context message with the matching JSON shapes.
- That hint is added once per matching user message, never changes the system prompt or tool schemas, and is skipped for subagents. It uses ordinary context tokens on those turns.
- Fence rendering is a client-only `conversation.chat.markdown.fence` layer keyed by `dsh-compare`, `dsh-dashboard`, `dsh-map`, `dsh-flow`, `dsh-callout`, `dsh-plot`, and `dsh-timeline`. During streaming the ordinary JSON fence is shown; the card appears when streaming stops.
- Invalid JSON or an unexpected schema falls back to the original code block with a small parse notice. A render failure is caught by an error boundary and also falls back to the source block.
- A `json` fence is never rendered as a widget; the fence language must be one of the `dsh-*` tokens. If a response shows raw JSON, that label is the first thing to check.

## Try it

Ask normally, or name the widget if you want to be specific:

- “Use the interactive compare widget to compare three laptops.”
- “Show a dashboard of revenue and costs for January through June: …”
- “Plan a map itinerary through these places: …”
- “Show a flow diagram of how a model trains.”
- “Explain the key idea in a highlighted callout.”
- “Build an interactive chart with a slider for launch speed.”
- “Show a combat timeline comparing vanilla and assisted timings.”

The assistant should put one fenced block in its final answer. Some examples:

```dsh-compare
{"title":"Pick a laptop","options":[{"id":"a","name":"Option A","price":"$999","priceValue":999,"attributes":{"RAM":"16 GB","Weight":"1.2 kg"}},{"id":"b","name":"Option B","price":"$1,199","priceValue":1199,"attributes":{"RAM":"32 GB","Weight":"1.4 kg"}}]}
```

```dsh-dashboard
{"title":"Revenue","unit":"k USD","labels":["Jan","Feb","Mar"],"series":[{"name":"Revenue","values":[12,14,16]},{"name":"Costs","values":[8,9,10]}]}
```

```dsh-map
{"title":"Weekend walk","places":[{"id":"a","name":"Museum","lat":41.8986,"lon":12.4769},{"id":"b","name":"Fountain","lat":41.9009,"lon":12.4833}],"itinerary":["a","b"]}
```

```dsh-flow
{"title":"One training loop","nodes":[{"id":"in","title":"Input","detail":"Give an example"},{"id":"pred","title":"Prediction","detail":"Produce an answer","tone":"brand"},{"id":"loss","title":"Loss","detail":"Compare with target","tone":"warning"},{"id":"opt","title":"Optimizer","detail":"Adjust weights","tone":"success"}],"rows":[["in","pred","loss","opt"]],"edges":[{"from":"in","to":"pred"},{"from":"pred","to":"loss"},{"from":"loss","to":"opt"},{"from":"opt","to":"in","label":"repeat"}]}
```

```dsh-callout
{"title":"The basic idea","tone":"brand","body":"A loss function gives the model a number that measures how badly it performed.","points":["Lower loss means a closer prediction.","Higher loss means it is further away.","Training changes weights to reduce the loss."]}
```

```dsh-plot
{"title":"Projectile demo","xLabel":"Distance","smooth":true,"slider":{"label":"Launch speed","unit":"%","min":35,"max":100,"value":55},"series":[{"name":"Original","tone":"neutral","line":"dashed"},{"name":"Assisted","tone":"warning"}],"metrics":[{"label":"Flight time","unit":"s","decimals":2}],"frames":[{"value":35,"series":[[[0,0],[1.6,1.5],[3.2,0]],[[0,0],[1.8,1.35],[3.6,0]]],"metrics":[1.30]},{"value":100,"series":[[[0,0],[3.2,3.2],[6.4,0]],[[0,0],[3.6,3.0],[7.2,0]]],"metrics":[2.40]}]}
```

```dsh-timeline
{"title":"Combat timeline","rows":[{"label":"Vanilla","segments":[{"label":"Wind-up","duration":0.45,"tone":"warning"},{"label":"Attack","duration":0.35,"tone":"danger"},{"label":"Recovery","duration":0.65,"tone":"brand"}]},{"label":"Assisted","segments":[{"label":"Wind-up","duration":0.6,"tone":"warning"},{"label":"Attack","duration":0.35,"tone":"danger"},{"label":"Recovery","duration":1.05,"tone":"brand"}]}],"metrics":[{"label":"Reaction window","value":"2×"},{"label":"Attack speed","value":"1×"},{"label":"Recovery time","value":"1.6×"}]}
```

## Limitations

- Widgets are display-only apart from the listed local controls. Their selection, range, and order are component state and reset when the card unmounts or the page reloads.
- **Compare** sends the choice as a new message; it is not a structured form submission to the model. A choice is only valid if all options have numeric `priceValue` for price sorting.
- **Dashboard** draws bars for the model-supplied numbers. It does not query DSH usage, billing data, or any external source; numbers must come from the conversation or tools. Values must be finite numbers with equal-length series.
- **Map** is a schematic proportional coordinate sketch, not a tile map, geocoder, or router. It never promises road distance, walking directions, or travel time. Coordinates are model-supplied; outside-clicking a map dot is an enhancement to the list controls.
- **Flow** uses a simple row-based layout: same-row adjacent edges are straight, other same-row edges loop beneath the row, forward cross-row edges are curved, and upward feedback edges route around the outside. Very dense graphs can still cross or become tall; keep diagrams small and let the prose carry the detail.
- **Callout** renders plain text only. Markdown, HTML, links, and nested widgets inside its fields are not interpreted.
- **Plot** interpolates between the model's supplied keyframes. It does not evaluate formulas, run a physics engine, or fetch data. Every series needs the same point count across all frames, and metrics clamp to the frame range.
- **Timeline** is a static proportional comparison with one common duration scale, not a scheduler or Gantt tool. It has no date axis, dependencies, or drag handles.
- Use one widget when enough; two, such as a callout plus a flow diagram, render independently.
- The client is intentionally self-contained: no chart or map library is loaded.
- This plugin does not add model tools. The Host hint is cue-triggered; a request that uses none of the cue words can still work if the assistant decides to load the skill, but it will not receive the extra context hint.

## Development

```powershell
# from the plugin directory, using the DSH Electron binary as Node:
$env:ELECTRON_RUN_AS_NODE='1'
& $env:DSH_NODE_EXECUTABLE .\test\client.test.mjs
& $env:DSH_NODE_EXECUTABLE .\test\host.test.mjs
```
