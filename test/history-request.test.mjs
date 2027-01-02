import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import test from 'node:test'
import { configureStore } from '@reduxjs/toolkit'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import ts from 'typescript'

const require = createRequire(import.meta.url)
const createElement = React.createElement
const historyDir = 'app/(protected)/user/statistics/components/MySelf/Utils/'

function readModule(path, mocks = {}) {
  const { outputText } = ts.transpileModule(readFileSync(new URL('../' + path, import.meta.url), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  })
  const exports = {}
  new Function('require', 'exports', outputText)(
    name => Object.hasOwn(mocks, name) ? mocks[name] : require(name),
    exports,
  )
  return exports
}

const NoDataFound = readModule('app/components/NoDataFound.tsx').default
const Paginate = () => createElement('nav', { 'aria-label': 'Pages' })
const icon = () => createElement('svg')
const wrap = ({ children }) => createElement('span', null, children)
const response = (page, limit, data = []) => ({
  data,
  pagination: { page, limit, total: data.length ? 80 : 0, totalRecords: data.length ? 80 : 0, totalPages: data.length ? Math.ceil(80 / limit) : 0 },
})
const row = { duration: 30, netWpm: 42, rawWpm: 50, accuracy: 90, createdAt: '2026-12-01T01:02:03Z', totalKeyPressed: 80 }
const fail = () => new Error('Offline test request failed')

function fixture(name) {
  const replies = [], requests = [], pending = []
  const slice = readModule('slices/testThunk.ts', {
    '@/lib/axios': {
      async get(url, { params }) {
        assert.equal(url, '/api/test')
        requests.push(params)
        assert.ok(replies.length, 'unexpected request')
        const reply = replies.shift()
        if (reply instanceof Error) throw reply
        return { data: reply }
      },
    },
    '@/lib/encryption.server': { decryptData: value => value },
  })
  const store = configureStore({ reducer: { testThunk: slice.default } })
  const dispatch = action => {
    const promise = store.dispatch(action)
    pending.push(promise)
    return promise
  }

  // The component's JSX and callbacks are real. Model its persistent hooks
  // and execute effects after each static render; only the API and UI assets
  // are mocked. No browser account, backend or private history is used.
  const values = [], refs = [], dependencies = [], effects = []
  let stateIndex, refIndex, effectIndex
  const hooks = {
    ...React,
    useState(initial) {
      const index = stateIndex++
      if (!(index in values)) values[index] = initial
      return [values[index], value => { values[index] = value }]
    },
    useRef(initial) {
      const index = refIndex++
      return refs[index] ??= { current: initial }
    },
    useEffect(effect, deps) {
      const index = effectIndex++
      if (!dependencies[index] || deps.some((value, i) => !Object.is(value, dependencies[index][i]))) {
        dependencies[index] = deps
        effects.push(effect)
      }
    },
  }
  const Component = readModule(historyDir + name + '.tsx', {
    react: hooks,
    'react-redux': { useDispatch: () => dispatch, useSelector: select => select(store.getState()) },
    '@/slices/testThunk': slice,
    '@/app/components/Loaders/ApiWaitLoader': () => createElement('span', null, 'Loading'),
    '@/app/components/NoDataFound': NoDataFound,
    '@/app/icons': { RightArrow: icon, DownArrow: icon, ShareIcon: icon },
    'next/link': ({ href, children }) => createElement('a', { href }, children),
    'react-paginate': Paginate,
    'react-icons/hi': { HiChevronLeft: icon, HiChevronRight: icon },
    antd: { Dropdown: wrap, Tag: wrap },
    '@/app/components/Utils/Funcitons': {},
    '@/slices/notificationSlice': {},
  }).default

  return {
    replies, requests,
    render() {
      stateIndex = refIndex = effectIndex = 0
      const tree = Component({ isSplit: false })
      const markup = renderToStaticMarkup(tree)
      effects.splice(0).forEach(effect => effect())
      return { tree, markup }
    },
    async settle() { await Promise.all(pending.splice(0)) },
  }
}

function find(node, predicate) {
  if (Array.isArray(node)) {
    for (const child of node) {
      const result = find(child, predicate)
      if (result) return result
    }
  } else if (React.isValidElement(node)) {
    if (predicate(node)) return node
    return find(node.props.children, predicate)
  }
}

function retry(rendered) {
  assert.match(rendered.markup, /role="alert"/)
  assert.match(rendered.markup, /Unable to load test history/)
  assert.doesNotMatch(rendered.markup, /No Data Found!/)
  const button = find(rendered.tree, node => node.type === 'button' && node.props.children === 'Retry')
  assert.ok(button, 'error state offers a Retry button')
  assert.equal(button.props.type, 'button')
  button.props.onClick()
}

for (const [name, limit] of [['HistoryTable', 12], ['FullHistoryTable', 15]]) {
  test(name + ' distinguishes an initial failure, retries and shows genuine empty data', async () => {
    const f = fixture(name)
    f.replies.push(fail(), response(1, limit))
    f.render()
    assert.match(f.render().markup, /Loading/)
    await f.settle()
    retry(f.render())
    assert.match(f.render().markup, /Loading/)
    await f.settle()
    const { markup } = f.render()
    assert.match(markup, /No Data Found!/)
    assert.doesNotMatch(markup, /role="alert"|>Retry</)
    assert.deepEqual(f.requests, [{ page: 1, limit }, { page: 1, limit }])
  })
}

test('full history retries the failed page and resets to page one with a new limit', async () => {
  const f = fixture('FullHistoryTable')
  f.replies.push(response(1, 15, [row]), fail(), response(2, 15, [row]), fail(), response(1, 30, [row]))
  f.render()
  await f.settle()
  const first = f.render()
  assert.match(first.markup, /<table/)
  const page = find(first.tree, node => node.type === Paginate)
  assert.equal(page.props.forcePage, 0)
  page.props.onPageChange({ selected: 1 })
  await f.settle()
  const pageError = f.render()
  assert.doesNotMatch(pageError.markup, /<table/, 'stale rows must not masquerade as the failed page')
  retry(pageError)
  await f.settle()
  const second = f.render()
  assert.match(second.markup, /<table/)
  assert.equal(find(second.tree, node => node.type === Paginate).props.forcePage, 1)

  find(second.tree, node => node.type === 'select').props.onChange({ target: { value: '30' } })
  f.render()
  await f.settle()
  retry(f.render())
  await f.settle()
  const resized = f.render()
  assert.match(resized.markup, /<table/)
  assert.equal(find(resized.tree, node => node.type === Paginate).props.forcePage, 0)
  assert.equal(find(resized.tree, node => node.type === 'select').props.value, 30)
  assert.deepEqual(f.requests, [
    { page: 1, limit: 15 }, { page: 2, limit: 15 }, { page: 2, limit: 15 },
    { page: 1, limit: 30 }, { page: 1, limit: 30 },
  ])
})
