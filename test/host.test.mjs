import assert from 'node:assert/strict'
import { apply, SKILL_NAME, widgetHintText, widgetIntentKinds } from '../index.js'

assert.deepEqual(widgetIntentKinds('Please compare three laptops for me'), ['compare'])
assert.deepEqual(widgetIntentKinds('Show me a chart of monthly revenue'), ['dashboard'])
assert.deepEqual(widgetIntentKinds('Plan a weekend itinerary in Rome with a map'), ['map'])
assert.deepEqual(widgetIntentKinds('Hello, how are you?'), [])
assert.ok(widgetIntentKinds('Сравни два варианта').includes('compare'))
assert.ok(widgetHintText(['compare']).includes('dsh-compare'))
assert.ok(!widgetHintText(['compare']).includes('dsh-dashboard'))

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
