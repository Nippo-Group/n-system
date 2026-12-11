<script setup lang="ts">
import { computed } from 'vue'

import SNSList from '@/components/features/SnsList.vue'
import type { SNS } from '@/types'

const props = defineProps<{
  youtube?: string
  line?: string
  instagram?: string
  x?: string
  facebook?: string
  tiktok?: string
  linkedin?: string
}>()

const items = computed<SNS[]>(() => {
  const list: SNS[] = []

  if (props.youtube) list.push({ type: 'YouTube', url: props.youtube })
  if (props.line) list.push({ type: 'LINE', url: props.line })
  if (props.instagram) list.push({ type: 'Instagram', url: props.instagram })
  if (props.x) list.push({ type: 'X', url: props.x })
  if (props.facebook) list.push({ type: 'Facebook', url: props.facebook })
  if (props.tiktok) list.push({ type: 'TikTok', url: props.tiktok })
  if (props.linkedin) list.push({ type: 'LinkedIn', url: props.linkedin })

  return list
})
</script>

<template>
  <SNSList :items="items"></SNSList>
</template>

<style>
@import '@/assets/css/web-component.css';
</style>
