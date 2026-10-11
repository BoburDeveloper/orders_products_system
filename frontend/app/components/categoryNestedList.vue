<template>
  <div ref="containerRef" class="w-full min-h-[40px] transition-all flex flex-col gap-2">
    <div v-for="(element, index) in list" :key="element.id" :data-id="element.id" class="w-full relative category-item">

      <!-- ASOSIY KATEGORIYA QATORI -->
      <div class="w-full border border-gray-200 rounded-lg bg-white shadow-sm z-10 relative">
        <!-- Qator to'liq bosiladigan (cursor-pointer va @click qo'shilgan) -->
        <div class="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer"
             :class="activeCategoryId === element.id ? 'rounded-t-lg' : 'rounded-lg'"
             @click="$emit('toggle-accordion', element.id)">

          <div class="flex items-center gap-3 overflow-hidden">
            <!-- @click.stop bilan drag handle -->
            <div @click.stop class="drag-handle cursor-grab active:cursor-grabbing p-1 text-gray-400 hover:text-[#1A3458] shrink-0">
              <svg
                  class="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing transition-colors shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
              >
                <circle cx="9" cy="5" r="1.5"/>
                <circle cx="9" cy="12" r="1.5"/>
                <circle cx="9" cy="19" r="1.5"/>
                <circle cx="15" cy="5" r="1.5"/>
                <circle cx="15" cy="12" r="1.5"/>
                <circle cx="15" cy="19" r="1.5"/>
              </svg>
            </div>

            <span class="text-sm font-medium text-gray-800 truncate">{{ element.name_uz || element.name_ru }}</span>

            <span v-if="element.status === 1" class="px-2 py-0.5 rounded text-[10px] bg-green-100 text-green-700 shrink-0">Активен</span>
            <span v-else class="px-2 py-0.5 rounded text-[10px] bg-red-100 text-red-700 shrink-0">Неактивен</span>

            <!-- O'NGGA STRELKA (Barcha darajalarda chiqishi uchun !element.parent_id cheklovi olib tashlandi) -->
            <button
                v-if="index > 0"
                @click.stop="makeChildOfPrevious(index)"
                title="Сделать подкатегорией вышестоящей категории"
                class="p-1 text-gray-400 hover:text-[#1A3458] hover:bg-gray-100 rounded transition shrink-0 ml-1"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>

            <!-- CHAPGA STRELKA -->
            <button
                v-if="element.parent_id"
                @click.stop="$emit('detach-parent', element.id)"
                title="Убрать из подкатегории (сделать корневой)"
                class="p-1 text-gray-400 hover:text-[#1A3458] hover:bg-gray-100 rounded transition shrink-0 ml-1"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"></path>
              </svg>
            </button>

            <!-- ADDITIONAL TITLE -->
            <span v-if="element.additional_title_uz" class="text-xs text-gray-500 font-medium truncate ml-2">
              {{ element.additional_title_uz }}
            </span>
          </div>

          <button class="p-2 text-gray-400 hover:text-[#1A3458] transition-transform shrink-0" :class="{'rotate-180': activeCategoryId === element.id}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
          </button>
        </div>

        <!-- Accordion Formasi -->
        <div v-if="activeCategoryId === element.id" class="px-5 py-6 bg-gray-50 border-t border-gray-200 rounded-b-lg">
          <CategoryForm :categoryId="element.id" :initialData="element" @updated="$emit('refresh-data')" />
        </div>
      </div>

      <!-- ICHKI BOLALAR QUTISI -->
      <div v-if="element.children && element.children.length > 0" class="ml-6 pl-2 border-l border-gray-200 mt-2 nested-children">
        <CategoryNestedList
            :list="element.children"
            :activeCategoryId="activeCategoryId"
            @toggle-accordion="$emit('toggle-accordion', $event)"
            @refresh-data="$emit('refresh-data')"
            @drag-end="$emit('drag-end', $event)"
            @make-child="(childId, parentId) => $emit('make-child', childId, parentId)"
            @detach-parent="(id) => $emit('detach-parent', id)"
        />
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Sortable from 'sortablejs'
import CategoryForm from './CategoryForm.vue'

const props = defineProps({
  list: { type: Array, required: true },
  activeCategoryId: { type: Number, default: null }
})

const emit = defineEmits(['toggle-accordion', 'refresh-data', 'drag-end', 'make-child', 'detach-parent'])
const containerRef = ref(null)

onMounted(() => {
  if (containerRef.value) {
    Sortable.create(containerRef.value, {
      handle: '.drag-handle',
      animation: 150,
      ghostClass: 'opacity-40',
      group: 'nested',
      fallbackOnBody: true,
      onEnd: (evt) => {
        emit('drag-end', evt)
      }
    })
  }
})

const makeChildOfPrevious = (index) => {
  const currentItem = props.list[index]
  const previousItem = props.list[index - 1]

  if (currentItem && previousItem) {
    emit('make-child', currentItem.id, previousItem.id)
  }
}
</script>

<style>
.custom-ghost-zone {
  opacity: 1 !important;
  background-color: rgba(248, 250, 252, 0.9) !important;
  border: 2px dashed #94a3b8 !important;
  border-radius: 0.5rem !important;
  box-shadow: none !important;
  min-height: 48px !important;
}

.custom-ghost-zone > div {
  opacity: 0 !important;
  visibility: hidden !important;
}
</style>