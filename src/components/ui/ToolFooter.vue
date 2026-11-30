<script setup lang="ts">
import ListNavGroup from '@/components/ui/ListNavGroup.vue'
import type { Navigation } from '@/types'

defineProps<{
  navigation?: Navigation[]
  copyright?: string
}>()
</script>

<template>
  <footer class="bg-primary px-4 text-white">
    <div v-if="navigation" class="hidden py-6 md:block">
      <div class="m-auto w-full max-w-5xl columns-3 lg:columns-4 gap-8">
        <ListNavGroup
          v-for="item in navigation"
          :key="item.id"
          :id="item.id"
          :name="item.name"
          :type="item.type"
          :children="item.children"
          class="break-inside-avoid mb-8"
        >
        </ListNavGroup>
      </div>
    </div>
    <hr />
    <div class="py-2 text-center">
      {{ copyright }}
    </div>
  </footer>
</template>
