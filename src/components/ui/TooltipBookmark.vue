<script setup lang="ts">
import { computed } from 'vue'

import { textColorMap } from '@/styles'
import type { Color } from '@/types'
import { iconMap } from '@/utils'

const props = withDefaults(
  defineProps<{
    active: boolean
    color?: Color
  }>(),
  {
    color: 'primary',
    lang: 'ja',
  },
)

const avtiveClass = [textColorMap[props.color]]
const defaultClass = ['text-gray-300']

const classState = computed(() => {
  return props.active ? avtiveClass : defaultClass
})
</script>

<template>
  <button
    type="button"
    class="flex items-center rounded-full bg-slate-50 hover:bg-slate-200 p-2"
    :class="classState"
  >
    <component :is="iconMap['bookmark']" class="inline size-4 sm:size-6" />
    <span
      class="overflow-hidden whitespace-nowrap text-xs sm:text-sm tracking-tight transition-[max-width,opacity] duration-200 ease-in-out"
      :class="active ? 'max-w-24 opacity-100' : 'max-w-0 opacity-0'"
    >
      お気に入り
    </span>
  </button>
</template>
