<script setup lang="ts">
import { computed } from 'vue'

import BtnClose from '@/components/features/BtnClose.vue'
import { useModal } from '@/composables/useModal'

defineProps<{
  position: Position
}>()

const positionOptions = {
  top: 'inset-x-0 top-0 bg-black/20 md:flex-row py-1',
  bottom: 'inset-x-0 bottom-0 bg-black/20 md:flex-row py-1',
  left: 'left-2 2xl:left-[calc(50%-680px)] inset-y-0',
  right: 'right-2 2xl:right-[calc(50%-680px)] inset-y-0',
}

type Position = keyof typeof positionOptions

const displayOptions = {
  hidden: 'hidden',
  flex: 'flex flex-col items-center justify-center gap-1',
}

const { visible, dismiss } = useModal(true)

const displayClass = computed<string>(() => {
  return visible.value ? displayOptions['flex'] : displayOptions['hidden']
})
</script>

<template>
  <div
    class="pointer-events-none fixed z-20"
    :class="`${displayClass} ${positionOptions[position]}`"
  >
    <slot class="pointer-events-auto" />
    <BtnClose size="sm" class="pointer-events-auto" @click="dismiss()"></BtnClose>
  </div>
</template>

<style>
@import '@/assets/css/web-component.css';
</style>
