<template>
  <div class="space-y-5 md:space-y-4 w-full">
    <!-- 1-qator: Name va Phone -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-4">
      <div>
        <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Ism Familiya (Name) <span class="text-red-500">*</span></label>
        <div class="relative w-full">
          <input type="text" v-model="form.name" :readonly="!isEditing.name" ref="nameInput"
                 :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', isEditing.name ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default']" />
          <button type="button" @click="toggleEdit('name', nameInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
            {{ isEditing.name ? 'Сохранить' : 'Изменить' }}
          </button>
        </div>
      </div>

      <div>
        <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Номер телефона</label>
        <div class="relative w-full">
          <input type="text"
                 :value="form.phone"
                 @input="handlePhoneInput"
                 :readonly="!isEditing.phone"
                 ref="phoneInput"
                 :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', (isEditing.phone && !props.isCreate) ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : (props.isCreate ? 'border-gray-300 bg-white text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default')]" />
          <button type="button" @click="toggleEdit('phone', phoneInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
            {{ isEditing.phone ? 'Сохранить' : 'Изменить' }}
          </button>
        </div>
      </div>

    </div>

    <!-- 2-qator: Region va Address -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-4">
      <!-- Region Select (Ko'kish style) -->
      <div :class="['relative', isRegionOpen ? 'z-50' : 'z-20']">
        <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Hudud / Регион</label>
        <div
            @click="isRegionOpen = !isRegionOpen"
            class="w-full px-4 py-2.5 bg-[#1A3458] text-white rounded-lg text-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-10"
        >
          <span class="font-medium tracking-wide truncate pr-2">
            {{
              regionsResponse?.data?.find(r => r.id === form.region_id)?.name_uz ||
              regionsResponse?.data?.find(r => r.id === form.region_id)?.name_ru ||
              regionsResponse?.data?.find(r => r.id === form.region_id)?.name ||
              'Tanlang...'
            }}
          </span>
          <svg :class="['w-4 h-4 transition-transform duration-200 shrink-0', isRegionOpen ? 'rotate-180' : '']" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path>
          </svg>
        </div>
        <div v-if="isRegionOpen" class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60] max-h-60 overflow-y-auto">
          <div
              v-for="reg in regionsResponse?.data || []"
              :key="reg.id"
              @click="setRegion(reg.id)"
              class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"
              :class="form.region_id === reg.id ? 'bg-gray-50 font-medium' : ''"
          >
            {{ reg.name_uz || reg.name_ru || reg.name || ('ID: ' + reg.id) }}
          </div>
        </div>
        <div v-if="isRegionOpen" @click="isRegionOpen = false" class="fixed inset-0 z-0"></div>
      </div>

      <div>
        <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Shahar / Manzil (Address)</label>
        <div class="relative w-full">
          <input type="text" v-model="form.address" :readonly="!isEditing.address" ref="addressInput"
                 :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', isEditing.address ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default']" />
          <button type="button" @click="toggleEdit('address', addressInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
            {{ isEditing.address ? 'Сохранить' : 'Изменить' }}
          </button>
        </div>
      </div>
    </div>

    <!-- 3-qator: Email, Sort va Status -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-4 pt-1">
      <div>
        <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Email (Ixtiyoriy)</label>
        <div class="relative w-full">
          <input type="email" v-model="form.email" :readonly="!isEditing.email" ref="emailInput"
                 :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', isEditing.email ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default']" />
          <button type="button" @click="toggleEdit('email', emailInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
            {{ isEditing.email ? 'Сохранить' : 'Изменить' }}
          </button>
        </div>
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

      <div :class="['relative', isStatusOpen ? 'z-50' : 'z-10']">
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
      <button type="button" @click="submitData" :disabled="isLoading || !form.name || !form.phone" class="bg-[#1A3458] text-white px-6 py-2.5 rounded-md shadow-sm hover:bg-[#2a4165] transition font-medium flex items-center justify-center gap-2.5 disabled:opacity-70 cursor-pointer flex-1 md:flex-none">
        <span>{{ activeId ? 'Сохранить изменения' : 'Добавить клиента' }}</span>
        <svg v-if="isLoading" class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, watch, nextTick } from 'vue'

const props = defineProps({
  activeId: { type: Number, default: null },
  initialData: { type: Object, default: () => ({}) },
  initialQuery: { type: String, default: '' }
})

const emit = defineEmits(['saved', 'deleted'])

