<script setup lang="ts">
import { cn } from '@/lib/cn'
import { variantConceptMap, type Variant, gapMap, type Gap } from '@/styles'
import type { Color } from '@/types'

withDefaults(
  defineProps<{
    as?: string
    heightFull?: boolean
    variant?: Variant
    color?: Color
    gap?: Gap
  }>(),
  {
    as: 'div',
    variant: 'text',
    color: 'white',
    gap: '4',
  },
)
</script>

<template>
  <component
    :is="as"
    :class="
      cn(
        'flex flex-col rounded border-2 px-3 py-2 md:px-6 md:py-4 overflow-y-auto',
        gapMap[gap],
        variantConceptMap[variant](color),
        { 'h-full': heightFull === true },
        { 'text-inherit': variant === 'outlined' },
      )
    "
  >
    <slot />
  </component>
</template>

<style>
@import '@/assets/css/web-component.css';
</style>
