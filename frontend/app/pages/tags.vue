<template>
  <div class="flex-1 w-full max-w-5xl flex flex-col gap-8">

    <ClientOnly>
      <Teleport to="#header-actions">
        <button @click="openCreateForm" class="bg-[#1A3458] text-white px-4 py-1.5 rounded-md text-sm flex items-center gap-2 hover:bg-[#2a4165] transition shadow-sm">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
          Добавить тег
        </button>
      </Teleport>
    </ClientOnly>

    <div>
      <h2 class="text-lg font-bold text-gray-900 mb-3">#Теги (Tags)</h2>

      <div v-if="pending" class="text-gray-500 text-sm">Загрузка списка...</div>

      <div v-else class="border border-gray-200 rounded-lg bg-white shadow-sm">

        <!-- YANGI QO'SHISH FORMASI -->
        <div v-if="isCreating" class="border-b border-gray-200 transition-colors">
          <div class="w-full flex items-center justify-between px-5 py-4 bg-[#F8FAFC] rounded-t-lg">
            <span class="text-sm font-bold text-[#1A3458]">Создание нового тега</span>
            <button @click="closeForm" class="text-sm text-gray-400 hover:text-red-500 transition-colors">Отменить</button>
          </div>
          <div class="px-5 py-6 bg-white border-t border-gray-200">
            <TagForm :activeId="null" @saved="onSaved" />
          </div>
        </div>

        <div v-if="!tagsResponse?.data?.length && !isCreating" class="p-6 text-center text-gray-400 text-sm">
          Тегов пока нет
        </div>

        <!-- MAVJUD RO'YXAT (ACCORDION) -->
        <div v-for="item in tagsResponse?.data || []" :key="item.id" class="border-b border-gray-200 last:border-b-0 transition-colors">
          <button
              @click="toggleAccordion(item)"
              class="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors focus:outline-none text-left"
          >
            <div class="flex items-center gap-4">
              <span class="text-sm text-gray-800 font-medium">{{ item.name || item.name_uz || item.name_ru || 'Тег #' + item.id }}</span>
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

          <!-- TAHRIRLASH QISMI -->
          <div v-if="activeId === item.id" class="px-5 py-6 bg-gray-50 border-t border-gray-200 space-y-5">
            <div class="w-full flex items-center justify-between pb-3 border-b border-gray-200">
              <span class="text-sm font-bold text-[#1A3458]">Редактирование тега #{{ item.id }}</span>
            </div>

            <TagForm :activeId="item.id" :initialData="item" @saved="onSaved" />

            <div class="pt-3 border-t border-gray-200 flex flex-col sm:flex-row gap-3">
              <button type="button" @click="handleAction(item.id, 'deactivate')" :disabled="isActionLoading" class="bg-orange-100 text-orange-600 px-5 py-2 rounded-md text-sm hover:bg-orange-200 transition font-medium">
                Деактивировать
              </button>
              <button type="button" @click="handleAction(item.id, 'delete')" :disabled="isActionLoading" class="bg-red-100 text-red-600 px-5 py-2 rounded-md text-sm hover:bg-red-200 transition font-medium">
                Удалить полностью
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ middleware: 'auth' })
import { ref } from 'vue'
import TagForm from '~/components/TagForm.vue'

const { baseUrl } = useAuth()
const { showToast } = useToast()
const csrfToken = useCookie('XSRF-TOKEN').value

const { data: tagsResponse, pending, refresh } = await useFetch(`${baseUrl}/api/settings/list/tags/1?sort_column=id&sort_type=desc`, {
  server: false,
  lazy: true,
  credentials: 'include',
  headers: { 'Accept': 'application/json' }
})

const isCreating = ref(false)
const activeId = ref(null)
const isActionLoading = ref(false)

const openCreateForm = () => {
  activeId.value = null
  isCreating.value = true
}

const closeForm = () => {
  isCreating.value = false
  activeId.value = null
}

const toggleAccordion = (item) => {
  isCreating.value = false
  activeId.value = activeId.value === item.id ? null : item.id
}

const onSaved = async () => {
  closeForm()
  await refresh()
}

const handleAction = async (id, type) => {
  const isDelete = type === 'delete'
  if (!confirm(isDelete ? "Haqiqatan ham butunlay o'chirmoqchimisiz?" : "Haqiqatan ham deaktiv qilmoqchimisiz?")) return

  isActionLoading.value = true
  try {
    const url = isDelete
        ? `${baseUrl}/api/settings/delete/tags/${id}`
        : `${baseUrl}/api/settings/deactivate/tags/${id}`

    const response = await $fetch(url, {
      method: isDelete ? 'DELETE' : 'PATCH',
      credentials: 'include',
      headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
    })

    showToast(response?.message || (isDelete ? "O'chirildi!" : "Deaktiv qilindi!"), 4000, 'green')
    closeForm()
    await refresh()
  } catch (error) {
    showToast(error.data?.message || "Xatolik yuz berdi", 4000, 'orange')
  } finally {
    isActionLoading.value = false
  }
}
</script>