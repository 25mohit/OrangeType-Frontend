import test from 'node:test'
import assert from 'node:assert/strict'
import { startCountdown } from '../app/components/EngineV1/Thanos/utils/countdown.ts'
import testReducer, { startTest } from '../slices/testSlice.ts'

test('a late-mounted challenge clock keeps the original start time and finishes once', t => {
    t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: 10501 })
    const { startedAt, isRunning } = testReducer(undefined, startTest(10000))
    assert.equal(isRunning, true)
    const rendered = []
    let completions = 0
    startCountdown(startedAt + 15000, seconds => rendered.push(seconds), () => completions++)
    assert.deepEqual(rendered, [15])
    t.mock.timers.tick(499)
    assert.deepEqual(rendered, [15, 14])
    t.mock.timers.tick(14000)
    assert.equal(rendered.at(-1), 0)
    t.mock.timers.tick(5000)
    assert.equal(completions, 1)
})

test('unmounting the challenge clock cancels its completion', t => {
    t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: 10000 })
    const cancel = startCountdown(11000, () => {}, () => assert.fail('cancelled timer finished'))
    cancel()
    t.mock.timers.tick(2000)
})
