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
          <!-- Yagona forma shu yerga teleport bo'ladi -->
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
            <!-- Yagona forma shu yerga teleport bo'ladi -->
            <div :id="'edit-form-target-' + item.id"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- ================== HTML: YAGONA FORMA (TEMPLATE ICHIDA) ================== -->
    <ClientOnly>
      <Teleport :to="teleportTarget" v-if="teleportTarget">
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

            <!-- ================= ЗНАЧЕНИЕ (Integer Text Input) ================= -->
            <div>
              <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Значение</label>
              <div class="relative w-full">
                <!-- @input orqali faqat raqamlarni (integer) qoldiramiz -->
                <input type="text" v-model="form.value" @input="form.value = $event.target.value.replace(/\D/g, '')" :readonly="!isEditing.value" ref="valueInput"
                       :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', isEditing.value ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default']" />
                <button type="button" @click="toggleEdit('value', valueInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
                  {{ isEditing.value ? 'Сохранить' : 'Изменить' }}
                </button>
              </div>
            </div>

            <!-- ================= ТИП ЗНАЧЕНИЯ (Select) ================= -->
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

            <!-- ================= СТАТУС ================= -->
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
            <button type="button" @click="submitData(activeId === null)" :disabled="isLoading" class="bg-[#1A3458] text-white px-6 py-2.5 rounded-md shadow-sm hover:bg-[#2a4165] transition font-medium flex items-center justify-center gap-2.5 disabled:opacity-70 cursor-pointer flex-1 md:flex-none">
              <span>{{ activeId ? 'Сохранить изменения' : 'Создать скидку' }}</span>
              <svg v-if="isLoading" class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            </button>

            <!-- DELETE BUTTON VA INCLUDE Qilingan DELETE MODAL -->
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
      </Teleport>
    </ClientOnly>

  </div>
</template>

<script setup>
definePageMeta({ middleware: 'auth' })
import { ref, reactive, computed, nextTick } from 'vue'
import DeleteModal from '~/components/DeleteModal.vue'

const { baseUrl } = useAuth()
const { showToast } = useToast()
const csrfToken = useCookie('XSRF-TOKEN').value

const page = 'discounts'

const teleportTarget = ref(null)

const { data: discountsResponse, pending, refresh } = await useFetch(`${baseUrl}/api/settings/list/${page}/1?sort_column=id&sort_type=desc`, {
  server: false,
  lazy: true,
  credentials: 'include',
  headers: { 'Accept': 'application/json' }
})

const isCreating = ref(false)
const activeId = ref(null)
const isLoading = ref(false)
const isStatusOpen = ref(false)
const isValueTypeOpen = ref(false)

// Delete Modal states
const isDeleting = ref(false)

const isCreateMode = computed(() => activeId.value === null)

const nameUzInput = ref(null)
const nameRuInput = ref(null)
const valueInput = ref(null)
const typeValueInput = ref(null)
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

const resetForm = () => {
  form.id = null
  form.name_uz = ''
  form.name_ru = ''
  form.value = ''
  form.value_type = 'percent'
  form.sort = 100
  form.status = 1
}

const closeForm = () => {
  teleportTarget.value = null
  isCreating.value = false
  activeId.value = null
  isDeleting.value = false
}

const openCreateForm = async () => {
  teleportTarget.value = null
  activeId.value = null
  isCreating.value = true
  resetForm()
  Object.keys(isEditing).forEach(key => isEditing[key] = true)

  await nextTick()
  teleportTarget.value = '#create-form-target'
}

const toggleAccordion = async (item) => {
  teleportTarget.value = null
  isCreating.value = false
  isDeleting.value = false

  if (activeId.value === item.id) {
    activeId.value = null
  } else {
    activeId.value = item.id
    form.id = item.id
    form.name_uz = item.name_uz || ''
    form.name_ru = item.name_ru || ''
    form.value = item.value || ''
    form.value_type = item.value_type || 'percent'
    form.sort = item.sort || 100
    form.status = item.status !== undefined ? item.status : 1
    Object.keys(isEditing).forEach(key => isEditing[key] = false)

    await nextTick()
    teleportTarget.value = `#edit-form-target-${item.id}`
  }
}

const toggleEdit = async (field, inputRef) => {
  isEditing[field] = !isEditing[field]
  if (isEditing[field] && inputRef) {
    await nextTick()
    if(Array.isArray(inputRef)) {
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

const submitData = async (isCreateSubmit) => {
  isLoading.value = true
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

    closeForm()
    await refresh()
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
    closeForm()
    await refresh()
  } catch (error) {
    showToast(error.data?.message || "Xatolik yuz berdi", 4000, 'orange')
  } finally {
    isLoading.value = false
  }
}
</script>