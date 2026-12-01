import { ref, computed, onMounted } from 'vue'

import type { GenreJson, Genre, Exhibition, ExhibitionID, GenreID, Lang } from '@/types'
import { getJson } from '@/utils'

export const useGenres = (src: string) => {
  // 展示会データ
  const exhibitions = ref<Exhibition[]>()

  // ジャンルデータ
  const genres = ref<Genre[]>()

  // 展示会データのMap
  const exhibitionsMap = computed(() => {
    if (!exhibitions.value) return {}
    return convertListToMap<Exhibition>(exhibitions.value)
  })

  // 全ジャンルの数
  const allGenreCount = computed(() => {
    return genres.value ? genres.value.length : 0
  })

  // ジャンルデータのMap
  const genresMap = computed<Record<GenreID, Genre>>(() => {
    if (!genres.value) return {}
    return convertListToMap<Genre>(genres.value)
  })

  // ジャンルIDのリスト
  const genreIDs = computed<GenreID[]>(() => {
    return Object.keys(genresMap.value) as GenreID[]
  })

  onMounted(async () => {
    const data: GenreJson = await getJson(src)
    exhibitions.value = data.exhibitions
    genres.value = data.genres
  })

  // ジャンルIDから展示会IDを返す関数
  const getExhibitionIDFromGenreID = (value: GenreID): ExhibitionID | undefined => {
    if (!exhibitions.value) {
      console.error('Could not retrieve exhibition list')
      return undefined
    }

    for (const exhibition of exhibitions.value) {
      if (exhibition.genres.includes(value)) {
        return exhibition.id
      }
    }

    return undefined
  }

  // ジャンルIDからジャンル名を返す関数
  const getGenreNameFromID = (value: GenreID, lang: Lang): string => {
    if (!genresMap.value) return ''
    const genre = genresMap.value[value]
    if (!genre) return ''
    return genre[lang === 'ja' ? 'name' : 'nameEng']
  }

  // リストをMapに変換する関数
  const convertListToMap = <T extends { id: string }>(list: T[]): Record<string, T> => {
    return list.reduce(
      (map, item) => {
        map[item.id] = item
        return map
      },
      {} as Record<string, T>,
    )
  }

  return {
    exhibitions,
    genres,
    exhibitionsMap,
    genresMap,
    allGenreCount,
    genreIDs,
    getExhibitionIDFromGenreID,
    getGenreNameFromID,
  }
}
