import type { ExhibitionID, GenreID } from './genre'
import type { SNS } from './sns'

// 出展社UUID
export type ExhibitorID = string

// お気に入り登録配列の形式
export type Favorites = ExhibitorID[]

// 出展社情報の形式
export type Exhibitor = {
  id: ExhibitorID
  name: string
  order: string
  koma: string
  genre: GenreID
  genreName: string | undefined
  overseas: boolean
  country: string
  subName?: string
  exhibition?: ExhibitionID
  webSite?: string
  contents?: string
  sns?: SNS[]
}
// 出展社情報一覧
export type Exhibitors = Exhibitor[]

// JSONの出展社情報の形式
export type JsonExhibitor = {
  id: string
  koma: string
  genre: string
  exhibition: string
  overseas: boolean
  countryEng: string
  country: string
  name: string
  nameEng: string
  order: string
  orderEng: string
  webSite: string
  contents: string
  contentsEng: string
  sns: SNS[]
}

// ソートの条件（ソート用文字列・小間番号・検索の一致順）
export type SortType = 'order' | 'koma' | 'search'

// 海外・国内の条件
export type OverseasType = 'overseas' | 'domestic'

// 出展社検索対象キー
export const EXHIBITOR_SEARCH_KEYS = [
  'name',
  'koma',
  'subName',
  'contents',
  'genreName',
] as const satisfies (keyof Exhibitor)[]

export type ExhibitorSearchKey = (typeof EXHIBITOR_SEARCH_KEYS)[number]

// 検索条件の形式
export type Status = {
  name: string
  action: () => void
}
