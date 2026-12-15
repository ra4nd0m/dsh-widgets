/**
 * Host half of interactive answer widgets.
 *
 * The browser half renders fenced JSON blocks. This half makes the format
 * discoverable through a runtime skill and adds a compact, intent-triggered
 * user-role hint so the feature also works in Chat mode, where skill tooling
 * is intentionally absent. The hint is added once per matching user message.
 */

import { randomUUID } from 'node:crypto'
import { readFileSync } from 'node:fs'

export const name = 'dsh-widgets'
export const inject = ['skills']

export const SKILL_NAME = 'interactive-widgets'
const SKILL_DESCRIPTION = 'Render DSH answer widgets: compare options, explore data, arrange a map, draw a flow diagram, highlight an idea, run an interactive chart, or compare a timeline.'

const INTENT_PATTERNS = {
  compare: [
    /\b(?:compare|comparison|compared|versus|vs\.?)\b/i,
    /\b(?:which|what)\s+(?:one|option|laptop|phone|model|tool|framework|service|plan)\b[\s\S]{0,80}\b(?:better|choose|pick|buy|should)\b/i,
    /\bpros\s+and\s+cons\b/i,
    /\btrade[\s-]?offs?\b/i,
    /\balternatives?\b/i,
    /(?:сравн|сравнить|что лучше|плюсы и минусы|альтернатив)/i,
  ],
  dashboard: [
    /\b(?:dashboard|chart|graph|plot|visuali[sz](?:e|ation|ing)|metrics?|kpis?|trends?|statistics|breakdown)\b/i,
    /\b(?:show|visuali[sz]e|track)\b[\s\S]{0,80}\b(?:numbers|data|spend|usage|revenue|costs?|growth)\b/i,
    /(?:дашборд|график|диаграмм|визуализ|метрик|показател|статистик)/i,
  ],
  map: [
    /\b(?:itinerary|travel plan|trip plan|road trip|places to visit|visit order|route plan|walking route|day trip)\b/i,
    /\bmap\s+(?:of|for|with|showing|out)\b/i,
    /\b(?:draw|create|make|show|build)\b[\s\S]{0,60}\bmap\b/i,
    /\bplan\b[\s\S]{0,80}\b(?:trip|route|itinerary|stops)\b/i,
    /(?:карт[аыуеой]|маршрут|итинерар|достопримечательност|путеводител|план поездк|поездк[аиу])/i,
  ],
  flow: [
    /\b(?:flow ?chart|flow diagram|process diagram|workflow diagram|block diagram|diagram|pipeline|workflow)\b/i,
    /\b(?:draw|show|make|create|build|visuali[sz]e)\b[\s\S]{0,60}\b(?:diagram|flow|process|stages?|steps?)\b/i,
    /\bhow\b[\s\S]{0,90}\b(?:work|works|working|trained|built|made|happens?|process)\b/i,
    /\bstep[- ]by[- ]step\b/i,
    /\b(?:steps|stages|phases)\s+(?:of|in)\b/i,
    /\b(?:explain|describe|show|trace)\b[\s\S]{0,60}\b(?:process|cycle|pathway|workflow)\b/i,
    /(?:схем|диаграмм|блок-схем|как работает|как устроен|как происход|процесс|этапы|пайплайн)/i,
  ],
  callout: [
    /\b(?:explain|explanation|what is|what are|why does|why do|key idea|key takeaway|takeaway|in short|in simple terms|simple terms|explain like|eli5|intuition|cheat sheet|tl;?dr)\b/i,
    /\b(?:summari[sz]e|summary|overview|recap)\b/i,
    /(?:объясн|что такое|что значит|главн|вывод|итог|простыми словами|кратко|суть)/i,
  ],
  plot: [
    /\b(?:interactive|adjustable|animated)\s+(?:chart|graph|plot|demo|demonstration)\b/i,
    /\b(?:slider|sliders)\b/i,
    /\b(?:simulate|simulation|parametric|parameter sweep)\b/i,
    /\b(?:draw|show|make|create|build)\b[\s\S]{0,60}\b(?:trajectory|curve|orbit|waveform)\b/i,
    /\b(?:projectile|ballistic|orbit|oscillation|waveform)\b/i,
    /(?:интерактивн[а-я]*\s+(?:график|диаграмм)|ползун|слайдер|симуляц|траектор|баллистик)/i,
  ],
  timeline: [
    /\b(?:timeline|time line|timing breakdown|time breakdown|duration breakdown|phase breakdown)\b/i,
    /\b(?:compare|comparison|versus|vs\.?)\b[\s\S]{0,80}\b(?:timing|durations?|phases?|startup|recovery)\b/i,
    /(?:таймлайн|временн[а-я]*\s+шкал|хронологи|разбивк[а-я]*\s+(?:по\s+)?времени|длительност[а-я]*\s+этап)/i,
  ],
}

