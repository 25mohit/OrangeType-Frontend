import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import ts from 'typescript'

const require = createRequire(import.meta.url)

function readComponent(name) {
  const file = new URL(`../app/components/Utils/${name}.tsx`, import.meta.url)
  const { outputText } = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  })
  const exports = {}
  // Node's test runner does not transform JSX, so use the installed compiler.
  new Function('require', 'exports', outputText)(require, exports)
  return exports.default
}

const ButtonField = readComponent('ButtonField')

test('named buttons keep their accessible label and busy state while loading', () => {
  for (const label of ['Login', 'Create account', 'Verify email address']) {
    const render = (loading) => renderToStaticMarkup(createElement(ButtonField, { label, type: 'submit', loading }))
    const idle = render(false)
    const pending = render(true)
    const finished = render(false)

    assert.match(idle, /<button\b[^>]*type="submit"/)
    assert.match(idle, new RegExp('>' + label + '</span>'))
    assert.doesNotMatch(idle, /aria-busy="true"|\sdisabled=""/)
    assert.match(pending, /<button\b[^>]*type="submit"/)
    assert.match(pending, new RegExp('aria-label="' + label + '"'))
    assert.match(pending, /aria-busy="true"/)
    assert.match(pending, /\sdisabled=""/)
    assert.match(pending, /<span[^>]*aria-hidden="true"[^>]*>.*animate-spin/)
    assert.equal(finished, idle, 'Finishing restores the ordinary label and state')
  }
})

test('loading preserves explicit button type and disabled state', () => {
  const pending = renderToStaticMarkup(createElement(ButtonField, { label: 'Update', type: 'button', disabled: true, loading: true }))
  const idle = renderToStaticMarkup(createElement(ButtonField, { label: 'Update', type: 'button', disabled: true }))
  for (const markup of [pending, idle]) {
    assert.match(markup, /<button\b[^>]*type="button"/)
    assert.match(markup, /\sdisabled=""/)
  }
  assert.doesNotMatch(idle, /aria-busy="true"/)
})
