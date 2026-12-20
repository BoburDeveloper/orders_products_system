<!-- components/sidebar/Warehouse.vue -->
<template>
  <div class="w-full lg:w-[300px] bg-gray-50 rounded-lg p-5 border border-gray-200 shrink-0">
    <h3 class="font-bold text-gray-900 mb-4 text-base">Категории</h3>

    <div v-if="pending" class="text-xs text-gray-400 py-2">
      Yuklanmoqda...
    </div>

    <div v-else class="space-y-3 text-sm text-gray-700">
      <div v-for="(cat, idx) in categories" :key="cat.id ?? idx" class="border-b border-gray-100 pb-2 last:border-none">

        <div class="flex justify-between items-center py-1 hover:text-[#327242] font-medium transition-colors">
          <label
              :class="cat.subcategories?.length ? 'shrink-0 max-w-[75%]' : 'flex-1'"
              class="flex items-center gap-2 cursor-pointer min-w-0"
          >
            <input
                type="checkbox"
                :value="cat.id ?? cat.name"
                v-model="selectedCategories"
                @click.stop
                class="rounded border-gray-300 text-[#327242] focus:ring-[#327242] cursor-pointer shrink-0"
            />
            <span class="truncate">{{ cat.name }}</span>
          </label>

          <button
              v-if="cat.subcategories?.length"
              type="button"
              @click="toggleCategory(cat)"
              class="flex-1 flex justify-end items-center pl-2 py-1 -mr-1 cursor-pointer min-w-0"
              aria-label="Toggle subcategories"
          >
            <svg :class="cat.isOpen ? 'rotate-180' : ''" class="w-4 h-4 text-gray-400 transition-transform shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
        </div>

        <!-- O'ZGARISH YERI: div o'rniga label ishlatildi -->
        <div v-if="cat.isOpen && cat.subcategories?.length" class="pl-3 mt-2 space-y-2">
          <label v-for="(sub, subIdx) in cat.subcategories" :key="subIdx" class="flex justify-between items-center text-xs text-gray-600 hover:text-[#327242] cursor-pointer py-1.5">
            <span>{{ typeof sub === 'object' ? sub.name : sub }}</span>
            <input
                type="checkbox"
                :value="typeof sub === 'object' ? (sub.id ?? sub.name) : sub"
                v-model="selectedCategories"
                class="rounded border-gray-300 text-[#327242] focus:ring-[#327242] cursor-pointer"
            />
          </label>
        </div>

      </div>
    </div>

    <div class="mt-6 pt-5 border-t border-gray-200">
      <h4 class="font-bold text-gray-900 mb-3 text-sm">Цена, Сум</h4>
      <div class="grid grid-cols-2 gap-2">
        <input type="text" v-model="priceFrom" placeholder="от"
               @input="priceFrom = $event.target.value.replace(/\D/g, '')"
               class="px-3 py-2 border border-gray-300 rounded-md text-xs focus:outline-none focus:border-[#1A3458] bg-white" />

        <input type="text" v-model="priceTo" placeholder="до"
               @input="priceTo = $event.target.value.replace(/\D/g, '')"
               class="px-3 py-2 border border-gray-300 rounded-md text-xs focus:outline-none focus:border-[#1A3458] bg-white" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const { categories, toggleCategory, priceFrom, priceTo, pending } = useWarehouse()
const selectedCategories = ref([])
</script>