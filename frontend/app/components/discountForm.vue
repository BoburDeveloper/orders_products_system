<template>
  <div class="flex-1 w-full">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-lg font-bold text-gray-800">
        {{ form.id ? '#Скидка (ID: ' + form.id + ')' : '#Новая скидка' }}
      </h2>
    </div>

    <div class="space-y-5 md:space-y-4 w-full">
      <!-- 1-qator: Nomi UZ, Nomi RU -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-4">
        <div>
          <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Название (UZ)</label>
          <div class="relative w-full">
            <input type="text" v-model="form.name_uz" :readonly="!isEditing.name_uz" ref="nameUzInput"
                   :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', (isEditing.name_uz && !props.isCreate) ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : (props.isCreate ? 'border-gray-300 bg-white text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default')]" />
            <button type="button" @click="toggleEdit('name_uz', nameUzInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
              {{ isEditing.name_uz ? 'Сохранить' : 'Изменить' }}
            </button>
          </div>
        </div>

        <div>
          <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Название (RU)</label>
          <div class="relative w-full">
            <input type="text" v-model="form.name_ru" :readonly="!isEditing.name_ru" ref="nameRuInput"
                   :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', (isEditing.name_ru && !props.isCreate) ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : (props.isCreate ? 'border-gray-300 bg-white text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default')]" />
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
                   :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', (isEditing.value && !props.isCreate) ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : (props.isCreate ? 'border-gray-300 bg-white text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default')]" />
            <button type="button" @click="toggleEdit('value', valueInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
              {{ isEditing.value ? 'Сохранить' : 'Изменить' }}
            </button>
          </div>
        </div>

        <!-- ================= ТИП ЗНАЧЕНИЯ (Select) ================= -->
        <div>
          <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Тип значения</label>
          <div class="relative w-full">
            <select v-model="form.value_type" :disabled="!isEditing.value_type && !props.isCreate" ref="typeValueInput"
                    :class="['w-full px-4 py-2.5 border rounded-md transition-colors focus:outline-none text-sm appearance-none cursor-pointer pr-24', (isEditing.value_type && !props.isCreate) ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : (props.isCreate ? 'border-gray-300 bg-white text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default')]">
              <option value="percent">-Процент%</option>
              <option value="sum">-UZSUM</option>
            </select>
            <!-- Custom select o'qi (Изменить yozuviga xalaqit bermasligi uchun right-20 da turadi) -->
            <svg class="w-4 h-4 absolute right-20 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
            <button v-if="!props.isCreate" type="button" @click="toggleEdit('value_type', typeValueInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition bg-white pl-1">
              {{ isEditing.value_type ? 'Сохранить' : 'Изменить' }}
            </button>
          </div>
        </div>

        <div>
          <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Сортировка (Sort)</label>
          <div class="relative w-full">
            <input type="text" v-model="form.sort" @input="form.sort = $event.target.value.replace(/\D/g, '')" :readonly="!isEditing.sort" ref="sortInput"
                   :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', (isEditing.sort && !props.isCreate) ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : (props.isCreate ? 'border-gray-300 bg-white text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default')]" />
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

      <!-- Footer Buttons -->
      <div class="pt-4 flex flex-col md:flex-row gap-3">
        <button type="button" @click="submitData" :disabled="isLoading" class="bg-[#1A3458] text-white px-6 py-2.5 rounded-md shadow-sm hover:bg-[#2a4165] transition font-medium flex items-center justify-center gap-2.5 disabled:opacity-70 cursor-pointer flex-1 md:flex-none">
          <span>{{ props.isCreate ? 'Создать скидку' : 'Сохранить изменения' }}</span>
          <svg v-if="isLoading" class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </button>

        <template v-if="!props.isCreate">
          <button type="button" @click="handleAction('deactivate')" :disabled="isLoading" class="bg-orange-100 text-orange-600 px-6 py-2.5 rounded-md shadow-sm hover:bg-orange-200 transition font-medium flex items-center justify-center disabled:opacity-70 flex-1 md:flex-none">
            Деактивировать
          </button>
          <button type="button" @click="handleAction('delete')" :disabled="isLoading" class="bg-red-100 text-red-600 px-6 py-2.5 rounded-md shadow-sm hover:bg-red-200 transition font-medium flex items-center justify-center disabled:opacity-70 flex-1 md:flex-none">
            Удалить полностью
          </button>
        </template>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, reactive, nextTick, onMounted } from 'vue'

