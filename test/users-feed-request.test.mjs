import test from 'node:test'
import assert from 'node:assert/strict'
import { loadUsersFeed } from '../app/(public)/users-feed/component/usersFeedRequest.ts'

test('an obsolete search cannot apply a late result or clear the latest result on failure', async t => {
  for (const staleFails of [false, true]) {
    await t.test(staleFails ? 'old search fails last' : 'old search succeeds last', async () => {
      const previous = Promise.withResolvers()
      const current = Promise.withResolvers()
      const abandoned = new AbortController()
      const active = new AbortController()
      const updates = []
      const onSuccess = result => updates.push(result)
      const onError = () => updates.push(null)

      const oldLoad = loadUsersFeed(() => previous.promise, abandoned.signal, onSuccess, onError)
      abandoned.abort()
      const newLoad = loadUsersFeed(signal => {
        assert.equal(signal, active.signal)
        return current.promise
      }, active.signal, onSuccess, onError)

      const latest = { data: ['latest'], pagination: { page: 2 } }
      current.resolve(latest)
      await newLoad
      if (staleFails) previous.reject(new Error('Old request failed'))
      else previous.resolve({ data: ['obsolete'], pagination: { page: 1 } })
      await oldLoad

      assert.deepEqual(updates, [latest])
    })
  }
})

test('a request still active at failure reports the error', async () => {
  const controller = new AbortController()
  let failures = 0
  await loadUsersFeed(
    () => Promise.reject(new Error('Current request failed')),
    controller.signal,
    () => assert.fail('a failed request should not apply results'),
    () => failures++,
  )
  assert.equal(failures, 1)
})

test('unmount cleanup suppresses pending updates without a replacement request', async () => {
  const pending = Promise.withResolvers()
  const controller = new AbortController()
  const load = loadUsersFeed(
    () => pending.promise,
    controller.signal,
    () => assert.fail('unmounted component should not apply results'),
    () => assert.fail('unmounted component should not report failures'),
  )
  controller.abort()
  pending.resolve({ data: [], pagination: { page: 1 } })
  await load
})
