<template>
  <div class="flex-1 w-full max-w-5xl flex flex-col gap-8">

<!--    <ClientOnly>-->
<!--      <Teleport to="#header-actions">-->
<!--        <button @click="openCreateForm" class="bg-[#1A3458] text-white px-4 py-1.5 rounded-md text-sm flex items-center gap-2 hover:bg-[#2a4165] transition shadow-sm">-->
<!--          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>-->
<!--          Добавить блок-->
<!--        </button>-->
<!--      </Teleport>-->
<!--    </ClientOnly>-->

    <div>
      <h2 class="text-lg font-bold text-gray-900 mb-3">#Блоки</h2>

      <div v-if="pending" class="text-gray-500 text-sm">Загрузка списка...</div>

      <!-- BU YERDAN overflow-hidden OLIB TASHLANDI dropdown to'liq chiqishi uchun -->
      <div v-else class="border border-gray-200 rounded-lg bg-white shadow-sm">

        <!-- ================== YANGI QO'SHISH FORMASI (CREATE CONTAINERI) ================== -->
        <div v-if="isCreating" class="border-b border-gray-200 transition-colors">
          <div class="w-full flex items-center justify-between px-5 py-4 bg-[#F8FAFC] focus:outline-none rounded-t-lg">
            <span class="text-sm font-bold text-[#1A3458]">Создание нового блока</span>
            <button @click="closeForm" class="text-sm text-gray-400 hover:text-red-500 transition-colors">Отменить</button>
          </div>
          <!-- Yagona forma shu yerga teleport bo'ladi -->
          <div class="px-5 py-6 bg-white border-t border-gray-200" id="create-form-target"></div>
        </div>

        <!-- ================== MAVJUD RO'YXAT (ACCORDION) ================== -->
        <div v-for="item in blocksResponse?.data || []" :key="item.id" class="border-b border-gray-200 last:border-b-0 transition-colors">
          <button
              @click="toggleAccordion(item)"
              class="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors focus:outline-none text-left"
          >
            <div class="flex items-center gap-4">
              <span class="text-sm text-gray-800 font-medium">{{ item.name_uz || item.name_ru || 'Блок #' + item.id }}</span>
              <span class="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">{{ getTypeLabel(item.type) }}</span>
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
          <div v-if="activeId === item.id" class="px-5 py-6 bg-gray-50 border-t border-gray-200 relative">
            <div class="w-full flex items-center justify-between pb-4 border-b border-gray-200 mb-6">
              <span class="text-sm font-bold text-[#1A3458]">Редактирование блока #{{ item.id }}</span>
            </div>

            <!-- Loading holati view apiga mos ravishda -->
            <div v-if="isViewLoading" class="w-full flex justify-center py-4">
              <svg class="animate-spin h-6 w-6 text-[#1A3458]" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            </div>

            <!-- Yagona forma shu yerga teleport bo'ladi -->
            <div v-else :id="'edit-form-target-' + item.id"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- ================== HTML: YAGONA FORMA (TEMPLATE ICHIDA) ================== -->
    <ClientOnly>
      <Teleport :to="teleportTarget" v-if="teleportTarget">
        <div class="space-y-5 md:space-y-4 w-full">

          <!-- TEXT INPUTS -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-4">
            <div>
              <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Главный текст (UZ)</label>
              <div class="relative w-full">
                <input type="text" v-model="form.name_uz" :readonly="!isEditing.name_uz" ref="nameUzInput"
                       :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', isEditing.name_uz ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default']" />
                <button type="button" @click="toggleEdit('name_uz', nameUzInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
                  {{ isEditing.name_uz ? 'Сохранить' : 'Изменить' }}
                </button>
              </div>
            </div>
            <div>
              <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Главный текст (RU)</label>
              <div class="relative w-full">
                <input type="text" v-model="form.name_ru" :readonly="!isEditing.name_ru" ref="nameRuInput"
                       :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', isEditing.name_ru ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default']" />
                <button type="button" @click="toggleEdit('name_ru', nameRuInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
                  {{ isEditing.name_ru ? 'Сохранить' : 'Изменить' }}
                </button>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-4">
            <div>
              <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Подтекст (UZ)</label>
              <div class="relative w-full">
                <input type="text" v-model="form.additional_title_uz" :readonly="!isEditing.additional_title_uz" ref="addTitleUzInput"
                       :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', isEditing.additional_title_uz ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default']" />
                <button type="button" @click="toggleEdit('additional_title_uz', addTitleUzInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
                  {{ isEditing.additional_title_uz ? 'Сохранить' : 'Изменить' }}
                </button>
              </div>
            </div>
            <div>
              <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Подтекст (RU)</label>
              <div class="relative w-full">
                <input type="text" v-model="form.additional_title_ru" :readonly="!isEditing.additional_title_ru" ref="addTitleRuInput"
                       :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', isEditing.additional_title_ru ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default']" />
                <button type="button" @click="toggleEdit('additional_title_ru', addTitleRuInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
                  {{ isEditing.additional_title_ru ? 'Сохранить' : 'Изменить' }}
                </button>
              </div>
            </div>
          </div>

          <!-- IMAGES SECTION -->
          <div class="flex flex-col md:flex-row gap-6 w-full items-stretch pt-2">
            <!-- Desktop Image -->
            <div class="flex flex-col flex-1">
              <label class="block text-xs font-medium text-gray-700 mb-1.5 ml-1">Desktop version</label>
              <div
                  class="relative group w-full h-[250px] bg-[#F2F4F7] border border-gray-200 rounded-xl p-1.5 cursor-pointer overflow-hidden shadow-sm"
                  @click="$refs.fileInputDesktop.click()"
              >
                <input type="file" ref="fileInputDesktop" accept="image/*" class="hidden" @change="(e) => handleFileChange(e, 'desktop')">

                <div v-if="!imagePreviewDesktop" class="w-full h-full border-2 border-dashed border-gray-300 rounded-lg bg-white flex flex-col items-center justify-center relative">
                  <div class="absolute top-2 left-2 bg-[#9CA3AF] text-white w-[22px] h-[22px] rounded-full flex items-center justify-center text-[11px] font-bold">1</div>
                  <span class="text-gray-800 font-medium text-lg">1460-548 px</span>
                </div>

                <img v-else :src="imagePreviewDesktop" class="w-full h-full object-contain rounded-lg bg-white" alt="Desktop Preview" />

                <div class="absolute inset-0 m-1.5 bg-[#597696] flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 rounded-lg">
                  <div class="bg-[#0B1C2E] p-2.5 rounded-2xl mb-2 shadow-sm">
                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  </div>
                  <span class="text-[11px] font-medium text-center leading-tight tracking-wide">Загрузите ваш<br>файл здесь</span>
                </div>
              </div>
            </div>

            <!-- Mobile Image -->
            <div class="flex flex-col shrink-0" style="width: 280px;">
              <label class="block text-xs font-medium text-gray-700 mb-1.5 ml-1">Mobile version</label>
              <div
                  class="relative group w-full h-[250px] bg-[#F2F4F7] border border-gray-200 rounded-xl p-1.5 cursor-pointer overflow-hidden shadow-sm"
                  @click="$refs.fileInputMobile.click()"
              >
                <input type="file" ref="fileInputMobile" accept="image/*" class="hidden" @change="(e) => handleFileChange(e, 'mobile')">

                <div v-if="!imagePreviewMobile" class="w-full h-full border-2 border-dashed border-gray-300 rounded-lg bg-white flex flex-col items-center justify-center relative">
                  <div class="absolute top-2 left-2 bg-[#9CA3AF] text-white w-[22px] h-[22px] rounded-full flex items-center justify-center text-[11px] font-bold">2</div>
                  <span class="text-gray-800 font-medium text-lg">320-296 px</span>
                </div>

                <img v-else :src="imagePreviewMobile" class="w-full h-full object-contain rounded-lg bg-white" alt="Mobile Preview" />

                <div class="absolute inset-0 m-1.5 bg-[#597696] flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 rounded-lg">
                  <div class="bg-[#0B1C2E] p-2.5 rounded-2xl mb-2 shadow-sm">
                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  </div>
                  <span class="text-[11px] font-medium text-center leading-tight tracking-wide">Загрузите ваш<br>файл здесь</span>
                </div>
              </div>
            </div>
          </div>

          <!-- TYPE, SORT, STATUS -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-4 pt-2">

            <!-- Type Dropdown (Z-INDEX 70 qo'shildi) -->
            <div :class="['relative', isTypeOpen ? 'z-[70]' : '']">
              <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Тип блока (Type)</label>
              <div @click="isTypeOpen = !isTypeOpen" class="w-full px-4 py-2.5 bg-[#1A3458] text-white rounded-lg text-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-10">
                <span class="font-medium tracking-wide truncate pr-2">{{ getTypeLabel(form.type) }}</span>
                <svg :class="['w-4 h-4 transition-transform duration-200 shrink-0', isTypeOpen ? 'rotate-180' : '']" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
              </div>

              <div v-if="isTypeOpen" class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-50 max-h-60 overflow-y-auto">
                <div v-for="t in typeOptions" :key="t.value" @click="setType(t.value)" class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors" :class="form.type === t.value ? 'bg-gray-50 font-medium' : ''">
                  {{ t.label }}
                </div>
              </div>

              <div v-if="isTypeOpen" @click="isTypeOpen = false" class="fixed inset-0 z-40"></div>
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
              <div @click="isStatusOpen = !isStatusOpen" class="w-full px-4 py-2.5 bg-[#1A3458] text-white rounded-lg text-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-10">
                <span class="font-medium tracking-wide truncate pr-2">{{ form.status === 1 ? 'Активен' : 'Неактивен' }}</span>
                <svg :class="['w-4 h-4 transition-transform duration-200 shrink-0', isStatusOpen ? 'rotate-180' : '']" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
              </div>
              <div v-if="isStatusOpen" class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60]">
                <div @click="setStatus(1)" class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors" :class="form.status === 1 ? 'bg-gray-50 font-medium' : ''">Активен</div>
                <div @click="setStatus(0)" class="px-5 py-2.5 text-sm text-[#E02424] hover:bg-gray-50 cursor-pointer transition-colors" :class="form.status === 0 ? 'bg-gray-50 font-medium' : ''">Неактивен</div>
              </div>
              <div v-if="isStatusOpen" @click="isStatusOpen = false" class="fixed inset-0 z-0"></div>
            </div>
          </div>

          <div class="pt-4 flex flex-col md:flex-row gap-3">
            <button type="button" @click="submitData(activeId === null)" :disabled="isLoading" class="bg-[#1A3458] text-white px-6 py-2.5 rounded-md shadow-sm hover:bg-[#2a4165] transition font-medium flex items-center justify-center gap-2.5 disabled:opacity-70 cursor-pointer flex-1 md:flex-none">
              <span>{{ activeId ? 'Сохранить изменения' : 'Создать блок' }}</span>
              <svg v-if="isLoading" class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            </button>
            <button v-if="activeId" type="button" @click="handleAction('deactivate')" :disabled="isLoading" class="bg-orange-100 text-orange-600 px-6 py-2.5 rounded-md shadow-sm hover:bg-orange-200 transition font-medium flex items-center justify-center disabled:opacity-70 flex-1 md:flex-none">
              Деактивировать
            </button>
            <button v-if="activeId" type="button" @click="handleAction('delete')" :disabled="isLoading" class="bg-red-100 text-red-600 px-6 py-2.5 rounded-md shadow-sm hover:bg-red-200 transition font-medium flex items-center justify-center disabled:opacity-70 flex-1 md:flex-none">
              Удалить полностью
            </button>
          </div>
        </div>
      </Teleport>
    </ClientOnly>

  </div>