const props = defineProps({
  discountId: { type: Number, default: null },
  isCreate: { type: Boolean, default: false }
})
const emit = defineEmits(['created'])

const { baseUrl } = useAuth()
const { showToast } = useToast()
const { withLoading } = useLoading()

const isLoading = ref(false)
const csrfToken = useCookie('XSRF-TOKEN').value

const isEditing = reactive({
  name_uz: props.isCreate,
  name_ru: props.isCreate,
  value: props.isCreate,
  value_type: props.isCreate,
  sort: props.isCreate
})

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
  value_type: 'percent', // Default holatda -protsent turadi
  sort: 100,
  status: 1
})

const isStatusOpen = ref(false)
const setStatus = (val) => {
  form.status = val
  isStatusOpen.value = false
}

const toggleEdit = async (field, inputRef) => {
  isEditing[field] = !isEditing[field]
  if (isEditing[field] && inputRef) {
    await nextTick()
    inputRef.focus()
  }
}

const loadData = async () => {
  if (props.isCreate) return

  await withLoading(async () => {
    try {
      const res = await $fetch(`${baseUrl}/api/settings/list/discounts/1?condition[id]=${props.discountId}`, { credentials: 'include' })
      const data = res.data?.[0]

      if (data) {
        form.id = data.id
        form.name_uz = data.name_uz || ''
        form.name_ru = data.name_ru || ''
        form.value = data.value || ''
        form.value_type = data.value_type || 'percent'
        form.sort = data.sort || 100
        form.status = data.status !== undefined ? data.status : 1
      }
    } catch (error) {
      console.error("Yuklashda xato:", error)
    }
  })
}

onMounted(() => loadData())

// CREATE va UPDATE logikasi
const submitData = async () => {
  isLoading.value = true
  const formData = new FormData()

  if (!props.isCreate) formData.append('_method', 'PATCH')

  Object.keys(form).forEach(key => {
    if (form[key] !== null && form[key] !== '') {
      formData.append(key, form[key])
    }
  })

  try {
    const targetUrl = props.isCreate
        ? `${baseUrl}/api/settings/create/discounts`
        : `${baseUrl}/api/settings/update/discounts/${form.id}`

    const response = await $fetch(targetUrl, {
      method: 'POST',
      body: formData,
      credentials: 'include',
      headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
    })

    showToast(response?.message || "Muvaffaqiyatli saqlandi!", 3000, 'green')

    if (props.isCreate) {
      emit('created')
    } else {
      Object.keys(isEditing).forEach(key => isEditing[key] = false)
    }
  } catch (error) {
    showToast("Saqlashda xatolik yuz berdi", 4000, 'orange')
  } finally {
    isLoading.value = false
  }
}

// DELETE va DEACTIVATE logikasi
const handleAction = async (type) => {
  const isDelete = type === 'delete'
  if (!confirm(isDelete ? 'Haqiqatan ham butunlay o\'chirmoqchimisiz?' : 'Haqiqatan ham deaktiv qilmoqchimisiz?')) return

  isLoading.value = true
  try {
    const url = isDelete
        ? `${baseUrl}/api/settings/delete/discounts/${form.id}`
        : `${baseUrl}/api/settings/deactivate/discounts/${form.id}`

    const response = await $fetch(url, {
      method: isDelete ? 'DELETE' : 'PATCH',
      credentials: 'include',
      headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
    })

    showToast(response?.message || (isDelete ? "O'chirildi!" : "Deaktiv qilindi!"), 3000, 'green')
    emit('created') // Accordionni yopib, ro'yxatni yangilash uchun event
  } catch (error) {
    showToast("Xatolik yuz berdi", 3000, 'orange')
  } finally {
    isLoading.value = false
  }
}
</script>