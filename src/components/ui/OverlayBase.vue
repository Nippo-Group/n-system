<script setup lang="ts">
import { onBeforeUnmount, onMounted, watch } from 'vue'

import TransitionFade from '@/components/ui/TransitionFade.vue'
import { useBodyScrollLock } from '@/composables/useBodyScrollLock'

const props = withDefaults(
  defineProps<{
    visible?: boolean
  }>(),
  {
    visible: true,
  },
)

const setBodyScrollLocked = useBodyScrollLock()

watch(
  () => props.visible,
  (visible) => setBodyScrollLocked(visible),
)

onMounted(() => setBodyScrollLocked(props.visible))
onBeforeUnmount(() => setBodyScrollLocked(false))
</script>

<template>
  <TransitionFade>
    <div
      v-show="visible"
      class="fixed left-0 top-0 flex h-svh w-full items-center justify-center bg-black/20 p-6 backdrop-blur-sm z-30"
    >
      <slot />
    </div>
  </TransitionFade>
</template>
