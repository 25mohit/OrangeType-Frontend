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

const InputField = readComponent('InputField')
const UsernameInputField = readComponent('UsernameInputField')
const TextareaField = readComponent('TextareaField')

function checkLabels(markup, expected, control = 'input') {
  const ids = [...markup.matchAll(/ id="([^"]+)"/g)].map((match) => match[1])
  const controls = [...markup.matchAll(new RegExp(`<${control}\\b[^>]* id="([^"]+)"[^>]*>`, 'g'))]
  const labels = [...markup.matchAll(/<label\b[^>]* for="([^"]+)"[^>]*>([^<]+)<\/label>/g)]
  assert.equal(new Set(ids).size, ids.length, 'Each rendered ID must be unique')
  assert.equal(labels.length, expected.length)
  assert.equal(controls.length, expected.length)

  labels.forEach(([, targetId, label], index) => {
    assert.equal(label, expected[index].label)
    assert.equal(targetId, controls[index][1], `${label} must label its own control`)
    if (expected[index].id) assert.equal(targetId, expected[index].id)
    assert.equal(/\sdisabled=""/.test(controls[index][0]), Boolean(expected[index].disabled))
  })
}

test('auth inputs use a unique label target and respect an explicit ID', () => {
  const markup = renderToStaticMarkup(createElement('form', null,
    createElement(InputField, { label: 'Email', type: 'email', id: 'account-email' }),
    createElement(InputField, { label: 'Password', type: 'password' }),
    createElement(InputField, { label: 'Alternate email', disabled: true }),
  ))

  checkLabels(markup, [
    { label: 'Email', id: 'account-email' },
    { label: 'Password' },
    { label: 'Alternate email', disabled: true },
  ])
})

test('username fields have distinct labels, including a loading input', () => {
  const markup = renderToStaticMarkup(createElement('form', null,
    createElement(UsernameInputField, { label: 'User name' }),
    createElement(UsernameInputField, { label: 'Other user name', loading: true }),
  ))

  checkLabels(markup, [{ label: 'User name' }, { label: 'Other user name', disabled: true }])
})

test('each textarea is the unique target of its label', () => {
  const markup = renderToStaticMarkup(createElement('form', null,
    createElement(TextareaField, { label: 'Message', rows: 4, maxLength: 500 }),
    createElement(TextareaField, { label: 'Custom text', disabled: true }),
  ))

  checkLabels(markup, [{ label: 'Message' }, { label: 'Custom text', disabled: true }], 'textarea')
  assert.match(markup, /<textarea[^>]*rows="4"[^>]*maxLength="500"/i)
})

test('verified usernames have a non-submit Update button that respects form locks', () => {
  const isValidUserName = { available: true, message: 'Available' }
  for (const state of [{}, { loading: true }, { disabled: true }]) {
    const markup = renderToStaticMarkup(createElement(UsernameInputField, {
      label: 'User name', value: 'sample', onChange() {}, isValidUserName, ...state,
    }))

    checkLabels(markup, [{ label: 'User name', disabled: true }])
    const button = markup.match(/<button\b([^>]*)>Update<\/button>/)
    assert.ok(button, 'Update must be a native button')
    assert.match(button[1], /\btype="button"/)
    assert.equal(/\sdisabled=""/.test(button[1]), Boolean(state.loading || state.disabled))
  }
})