</template>

<script setup>
definePageMeta({ middleware: 'auth' })
import { ref, reactive, nextTick } from 'vue'

const { baseUrl } = useAuth()
const { showToast } = useToast()

const route = useRoute()
const currentId = route.params.id

const csrfToken = useCookie('XSRF-TOKEN').value

const teleportTarget = ref(null)

// 1. Asosiy ro'yxatni yuklash
const { data: blocksResponse, pending, refresh } = await useFetch(`${baseUrl}/api/settings/list/blocks/1?sort_column=id&sort_type=desc&condition[id]=${currentId}`, {
  server: false,
  lazy: true,
  credentials: 'include',
  headers: { 'Accept': 'application/json' }
})

const isCreating = ref(false)
const activeId = ref(null)
const isLoading = ref(false)
const isViewLoading = ref(false)

const isStatusOpen = ref(false)
const isTypeOpen = ref(false)

// 1. Sahifa birinchi marta (yoki F5 bilan) yuklanganda URL dagi ID ni o'qib, akkordeonni ochamiz
// 1. Sahifa yuklanganda to'g'ridan-to'g'ri toggleAccordion'ni o'zini chaqiramiz
onMounted(() => {
  if (currentId) {
    // tugma bosilgandek qilib soxta item yuboramiz
    toggleAccordion({ id: Number(currentId) })
  }
})

