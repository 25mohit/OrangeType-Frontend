import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

import featuresReducer, {
  resetAll,
  setCustomText,
  setMenuSelection,
} from '../slices/featuresSelectorSlice.ts'
import { generateSentence } from '../app/components/EngineV1/Thanos/utils/generateSentence.ts'
import { buildCustomLines } from '../app/components/EngineV1/Thanos/utils/customText.ts'

const reduce = (state, action) => featuresReducer(state, action)

test('feature defaults and reset stay synchronized', () => {
  let state = reduce(undefined, { type: 'init' })
  assert.deepEqual(
    {
      time: state.selected.time,
      difficulty: state.selected.difficulty,
      category: state.selected.category,
      content: state.selected.content,
      customText: state.selected.customText,
    },
    { time: '30s', difficulty: 'medium', category: 'normal', content: [], customText: null },
  )

  state = reduce(state, setMenuSelection({ menu: 'time', value: '5m' }))
  state = reduce(state, setMenuSelection({ menu: 'difficulty', value: 'hard' }))
  state = reduce(state, resetAll())
  assert.equal(state.selected.time, '30s')
  assert.equal(state.selected.difficulty, 'medium')
  assert.equal(state.selected.category, 'normal')
})

test('generated filters and custom text switch modes deterministically', () => {
  let state = reduce(undefined, { type: 'init' })

  state = reduce(state, setMenuSelection({ menu: 'content', value: 'numbers' }))
  state = reduce(state, setMenuSelection({ menu: 'content', value: 'caps' }))
  assert.deepEqual(state.selected.content, ['numbers', 'caps'])
  assert.equal(state.selected.category, '')

  state = reduce(state, setCustomText('custom practice text'))
  assert.equal(state.selected.customText, 'custom practice text')
  assert.deepEqual(state.selected.content, [])
  assert.equal(state.selected.category, '')

  state = reduce(state, setMenuSelection({ menu: 'time', value: '1m' }))
  assert.equal(state.selected.customText, 'custom practice text', 'time remains compatible with custom mode')

  state = reduce(state, setMenuSelection({ menu: 'category', value: 'coding' }))
  assert.equal(state.selected.customText, null)
  assert.equal(state.selected.category, 'coding')
})

test('content matching is inclusive while category mode remains plain-text only', () => {
  const words = [
    { text: 'plain', category: 'normal' },
    { text: 'Exact2', hasCaps: true, hasNumbers: true },
    { text: 'Extra2!', hasCaps: true, hasNumbers: true, hasPunctuation: true },
  ]

  const generated = generateSentence(words, {
    maxWords: 20,
    maxChars: 500,
    content: ['numbers', 'caps'],
  }).split(' ')

  assert.ok(generated.length > 0)
  assert.ok(generated.every((word) => word === 'Exact2' || word === 'Extra2!'))
  assert.equal(generateSentence(words, { maxWords: 1, category: 'normal' }), 'plain')
})

test('custom text is normalized and wrapped without dropping long words', () => {
  assert.deepEqual(
    buildCustomLines('one two three four\nsecond paragraph', 9),
    ['one two', 'three', 'four', 'second', 'paragraph'],
  )
  assert.deepEqual(buildCustomLines('abcdefghijk', 4), ['abcd', 'efgh', 'ijk'])
  assert.deepEqual(buildCustomLines('   \n  ', 10), [])
})

test('interactive feature choices use semantic buttons', async () => {
  const files = await Promise.all([
    'TimeSection.tsx',
    'ContentSection.tsx',
    'DifficultySection.tsx',
    'CategorySection.tsx',
  ].map((name) => readFile(new URL(`../app/components/Utils/FeaturesSelector/sections/${name}`, import.meta.url), 'utf8')))

  for (const source of files) {
    assert.doesNotMatch(source, /<span[^>]+onClick=/)
    assert.match(source, /<button/)
    assert.match(source, /aria-pressed=/)
  }
})
