<script setup lang="ts">
/**
 * SNSリンクを表示するコンポーネント
 */
import LogoFacebook from '@/assets/images/logo-facebook.png'
import LogoInstagram from '@/assets/images/logo-instagram.png'
import LogoLine from '@/assets/images/logo-line.png'
import LogoLinkedin from '@/assets/images/logo-linkedin.png'
import LogoTiktok from '@/assets/images/logo-tiktok.png'
import LogoX from '@/assets/images/logo-x.png'
import LogoYoutube from '@/assets/images/logo-youtube.png'
import NContainerFlex from '@/components/entries/layouts/NContainerFlex.ce.vue'
import NImageBanner from '@/components/entries/parts/NImageBanner.ce.vue'
import type { SNS, SNSType } from '@/types'

defineProps<{
  items: SNS[]
}>()

const logos: Record<SNSType, string> = {
  YouTube: LogoYoutube,
  LINE: LogoLine,
  Instagram: LogoInstagram,
  X: LogoX,
  Facebook: LogoFacebook,
  TikTok: LogoTiktok,
  LinkedIn: LogoLinkedin,
}
</script>

<template>
  <NContainerFlex>
    <NImageBanner
      v-for="item in items"
      :key="item.url"
      :src="logos[item.type]"
      :width="40"
      :height="40"
      :href="item.url"
      type="external"
      :alt="`${item.type}をひらく`"
    ></NImageBanner>
  </NContainerFlex>
</template>

<style>
@import '@/assets/css/web-component.css';
</style>
