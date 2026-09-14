/**
 * @file 画面の横幅からTailwindのブレークポイントを判定するためのComposable
 */

import { useMediaQuery } from '@vueuse/core'
import { computed, type ComputedRef } from 'vue'

export type Breakpoint = 'sm' | 'md' | 'lg' | 'xl' | '2xl'

// Tailwindのデフォルト値
const BREAKPOINT_VALUES: Record<Breakpoint, number> = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
}

export const useScreen = () => {
  // 各ブレークポイントの判定を一度だけ作成する。
  // useMediaQuery が画面幅の変更を監視するため、値はリアルタイムに更新される。
  const breakpointQueries = {
    sm: useMediaQuery(`(min-width: ${BREAKPOINT_VALUES.sm}px)`),
    md: useMediaQuery(`(min-width: ${BREAKPOINT_VALUES.md}px)`),
    lg: useMediaQuery(`(min-width: ${BREAKPOINT_VALUES.lg}px)`),
    xl: useMediaQuery(`(min-width: ${BREAKPOINT_VALUES.xl}px)`),
    '2xl': useMediaQuery(`(min-width: ${BREAKPOINT_VALUES['2xl']}px)`),
  }

  // 大きいブレークポイントから確認し、現在適用されている最大のものを返す。
  // sm 未満の幅でも、Tailwind の基本スタイルに対応する値として sm を返す。
  const currentBreakpoint = computed<Breakpoint>(() => {
    if (breakpointQueries['2xl'].value) return '2xl'
    if (breakpointQueries.xl.value) return 'xl'
    if (breakpointQueries.lg.value) return 'lg'
    if (breakpointQueries.md.value) return 'md'
    return 'sm'
  })

  // ブレークポイントの大小を比較するための順序。
  const breakpointOrder: Breakpoint[] = ['sm', 'md', 'lg', 'xl', '2xl']

  // 指定したブレークポイント以上かどうかをリアクティブに判定する。
  const isAtLeast = (breakpoint: Breakpoint): ComputedRef<boolean> =>
    computed(
      () => breakpointOrder.indexOf(currentBreakpoint.value) >= breakpointOrder.indexOf(breakpoint),
    )

  // 指定したブレークポイント以下かどうかをリアクティブに判定する。
  const isAtMost = (breakpoint: Breakpoint): ComputedRef<boolean> =>
    computed(
      () => breakpointOrder.indexOf(currentBreakpoint.value) <= breakpointOrder.indexOf(breakpoint),
    )

  return {
    currentBreakpoint,
    isAtLeast,
    isAtMost,
  }
}
