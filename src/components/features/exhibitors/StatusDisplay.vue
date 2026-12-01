<script setup lang="ts">
import NCollapsible from '@/components/entries/interaction/NCollapsible.ce.vue'
import NContainerFlex from '@/components/entries/layouts/NContainerFlex.ce.vue'
import NChip from '@/components/entries/parts/NChip.ce.vue'
import type { Status } from '@/types/exhibitorList'

defineProps<{
  statusList: Status[]
}>()
</script>

<template>
  <component :is="statusList.length > 5 ? NCollapsible : 'div'">
    <NContainerFlex>
      <TransitionGroup
        tag="div"
        class="contents"
        enter-active-class="transition-opacity duration-200"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition-opacity duration-200"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <NChip
          v-for="status in statusList"
          :key="status.name"
          color="primary"
          size="sm"
          :closable="status.action"
        >
          {{ status.name }}
        </NChip>
      </TransitionGroup>
    </NContainerFlex>
  </component>
</template>
