<script setup lang="ts">
/**
 * 主催会社（日報ビジネス）の連絡先やSNSリンクを表示するコンポーネント
 */
import { computed } from 'vue'

import LogoNippo from '@/assets/images/logo-nippo.png'
import NContainer1col from '@/components/entries/layouts/NContainer1col.ce.vue'
import NContainerFlex from '@/components/entries/layouts/NContainerFlex.ce.vue'
import NContainerGrid from '@/components/entries/layouts/NContainerGrid.ce.vue'
import NImageBanner from '@/components/entries/parts/NImageBanner.ce.vue'
import SnsList from '@/components/features/SnsList.vue'
import IconCall from '@/components/icons/IconCall.vue'
import IconFax from '@/components/icons/IconFax.vue'
import IconMail from '@/components/icons/IconMail.vue'
import type { SNS } from '@/types'

const props = defineProps<{
  email?: string
  tokyoTel?: string
  tokyoFax?: string
  osakaTel?: string
  osakaFax?: string
  x?: string
  facebook?: string
  line?: string
}>()

const sns = computed<SNS[]>(() => {
  const list: SNS[] = []

  if (props.x) {
    list.push({
      type: 'X',
      url: props.x,
    })
  }

  if (props.facebook) {
    list.push({
      type: 'Facebook',
      url: props.facebook,
    })
  }

  if (props.line) {
    list.push({
      type: 'LINE',
      url: props.line,
    })
  }

  return list
})
</script>

<template>
  <address class="not-italic">
    <NImageBanner
      :src="LogoNippo"
      :width="280"
      :height="46"
      alt="日報ビジネス株式会社"
      href="https://www.nippo.co.jp/"
      type="external"
    ></NImageBanner>
    <NContainerGrid cols="3">
      <NContainer1col>
        <NContainerFlex gap="0.5" v-if="email"> <IconMail />Email {{ email }} </NContainerFlex>
        <SnsList :items="sns"></SnsList>
      </NContainer1col>
      <div>
        <p class="text-xl font-bold">東京</p>
        <NContainerFlex gap="0.5">
          <span>〒101-0061</span>
          <span>東京都千代田区神田三崎町3-1-5</span>
          <span>神田三崎町ビル</span>
        </NContainerFlex>
        <NContainerFlex>
          <NContainerFlex v-if="tokyoTel" gap="0.5"><IconCall />Tel {{ tokyoTel }}</NContainerFlex>
          <NContainerFlex v-if="tokyoFax" gap="0.5"><IconFax />Fax {{ tokyoFax }}</NContainerFlex>
        </NContainerFlex>
      </div>
      <div>
        <p class="text-xl font-bold">大阪</p>
        <NContainerFlex gap="0.5">
          <span>〒541-0054</span>
          <span>大阪市中央区南本町1-8-14</span>
          <span>JRE堺筋本町ビル2階</span>
        </NContainerFlex>
        <NContainerFlex>
          <NContainerFlex v-if="osakaTel" gap="0.5"><IconCall />Tel {{ osakaTel }}</NContainerFlex>
          <NContainerFlex v-if="osakaFax" gap="0.5"><IconFax />Fax {{ osakaFax }}</NContainerFlex>
        </NContainerFlex>
      </div>
    </NContainerGrid>
  </address>
</template>

<style>
@import '@/assets/css/web-component.css';
</style>
