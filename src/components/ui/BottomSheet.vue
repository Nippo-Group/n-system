<script setup lang="ts">
import NIcon from '@/components/entries/parts/NIcon.ce.vue'
import BtnBase from '@/components/ui/BtnBase.vue'
import OverlayBase from '@/components/ui/OverlayBase.vue'

defineProps<{
  visible: boolean
  onDismiss: () => void
}>()
</script>

<template>
  <OverlayBase :visible="visible" @click="onDismiss"></OverlayBase>
  <aside
    class="fixed bottom-0 inset-x-0 z-50 transition duration-200 h-7/8 bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] rounded-t-xl border border-gray-300 overflow-hidden"
    :class="{ 'translate-y-full': !visible }"
  >
    <div class="overflow-y-auto h-full px-2 py-4">
      <slot />
    </div>
    <BtnBase color="white" class-name="absolute top-0 right-0" @click="onDismiss">
      <NIcon name="close"></NIcon>
    </BtnBase>
  </aside>
</template>