const { baseUrl } = useAuth()
const { showToast } = useToast()
const csrfToken = useCookie('XSRF-TOKEN').value
const page = 'customers'

const isLoading = ref(false)
const isStatusOpen = ref(false)
const isRegionOpen = ref(false)

// Hududlar ro'yxatini olish
const { data: regionsResponse } = await useFetch(`${baseUrl}/api/settings/list/regions/1?sort_column=id&sort_type=asc`, {
  server: false,
  credentials: 'include',
  headers: { 'Accept': 'application/json' }
})

const nameInput = ref(null)
const phoneInput = ref(null)
const addressInput = ref(null)
const emailInput = ref(null)
const sortInput = ref(null)

const form = reactive({
  id: null,
  name: '',
  phone: '+998',
  email: '',
  username: '',
  password: '',
  address: '',
  region_id: 1,
  district_id: 1,
  platform_id: 1,
  sort: 100,
  status: 1
})

const isEditing = reactive({
  name: false,
  phone: false,
  address: false,
  email: false,
  sort: false
})

const initForm = () => {
  if (props.activeId && props.initialData) {
    form.id = props.initialData.id
    form.name = props.initialData.name || ''
    form.phone = props.initialData.phone || ''
    form.email = props.initialData.email || ''
    form.username = props.initialData.username || ''
    form.address = props.initialData.address || ''
    form.region_id = props.initialData.region_id !== undefined ? Number(props.initialData.region_id) : 1
    form.district_id = props.initialData.district_id || 1
    form.platform_id = props.initialData.platform_id || 1
    form.sort = props.initialData.sort || 100
    form.status = props.initialData.status !== undefined ? props.initialData.status : 1
    Object.keys(isEditing).forEach(k => isEditing[k] = false)
  } else {
    form.id = null
    const q = (props.initialQuery || '').trim()
    const isPhoneQuery = /^[+\d\s()-]+$/.test(q) && q.replace(/\D/g, '').length >= 3

    form.name = isPhoneQuery ? '' : q
    form.phone = isPhoneQuery ? q : '+998'
    form.email = ''
    form.username = ''
    form.password = '$2y$12$5BA4vyJNAN./3nU5k6xUp.6i.8C5Kw9M4TZzFpiJa.0HFKtKRA2Hi'
    form.address = ''
    form.region_id = 1
    form.district_id = 1
    form.platform_id = 1
    form.sort = 100
    form.status = 1
    Object.keys(isEditing).forEach(k => isEditing[k] = true)
  }
}

watch(() => [props.activeId, props.initialData, props.initialQuery], initForm, { immediate: true, deep: true })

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

const setRegion = (val) => {
  form.region_id = val
  isRegionOpen.value = false
}

const setStatus = (val) => {
  form.status = val
  isStatusOpen.value = false
}

const submitData = async () => {
  isLoading.value = true
  const isCreateSubmit = props.activeId === null
  const formData = new FormData()

  if (!isCreateSubmit) formData.append('_method', 'PATCH')

  if(!form.username && form.email) {
    form.username = form.email
  }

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

    showToast(response?.message || "Mijoz muvaffaqiyatli saqlandi!", 4000, 'green')
    emit('saved', response?.data || response, { ...form })
  } catch (error) {
    const status = error.response?.status || error.statusCode
    if (status === 422 && error.data?.errors) {
      const firstKey = Object.keys(error.data.errors)[0]
      showToast(`Xatolik: ${error.data.errors[firstKey][0]}`, 4000, 'orange')
    } else {
      showToast(error.data?.message || "Saqlashda xatolik yuz berdi", 4000, 'orange')
    }
  } finally {
    isLoading.value = false
  }
}

const handlePhoneItemInput = (event) => {
  // logic...
}

const handlePhoneInput = (event) => {
  let val = event.target.value;

  if (val === '+') {
    form.phone = '+998';
    event.target.value = '+998';
    return;
  }

  if (val === '+99' || val === '+9') {
    form.phone = '';
    event.target.value = '';
    return;
  }

  let digits = val.replace(/\D/g, '');

  if (!digits) {
    form.phone = '';
    event.target.value = '';
    return;
  }

  if (digits.startsWith('998')) {
    digits = digits.substring(3);
  }

  digits = digits.substring(0, 9);

  let finalVal = '+998' + digits;

  form.phone = finalVal;
  event.target.value = finalVal;
}

</script>