const FLOW_UNSUPPORTED = /\b(?:venn|gantt|pie|bar|line|scatter|network|state|class|entity[- ]relationship|er|use[- ]case)\s+diagrams?\b/i

const WIDGET_HINTS = {
  compare: 'dsh-compare :: {"title": string, "description"?: string, "options": [{"id": string, "name": string, "subtitle"?: string, "price"?: string, "priceValue"?: number, "badge"?: string, "recommended"?: boolean, "attributes"?: {[attribute: string]: string | number}}]}. Use 2-8 options and the same attribute keys on every option. The card lets the user search, filter differences or selected options, sort by numeric price, and submit a choice.',
  dashboard: 'dsh-dashboard :: {"title": string, "description"?: string, "unit"?: string, "labels": (string | number)[], "series": [{"name": string, "values": number[]}]}. Use numeric values, equal-length arrays, 2-24 labels, and 1-4 series. The card offers a chart/table toggle, all/recent-half range, and linked total/average/latest summaries for the selected series.',
  map: 'dsh-map :: {"title": string, "description"?: string, "places": [{"id": string, "name": string, "lat": number, "lon": number, "note"?: string}], "itinerary"?: string[]}. Use real decimal WGS84 coordinates and unique place ids. itinerary is an ordered subset of those ids; omit it to start with every place in order. The view is a schematic map plus an editable itinerary list, not road routing.',
  flow: 'dsh-flow :: {"title": string, "description"?: string, "nodes": [{"id": string, "title": string, "detail"?: string, "tone"?: "neutral"|"brand"|"success"|"warning"|"danger"}], "rows"?: [[nodeId, ...]], "edges"?: [{"from": nodeId, "to": nodeId, "label"?: string, "tone"?: "neutral"|"brand"|"success"|"warning"|"danger"}], "caption"?: string}. Use 2-18 nodes with unique ids and short titles/details. rows lists node ids left to right, 1-6 per row; omitted nodes are placed automatically in rows of four. If edges is omitted, each row is linked left to right. Same-row adjacent edges go straight; other same-row edges loop beneath the row. Forward edges between rows curve; upward feedback edges route around the outside. The diagram is static and schematic.',
  callout: 'dsh-callout :: {"title": string, "tone"?: "neutral"|"brand"|"success"|"warning"|"danger", "body"?: string, "points"?: string[], "footer"?: string}. Use for one key idea, definition, warning, or takeaway. Keep body short and use at most 8 points. Plain text only; no Markdown or HTML inside. The title gets a colored highlight and the card is static.',
  plot: 'dsh-plot :: {"title": string, "description"?: string, "xLabel"?: string, "yLabel"?: string, "smooth"?: boolean, "slider": {"label"?: string, "unit"?: string, "decimals"?: number, "min"?: number, "max"?: number, "step"?: number, "value"?: number}, "series": [{"name": string, "tone"?: "neutral"|"brand"|"success"|"warning"|"danger", "line"?: "solid"|"dashed"|"dotted", "markers"?: boolean}], "frames": [{"value": number, "series": [[[x, y], ...], ...], "metrics"?: number[]}], "metrics"?: [{"label": string, "unit"?: string, "decimals"?: number, "hint"?: string}], "caption"?: string}. Use 2-16 frames with increasing values and the same number of [x,y] points per series in every frame. The slider linearly interpolates points and numeric metrics between frames; it does not run a physics engine. Use smooth:true for curved trajectories. Keep 1-4 series, up to 60 points, and 1-6 metrics; every frame metrics array must match the top-level metrics count. Legend entries toggle series visibility. Keep the payload compact: 3-10 frames and 5-21 points per series are usually enough.',
  timeline: 'dsh-timeline :: {"title": string, "description"?: string, "rows": [{"label": string, "note"?: string, "segments": [{"label": string, "duration": number, "tone"?: "neutral"|"brand"|"success"|"warning"|"danger"}]}], "metrics"?: [{"label": string, "value": string | number, "unit"?: string, "hint"?: string}], "caption"?: string}. Use 1-5 rows with 1-8 segments each. Durations must be positive; segments are proportional within a row, and rows share one common scale by total duration. The timeline is static, with optional metrics below.',
}

