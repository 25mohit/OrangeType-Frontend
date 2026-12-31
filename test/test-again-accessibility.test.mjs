import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

test('Test Again action is keyboard and screen-reader accessible', async () => {
  const source = await readFile(
    new URL('../app/(public)/test-result/page.tsx', import.meta.url),
    'utf8',
  )

  assert.match(source, /<button/)
  assert.match(source, /type="button"/)
  assert.match(source, /aria-label="Test Again"/)
  assert.match(source, /onClick=\{\(\) => router\.push\('\/'\)\}/)
  assert.match(source, /focus-visible:outline/)
  assert.match(source, /<FaRedoAlt\s+aria-hidden="true"/)
})
