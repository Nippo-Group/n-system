<script setup lang="ts">
/**
 * SNSリンクを表示するコンポーネント
 */
import LogoFacebook from '@/assets/images/logo-facebook.png'
import LogoLine from '@/assets/images/logo-line.png'
import LogoX from '@/assets/images/logo-x.png'
import NContainerFlex from '@/components/entries/layouts/NContainerFlex.ce.vue'
import NImageBanner from '@/components/entries/parts/NImageBanner.ce.vue'

export type NSnsListProps = {
  x?: string
  facebook?: string
  line?: string
}

defineProps<NSnsListProps>()

const snsLogoSize = 40
</script>

<template>
  <NContainerFlex>
    <!-- X -->
    <NImageBanner
      v-if="x"
      :src="LogoX"
      :width="snsLogoSize"
      :height="snsLogoSize"
      :href="x"
      type="external"
      alt="x"
    ></NImageBanner>

    <!-- Facebook -->
    <NImageBanner
      v-if="facebook"
      :src="LogoFacebook"
      :width="snsLogoSize"
      :height="snsLogoSize"
      :href="facebook"
      type="external"
      alt="Facebook"
    ></NImageBanner>

    <!-- LINE -->
    <NImageBanner
      v-if="line"
      :src="LogoLine"
      :width="snsLogoSize"
      :height="snsLogoSize"
      alt="LINE"
      :href="line"
      type="external"
    ></NImageBanner>
  </NContainerFlex>
</template>

<style>
@import '@/assets/css/web-component.css';
</style>
