// @vitest-environment jsdom

import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { useStore } from '../store'

const mocks = vi.hoisted(() => ({ scrollTop: 0 }))

vi.mock('../lib/pageScroll', () => ({
  getPageScroller: () => window,
  getPageScrollTop: () => mocks.scrollTop,
}))

import Header from './Header'

let rafCallbacks: FrameRequestCallback[] = []
let root: Root | null = null
let container: HTMLDivElement | null = null

function flushFrame() {
  const callbacks = rafCallbacks
  rafCallbacks = []
  act(() => {
    for (const cb of callbacks) cb(0)
  })
}

function scrollTo(top: number) {
  mocks.scrollTop = top
  act(() => {
    window.dispatchEvent(new Event('scroll'))
  })
  flushFrame()
}

function isCompact() {
  return document.documentElement.dataset.header === 'compact'
}

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.useFakeTimers()
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
  rafCallbacks = []
  mocks.scrollTop = 0
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
    rafCallbacks.push(cb)
    return rafCallbacks.length
  })
  vi.stubGlobal('cancelAnimationFrame', () => {})
  useStore.setState({ appMode: 'gallery', agentMobileHeaderVisible: true })
  container = document.createElement('div')
  document.body.appendChild(container)
  root = createRoot(container)
  act(() => {
    root?.render(<Header />)
  })
})

afterEach(() => {
  if (root) act(() => root?.unmount())
  container?.remove()
  root = null
  container = null
  delete document.documentElement.dataset.header
  useStore.setState({ appMode: 'gallery' })
  vi.clearAllTimers()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

it('收起过渡期间忽略浏览器滚动锚定引起的 scrollY 反向补偿，避免切换栏反复拉出缩回', () => {
  scrollTo(120)
  expect(isCompact()).toBe(true)

  act(() => { vi.advanceTimersByTime(80) })
  scrollTo(102)
  expect(isCompact()).toBe(true)

  act(() => { vi.advanceTimersByTime(80) })
  scrollTo(82)
  expect(isCompact()).toBe(true)

  act(() => { vi.advanceTimersByTime(320) })
  expect(isCompact()).toBe(true)

  // 过渡结束后用户真正往回拉仍能展开
  scrollTo(60)
  expect(isCompact()).toBe(false)

  // 展开期间占位块变高，滚动锚定正向推高 scrollY 也不应误触发收起
  act(() => { vi.advanceTimersByTime(80) })
  scrollTo(80)
  expect(isCompact()).toBe(false)

  act(() => { vi.advanceTimersByTime(320) })
  expect(isCompact()).toBe(false)
})

it('收起过渡中若被补偿到顶部附近，过渡结束后恢复展开', () => {
  scrollTo(100)
  expect(isCompact()).toBe(true)

  act(() => { vi.advanceTimersByTime(60) })
  scrollTo(12)
  expect(isCompact()).toBe(true)

  act(() => { vi.advanceTimersByTime(320) })
  expect(isCompact()).toBe(false)
})

it('单帧位移小于阈值的慢速滑动可以累积触发收起与展开', () => {
  for (const top of [4, 8, 12, 16, 20, 24, 28]) {
    scrollTo(top)
    act(() => { vi.advanceTimersByTime(16) })
  }
  expect(isCompact()).toBe(true)

  act(() => { vi.advanceTimersByTime(400) })
  for (const top of [24, 20, 16, 12]) {
    scrollTo(top)
    act(() => { vi.advanceTimersByTime(16) })
  }
  expect(isCompact()).toBe(false)
})
