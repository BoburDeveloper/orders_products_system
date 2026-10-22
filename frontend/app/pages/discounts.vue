<template>
  <div class="flex-1 w-full max-w-5xl flex flex-col gap-8 relative">

    <ClientOnly>
      <Teleport to="#header-actions">
        <button @click="openCreateForm" class="bg-[#1A3458] text-white px-4 py-1.5 rounded-md text-sm flex items-center gap-2 hover:bg-[#2a4165] transition shadow-sm">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
          Добавить скидку
        </button>
      </Teleport>
    </ClientOnly>

    <div>
      <h2 class="text-lg font-bold text-gray-900 mb-3">#Скидки</h2>

      <div v-if="pending" class="text-gray-500 text-sm">Загрузка списка...</div>

      <div v-else class="border border-gray-200 rounded-lg bg-white overflow-hidden shadow-sm">

        <!-- ================== YANGI QO'SHISH FORMASI (CREATE CONTAINERI) ================== -->
        <div v-if="isCreating" class="border-b border-gray-200 transition-colors">
          <div class="w-full flex items-center justify-between px-5 py-4 bg-[#F8FAFC] focus:outline-none">
            <span class="text-sm font-bold text-[#1A3458]">Создание новой скидки</span>
            <button @click="closeForm" class="text-sm text-gray-400 hover:text-red-500 transition-colors">Отменить</button>
          </div>
          <div class="px-5 py-6 bg-white border-t border-gray-200" id="create-form-target"></div>
        </div>

        <!-- ================== MAVJUD RO'YXAT (ACCORDION) ================== -->
        <div v-for="item in discountsResponse?.data || []" :key="item.id" class="border-b border-gray-200 last:border-b-0 transition-colors">
          <button
              @click="toggleAccordion(item)"
              class="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors focus:outline-none text-left"
          >
            <div class="flex items-center gap-4">
              <span class="text-sm text-gray-800 font-medium">{{ item.name_uz || item.name_ru || 'Скидка #' + item.id }}</span>
              <span :class="item.status === 1 ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100'" class="px-2 py-0.5 rounded text-[10px] font-bold">
                {{ item.status === 1 ? 'Активен' : 'Неактивен' }}
              </span>
            </div>

            <div class="flex items-center gap-3">
              <span class="text-xs text-gray-400" v-if="activeId === item.id">Закрыть</span>
              <svg :class="{'rotate-180': activeId === item.id}" class="w-4 h-4 text-gray-400 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>
          </button>

          <!-- ================== TAHRIRLASH FORMASI (EDIT CONTAINERI) ================== -->
          <div v-if="activeId === item.id" class="px-5 py-6 bg-gray-50 border-t border-gray-200">
            <div class="w-full flex items-center justify-between pb-4 border-b border-gray-200 mb-6">
              <span class="text-sm font-bold text-[#1A3458]">Редактирование скидки #{{ item.id }}</span>
            </div>
            <div :id="'edit-form-target-' + item.id"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- ================== HTML: YAGONA FORMA (INCLUDE QILINGAN) ================== -->
    <ClientOnly>
      <Teleport :to="teleportTarget" v-if="teleportTarget">
        <DiscountForm
            :activeId="activeId"
            :initialData="activeItem"
            @saved="handleSaved"
            @deleted="handleSaved"
        />
      </Teleport>
    </ClientOnly>

  </div>
</template>

<script setup>
definePageMeta({ middleware: 'auth' })
import { ref, nextTick } from 'vue'
import DiscountForm from '~/components/DiscountForm.vue'

const { baseUrl } = useAuth()
const page = 'discounts'

const teleportTarget = ref(null)
const isCreating = ref(false)
const activeId = ref(null)
const activeItem = ref(null)

const { data: discountsResponse, pending, refresh } = await useFetch(`${baseUrl}/api/settings/list/${page}/1?sort_column=id&sort_type=desc`, {
  server: false,
  lazy: true,
  credentials: 'include',
  headers: { 'Accept': 'application/json' }
})

const closeForm = () => {
  teleportTarget.value = null
  isCreating.value = false
  activeId.value = null
  activeItem.value = null
}

const openCreateForm = async () => {
  teleportTarget.value = null
  activeId.value = null
  activeItem.value = null
  isCreating.value = true

  await nextTick()
  teleportTarget.value = '#create-form-target'
}

const toggleAccordion = async (item) => {
  teleportTarget.value = null
  isCreating.value = false

  if (activeId.value === item.id) {
    activeId.value = null
    activeItem.value = null
  } else {
    activeId.value = item.id
    activeItem.value = item
    await nextTick()
    teleportTarget.value = `#edit-form-target-${item.id}`
  }
}

const handleSaved = async () => {
  closeForm()
  await refresh()
}
</script>