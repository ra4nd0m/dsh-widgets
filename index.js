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
const SKILL_DESCRIPTION = 'Render interactive DSH answer widgets: compare options, explore a data dashboard, or arrange a map itinerary.'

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
}

const WIDGET_HINTS = {
  compare: 'dsh-compare :: {"title": string, "description"?: string, "options": [{"id": string, "name": string, "subtitle"?: string, "price"?: string, "priceValue"?: number, "badge"?: string, "recommended"?: boolean, "attributes"?: {[attribute: string]: string | number}}]}. Use 2-8 options and the same attribute keys on every option. The card lets the user search, filter differences or selected options, sort by numeric price, and submit a choice.',
  dashboard: 'dsh-dashboard :: {"title": string, "description"?: string, "unit"?: string, "labels": (string | number)[], "series": [{"name": string, "values": number[]}]}. Use numeric values, equal-length arrays, 2-24 labels, and 1-4 series. The card offers a chart/table toggle, all/recent-half range, and linked total/average/latest summaries for the selected series.',
  map: 'dsh-map :: {"title": string, "description"?: string, "places": [{"id": string, "name": string, "lat": number, "lon": number, "note"?: string}], "itinerary"?: string[]}. Use real decimal WGS84 coordinates and unique place ids. itinerary is an ordered subset of those ids; omit it to start with every place in order. The view is a schematic map plus an editable itinerary list, not road routing.',
}

export function widgetIntentKinds(text) {
  const value = String(text ?? '')
  return Object.entries(INTENT_PATTERNS)
    .filter(([, patterns]) => patterns.some(pattern => pattern.test(value)))
    .map(([kind]) => kind)
}

export function widgetHintText(kinds) {
  const schemas = kinds.map(kind => WIDGET_HINTS[kind]).filter(Boolean)
  if (schemas.length === 0) return ''
  return [
    'The user message may suit a DSH interactive answer widget. If it genuinely helps and you have enough data, include one fenced code block in your final answer using the matching language token below. The block is rendered as an interactive card after the turn settles. Do not call a tool for this and do not show the raw block in prose.',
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