export function widgetIntentKinds(text) {
  const value = String(text ?? '')
  return Object.entries(INTENT_PATTERNS)
    .filter(([kind, patterns]) => patterns.some(pattern => pattern.test(value)) && !(kind === 'flow' && FLOW_UNSUPPORTED.test(value)))
    .map(([kind]) => kind)
}

export function widgetHintText(kinds) {
  const schemas = kinds.map(kind => WIDGET_HINTS[kind]).filter(Boolean)
  if (schemas.length === 0) return ''
  return [
    'The user message may suit one or more DSH answer widgets. If they genuinely help and you have enough data, include one fenced code block per widget in your final answer using the matching language tokens below. Each block is rendered as an answer card after the turn settles. Do not call a tool for this and do not show the raw block in prose.',
    'The fence body must be valid JSON (no comments, trailing commas, or Markdown inside it). Use real values from the conversation or tools; state assumptions in description and never invent precision for unknown data. Keep surrounding prose brief.',
    ...schemas,
  ].join('\n\n')
}

function textFromBlocks(content) {
  if (!Array.isArray(content)) return ''
  return content
    .filter(block => block && block.type === 'text' && typeof block.text === 'string')
    .map(block => block.text)
    .join('\n')
    .trim()
}

function createWidgetHint(kinds, seq) {
  const text = widgetHintText(kinds)
  return {
    id: randomUUID(),
    role: 'user',
    content: [{ type: 'text', text }],
    source: {
      kind: 'dsh-widgets',
      form: 'snapshot',
      forSeq: seq,
      kinds,
      sections: [{ name: 'widget-schema', text }],
    },
  }
}

export function apply(ctx) {
  const skillContent = readFileSync(new URL('./skill.md', import.meta.url), 'utf8').trimEnd()
  ctx.skills.register({
    name: SKILL_NAME,
    description: SKILL_DESCRIPTION,
    source: 'runtime',
    provider: 'dsh-widgets',
    content: skillContent,
  })

  const latestIntent = new WeakMap()

  ctx.on('session/event', (session, event) => {
    if (!session || event?.type !== 'user/message') return
    const source = event.data?.source
    if (source?.kind !== 'user') return
    if ((session.header?.delegationDepth ?? 0) > 0) return
    const text = textFromBlocks(event.data?.content)
    if (!text) return
    latestIntent.set(session, {
      seq: typeof event.seq === 'number' ? event.seq : 0,
      kinds: widgetIntentKinds(text),
      hintedSeq: undefined,
    })
  })

  ctx.on('agent/pre-step', async ({ agent, signal }, next) => {
    const decision = await next()
    if (decision.kind === 'reject' || signal?.aborted) return decision
    if ((agent?.session?.header?.delegationDepth ?? 0) > 0) return decision
    const state = latestIntent.get(agent?.session)
    if (!state || state.kinds.length === 0 || state.hintedSeq === state.seq) return decision
    state.hintedSeq = state.seq
    return { ...decision, messages: decision.messages.concat(createWidgetHint(state.kinds, state.seq)) }
  })
}
