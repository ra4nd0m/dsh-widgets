# Interactive answer widgets

Adds three interactive cards to DSH's Chat flow. The assistant emits a fenced JSON block; after the turn settles the DSH client replaces the block with a component.

| Widget | Fence language | What you can do |
|---|---|---|
| **Compare & choose** | `dsh-compare` | Search options, switch card/table views, show differences only or the selected option only, sort by numeric price, select an option, and send that choice back as a message. |
| **Data dashboard** | `dsh-dashboard` | Switch series, choose all data or the recent half, toggle chart/table views, and read linked total/average/latest summaries with the unit you supplied. |
| **Map & itinerary** | `dsh-map` | See a schematic map with a dashed visit-order line, add or remove places, move stops up/down, open a stop in OpenStreetMap, and toggle places by clicking their map dots or list button. |

The full schemas and examples are in [`skill.md`](skill.md), which the Host registers as the runtime skill `interactive-widgets`.

## Host behavior

- Registers `interactive-widgets` through `ctx.skills.register(...)`. The skill is available in Standard presets with skill tooling.
- Chat mode intentionally has no skill tool, so the Host also watches human `user/message` events. When a message looks like a comparison, data-visualisation, or map/itinerary request, the next step gets one user-role context message with the matching JSON shapes.
- That hint is added once per matching user message, never changes the system prompt or tool schemas, and is skipped for subagents. It uses ordinary context tokens on those turns.
- Fence rendering is a client-only `conversation.chat.markdown.fence` layer keyed by `dsh-compare`, `dsh-dashboard`, and `dsh-map`. During streaming the ordinary JSON fence is shown; the interactive card appears when streaming stops.
- Invalid JSON or an unexpected schema falls back to the original code block with a small parse notice. A render failure is caught by an error boundary and also falls back to the source block.

## Try it

Ask normally, or name the widget if you want to be specific:

- “Use the interactive compare widget to compare three laptops.”
- “Show a dashboard of revenue and costs for January through June: …”
- “Plan a map itinerary through these places: …”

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

## Limitations

- Widgets are display-only apart from the listed local controls. Their selection, range, and order are component state and reset when the card unmounts or the page reloads.
- **Compare** sends the choice as a new message; it is not a structured form submission to the model. A choice is only valid if all options have numeric `priceValue` for price sorting.
- **Dashboard** draws bars for the model-supplied numbers. It does not query DSH usage, billing data, or any external source; numbers must come from the conversation or tools. Values must be finite numbers with equal-length series.
- **Map** is a schematic proportional coordinate sketch, not a tile map, geocoder, or router. It never promises road distance, walking directions, or travel time. Coordinates are model-supplied; outside-clicking a map dot is an enhancement to the list controls.
- One fenced widget per answer is recommended. Multiple blocks are rendered independently.
- The client is intentionally self-contained: no chart or map library is loaded.
- This plugin does not add model tools. The Host hint is cue-triggered; a request that uses none of the cue words can still work if the assistant decides to load the skill, but it will not receive the extra context hint.

## Development

```powershell
# from the workspace root, using the DSH Electron binary as Node:
$env:ELECTRON_RUN_AS_NODE='1'
& $env:DSH_NODE_EXECUTABLE -e "import('./dsh-widgets/test/client.test.mjs').catch(e=>{console.error(e);process.exit(1)})"
& $env:DSH_NODE_EXECUTABLE -e "import('./dsh-widgets/test/host.test.mjs').catch(e=>{console.error(e);process.exit(1)})"
```
