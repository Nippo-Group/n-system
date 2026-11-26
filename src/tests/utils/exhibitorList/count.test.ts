import { describe, it, expect } from 'vitest'

import type { Exhibitors } from '@/types'
import { countExhibitors } from '@/utils/exhibitorList/'

import { mockExhibitors } from './mockData'

describe('count.ts', () => {
  describe('countExhibitors', () => {
    it('出展社リストの件数が正しく計測される', () => {
      const emptyList: Exhibitors = []
      expect(countExhibitors(emptyList)).toBe(0)

      expect(countExhibitors(mockExhibitors.slice(0, 1))).toBe(1)
    })
  })
})