// 2. URL o'zgarganda ham xuddi shunday
watch(() => route.params.id, (newId) => {
  if (newId) {
    if (activeId.value !== Number(newId)) {
      toggleAccordion({ id: Number(newId) })
    }
  } else {
    // URL dan ID olib tashlansa, yopamiz
    closeForm()
  }
})

const typeOptions = [
  { value: 'banner_1', label: 'Баннер 1' },
  { value: 'banner_2', label: 'Баннер 2' },
  { value: 'application_form', label: 'Форма заявки' }
]

const getTypeLabel = (val) => {
  const f = typeOptions.find(t => t.value === val)
  return f ? f.label : 'Выберите тип'
}

const nameUzInput = ref(null)
const nameRuInput = ref(null)
const addTitleUzInput = ref(null)
const addTitleRuInput = ref(null)
const sortInput = ref(null)

const fileInputDesktop = ref(null)
const fileInputMobile = ref(null)
const imagePreviewDesktop = ref(null)
const imagePreviewMobile = ref(null)
const selectedFileDesktop = ref(null)
const selectedFileMobile = ref(null)

const form = reactive({
  id: null,
  name_uz: '',
  name_ru: '',
  additional_title_uz: '',
  additional_title_ru: '',
  type: 'banner_1',
  sort: 100,
  status: 1
})

