<template>
  <div class="flex-1 w-full max-w-5xl flex flex-col gap-8">

    <!-- "Добавить скидку" tugmasini Header'ga Teleport qilamiz -->
    <ClientOnly>
      <Teleport to="#header-actions">
        <button @click="openCreateForm" class="bg-[#1A3458] text-white px-4 py-1.5 rounded-md text-sm flex items-center gap-2 hover:bg-[#2a4165] transition shadow-sm">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
          Добавить скидку
        </button>
      </Teleport>
    </ClientOnly>

    <!-- Секция Скидки -->
    <div>
      <h2 class="text-lg font-bold text-gray-900 mb-3">#Скидки</h2>

      <div v-if="pending" class="text-gray-500 text-sm">Загрузка списка...</div>

      <div v-else class="border border-gray-200 rounded-lg bg-white overflow-hidden shadow-sm">

        <!-- ============================================== -->
        <!-- YANGI QO'SHISH FORMASI (isCreating) -->
        <!-- ============================================== -->
        <div v-if="isCreating" class="border-b border-gray-200 transition-colors">
          <div class="w-full flex items-center justify-between px-5 py-4 bg-[#F8FAFC] focus:outline-none">
            <span class="text-sm font-bold text-[#1A3458]">Создание новой скидки</span>
            <button @click="isCreating = false" class="text-sm text-gray-400 hover:text-red-500 transition-colors">
              Отменить
            </button>
          </div>
          <div class="px-5 py-6 bg-white border-t border-gray-200">
            <!-- isCreate ni beramiz va created ushlanganda formani yopamiz -->
            <DiscountForm :isCreate="true" @created="handleCreated" />
          </div>
        </div>

        <!-- ============================================== -->
        <!-- MAVJUD RO'YXAT (ACCORDION) -->
        <!-- ============================================== -->
        <div v-for="item in discountsResponse?.data || []" :key="item.id" class="border-b border-gray-200 last:border-b-0 transition-colors">
          <button
              @click="toggleAccordion(item.id)"
              class="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors focus:outline-none text-left"
          >
            <div class="flex items-center gap-4">
              <span class="text-sm text-gray-800 font-medium">{{ item.name_uz || item.name_ru || 'Скидка #' + item.id }}</span>
              <span :class="item.status === 1 ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100'" class="px-2 py-0.5 rounded text-[10px] font-bold">
                {{ item.status === 1 ? 'Активен' : 'Неактивен' }}
              </span>
            </div>
            <svg :class="{'rotate-180': activeDiscountId === item.id}" class="w-4 h-4 text-gray-400 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>

          <div v-if="activeDiscountId === item.id" class="px-5 py-6 bg-gray-50 border-t border-gray-200">
            <DiscountForm :discountId="item.id" @created="handleCreated" />
          </div>
        </div>

      </div>
    </div>

  </div>
</template>

<script setup>
definePageMeta({ middleware: 'auth' })
import { ref } from 'vue'
import DiscountForm from '~/components/DiscountForm.vue' // Komponent yo'lini o'zingizga moslang

const { baseUrl } = useAuth()

// "refresh" orqali ma'lumotni istalgan payt qayta yuklab olishimiz mumkin
const { data: discountsResponse, pending, refresh } = await useFetch(`${baseUrl}/api/settings/list/discounts/1?sort_column=id&sort_type=desc`, {
  server: false,
  lazy: true,
  credentials: 'include',
  headers: { 'Accept': 'application/json' }
})

const activeDiscountId = ref(null)
const isCreating = ref(false)

const openCreateForm = () => {
  activeDiscountId.value = null
  isCreating.value = true
}

const toggleAccordion = (id) => {
  isCreating.value = false
  if (activeDiscountId.value === id) {
    activeDiscountId.value = null
  } else {
    activeDiscountId.value = id
  }
}

const handleCreated = async () => {
  isCreating.value = false
  activeDiscountId.value = null
  await refresh()
}
</script>