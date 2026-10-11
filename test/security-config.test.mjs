import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8')

test('production CSP uses request nonces and does not allow inline scripts', async () => {
  const proxy = await read('proxy.ts')
  assert.match(proxy, /crypto\.randomUUID\(\)/)
  assert.match(proxy, /'nonce-\$\{nonce\}'/)
  assert.match(proxy, /'strict-dynamic'/)
  assert.doesNotMatch(proxy, /script-src[^`\n]*'unsafe-inline'/)
})

test('API and realtime clients send only cookie credentials', async () => {
  const [api, socket, storage] = await Promise.all([
    read('lib/axios.ts'),
    read('lib/socket.ts'),
    read('lib/authStorage.ts'),
  ])
  assert.match(api, /withCredentials:\s*true/)
  assert.match(api, /X-Requested-With/)
  assert.match(socket, /withCredentials:\s*true/)
  assert.doesNotMatch(storage, /setItem\(['"](?:auth_token|refresh_token)/)
})

test('match socket listeners are removed by their exact handler', async () => {
  const context = await read('context/MatchContext.tsx')
  assert.match(context, /socket\.off\(event, handler\)/)
  assert.doesNotMatch(context, /socket\.off\(['"]match:[^,]+\)/)
})
