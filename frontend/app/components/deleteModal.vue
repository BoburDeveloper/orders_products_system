<!-- UDALIT MODAL -->
<template>
    <div
        class="absolute top-0 right-[calc(100%+5px)] w-[280px] sm:w-[320px] bg-white rounded-xl shadow-xl border border-gray-200 p-5 cursor-default z-[60]"
        @click.stop
    >
      <div class="flex justify-between items-start mb-3">
        <h4 class="text-sm sm:text-base font-bold text-gray-900 pr-2">{{ title }}</h4>
        <button type="button" @click="$emit('cancel')" class="text-[#1A3458] hover:text-red-500 transition-colors p-1 -mr-1 -mt-1 shrink-0">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>
      <label v-if="showCheckbox"
          class="flex items-center gap-2 mb-4 cursor-pointer group">
        <input
            type="checkbox"
            v-model="isHardDelete"
            class="w-4 h-4 rounded border-gray-300 text-[#1A3458] focus:ring-[#1A3458] cursor-pointer"
        />
        <span class="text-xs sm:text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">Удалить полностью</span>
      </label>
      <button
          type="button"
          @click="$emit('confirm', isHardDelete)"
          class="w-full bg-[#1A3458] text-white py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium hover:bg-[#2a4165] transition shadow-sm"
      >
        Удалить
      </button>
    </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  showCheckbox: {type: Boolean, default: true},
  title: {type: String, default: 'Вы действительно хотите удалить?'}
})

const isHardDelete = ref(false)

defineEmits(['cancel', 'confirm'])
</script>