const isEditing = reactive({
  name_uz: false,
  name_ru: false,
  additional_title_uz: false,
  additional_title_ru: false,
  sort: false
})

const resetForm = () => {
  form.id = null
  form.name_uz = ''
  form.name_ru = ''
  form.additional_title_uz = ''
  form.additional_title_ru = ''
  form.type = 'banner_1'
  form.sort = 100
  form.status = 1
  imagePreviewDesktop.value = null
  imagePreviewMobile.value = null
  selectedFileDesktop.value = null
  selectedFileMobile.value = null
}

const closeForm = () => {
  teleportTarget.value = null
  isCreating.value = false
  activeId.value = null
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

// 2. Qator bosilganda batafsil ma'lumotni rasmlari bilan tortib kelish
const toggleAccordion = async (item) => {
  teleportTarget.value = null
  isCreating.value = false

  if (activeId.value === item.id) {
    activeId.value = null
  } else {
    activeId.value = item.id
    isViewLoading.value = true
    resetForm()

    try {
      // Single view api request
      const response = await $fetch(`${baseUrl}/api/settings/view/blocks/${item.id}`, {
        method: 'GET',
        credentials: 'include',
        headers: { 'Accept': 'application/json' }
      })

      const data = response?.data || {}

      form.id = data.id
      form.name_uz = data.name_uz || ''
      form.name_ru = data.name_ru || ''
      form.additional_title_uz = data.additional_title_uz || ''
      form.additional_title_ru = data.additional_title_ru || ''
      form.type = data.type || 'banner_1'
      form.sort = data.sort || 100
      form.status = data.status !== undefined ? data.status : 1

      // Fayllarni izlash va o'rnatish - ENDI "data.file" bo'yicha
      const desktopFile = data.file?.find(f => f.type === 'desktop_image')
      const mobileFile = data.file?.find(f => f.type === 'mobile_image')

      if (desktopFile?.link) {
        imagePreviewDesktop.value = `${baseUrl}/storage/images/lg/${desktopFile.link}`
      }

      if (mobileFile?.link) {
        imagePreviewMobile.value = `${baseUrl}/storage/images/lg/${mobileFile.link}`
      }

    } catch (error) {
      showToast("Ma'lumotlarni yuklashda xatolik yuz berdi", 4000, 'orange')
    } finally {
      isViewLoading.value = false
      Object.keys(isEditing).forEach(key => isEditing[key] = false)

      // MUHIM O'ZGARISH: HTML da ro'yxat to'liq chizilib,
      // div paydo bo'lgunicha kutib turib keyin teleport qilamiz
      const tryTeleport = () => {
        if (document.getElementById(`edit-form-target-${item.id}`)) {
          teleportTarget.value = `#edit-form-target-${item.id}`
        } else {
          setTimeout(tryTeleport, 50) // Topolmasa, 50 millisekunddan keyin yana urinib ko'radi
        }
      }

      tryTeleport()
    }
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

const setType = (val) => {
  form.type = val
  isTypeOpen.value = false
}

const handleFileChange = (e, target) => {
  const file = e.target.files[0]
  if (file) {
    if (target === 'desktop') {
      selectedFileDesktop.value = file
      imagePreviewDesktop.value = URL.createObjectURL(file)
    } else {
      selectedFileMobile.value = file
      imagePreviewMobile.value = URL.createObjectURL(file)
    }
  }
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

  if (selectedFileDesktop.value) formData.append('desktop_image', selectedFileDesktop.value)
  if (selectedFileMobile.value) formData.append('mobile_image', selectedFileMobile.value)

  try {
    const targetUrl = isCreateSubmit
        ? `${baseUrl}/api/settings/create/blocks`
        : `${baseUrl}/api/settings/update/blocks/${form.id}`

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

const handleAction = async (type) => {
  const isDelete = type === 'delete'
  if (!confirm(isDelete ? 'Haqiqatan ham butunlay o\'chirmoqchimisiz?' : 'Haqiqatan ham deaktiv qilmoqchimisiz?')) return

  isLoading.value = true
  try {
    const url = isDelete
        ? `${baseUrl}/api/settings/delete/blocks/${form.id}`
        : `${baseUrl}/api/settings/deactivate/blocks/${form.id}`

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
    isLoading.value = false
  }
}
</script>