import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import ts from 'typescript'

const require = createRequire(import.meta.url)
const source = new URL('../app/(public)/login/component/ImageSlider.tsx', import.meta.url)
const { outputText } = ts.transpileModule(readFileSync(source, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
})
const exports = {}
new Function('require', 'exports', outputText)(require, exports)
const ImageSlider = exports.default

test('carousel buttons identify their slide and announce which one is current', () => {
  const slides = [{ id: 1 }, { id: 2 }, { id: 3 }]
  const markup = renderToStaticMarkup(createElement(ImageSlider, { slides }))
  const labels = [...markup.matchAll(/<button[^>]*aria-label="([^"]+)"[^>]*>/g)]
  assert.deepEqual(labels.map((match) => match[1]), [
    'Show slide 1 of 3',
    'Show slide 2 of 3',
    'Show slide 3 of 3',
  ])
  assert.match(labels[0][0], /aria-current="true"/)
  assert.doesNotMatch(labels[1][0], /aria-current/)
  assert.doesNotMatch(labels[2][0], /aria-current/)
  assert.match(markup, /<button[^>]*>Pause slideshow<\/button>/)
})

test('a carousel with autoplay disabled has no pause control', () => {
  const markup = renderToStaticMarkup(createElement(ImageSlider, {
    slides: [{ id: 1 }, { id: 2 }],
    autoPlay: false,
  }))
  assert.doesNotMatch(markup, /(?:Pause|Start) slideshow/)
})
