<!-- components/sidebar/Warehouse.vue -->
<template>
  <div class="w-full lg:w-[300px] bg-gray-50 rounded-lg p-5 border border-gray-200 shrink-0">
    <h3 class="font-bold text-gray-900 mb-4 text-base">Kategoriyalar</h3>

    <div class="space-y-3 text-sm text-gray-700">
      <div v-for="(cat, idx) in categories" :key="idx" class="border-b border-gray-100 pb-2 last:border-none">

        <div @click="toggleCategory(cat)" class="flex justify-between items-center cursor-pointer py-1 hover:text-[#1A3458] font-medium transition-colors">
          <span>{{ cat.name }}</span>
          <svg :class="cat.isOpen ? 'rotate-180' : ''" class="w-4 h-4 text-gray-400 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </div>

        <!-- O'ZGARISH YERI: div o'rniga label ishlatildi -->
        <div v-if="cat.isOpen && cat.subcategories" class="pl-3 mt-2 space-y-2">
          <label v-for="(sub, subIdx) in cat.subcategories" :key="subIdx" class="flex justify-between items-center text-xs text-gray-600 hover:text-[#1A3458] cursor-pointer py-1.5">
            <span>{{ sub }}</span>
            <input type="checkbox" class="rounded border-gray-300 text-[#1A3458] focus:ring-[#1A3458] cursor-pointer" />
          </label>
        </div>

      </div>
    </div>

    <div class="mt-6 pt-5 border-t border-gray-200">
      <h4 class="font-bold text-gray-900 mb-3 text-sm">Narx, So'm</h4>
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
const { categories, toggleCategory, priceFrom, priceTo } = useWarehouse()
</script>