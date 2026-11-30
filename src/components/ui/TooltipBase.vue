<script setup lang="ts">
import { autoUpdate, flip, offset, shift, size, useFloating } from '@floating-ui/vue'
import { computed, ref } from 'vue'

import { useModal } from '@/composables/useModal'
import vClickOutside from '@/directives/clickOutside'
import { cn } from '@/lib/cn'

export type TooltipProps = {
  location?: 'top' | 'bottom' | 'right' | 'left'
  color?: 'light' | 'dark'
  className?: string
}

const props = withDefaults(defineProps<TooltipProps>(), { location: 'top', color: 'light' })

const { visible, show, dismiss } = useModal()
const reference = ref<HTMLElement | null>(null)
const floating = ref<HTMLElement | null>(null)

const { floatingStyles, isPositioned } = useFloating(reference, floating, {
  placement: computed(() => props.location),
  strategy: 'fixed',
  middleware: [
    offset(4),
    flip({ padding: 8 }),
    shift({ padding: 8 }),
    size({
      padding: 8,
      apply({ availableWidth, elements }) {
        elements.floating.style.maxWidth = `${Math.min(availableWidth, 384)}px`
      },
    }),
  ],
  whileElementsMounted: autoUpdate,
})

const colorStyleMap = {
  light: 'bg-white border border-gray-200',
  dark: 'bg-slate-800 text-white',
}
</script>

<template>
  <div v-click-outside="dismiss" class="relative inline-block">
    <button ref="reference" class="hover:opacity-70 cursor-pointer" @click="show()">
      <slot />
    </button>

    <div
      ref="floating"
      :style="floatingStyles"
      :class="
        cn(
          'rounded z-50 inline-block max-w-96 whitespace-normal wrap-break-word p-2 text-sm shadow-lg transition-opacity delay-150 ease-in-out',
          visible && isPositioned ? 'visible opacity-100' : 'invisible opacity-0',
          colorStyleMap[props.color],
          props.className,
        )
      "
    >
      <slot name="text" />
    </div>
  </div>
</template>
