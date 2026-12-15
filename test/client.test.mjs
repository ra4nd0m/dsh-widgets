import assert from 'node:assert/strict'

let loaded
globalThis.window = {
  __ModuleLoader__: {
    load(definition) {
      loaded = definition
    },
  },
}

await import('../client.js')

assert.equal(loaded.id, '@local/dsh-widgets')
class Component {
  constructor(props) {
    this.props = props
  }
}
const react = {
  Component,
  Fragment: Symbol('fragment'),
  createElement: (...args) => args,
  useState: value => [value, () => {}],
  useEffect: () => {},
  useCallback: fn => fn,
  useRef: value => ({ current: value }),
}
const plugin = loaded.factory(name => {
  assert.equal(name, 'react')
  return react
})
const api = plugin.__test

const rawCompare = {
  title: 'Pick a notebook',
  description: 'Test options.',
  options: [
    {
      id: 'paper',
      name: 'Paper notebook',
      subtitle: 'Lightweight',
      price: '$12',
      priceValue: 12,
      badge: 'Cheap',
      attributes: { Pages: 120, Weight: '180 g' },
    },
    {
      id: 'digital',
      name: 'Digital notebook',
      price: '$300',
      priceValue: 300,
      recommended: true,
      attributes: { Pages: 'Unlimited', Weight: '400 g' },
    },
    {
      id: 'hybrid',
      name: 'Hybrid notebook',
      price: '$45',
      priceValue: 45,
      attributes: { Pages: 160, Weight: '500 g' },
    },
  ],
}
const compare = api.normalizeCompare(rawCompare)
assert.equal(compare.title, 'Pick a notebook')
assert.deepEqual(compare.options.map(option => option.name), ['Paper notebook', 'Digital notebook', 'Hybrid notebook'])
assert.equal(compare.options[0].attributes.Pages, '120')
assert.equal(compare.options[1].recommended, true)
assert.deepEqual(api.compareAttributeKeys(compare.options), ['Pages', 'Weight'])
assert.deepEqual(api.differingAttributeKeys(compare.options), ['Pages', 'Weight'])
assert.deepEqual(api.compareVisibleOptions(compare.options, { query: 'digital', selectedOnly: false, selectedId: null, sortMode: 'none' }).map(option => option.id), ['digital'])
assert.deepEqual(api.compareVisibleOptions(compare.options, { query: '', selectedOnly: true, selectedId: 'hybrid', sortMode: 'none' }).map(option => option.id), ['hybrid'])
assert.deepEqual(api.compareVisibleOptions(compare.options, { query: '', selectedOnly: false, selectedId: null, sortMode: 'asc' }).map(option => option.priceValue), [12, 45, 300])
assert.deepEqual(api.compareVisibleOptions(compare.options, { query: '', selectedOnly: false, selectedId: null, sortMode: 'desc' }).map(option => option.priceValue), [300, 45, 12])
assert.equal(api.normalizeCompare({ title: 'Only one', options: [rawCompare.options[0]] }), null)
assert.equal(api.parseCompare('{bad json'), null)
assert.equal(api.parseCompare(JSON.stringify(rawCompare)).options.length, 3)
assert.equal(api.normalizeCompare({ options: [
  { name: 'A', attributes: { Same: '1', Diff: 'x' } },
  { name: 'B', attributes: { Same: '1', Diff: 'y' } },
] }).options[0].id, 'option-1')

const rawDashboard = {
  title: 'Revenue',
  description: 'Test.',
  unit: 'k USD',
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
  series: [
    { name: 'Revenue', values: [10, 12, 15, 14, 18] },
    { name: 'Costs', values: [6, 7, 8, 8, 9] },
  ],
}
const dashboard = api.normalizeDashboard(rawDashboard)
assert.equal(dashboard.series.length, 2)
assert.equal(dashboard.labels.length, 5)
assert.deepEqual(api.dashboardWindow(dashboard, 'half').labels, ['Mar', 'Apr', 'May'])
assert.deepEqual(api.dashboardWindow(dashboard, 'half').series[0].values, [15, 14, 18])
assert.deepEqual(api.summarizeNumbers([10, 20, 30]), { total: 60, average: 20, latest: 30 })
assert.match(api.formatMetric(12.5, 'k USD'), /^12[.,]5 k USD$/)
assert.match(api.formatMetric(12.5, '%'), /^12[.,]5%$/)
assert.equal(api.normalizeDashboard({ labels: ['a', 'b'], series: [{ name: 'x', values: [1] }] }), null)
assert.equal(api.normalizeDashboard({ labels: ['a', 'b'], series: [{ name: 'x', values: [1, 'bad'] }] }), null)
assert.equal(api.parseDashboard(JSON.stringify(rawDashboard)).series[1].values[4], 9)

