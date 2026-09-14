import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'

import { useScreen } from '@/composables/useScreen'

type MediaQueryState = {
  matches: boolean
  listeners: Set<(event: MediaQueryListEvent) => void>
}

const mediaQueryStates = new Map<string, MediaQueryState>()

const matchesViewport = (query: string, width: number) => {
  const minWidth = Number(query.match(/min-width:\s*(\d+)px/)?.[1])
  return width >= minWidth
}

const setViewportWidth = (width: number) => {
  mediaQueryStates.forEach((state, query) => {
    state.matches = matchesViewport(query, width)
    const event = { matches: state.matches, media: query } as MediaQueryListEvent
    state.listeners.forEach((listener) => listener(event))
  })
}

beforeEach(() => {
  mediaQueryStates.clear()

  vi.stubGlobal('matchMedia', (query: string) => {
    const state: MediaQueryState = {
      matches: matchesViewport(query, 500),
      listeners: new Set(),
    }
    mediaQueryStates.set(query, state)

    return {
      get matches() {
        return state.matches
      },
      media: query,
      onchange: null,
      addEventListener: (_event: string, listener: (event: MediaQueryListEvent) => void) => {
        state.listeners.add(listener)
      },
      removeEventListener: (_event: string, listener: (event: MediaQueryListEvent) => void) => {
        state.listeners.delete(listener)
      },
      addListener: (listener: (event: MediaQueryListEvent) => void) => {
        state.listeners.add(listener)
      },
      removeListener: (listener: (event: MediaQueryListEvent) => void) => {
        state.listeners.delete(listener)
      },
      dispatchEvent: vi.fn(),
    } as unknown as MediaQueryList
  })
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('useScreen', () => {
  it('初期状態ではsmを返す', () => {
    const { currentBreakpoint } = useScreen()

    expect(currentBreakpoint.value).toBe('sm')
  })

  it('画面幅の変更に応じて現在のブレークポイントを更新する', async () => {
    const { currentBreakpoint } = useScreen()

    setViewportWidth(1100)
    await nextTick()
    expect(currentBreakpoint.value).toBe('lg')

    setViewportWidth(1600)
    await nextTick()
    expect(currentBreakpoint.value).toBe('2xl')
  })

  it('指定したブレークポイント以上かどうかを判定する', async () => {
    const { isAtLeast } = useScreen()
    const isAtLeastLg = isAtLeast('lg')

    expect(isAtLeastLg.value).toBe(false)

    setViewportWidth(1100)
    await nextTick()
    expect(isAtLeastLg.value).toBe(true)
  })

  it('指定したブレークポイント以下かどうかを判定する', async () => {
    const { isAtMost } = useScreen()
    const isAtMostLg = isAtMost('lg')

    expect(isAtMostLg.value).toBe(true)

    setViewportWidth(1280)
    await nextTick()
    expect(isAtMostLg.value).toBe(false)
  })
})
