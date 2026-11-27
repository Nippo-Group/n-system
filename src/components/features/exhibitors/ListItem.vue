<script setup lang="ts">
import NChip from '@/components/entries/parts/NChip.ce.vue'
import MarkupText from '@/components/ui/MarkupText.vue'
import TooltipBookmark from '@/components/ui/TooltipBookmark.vue'
import type { Color } from '@/types'

defineProps<{
  id: string
  koma: string
  name: string
  contents?: string
  isFavorite: boolean
  color?: Color
  favoriteMethod: (value: string) => void
}>()
</script>

<template>
  <li>
    <div
      class="grid grid-cols-12 cursor-pointer items-center py-3 hover:bg-slate-100 focus:bg-slate-100"
    >
      <!-- 1カラム目 -->
      <div class="order-1 col-span-6 sm:col-span-2 sm:text-center">
        <NChip :color="color || 'exhibition-a'">
          {{ koma }}
        </NChip>
      </div>

      <!-- 2カラム目 -->
      <div class="order-3 sm:order-2 col-span-12 sm:col-span-8">
        <MarkupText :content="name" class="font-bold"></MarkupText>
        <MarkupText v-if="contents" :content="contents" class="truncate text-gray-400"></MarkupText>
      </div>

      <!-- 3カラム目 -->
      <div class="order-2 sm:order-3 col-span-6 sm:col-span-2 flex justify-end">
        <TooltipBookmark
          :active="isFavorite"
          color="success"
          @click.stop="favoriteMethod(id)"
        ></TooltipBookmark>
      </div>
    </div>
  </li>
</template>
