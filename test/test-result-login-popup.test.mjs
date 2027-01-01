import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8')

test('login reminder close control is keyboard accessible', async () => {
  const source = await read('app/(public)/test-result/components/LoginPopup.tsx')

  assert.match(source, /<button\s+type='button'/)
  assert.match(source, /aria-label='Close login reminder'/)
  assert.match(source, /onClick=\{onClose\}/)
  assert.match(source, /<CrossIcon aria-hidden='true'/)
  assert.doesNotMatch(source, /<CrossIcon onClick=\{onClose\}/)
})
