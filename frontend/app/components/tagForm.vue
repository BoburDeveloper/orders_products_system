<template>
  <form @submit.prevent="submitTag" class="space-y-4">
    <div>
      <label class="block text-xs font-medium text-gray-500 mb-1.5">Название тега / Teg nomi</label>
      <input
          type="text"
          v-model="form.name"
          required
          placeholder="Введите название тега..."
          class="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-[#1A3458] text-sm text-gray-900"
      />
    </div>

    <div class="relative">
      <label class="block text-xs font-medium text-gray-500 mb-1.5">Статус</label>
      <div @click="isStatusOpen = !isStatusOpen" class="w-full px-4 py-2.5 bg-[#1A3458] text-white rounded-lg text-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-10">
        <span class="font-medium tracking-wide truncate pr-2">{{ form.status === 1 ? 'Активен' : 'Неактивен' }}</span>
        <svg :class="['w-4 h-4 transition-transform duration-200 shrink-0', isStatusOpen ? 'rotate-180' : '']" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
      </div>
      <div v-if="isStatusOpen" class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60]">
        <div @click="form.status = 1; isStatusOpen = false" class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors" :class="form.status === 1 ? 'bg-gray-50 font-medium' : ''">Активен</div>
        <div @click="form.status = 0; isStatusOpen = false" class="px-5 py-2.5 text-sm text-[#E02424] hover:bg-gray-50 cursor-pointer transition-colors" :class="form.status === 0 ? 'bg-gray-50 font-medium' : ''">Неактивен</div>
      </div>
      <div v-if="isStatusOpen" @click="isStatusOpen = false" class="fixed inset-0 z-0"></div>
    </div>

    <div class="pt-3 flex items-center justify-end gap-3">
      <button
          type="submit"
          :disabled="isLoading || !form.name.trim()"
          class="bg-[#1A3458] text-white px-6 py-2.5 rounded-md shadow-sm hover:bg-[#2a4165] transition font-medium flex items-center justify-center gap-2 disabled:opacity-50 text-sm cursor-pointer w-full sm:w-auto"
      >
        <span>{{ activeId ? 'Сохранить изменения' : 'Создать тег' }}</span>
        <svg v-if="isLoading" class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </button>
    </div>
  </form>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'

const props = defineProps({
  activeId: { type: [Number, String], default: null },
  initialName: { type: String, default: '' },
  initialData: { type: Object, default: null }
})

const emit = defineEmits(['saved'])

const { baseUrl } = useAuth()
const { showToast } = useToast()
const csrfToken = useCookie('XSRF-TOKEN').value

const isLoading = ref(false)
const isStatusOpen = ref(false)

const form = reactive({
  name: props.initialData?.name || props.initialData?.name_uz || props.initialData?.name_ru || props.initialName || '',
  status: props.initialData?.status !== undefined ? Number(props.initialData.status) : 1
})

watch(() => props.initialName, (val) => {
  if (!props.activeId) form.name = val || ''
})

watch(() => props.initialData, (val) => {
  if (val) {
    form.name = val.name || val.name_uz || val.name_ru || ''
    form.status = val.status !== undefined ? Number(val.status) : 1
  }
}, { immediate: true })

const submitTag = async () => {
  if (!form.name.trim()) return
  isLoading.value = true

  const payload = {
    name: form.name.trim(),
    name_uz: form.name.trim(),
    name_ru: form.name.trim(),
    status: form.status
  }

  try {
    const url = props.activeId
        ? `${baseUrl}/api/settings/update/tags/${props.activeId}`
        : `${baseUrl}/api/settings/create/tags`

    const response = await $fetch(url, {
      method: props.activeId ? 'PATCH' : 'POST',
      body: payload,
      credentials: 'include',
      headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
    })

    showToast(response?.message || "Muvaffaqiyatli saqlandi!", 4000, 'green')
    emit('saved', response?.data || response)
  } catch (error) {
    showToast(error.data?.message || "Saqlashda xatolik yuz berdi", 4000, 'orange')
  } finally {
    isLoading.value = false
  }
}
</script>