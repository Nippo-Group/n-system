import { describe, it, expect } from 'vitest'

import { searchByKeyword } from '@/utils/exhibitorList/'

import { mockExhibitors } from './mockData'

describe('search.ts', () => {
  describe('searchByKeyword', () => {
    it('キーワードで絞り込みができる', () => {
      const result = searchByKeyword(mockExhibitors, 'Test', ['name'])
      expect(result).toHaveLength(1)
      expect(result[0].name).toBe('Test Company')
    })

    it('キーワードが空の場合は全件返す', () => {
      const result = searchByKeyword(mockExhibitors, '', ['name'])
      expect(result).toEqual(mockExhibitors)
    })
  })
})
