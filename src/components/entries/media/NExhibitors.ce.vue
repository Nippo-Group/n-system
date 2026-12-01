<script setup lang="ts">
import NCard from '@/components/entries/layouts/NCard.ce.vue'
import NContainer1col from '@/components/entries/layouts/NContainer1col.ce.vue'
import NContainerFlex from '@/components/entries/layouts/NContainerFlex.ce.vue'
import NContainerGrid from '@/components/entries/layouts/NContainerGrid.ce.vue'
import NIcon from '@/components/entries/parts/NIcon.ce.vue'
import NTitle from '@/components/entries/parts/NTitle.ce.vue'
import BtnMenu from '@/components/features/BtnMenu.vue'
import ExhibitorProfile from '@/components/features/exhibitors/ExhibitorProfile.vue'
import InfoFavorite from '@/components/features/exhibitors/InfoFavorite.vue'
import ListHeading from '@/components/features/exhibitors/ListHeading.vue'
import ListItem from '@/components/features/exhibitors/ListItem.vue'
import NotApplicable from '@/components/features/exhibitors/NotApplicable.vue'
import StatusDisplay from '@/components/features/exhibitors/StatusDisplay.vue'
import BottomSheet from '@/components/ui/BottomSheet.vue'
import BtnBase from '@/components/ui/BtnBase.vue'
import InputSearch from '@/components/ui/InputSearch.vue'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'
import ModalWrapper from '@/components/ui/ModalWrapper.vue'
import SideBar from '@/components/ui/SideBar.vue'
import SwitchBase from '@/components/ui/SwitchBase.vue'
import TabsBase from '@/components/ui/TabsBase.vue'
import { useExhibitorsPage } from '@/composables/exhibitors/useExhibitorsPage'

// ------------------
// Props
// ------------------

const props = defineProps<{
  listSrc: string
  genreSrc: string
  favoriteKey: string
}>()

const {
  lang,
  isJapanese,
  exhibitionsMap,
  genresMap,
  genreLists,
  numRawExhibitorList,
  isLoading,
  stateSort,
  updateStateSort,
  sortLabel,
  updateSortToOrder,
  updateSortToKoma,
  stateKeyword,
  stateFavorite,
  isOverseasActive,
  isDomesticActive,
  addStateOverseas,
  removeStateOverseas,
  numMyFavorites,
  switchFavorite,
  includedFavorites,
  exhibitorList,
  numExhibitorList,
  getHeading,
  showHeading,
  visible,
  currentExhibitor,
  showModal,
  dismissModal,
  visibleFilterModal,
  showFilterModal,
  dismissFilterModal,
  isGenreOn,
  setGenreOn,
  updateGenreFlags,
  exhibitionOptions,
  statusList,
  isDesktop,
} = useExhibitorsPage(props, (message) => window.confirm(message))
</script>