const rawMap = {
  title: 'Rome weekend',
  description: 'Schematic.',
  places: [
    { id: 'colosseum', name: 'Colosseum', lat: 41.8902, lon: 12.4922, note: 'Start early' },
    { id: 'pantheon', name: 'Pantheon', lat: 41.8986, lon: 12.4769 },
    { id: 'trevi', name: 'Trevi Fountain', lat: 41.9009, lon: 12.4833 },
  ],
  itinerary: ['pantheon', 'unknown', 'colosseum', 'pantheon'],
}
const map = api.normalizeMap(rawMap)
assert.deepEqual(map.itinerary, ['pantheon', 'colosseum'])
assert.equal(map.places.length, 3)
assert.equal(api.normalizeMap({ places: [{ name: 'Bad', lat: 95, lon: 0 }] }), null)
assert.deepEqual(api.moveItem(['a', 'b', 'c'], 1, -1), ['b', 'a', 'c'])
assert.deepEqual(api.moveItem(['a', 'b', 'c'], 0, 1), ['b', 'a', 'c'])
assert.deepEqual(api.moveItem(['a', 'b', 'c'], 2, 1), ['a', 'b', 'c'])
const projection = api.mapProjection(map.places)
assert.equal(projection.points.length, 3)
assert.ok(projection.points.every(point => point.x >= 0 && point.x <= projection.width && point.y >= 0 && point.y <= projection.height))
const singlePlace = api.mapProjection([{ id: 'only', lat: 0, lon: 0 }])
assert.ok(Number.isFinite(singlePlace.points[0].x) && Number.isFinite(singlePlace.points[0].y))
const eastward = projection.points.find(point => point.id === 'colosseum')
const westward = projection.points.find(point => point.id === 'pantheon')
assert.ok(eastward.x > westward.x)
assert.ok(projection.points.find(point => point.id === 'trevi').y < projection.points.find(point => point.id === 'colosseum').y)
assert.equal(api.parseMap(JSON.stringify(rawMap)).places[0].note, 'Start early')

const rawFlow = {
  title: 'How training works',
  description: 'A schematic of one training loop.',
  nodes: [
    { id: 'data', title: 'Input', detail: 'Give an example' },
    { id: 'model', title: 'Prediction', detail: 'Produce an answer', tone: 'brand' },
    { id: 'loss', title: 'Loss', detail: 'Compare with the target', tone: 'warning' },
    { id: 'optimizer', title: 'Optimizer', detail: 'Adjust the weights', tone: 'success' },
  ],
  rows: [['data', 'model', 'loss'], ['optimizer']],
  edges: [
    { from: 'data', to: 'model' },
    { from: 'model', to: 'loss', label: 'score' },
    { from: 'loss', to: 'optimizer' },
    { from: 'optimizer', to: 'data', label: 'repeat' },
    { from: 'loss', to: 'missing' },
    { from: 'loss', to: 'loss' },
  ],
}
const flow = api.normalizeFlow(rawFlow)
assert.equal(flow.nodes.length, 4)
assert.deepEqual(flow.rows, [['data', 'model', 'loss'], ['optimizer']])
assert.equal(flow.nodes[1].tone, 'brand')
assert.deepEqual(flow.edges.map(edge => `${edge.from}->${edge.to}`), ['data->model', 'model->loss', 'loss->optimizer', 'optimizer->data'])
assert.equal(api.normalizeFlow({ nodes: [{ title: 'Only one' }] }), null)
assert.equal(api.normalizeFlow({ nodes: [{ id: 'step', title: 'A' }, { id: 'step', title: 'B' }] }), null)
const autoFlow = api.normalizeFlow({ nodes: [{ title: 'A' }, { title: 'B' }, { title: 'C' }] })
assert.deepEqual(autoFlow.rows, [['node-1', 'node-2', 'node-3']])
assert.equal(autoFlow.edges.length, 2)
assert.equal(api.parseFlow(JSON.stringify(rawFlow)).edges.length, 4)
assert.equal(api.parseFlow('{bad json'), null)
const initialLayout = api.flowLayout(flow)
assert.equal(initialLayout.width, 800)
assert.equal(initialLayout.nodes.length, 4)
assert.ok(initialLayout.nodes.every(item => item.x >= 0 && item.x + item.w <= initialLayout.width && item.y >= 0 && item.y + item.h <= initialLayout.height))
assert.ok(initialLayout.edges.every(edge => edge.path.startsWith('M ') && edge.arrow.includes(',')))
assert.equal(initialLayout.edges.length, 4)
const feedbackEdge = initialLayout.edges.find(edge => edge.from === 'optimizer' && edge.to === 'data')
assert.ok(feedbackEdge, 'the upward feedback edge is rendered')
assert.ok(feedbackEdge.path.includes(' L '), 'upward feedback is routed orthogonally around the outside')
assert.ok(feedbackEdge.labelY < initialLayout.nodes.find(item => item.node.id === 'data').y, 'the feedback label sits above the target row')

