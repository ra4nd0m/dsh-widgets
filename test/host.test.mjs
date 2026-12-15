import assert from 'node:assert/strict'
import { apply, SKILL_NAME, widgetHintText, widgetIntentKinds } from '../index.js'

assert.deepEqual(widgetIntentKinds('Please compare three laptops for me'), ['compare'])
assert.deepEqual(widgetIntentKinds('Show me a chart of monthly revenue'), ['dashboard'])
assert.deepEqual(widgetIntentKinds('Plan a weekend itinerary in Rome with a map'), ['map'])
assert.ok(widgetIntentKinds('Show me a flowchart of how training works').includes('flow'))
assert.ok(widgetIntentKinds('Explain the key idea in simple terms').includes('callout'))
assert.ok(widgetIntentKinds('What are the steps of photosynthesis?').includes('flow'))
assert.ok(widgetIntentKinds('Explain the water cycle step by step').includes('flow'))
assert.ok(widgetIntentKinds('Give me an intuition for entropy').includes('callout'))
assert.ok(widgetIntentKinds('ELI5 how batteries work').includes('callout'))
assert.ok(!widgetIntentKinds('Draw a Venn diagram of two sets').includes('flow'))
assert.ok(widgetIntentKinds('Build an interactive chart with a slider for projectile speed').includes('plot'))
assert.ok(widgetIntentKinds('Projectile pacing demonstration').includes('plot'))
assert.ok(widgetIntentKinds('Show a conceptual combat timeline comparing vanilla and assisted timings').includes('timeline'))
assert.deepEqual(widgetIntentKinds('Hello, how are you?'), [])
assert.ok(widgetIntentKinds('Сравни два варианта').includes('compare'))
assert.ok(widgetIntentKinds('Нарисуй схему процесса обучения').includes('flow'))
assert.ok(widgetIntentKinds('Сделай интерактивный график с ползунком').includes('plot'))
assert.ok(widgetIntentKinds('Покажи таймлайн боя').includes('timeline'))
assert.ok(widgetHintText(['compare']).includes('dsh-compare'))
assert.ok(!widgetHintText(['compare']).includes('dsh-dashboard'))
assert.ok(widgetHintText(['flow']).includes('dsh-flow'))
assert.ok(widgetHintText(['callout']).includes('dsh-callout'))
assert.ok(widgetHintText(['plot']).includes('dsh-plot'))
assert.ok(widgetHintText(['timeline']).includes('dsh-timeline'))
assert.match(widgetHintText(['flow', 'callout']), /one fenced code block per widget/i)

let registeredSkill
const listeners = new Map()
const ctx = {
  skills: {
    register(skill) {
      registeredSkill = skill
      return () => {}
    },
  },
  on(name, handler) {
    listeners.set(name, handler)
    return () => listeners.delete(name)
  },
}
apply(ctx)
assert.equal(registeredSkill.name, SKILL_NAME)
assert.equal(registeredSkill.provider, 'dsh-widgets')
assert.equal(registeredSkill.source, 'runtime')
assert.match(registeredSkill.content, /dsh-compare/)
assert.match(registeredSkill.content, /dsh-dashboard/)
assert.match(registeredSkill.content, /dsh-map/)
assert.match(registeredSkill.content, /dsh-flow/)
assert.match(registeredSkill.content, /dsh-callout/)
assert.match(registeredSkill.content, /dsh-plot/)
assert.match(registeredSkill.content, /dsh-timeline/)
assert.match(registeredSkill.content, /```dsh-compare\r?\n\{/)
assert.match(registeredSkill.content, /```dsh-dashboard\r?\n\{/)
assert.match(registeredSkill.content, /```dsh-map\r?\n\{/)
assert.match(registeredSkill.content, /```dsh-flow\r?\n\{/)
assert.match(registeredSkill.content, /```dsh-callout\r?\n\{/)
assert.match(registeredSkill.content, /```dsh-plot\r?\n\{/)
assert.match(registeredSkill.content, /```dsh-timeline\r?\n\{/)
assert.doesNotMatch(registeredSkill.content, /```json/)

const session = { header: { cwd: 'C:/tmp', delegationDepth: 0 } }
const sessionEvent = listeners.get('session/event')
const preStep = listeners.get('agent/pre-step')
const decision = { kind: 'continue', messages: [] }
const runStep = () => preStep({ agent: { session }, signal: { aborted: false } }, async () => decision)

sessionEvent(session, {
  type: 'user/message',
  seq: 7,
  data: { source: { kind: 'user' }, content: [{ type: 'text', text: 'Compare these three options for me.' }] },
})
const first = await runStep()
assert.equal(first.messages.length, 1)
assert.equal(first.messages[0].role, 'user')
assert.equal(first.messages[0].source.kind, 'dsh-widgets')
assert.equal(first.messages[0].source.forSeq, 7)
assert.ok(first.messages[0].content[0].text.includes('dsh-compare'))

const second = await runStep()
assert.equal(second, decision, 'same user message must not add a second hint')

sessionEvent(session, {
  type: 'user/message',
  seq: 9,
  data: { source: { kind: 'user' }, content: [{ type: 'text', text: 'Tell me a short joke.' }] },
})
const third = await runStep()
assert.equal(third, decision, 'a non-widget turn must not get a hint')

sessionEvent(session, {
  type: 'user/message',
  seq: 11,
  data: { source: { kind: 'user' }, content: [{ type: 'text', text: 'Build a dashboard from these numbers.' }] },
})
const fourth = await runStep()
assert.equal(fourth.messages.length, 1)
assert.ok(fourth.messages[0].content[0].text.includes('dsh-dashboard'))
assert.ok(!fourth.messages[0].content[0].text.includes('dsh-compare'))

console.log('widget host tests passed')