<template>
  <div class="grid grid-cols-3 gap-2">
    <NContainer1col class="col-span-3 lg:col-span-2">
      <!-- 検索ツールバー -->
      <div class="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-4 gap-2">
        <!-- フォーム送信のデフォルト動作を無効化 -->
        <form @submit.prevent class="col-span-2 md:col-span-3">
          <InputSearch
            v-model.trim="stateKeyword"
            :datalist="genreLists[lang]"
            :placeholder="isJapanese ? 'キーワードで検索' : 'Search by keyword'"
            @update:model-value="
              stateKeyword ? updateStateSort('search') : updateStateSort('order')
            "
          ></InputSearch>
        </form>

        <!-- ソートボタン -->
        <BtnMenu
          :label="sortLabel[lang][stateSort]"
          color="primary"
          variant="text"
          prepend-icon="sort"
          class-name="w-full"
          :children="[
            {
              color: 'primary',
              label: sortLabel[lang].order,
              onClick: updateSortToOrder,
            },
            {
              color: 'primary',
              label: sortLabel[lang].koma,
              onClick: updateSortToKoma,
            },
          ]"
        />

        <!-- フィルターボタン -->
        <BtnBase
          v-if="!isDesktop"
          color="primary"
          variant="text"
          prepend-icon="filter"
          class-name="w-full"
          @click="showFilterModal"
        >
          {{ isJapanese ? '絞り込み' : 'Filter' }}
        </BtnBase>
      </div>

      <!-- 絞り込み条件の現在の状態を表示 -->
      <StatusDisplay :statusList="statusList"></StatusDisplay>

      <!-- メインの一覧カード -->
      <NCard class="overflow-x-hidden">
        <!-- お気に入り切り替えタブ -->
        <NContainerFlex justify="between">
          <NContainerFlex align-items="center" gap="2">
            <TabsBase
              v-model="stateFavorite"
              name="stateFavorite"
              :values="[false, true]"
              :labels="
                lang === 'ja'
                  ? ['すべて', `お気に入り｜${numMyFavorites}件`]
                  : ['Show All', `Show only favorites (${numMyFavorites})`]
              "
              color="success"
            ></TabsBase>

            <!-- お気に入りフィルターのインフォメーション -->
            <InfoFavorite :lang="lang"></InfoFavorite>
          </NContainerFlex>

          <!-- フィルター後のリストの件数表示 -->
          <p>
            {{ lang === 'ja' ? '表示中' : 'Result' }}: {{ numExhibitorList }} /
            {{ numRawExhibitorList }}{{ lang === 'ja' ? '件' : ' items' }}
          </p>
        </NContainerFlex>

        <!-- 読み込み中 -->
        <LoadingSpinner v-if="isLoading" :show="true" message="loading..."></LoadingSpinner>

        <!-- 出展社の一覧リスト -->
        <TransitionGroup
          v-else-if="numExhibitorList"
          tag="ul"
          class="divide-y divide-gray-200"
          enter-active-class="transition-opacity duration-200"
          enter-from-class="opacity-0"
          enter-to-class="opacity-100"
          leave-active-class="transition-opacity duration-200"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <template v-for="(exhibitor, index) in exhibitorList" :key="exhibitor.id">
            <ListHeading v-if="showHeading(index)">
              {{ getHeading(index) }}
            </ListHeading>
            <ListItem
              :id="exhibitor.id"
              :koma="exhibitor.koma"
              :name="exhibitor.name"
              :contents="exhibitor.contents"
              :color="
                exhibitor.exhibition ? exhibitionsMap[exhibitor.exhibition]?.color : 'exhibition-a'
              "
              :is-favorite="includedFavorites(exhibitor.id)"
              :favorite-method="switchFavorite"
              @click="showModal(exhibitor)"
            ></ListItem>
          </template>
        </TransitionGroup>

        <!-- フィルター後の件数が0件の場合の注意書き -->
        <NotApplicable v-else :lang></NotApplicable>
      </NCard>

      <!-- モーダルウインドウ（出展社の詳細情報） -->
      <ModalWrapper :visible :close-action="dismissModal">
        <ExhibitorProfile
          v-if="currentExhibitor"
          v-bind="currentExhibitor"
          :favoriteMethod="switchFavorite"
          :is-favorite="includedFavorites(currentExhibitor.id)"
        ></ExhibitorProfile>
      </ModalWrapper>
    </NContainer1col>

    <!-- フィルターの詳細設定 -->
    <component
      :is="isDesktop ? SideBar : BottomSheet"
      :visible="visibleFilterModal"
      :onDismiss="dismissFilterModal"
    >
      <NContainer1col gap="8">
        <NContainerFlex alignItems="center">
          <NIcon name="filter" size="sm"></NIcon>
          <h3 class="text-base">{{ isJapanese ? '絞り込み' : 'Filter' }}</h3>
        </NContainerFlex>
        <NContainer1col gap="2">
          <NTitle lv="h4">{{ isJapanese ? '所在地' : 'Location' }}</NTitle>

          <NContainerGrid cols="2" gap="2">
            <SwitchBase
              :model-value="isOverseasActive"
              :label="isJapanese ? '海外' : 'Exhibitors from outside Japan'"
              @update:model-value="
                (val) => (val ? addStateOverseas('overseas') : removeStateOverseas('overseas'))
              "
            ></SwitchBase>
            <SwitchBase
              :model-value="isDomesticActive"
              :label="isJapanese ? '国内' : 'Japanese exhibitors'"
              @update:model-value="
                (val) => (val ? addStateOverseas('domestic') : removeStateOverseas('domestic'))
              "
            ></SwitchBase>
          </NContainerGrid>
        </NContainer1col>
        <NContainer1col gap="2">
          <NTitle lv="h4">{{ isJapanese ? '展示会・エリア' : 'Exhibition/Area' }}</NTitle>
          <NContainer1col gap="2" v-if="genresMap">
            <NContainer1col v-for="exhibition in exhibitionOptions" :key="exhibition.id" gap="0">
              <SwitchBase
                :model-value="exhibition.isOn.value"
                :label="exhibition.label"
                :color="exhibition.color"
                label-class="font-bold"
                @update:model-value="(val) => updateGenreFlags(exhibition.genres, val)"
              ></SwitchBase>
              <SwitchBase
                v-for="genreID in exhibition.genres"
                :key="genreID"
                :model-value="isGenreOn(genreID)"
                @update:model-value="(val) => setGenreOn(genreID, val)"
                :label="genresMap[genreID]?.[isJapanese ? 'name' : 'nameEng'] ?? ''"
                :color="exhibition.color"
              ></SwitchBase>
            </NContainer1col>
          </NContainer1col>
        </NContainer1col>
      </NContainer1col>
    </component>
  </div>
</template>

<style>
@import '@/assets/css/web-component.css';
</style>