const callout = api.normalizeCallout({
  title: 'The basic idea',
  tone: 'brand',
  body: 'A loss function gives the model a score.',
  points: ['Lower loss is better.', 'Higher loss means a worse match.'],
  footer: 'Scores are estimates.',
})
assert.equal(callout.tone, 'brand')
assert.equal(callout.points.length, 2)
assert.equal(api.normalizeCallout({ tone: 'success' }), null)
assert.equal(api.normalizeCallout({ title: 'Warning', tone: 'nonsense' }).tone, 'brand')
assert.equal(api.parseCallout('{bad json'), null)
assert.deepEqual(api.parseCallout(JSON.stringify({ title: 'Key idea', points: ['A', 3, { text: 'B' }] })).points, ['A', 'B'])

const rawPlot = {
  title: 'Projectile demo',
  description: 'Test plot.',
  xLabel: 'Distance',
  yLabel: 'Height',
  smooth: true,
  slider: { label: 'Launch speed', unit: '%', min: 30, max: 100, step: 1, value: 55 },
  series: [
    { name: 'Original', tone: 'neutral', line: 'dashed' },
    { name: 'Assisted', tone: 'warning', line: 'solid' },
  ],
  metrics: [
    { label: 'Flight time', unit: 's', decimals: 2 },
    { label: 'Range', unit: '%', decimals: 0 },
  ],
  frames: [
    { value: 35, series: [[[0, 0], [1, 1], [2, 0]], [[0, 0], [1, 0.8], [2, 0]]], metrics: [1.2, 50] },
    { value: 100, series: [[[0, 0], [2, 2], [4, 0]], [[0, 0], [2, 1.8], [4, 0]]], metrics: [2.4, 100] },
  ],
}
const plot = api.normalizePlot(rawPlot)
assert.equal(plot.series.length, 2)
assert.equal(plot.frames.length, 2)
assert.equal(plot.slider.min, 35)
assert.equal(plot.slider.max, 100)
assert.equal(plot.smooth, true)
assert.equal(plot.series[1].line, 'solid')
assert.equal(plot.series[1].markers, true)
const sampledPlot = api.plotSample(plot, 67.5)
assert.ok(Math.abs(sampledPlot.series[0][1][0] - 1.5) < 1e-9 && Math.abs(sampledPlot.series[0][1][1] - 1.5) < 1e-9)
assert.ok(Math.abs(sampledPlot.series[1][1][0] - 1.5) < 1e-9 && Math.abs(sampledPlot.series[1][1][1] - 1.3) < 1e-9)
assert.ok(Math.abs(sampledPlot.metrics[0] - 1.8) < 1e-9 && Math.abs(sampledPlot.metrics[1] - 75) < 1e-9)
assert.equal(api.plotSample(plot, 0).value, 35)
assert.deepEqual(api.plotBounds(plot), { minX: -0.24, maxX: 4.24, minY: -0.16, maxY: 2.16 })
assert.deepEqual(api.plotTicks(-0.24, 4.24, 4), [0, 2, 4])
assert.deepEqual(api.plotTicks(0, 10, 4), [0, 2.5, 5, 7.5, 10])
assert.equal(plot.omittedFrames, 0)
assert.equal(api.parsePlot(JSON.stringify(rawPlot)).frames.length, 2)
assert.equal(api.parsePlot('{bad json'), null)
assert.equal(api.normalizePlot({
  series: [{ name: 'A' }],
  frames: [
    { value: 0, series: [[[0, 0], [1, 1]]] },
    { value: 1, series: [[[0, 0]]] },
  ],
}), null)
assert.equal(api.normalizePlot({
  series: [{ name: 'A' }],
  metrics: [{ label: 'Meter' }],
  frames: [
    { value: 0, series: [[[0, 0], [1, 1]]] },
    { value: 1, series: [[[0, 0], [1, 1]]] },
  ],
}), null)
assert.equal(api.normalizePlot({ ...rawPlot, slider: {} }).slider.min, 35)
const resilientPlot = api.normalizePlot({
  series: [{ name: 'A' }],
  frames: [
    { value: 0, series: [[[0, 0], [1, 1]]] },
    { value: 1, series: [[[0, 0], [1, 1], [2, 0]]] },
    { value: 2, series: [[[0, 0], [2, 2]]] },
  ],
})
assert.deepEqual(resilientPlot.frames.map(frame => frame.value), [0, 2])
assert.equal(resilientPlot.omittedFrames, 1)

