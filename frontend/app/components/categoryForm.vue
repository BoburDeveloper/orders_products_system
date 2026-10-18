<template>
  <!-- Asosiy quti: O'chirishda boshqa barcha kategoriyalarni (Divanlarni ham) bosib o'tish uchun z-[9999] -->
  <div :class="['transition-all duration-300 relative w-full', isDeleting ? 'z-[9999]' : '']">

    <!-- 1. QORAMTIR FON (KENGAYTIRILGAN VA 100% YOPUVCHI) -->
    <div
        v-if="isDeleting"
        @click="cancelDelete"
        class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300vw] h-[300vh] bg-[#222222]/80 z-30 transition-opacity cursor-pointer"
    ></div>

    <!-- 2. OQ FON (UMUMAN SIQMAYDI) -->
    <div
        v-if="isDeleting"
        class="absolute -inset-5 bg-white rounded-2xl shadow-2xl z-40 pointer-events-none"
    ></div>

    <!-- 3. FORMA -->
    <form @submit.prevent="submitData" class="flex flex-col gap-5 relative z-50 w-full">

      <!-- ================= TEPADAGI QISM: RASM VA 4 TA INPUT ================= -->
      <div class="flex flex-wrap lg:flex-nowrap gap-6 w-full items-start">

        <!-- CHAP USTUN: Rasm yuklash (Qat'iy 350x246) -->
        <div class="flex flex-col shrink-0 relative" style="width: 350px;">
          <label class="block text-xs font-medium text-gray-700 mb-1.5 ml-1">Изображение категории</label>

          <div
              class="relative group w-[350px] h-[246px] bg-[#F2F4F7] border border-gray-200 rounded-xl p-1.5 cursor-pointer overflow-hidden shadow-sm shrink-0"
              @click="$refs.fileInput.click()"
          >
            <!-- Yashirin file input -->
            <input type="file" ref="fileInput" accept="image/*" class="hidden" @change="handleFileChange">

            <!-- 1. BO'SH HOLAT VA UNING KO'K HOVERI (Faqat rasm yo'q bo'lsa ko'rinadi) -->
            <div v-if="!imagePreview" class="w-full h-full relative">
              <div class="w-full h-full border-2 border-dashed border-gray-300 rounded-lg bg-white flex flex-col items-center justify-center relative">
                <div class="absolute top-3 left-3 bg-[#9CA3AF] text-white w-[26px] h-[26px] rounded-full flex items-center justify-center text-[13px] font-bold">1</div>
                <span class="text-gray-800 font-medium text-base">350-246 px</span>
              </div>
              <!-- Ko'k fon hoveri faqat shu yerni ichiga kiritildi -->
              <div class="absolute inset-0 m-1.5 bg-[#597696] flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 rounded-lg">
                <div class="bg-[#0B1C2E] p-3 rounded-2xl mb-2.5 shadow-sm">
                  <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                </div>
                <span class="text-xs font-medium text-center leading-tight tracking-wide">Загрузите ваш<br>файл здесь</span>
              </div>
            </div>

            <!-- 2. YUKLANGAN RASM VA O'CHIRISH TUGMASI -->
            <div v-else class="w-full h-full relative rounded-lg overflow-hidden">
              <img :src="imagePreview" class="w-full h-full object-cover" alt="Preview" />
              <!--  Hover va Active holatidagi  qoramtir fon -->
              <div :class="['absolute inset-0 bg-black/40 transition-opacity duration-200 z-20', isFileDeleting ? 'opacity-100' : 'opacity-0 group-hover:opacity-100']">
                <button
                    type="button"
                    @click.stop.prevent="isFileDeleting = true"
                    class="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-1.5 rounded-md transition-colors shadow-sm"
                    title="Удалить изображение"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>
            </div>

          </div>

          <DeleteModal
              v-if="isFileDeleting"
              :showCheckbox="false"
              title="Вы действительно хотите удалить это изображение?"
              @cancel="isFileDeleting = false"
              @confirm="deleteFile"
              class="!top-10 !left-[105%] !right-auto z-[70]"
          />

        </div>

        <!-- O'NG USTUN: 4 ta Input (2x2 Grid) -->
        <div class="flex-1 w-full grid grid-cols-1 md:grid-cols-1 gap-5">
          <div>
            <label class="block text-xs font-medium text-gray-700 mb-1">Название (UZ) <span class="text-red-500">*</span></label>
            <input type="text" v-model="formData.name_uz" required class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#1A3458] bg-white">
          </div>

          <div>
            <label class="block text-xs font-medium text-gray-700 mb-1">Название (RU) <span class="text-red-500">*</span></label>
            <input type="text" v-model="formData.name_ru" required class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#1A3458] bg-white">
          </div>

          <div>
            <label class="block text-xs font-medium text-gray-700 mb-1">Доп. заголовок (UZ)</label>
            <input type="text" v-model="formData.additional_title_uz" class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#1A3458] bg-white">
          </div>

          <div>
            <label class="block text-xs font-medium text-gray-700 mb-1">Доп. заголовок (RU)</label>
            <input type="text" v-model="formData.additional_title_ru" class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#1A3458] bg-white">
          </div>
        </div>
      </div>
      <!-- ======================================================= -->

      <!-- QOLGAN PASTKI INPUTLAR -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mt-1">
        <div class="relative">
          <label class="block text-xs font-medium text-gray-700 mb-1">Родительская категория</label>
          <!-- Кнопка выбора в тёмно-синем стиле -->
          <div
              @click="isParentOpen = !isParentOpen"
              class="w-full px-4 py-2.5 bg-[#1A3458] text-white rounded-lg text-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-50"
          >
            <span class="font-medium tracking-wide truncate pr-2">
              {{
                formData.parent_id === null
                    ? 'Нет (Главная категория)'
                    : (parentCategories.find(p => p.id === formData.parent_id)?.name_uz ||
                        parentCategories.find(p => p.id === formData.parent_id)?.name_ru ||
                        'Нет (Главная категория)')
              }}
            </span>
            <svg
                :class="['w-4 h-4 transition-transform duration-200 shrink-0', isParentOpen ? 'rotate-180' : '']"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path>
            </svg>
          </div>

          <!-- Выпадающий список -->
          <div
              v-if="isParentOpen"
              class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60] max-h-[250px] overflow-y-auto"
          >
            <div
                @click="setParent(null)"
                class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"
                :class="formData.parent_id === null ? 'bg-gray-50 font-medium' : ''"
            >
              Нет (Главная категория)
            </div>
            <div
                v-for="parent in parentCategories"
                :key="parent.id"
                @click="setParent(parent.id)"
                class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"
                :class="formData.parent_id === parent.id ? 'bg-gray-50 font-medium' : ''"
            >
              {{ parent.name_uz || parent.name_ru }}
            </div>
          </div>
          <div v-if="isParentOpen" @click="isParentOpen = false" class="fixed inset-0 z-40"></div>
        </div>

        <div>
          <label class="block text-xs font-medium text-gray-700 mb-1">Сортировка</label>
          <input type="text" v-model="formData.sort" @input="formData.sort = $event.target.value.replace(/\D/g, '')" placeholder="0" class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#1A3458] bg-white">
        </div>

        <!-- Подкатегория -->
        <div>
          <label class="w-full h-full flex items-center justify-between gap-2 border border-gray-300 rounded-md px-4 py-2 bg-white cursor-pointer hover:border-gray-400 transition min-w-0 md:mt-[22px]">
            <input type="checkbox" v-model="formData.has_children" :true-value="1" :false-value="0" class="hidden">
            <span class="text-sm text-gray-800 truncate">Есть подкатегории (has_children)</span>

            <div
                :class="formData.has_children == 1 || formData.has_children === true ? 'bg-[#557298]' : 'bg-gray-200'"
                class="w-4 h-4 shrink-0 rounded-sm flex items-center justify-center transition-colors"
            >
              <svg v-if="formData.has_children == 1 || formData.has_children === true" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
          </label>
        </div>

        <!-- Статус -->
        <div class="relative">
          <label class="block text-xs font-medium text-gray-700 mb-1">Статус</label>
          <div
              @click="isStatusOpen = !isStatusOpen"
              class="w-full px-4 py-2.5 bg-[#1A3458] text-white rounded-lg text-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm"
          >
            <span class="font-medium tracking-wide">{{ formData.status === 1 ? 'Активен' : 'Неактивен' }}</span>
            <svg
                :class="['w-4 h-4 transition-transform duration-200', isStatusOpen ? 'rotate-180' : '']"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path>
            </svg>
          </div>
          <div
              v-if="isStatusOpen"
              class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-50"
          >
            <div @click="setStatus(1)" class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors">Активен</div>
            <div @click="setStatus(0)" class="px-5 py-2.5 text-sm text-[#E02424] hover:bg-gray-50 cursor-pointer transition-colors">Неактивен</div>
          </div>
          <div v-if="isStatusOpen" @click="isStatusOpen = false" class="fixed inset-0 z-40"></div>
        </div>
      </div>

      <!-- TUGMALAR -->
      <div class="flex justify-end gap-3 pt-4 transition-all duration-300" :style="isDeleting ? 'margin-bottom: 135px;' : ''">

        <div class="relative" v-if="!isCreate">
          <button type="button" @click="initiateDelete" class="px-5 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-md hover:bg-red-50 transition h-full">
            Удалить
          </button>

          <!-- UDALIT MODAL -->
         <DeleteModal
         v-if="isDeleting"
         @cancel="isDeleting = false"
         @confirm="confirmDelete"
         />
        </div>

        <button type="submit" :disabled="isLoading" class="bg-[#1A3458] text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-[#2a4165] transition disabled:opacity-70 flex items-center gap-2">
          <svg v-if="isLoading" class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
          {{ isCreate ? 'Сохранить' : 'Обновить' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Discounts from "../pages/discounts.vue";

const props = defineProps({
  isCreate: { type: Boolean, default: false },
  categoryId: { type: Number, default: null },
  initialData: { type: Object, default: () => ({}) }
})

const emit = defineEmits(['created', 'updated', 'deleted'])
const { baseUrl } = useAuth()
const { showToast } = useToast()

const isLoading = ref(false)

// Delete holatlari
const isDeleting = ref(false)
const isHardDelete = ref(false)
const isFileDeleting = ref(false)
const fileId = ref(null)

// Modal ichidagi "Удалить" bosilganda shu funksiya ishlaydi
const handleConfirmDelete = (isHard) => {
  console.log("Qattiq o'chirish tanlandimi?", isHard)

  // Shu yerda API ga so'rov yuborasiz...

  isDeleting.value = false // Modalni yopish
}


// Image yuklash holatlari
const fileInput = ref(null)
const imagePreview = ref(null)
const selectedFile = ref(null)

const formData = ref({
  name_uz: '',
  name_ru: '',
  additional_title_uz: '',
  additional_title_ru: '',
  parent_id: null,
  sort: '',
  status: 1,
  has_children: 0
})

const parentCategories = ref([])

const csrfToken = useCookie('XSRF-TOKEN').value

onMounted(async () => {
  if (!props.isCreate && props.categoryId) {
    isLoading.value = true
    try {
      const res = await $fetch(`${baseUrl}/api/settings/view/categories/${props.categoryId}`, {
        credentials: 'include',
        headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
      })

      const data = res.data || res

      formData.value = {
        name_uz: data.name_uz || '',
        name_ru: data.name_ru || '',
        additional_title_uz: data.additional_title_uz || '',
        additional_title_ru: data.additional_title_ru || '',
        parent_id: data.parent_id || null,
        sort: data.sort || '',
        status: data.status !== undefined ? data.status : 1,
        has_children: data.has_children !== undefined ? data.has_children : 0
      }

      const imgPath = data.file?.link || data.image?.link || data.image
      if (imgPath) {
        let path = `${baseUrl}/storage/images/lg/`;
        imagePreview.value = imgPath.startsWith('http') ? imgPath : `${path}${imgPath}`
        fileId.value = data.file?.id || data.image?.id || null
      }
    } catch (error) {
      showToast("Ma'lumotni yuklashda xatolik", 4000, 'orange')
    } finally {
      isLoading.value = false
    }
  }

  try {
    const res = await $fetch(`${baseUrl}/api/settings/list/categories/1?condition[has_children]=1`, {
      credentials: 'include',
      headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken  }
    })
    const allCategories = res.data || res || []
    parentCategories.value = allCategories.filter(c =>
        (c.has_children === 1 || c.has_children === true) &&
        c.id !== props.categoryId
    )
  } catch (error) {
    console.error("Ota kategoriyalarni yuklashda xatolik", error)
  }
})

const handleFileChange = (e) => {
  const file = e.target.files[0]
  if (file) {
    selectedFile.value = file
    imagePreview.value = URL.createObjectURL(file)
  }
}

const submitData = async () => {
  isLoading.value = true
  try {
    const url = props.isCreate
        ? `${baseUrl}/api/settings/create/categories`
        : `${baseUrl}/api/settings/update/categories/${props.categoryId}`

    const payload = new FormData()

    Object.keys(formData.value).forEach(key => {
      if (formData.value[key] !== null && formData.value[key] !== '') {
        payload.append(key, formData.value[key])
      }
    })

    if (selectedFile.value) {
      payload.append('image', selectedFile.value)
    }

    if (!props.isCreate) {
      payload.append('_method', 'PATCH')
    }

    const response = await $fetch(url, {
      method: 'POST',
      body: payload,
      credentials: 'include',
      headers: {
        'Accept': 'application/json',
        'X-XSRF-TOKEN': csrfToken
      }
    })

    const fallbackText = props.isCreate ? 'Категория успешно создана' : 'Категория обновлена'
    showToast(response?.message || fallbackText, 4000, 'green')
    emit(props.isCreate ? 'created' : 'updated')
  } catch (error) {
    const status = error.response?.status || error.statusCode
    if (status === 422 && error.data?.errors) {
      const firstKey = Object.keys(error.data.errors)[0]
      showToast(`Ошибка: ${error.data.errors[firstKey][0]}`, 4000, 'orange')
    } else {
      showToast("Backendda xatolik yuz berdi", 4000, 'orange')
    }
  } finally {
    isLoading.value = false
  }
}

const initiateDelete = () => {
  isHardDelete.value = false
  isDeleting.value = true
}

const cancelDelete = () => {
  isDeleting.value = false
}

const confirmDelete = async (isHardDelete) => {
  try {
    const url = isHardDelete
        ? `${baseUrl}/api/settings/delete/categories/${props.categoryId}`
        : `${baseUrl}/api/settings/deactivate/categories/${props.categoryId}`

    const method = isHardDelete ? 'DELETE' : 'PATCH'
    const csrfToken = useCookie('XSRF-TOKEN').value

    const response = await $fetch(url, {
      method,
      headers: {
        'Accept': 'application/json',
        'X-XSRF-TOKEN': csrfToken
      },
      credentials: 'include'
    })

    const actionText = isHardDelete ? 'butunlay o\'chirildi' : 'deaktiv qilindi'
    showToast(response?.message || `Категория ${actionText}`, 4000, 'green')

    cancelDelete()
    emit('updated')
  } catch (error) {
    showToast("Xatolik yuz berdi", 4000, 'orange')
  }
}

// Состояние открытия выпадающего списка
const isStatusOpen = ref(false)

const setStatus = (val) => {
  formData.value.status = val
  isStatusOpen.value = false
}

const isParentOpen = ref(false)

const setParent = (id) => {
  formData.value.parent_id = id
  isParentOpen.value = false
}

//delete file
//delete file
const deleteFile = async () => {
  try {
    isLoading.value = true;

    if (fileId.value) {
      const csrfToken = useCookie('XSRF-TOKEN').value;

      await $fetch(`${baseUrl}/api/settings/delete-file/${fileId.value}`, {
        method: 'DELETE',
        credentials: 'include',
        headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
      });
    }

    // Xato bo'lgan qatorlar to'g'rilandi:
    imagePreview.value = null; // previewUrl o'rniga
    selectedFile.value = null; // form.avatar o'rniga
    fileId.value = null;

    if(fileInput.value) {
      fileInput.value.value = '';
    }

    showToast('Изображение успешно удалено', 3000, 'green');
  } catch (error) {
    showToast('Ошибка при удалении изображения', 3000, 'orange');
  } finally {
    isLoading.value = false;
    isFileDeleting.value = false;
  }
};
</script>