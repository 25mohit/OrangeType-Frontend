import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8')

test('all public editorial pages use the shared static-content shell', async () => {
  const pages = [
    'app/(public)/about-us/page.tsx',
    'app/(public)/features/page.tsx',
    'app/(public)/teams/page.tsx',
    'app/(public)/typing-speed-test/page.tsx',
    'app/(public)/privacy-policy/page.tsx',
    'app/(public)/terms-and-conditions/page.tsx',
    'app/(public)/data-deletion/page.tsx',
  ]

  const sources = await Promise.all(pages.map(read))
  for (const source of sources) {
    assert.match(source, /StaticPageShell/)
    assert.doesNotMatch(source, /text-gray-400/)
  }
})

test('shared content styles define readable typography and reusable surfaces', async () => {
  const [shell, styles] = await Promise.all([
    read('app/components/StaticContent/StaticPageShell.tsx'),
    read('app/globals.css'),
  ])

  assert.match(shell, /max-w-7xl/)
  assert.match(shell, /max-w-4xl/)
  assert.match(shell, /font-sans/)
  assert.match(shell, /text-secondary/)
  assert.match(styles, /\.static-prose/)
  assert.match(styles, /\.static-card/)
})

test('legal pages publish the OrangeType support address consistently', async () => {
  const pages = await Promise.all([
    read('app/(public)/privacy-policy/page.tsx'),
    read('app/(public)/terms-and-conditions/page.tsx'),
    read('app/(public)/data-deletion/page.tsx'),
  ])

  for (const source of pages) {
    assert.match(source, /support@orangetype\.in/)
    assert.doesNotMatch(source, /support@orangetype\.com/)
  }
})