const rawTimeline = {
  title: 'Combat timeline',
  rows: [
    {
      label: 'Vanilla',
      segments: [
        { label: 'Wind-up', duration: 0.45, tone: 'warning' },
        { label: 'Attack', duration: 0.35, tone: 'danger' },
        { label: 'Recovery', duration: 0.65, tone: 'brand' },
      ],
    },
    {
      label: 'Assisted',
      segments: [
        { label: 'Wind-up', duration: 0.6, tone: 'warning' },
        { label: 'Attack', duration: 0.35, tone: 'danger' },
        { label: 'Recovery', duration: 1.05, tone: 'brand' },
      ],
    },
  ],
  metrics: [
    { label: 'Reaction window', value: '2×' },
    { label: 'Attack speed', value: 1, unit: '×' },
  ],
}
const timeline = api.normalizeTimeline(rawTimeline)
assert.equal(timeline.rows.length, 2)
assert.equal(timeline.rows[0].segments.length, 3)
assert.equal(timeline.metrics[0].value, '2×')
assert.equal(timeline.metrics[1].value, '1×')
const timelineRows = api.timelineLayout(timeline)
assert.ok(Math.abs(timelineRows.rows[0].total - 1.45) < 1e-9)
assert.ok(Math.abs(timelineRows.rows[1].total - 2) < 1e-9)
assert.ok(Math.abs(timelineRows.rows[0].widthPercent - 72.5) < 1e-6)
assert.equal(api.parseTimeline(JSON.stringify(rawTimeline)).rows.length, 2)
assert.equal(api.parseTimeline('{bad json'), null)
assert.equal(api.normalizeTimeline({ rows: [{ label: 'Bad', segments: [{ label: 'x', duration: 0 }] }] }), null)

const registered = []
let dictionaryRegistered = false
const ctx = {
  effect(fn) {
    fn()
  },
  locale: {
    register(namespace, dictionaries) {
      assert.equal(namespace, 'widgets')
      assert.ok(dictionaries.en['compare.cards'])
      assert.ok(dictionaries.ru['compare.cards'])
      dictionaryRegistered = true
      return () => {}
    },
  },
  slots: {
    inject(name, callback) {
      assert.equal(name, 'conversation.chat.markdown.fence')
      return callback()
    },
    register(options, component) {
      registered.push({ options, component })
      return () => {}
    },
  },
}
plugin.apply(ctx)
assert.equal(dictionaryRegistered, true)
assert.deepEqual(registered.map(entry => entry.options.key), ['dsh-compare', 'dsh-dashboard', 'dsh-map', 'dsh-flow', 'dsh-callout', 'dsh-plot', 'dsh-timeline'])
assert.deepEqual(registered.map(entry => entry.options.id), [
  '@local/dsh-widgets/fence/compare',
  '@local/dsh-widgets/fence/dashboard',
  '@local/dsh-widgets/fence/map',
  '@local/dsh-widgets/fence/flow',
  '@local/dsh-widgets/fence/callout',
  '@local/dsh-widgets/fence/plot',
  '@local/dsh-widgets/fence/timeline',
])
assert.ok(registered.every(entry => entry.options.name === 'conversation.chat.markdown.fence'))
assert.ok(registered.every(entry => entry.options.locale === 'widgets'))
assert.ok(registered.every(entry => typeof entry.component === 'function'))

console.log('widget client tests passed')
