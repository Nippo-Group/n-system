<script setup lang="ts">
import NContainer1col from '@/components/entries/layouts/NContainer1col.ce.vue'
import NContainerFlex from '@/components/entries/layouts/NContainerFlex.ce.vue'
import NChip from '@/components/entries/parts/NChip.ce.vue'
import NIcon from '@/components/entries/parts/NIcon.ce.vue'
import NLink from '@/components/entries/parts/NLink.ce.vue'
import SnsList from '@/components/features/SnsList.vue'
import MarkupText from '@/components/ui/MarkupText.vue'
import TooltipBookmark from '@/components/ui/TooltipBookmark.vue'
import type { Lang, SNS, Color } from '@/types'

export type ExhibitorProfileProps = {
  lang: Lang
  id: string
  name: string
  koma: string
  isFavorite: boolean
  favoriteMethod: (value: string) => void
  overseas: boolean
  country?: string
  exhibition?: string
  subName?: string
  genre?: string
  webSite?: string
  contents?: string
  sns?: SNS[]
  color?: Color
}

defineProps<ExhibitorProfileProps>()

const texts = {
  ja: {
    cat: 'カテゴリー',
    location: '所在地',
    website: 'ウェブサイトをひらく',
    sns: 'SNS',
  },
  en: {
    cat: 'Categories',
    location: 'Location',
    website: 'Open the website',
    sns: 'SNS',
  },
}
</script>

<template>
  <article class="rounded bg-white overflow-y-auto overflow-x-hidden w-full md:w-200 max-h-screen">
    <!-- ヘッダー -->
    <header class="p-2">
      <NContainerFlex items="center">
        <NChip :color="color || 'exhibition-a'" v-if="koma">{{ koma }}</NChip>
        <span>{{ exhibition }}</span>
        <span>|</span>
        <span>{{ genre }}</span>
      </NContainerFlex>
    </header>

    <hr />

    <!-- メイン -->
    <NContainer1col gap="12" class="py-4 px-8">
      <!-- 組織名 -->
      <NContainerFlex wrap="nowrap" items="center" justify="between">
        <div>
          <h1 class="break-all text-xl md:text-3xl">
            <MarkupText :content="name"></MarkupText>
          </h1>
          <MarkupText v-if="subName" :content="subName" class="text-sm"></MarkupText>
        </div>
        <TooltipBookmark
          :active="isFavorite"
          color="success"
          @click.stop="favoriteMethod(id)"
        ></TooltipBookmark>
      </NContainerFlex>

      <!-- 説明文 -->
      <MarkupText v-if="contents" :content="contents" class="break-all tracking-widest leading-8">
      </MarkupText>

      <!-- 補足情報の表 -->
      <div class="md:grid md:grid-cols-3 md:gap-2">
        <div v-if="overseas" class="p-4 border border-gray-200 rounded">
          <p class="font-bold">{{ texts[lang].location }}</p>
          <p>{{ country }}</p>
        </div>
      </div>
    </NContainer1col>

    <!-- フッター -->
    <footer class="bg-gray-200 py-2 px-8">
      <NContainerFlex wrap="nowrap" items="center" justify="between" spDirectionCol>
        <!-- ウェブサイト -->
        <NContainerFlex v-if="webSite" align-items="center" gap="2">
          <NIcon name="link" size="sm"></NIcon>
          <NLink :href="webSite" type="external" text-aligned>{{ texts[lang].website }}</NLink>
        </NContainerFlex>

        <!-- SNS -->
        <SnsList v-if="sns" :items="sns"></SnsList>
      </NContainerFlex>
    </footer>
  </article>
</template>
