<script setup lang="ts">
/**
 * 主催会社（日報ビジネス）の連絡先やSNSリンクを表示するコンポーネント
 *
 * @param {string} email - メールアドレス
 * @param {string} x - X（旧Twitter）のURL
 * @param {string} facebook - FacebookのURL
 * @param {string} line - LINEのURL
 * @param {string} tokyoTel - 東京オフィスの電話番号
 * @param {string} tokyoFax - 東京オフィスのFAX番号
 * @param {string} osakaTel - 大阪オフィスの電話番号
 * @param {string} osakaFax - 大阪オフィスのFAX番号
 */
import LogoFacebook from '@/assets/images/logo-facebook.png'
import LogoLine from '@/assets/images/logo-line.png'
import LogoNippo from '@/assets/images/logo-nippo.png'
import LogoX from '@/assets/images/logo-x.png'
import NContainer1col from '@/components/entries/layouts/NContainer1col.ce.vue'
import NContainerFlex from '@/components/entries/layouts/NContainerFlex.ce.vue'
import NContainerGrid from '@/components/entries/layouts/NContainerGrid.ce.vue'
import NImage from '@/components/entries/parts/NImage.ce.vue'
import NImageBanner from '@/components/entries/parts/NImageBanner.ce.vue'
import IconCall from '@/components/icons/IconCall.vue'
import IconFax from '@/components/icons/IconFax.vue'
import IconMail from '@/components/icons/IconMail.vue'

const props = defineProps<{
  email?: string
  x?: string
  facebook?: string
  line?: string
  tokyoTel?: string
  tokyoFax?: string
  osakaTel?: string
  osakaFax?: string
}>()

const snsLogoSize = 40
</script>

<template>
  <address class="not-italic">
    <NImage
      :src="LogoNippo"
      :width="280"
      :height="34"
      alt="日報ビジネス株式会社"
      class="my-2"
    ></NImage>
    <NContainerGrid cols="3">
      <NContainer1col>
        <NContainerFlex gap="0.5"><IconMail />Email {{ email }}</NContainerFlex>
        <NContainerFlex>
          <NImageBanner
            v-if="props.x"
            :src="LogoX"
            :width="snsLogoSize"
            :height="snsLogoSize"
            :href="props.x"
            type="external"
            alt="x"
          ></NImageBanner>
          <NImageBanner
            v-if="facebook"
            :src="LogoFacebook"
            :width="snsLogoSize"
            :height="snsLogoSize"
            :href="facebook"
            type="external"
            alt="Facebook"
          ></NImageBanner>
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
      </NContainer1col>
      <div>
        <p class="text-xl font-bold">東京</p>
        <NContainerFlex gap="0.5">
          <span>〒101-0061</span>
          <span>東京都千代田区神田三崎町3-1-5</span>
          <span>神田三崎町ビル</span>
        </NContainerFlex>
        <NContainerFlex>
          <NContainerFlex gap="0.5"><IconCall />Tel {{ tokyoTel }}</NContainerFlex>
          <NContainerFlex gap="0.5" v-if="tokyoFax"><IconFax />Fax {{ tokyoFax }}</NContainerFlex>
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
          <NContainerFlex gap="0.5"><IconCall />Tel {{ osakaTel }}</NContainerFlex>
          <NContainerFlex gap="0.5" v-if="osakaFax"><IconFax />Fax {{ osakaFax }}</NContainerFlex>
        </NContainerFlex>
      </div>
    </NContainerGrid>
  </address>
</template>

<style>
@import '@/assets/css/web-component.css';
</style>
