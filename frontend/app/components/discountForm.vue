<template>
  <div class="space-y-5 md:space-y-4 w-full">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-4">
      <div>
        <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Название (UZ)</label>
        <div class="relative w-full">
          <input type="text" v-model="form.name_uz" :readonly="!isEditing.name_uz" ref="nameUzInput"
                 :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', isEditing.name_uz ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default']" />
          <button type="button" @click="toggleEdit('name_uz', nameUzInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
            {{ isEditing.name_uz ? 'Сохранить' : 'Изменить' }}
          </button>
        </div>
      </div>
      <div>
        <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Название (RU)</label>
        <div class="relative w-full">
          <input type="text" v-model="form.name_ru" :readonly="!isEditing.name_ru" ref="nameRuInput"
                 :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', isEditing.name_ru ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default']" />
          <button type="button" @click="toggleEdit('name_ru', nameRuInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
            {{ isEditing.name_ru ? 'Сохранить' : 'Изменить' }}
          </button>
        </div>
      </div>
    </div>

    <!-- 2-qator: Значение, Тип значения, Sort, Status -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-5 md:gap-4 pt-2">
      <div>
        <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Значение</label>
        <div class="relative w-full">
          <input type="text" v-model="form.value" @input="form.value = $event.target.value.replace(/\D/g, '')" :readonly="!isEditing.value" ref="valueInput"
                 :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', isEditing.value ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default']" />
          <button type="button" @click="toggleEdit('value', valueInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
            {{ isEditing.value ? 'Сохранить' : 'Изменить' }}
          </button>
        </div>
      </div>

      <div class="relative">
        <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Тип значения</label>
        <div
            @click="isValueTypeOpen = !isValueTypeOpen"
            class="w-full px-4 py-2.5 bg-[#1A3458] text-white rounded-lg text-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-10"
        >
          <span class="font-medium tracking-wide truncate pr-2">
            {{ form.value_type === 'percent' ? 'Процент%' : 'SUM' }}
          </span>
          <svg :class="['w-4 h-4 transition-transform duration-200 shrink-0', isValueTypeOpen ? 'rotate-180' : '']" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path>
          </svg>
        </div>
        <div v-if="isValueTypeOpen" class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60]">
          <div @click="setValueType('percent')" class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors" :class="form.value_type === 'percent' ? 'bg-gray-50 font-medium' : ''">Процент%</div>
          <div @click="setValueType('sum')" class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors" :class="form.value_type === 'sum' ? 'bg-gray-50 font-medium' : ''">SUM</div>
        </div>
        <div v-if="isValueTypeOpen" @click="isValueTypeOpen = false" class="fixed inset-0 z-0"></div>
      </div>

      <div>
        <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Сортировка (Sort)</label>
        <div class="relative w-full">
          <input type="text" v-model="form.sort" @input="form.sort = $event.target.value.replace(/\D/g, '')" :readonly="!isEditing.sort" ref="sortInput"
                 :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', isEditing.sort ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default']" />
          <button type="button" @click="toggleEdit('sort', sortInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
            {{ isEditing.sort ? 'Сохранить' : 'Изменить' }}
          </button>
        </div>
      </div>

      <div class="relative">
        <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Статус</label>
        <div
            @click="isStatusOpen = !isStatusOpen"
            class="w-full px-4 py-2.5 bg-[#1A3458] text-white rounded-lg text-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-10"
        >
          <span class="font-medium tracking-wide truncate pr-2">
            {{ form.status === 1 ? 'Активен' : 'Неактивен' }}
          </span>
          <svg :class="['w-4 h-4 transition-transform duration-200 shrink-0', isStatusOpen ? 'rotate-180' : '']" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path>
          </svg>
        </div>
        <div v-if="isStatusOpen" class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60]">
          <div @click="setStatus(1)" class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors" :class="form.status === 1 ? 'bg-gray-50 font-medium' : ''">Активен</div>
          <div @click="setStatus(0)" class="px-5 py-2.5 text-sm text-[#E02424] hover:bg-gray-50 cursor-pointer transition-colors" :class="form.status === 0 ? 'bg-gray-50 font-medium' : ''">Неактивен</div>
        </div>
        <div v-if="isStatusOpen" @click="isStatusOpen = false" class="fixed inset-0 z-0"></div>
      </div>
    </div>

    <div class="pt-4 flex flex-col md:flex-row gap-3 relative">
      <button type="button" @click="submitData" :disabled="isLoading" class="bg-[#1A3458] text-white px-6 py-2.5 rounded-md shadow-sm hover:bg-[#2a4165] transition font-medium flex items-center justify-center gap-2.5 disabled:opacity-70 cursor-pointer flex-1 md:flex-none">
        <span>{{ activeId ? 'Сохранить изменения' : 'Создать скидку' }}</span>
        <svg v-if="isLoading" class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
      </button>

      <div v-if="activeId" class="relative">
        <button type="button" @click="isDeleting = true" :disabled="isLoading" class="bg-red-100 text-red-600 px-6 py-2.5 rounded-md shadow-sm hover:bg-red-200 transition font-medium flex items-center justify-center disabled:opacity-70 h-full">
          Удалить полностью
        </button>

        <DeleteModal
            v-if="isDeleting"
            :showCheckbox="false"
            @cancel="isDeleting = false"
            @confirm="confirmDelete"
            class="!top-1/2 !left-1/2 !right-auto !-translate-x-1/2 !-translate-y-1/2 md:!top-10 md:!left-[105%] !right-auto z-[70]"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, watch, nextTick } from 'vue'
