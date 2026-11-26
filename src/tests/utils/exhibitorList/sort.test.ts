import { describe, it, expect } from 'vitest'

import { sortExhibitorList } from '@/utils/exhibitorList/'

import { mockExhibitors } from './mockData'

describe('sort.ts', () => {
  describe('sortExhibitorList', () => {
    it('ソート条件が関連順の場合はリストをそのまま返す', () => {
      const result = sortExhibitorList(mockExhibitors, 'search')
      expect(result).toEqual(mockExhibitors)
    })

    it('ソートの条件が名前順の時に正しくソートされる', () => {
      const result = sortExhibitorList(mockExhibitors, 'order')
      expect(result[0].order).toBe('A')
      expect(result[1].order).toBe('B')
    })

    it('ソートの条件が小間番号順の時に正しくソートされる', () => {
      const result = sortExhibitorList(mockExhibitors, 'koma')
      expect(result[0].koma).toBe('A-1')
      expect(result[1].koma).toBe('B-1')
    })
  })
})
