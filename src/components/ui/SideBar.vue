<script setup lang="ts">
import NCard from '@/components/entries/layouts/NCard.ce.vue'
</script>

<template>
  <aside class="fixed inset-y-0 right-0 w-96 z-10">
    <NCard height-full class="shadow-xl/20">
      <slot />
    </NCard>
  </aside>
</template>
