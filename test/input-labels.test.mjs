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

function checkLabels(markup, expected) {
  const ids = [...markup.matchAll(/ id="([^"]+)"/g)].map((match) => match[1])
  const inputs = [...markup.matchAll(/<input\b[^>]* id="([^"]+)"[^>]*>/g)]
  const labels = [...markup.matchAll(/<label\b[^>]* for="([^"]+)"[^>]*>([^<]+)<\/label>/g)]
  assert.equal(new Set(ids).size, ids.length, 'Each rendered ID must be unique')
  assert.equal(labels.length, expected.length)
  assert.equal(inputs.length, expected.length)

  labels.forEach(([, targetId, label], index) => {
    assert.equal(label, expected[index].label)
    assert.equal(targetId, inputs[index][1], `${label} must label its own input`)
    if (expected[index].id) assert.equal(targetId, expected[index].id)
    assert.equal(/\sdisabled=""/.test(inputs[index][0]), Boolean(expected[index].disabled))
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