import DeleteModal from '~/components/DeleteModal.vue'

const props = defineProps({
  activeId: { type: Number, default: null },
  initialData: { type: Object, default: () => ({}) },
  initialName: { type: String, default: '' }
})

const emit = defineEmits(['saved', 'deleted'])

const { baseUrl } = useAuth()
const { showToast } = useToast()
const csrfToken = useCookie('XSRF-TOKEN').value
const page = 'discounts'

const isLoading = ref(false)
const isStatusOpen = ref(false)
const isValueTypeOpen = ref(false)
const isDeleting = ref(false)

const nameUzInput = ref(null)
const nameRuInput = ref(null)
const valueInput = ref(null)
const sortInput = ref(null)

const form = reactive({
  id: null,
  name_uz: '',
  name_ru: '',
  value: '',
  value_type: 'percent',
  sort: 100,
  status: 1
})

const isEditing = reactive({
  name_uz: false,
  name_ru: false,
  value: false,
  value_type: false,
  sort: false
})

const initForm = () => {
  isDeleting.value = false
  if (props.activeId && props.initialData) {
    form.id = props.initialData.id
    form.name_uz = props.initialData.name_uz || ''
    form.name_ru = props.initialData.name_ru || ''
    form.value = props.initialData.value || ''
    form.value_type = props.initialData.value_type || 'percent'
    form.sort = props.initialData.sort || 100
    form.status = props.initialData.status !== undefined ? props.initialData.status : 1
    Object.keys(isEditing).forEach(k => isEditing[k] = false)
  } else {
    form.id = null
    form.name_uz = props.initialName || ''
    form.name_ru = ''
    form.value = ''
    form.value_type = 'percent'
    form.sort = 100
    form.status = 1
    Object.keys(isEditing).forEach(k => isEditing[k] = true)
  }
}

watch(() => [props.activeId, props.initialData, props.initialName], initForm, { immediate: true, deep: true })

const toggleEdit = async (field, inputRef) => {
  isEditing[field] = !isEditing[field]
  if (isEditing[field] && inputRef) {
    await nextTick()
    if (Array.isArray(inputRef)) {
      inputRef[0]?.focus()
    } else {
      inputRef?.focus()
    }
  }
}

const setStatus = (val) => {
  form.status = val
  isStatusOpen.value = false
}

const setValueType = (val) => {
  form.value_type = val
  isValueTypeOpen.value = false
}

const submitData = async () => {
  isLoading.value = true
  const isCreateSubmit = props.activeId === null
  const formData = new FormData()

  if (!isCreateSubmit) formData.append('_method', 'PATCH')

  Object.keys(form).forEach(key => {
    if (form[key] !== null && form[key] !== '') {
      formData.append(key, form[key])
    }
  })

  try {
    const targetUrl = isCreateSubmit
        ? `${baseUrl}/api/settings/create/${page}`
        : `${baseUrl}/api/settings/update/${page}/${form.id}`

    const response = await $fetch(targetUrl, {
      method: 'POST',
      body: formData,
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

const confirmDelete = async () => {
  isLoading.value = true
  try {
    const url = `${baseUrl}/api/settings/delete/${page}/${form.id}`
    const response = await $fetch(url, {
      method: 'DELETE',
      credentials: 'include',
      headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
    })

    showToast(response?.message || "O'chirildi!", 4000, 'green')
    isDeleting.value = false
    emit('deleted')
  } catch (error) {
    showToast(error.data?.message || "Xatolik yuz berdi", 4000, 'orange')
  } finally {
    isLoading.value = false
  }
}
</script>