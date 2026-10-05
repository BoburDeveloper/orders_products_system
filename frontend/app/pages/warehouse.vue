<template>
  <div class="flex-1 w-full relative">

    <ClientOnly>
      <Teleport to="#header-actions">
        <div class="flex items-center gap-3 md:gap-4">
          <span class="text-sm font-medium text-gray-600 hidden md:block">{{ products?.length }} товар</span>

          <button
              @click="openAddProductModal"
              class="bg-[#1A3458] text-white px-3 md:px-4 py-1.5 rounded-md text-sm font-medium hover:bg-[#2a4165] transition flex items-center shadow-sm whitespace-nowrap"
          >
            + Добавить продукт
          </button>
        </div>
      </Teleport>
    </ClientOnly>

    <!-- O'CHIRISH UCHUN QORAMTIR FON (Asl holicha qoldi) -->
    <div
        v-if="deletingProductId !== null"
        @click="cancelDelete"
        class="fixed inset-0 bg-[#222222]/80 z-40 transition-opacity"
    ></div>

    <!-- ================= MAHSULOT QO'SHISH VA TAHRIRLASH MODALI ================= -->
    <div v-if="isProductModalOpen" class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <!-- Modal orqa foni -->
      <div class="absolute inset-0 bg-[#222222]/80 transition-opacity cursor-pointer" @click="closeProductModal"></div>

      <!-- Modal oynasi -->
      <div class="relative bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden" @click.stop>

        <!-- Modal body -->
        <div class="p-6 sm:p-8 overflow-y-auto custom-scrollbar flex-1">

          <!-- Rasmlar qismi -->
          <div class="bg-[#F3F4F6] rounded-xl p-4 flex gap-4 mb-8 overflow-x-auto items-center">

            <!-- Tanlangan yoki bazadagi rasmlarni chizish -->
            <div
                v-for="(img, index) in imagePreviews"
                :key="index"
                class="w-[100px] h-[100px] bg-white rounded-lg border border-gray-300 overflow-hidden flex-shrink-0 relative group"
            >
              <img :src="img" class="w-full h-full object-cover" />

              <!-- Rasmni ro'yxatdan o'chirish tugmasi (Hover qilinganda chiqadi) -->
              <button
                  type="button"
                  @click="removeImage(index)"
                  class="absolute top-1.5 right-1.5 bg-red-500/90 hover:bg-red-600 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>

            <!-- Yangi rasm qo'shish (+) tugmasi -->
            <button
                type="button"
                @click="$refs.fileInput.click()"
                class="w-[100px] h-[100px] bg-white rounded-lg border border-dashed border-gray-300 flex items-center justify-center text-gray-400 hover:text-[#1A3458] hover:border-[#1A3458] transition-colors flex-shrink-0"
            >
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
            </button>

            <!-- Yashirin file input (multiple orqali birdaniga bir nechta rasm tanlash mumkin) -->
            <input type="file" ref="fileInput" accept="image/*" multiple class="hidden" @change="handleFileSelect">

          </div>

          <!-- Asosiy form grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">

            <!-- Nomi -->
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Mahsulot nomi</label>
              <div class="relative">
                <input v-model="editForm.name_uz" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] pr-20 bg-white text-gray-900" />
                <span class="absolute right-4 top-1/2 -translate-y-1/2 text-[13px] font-medium text-blue-600 cursor-pointer hover:text-blue-700">Готово</span>
              </div>
            </div>
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Название продукта</label>
              <div class="relative">
                <input v-model="editForm.name_ru" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] pr-20 bg-white text-gray-900" />
                <span class="absolute right-4 top-1/2 -translate-y-1/2 text-[13px] font-medium text-blue-600 cursor-pointer hover:text-blue-700">Готово</span>
              </div>
            </div>

            <!-- Soni (Quantity/Sort) -->
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Mahsulot soni</label>
              <div class="relative">
                <input v-model="editForm.sort" type="number" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] pr-20 bg-white text-gray-900" />
                <span class="absolute right-4 top-1/2 -translate-y-1/2 text-[13px] font-medium text-gray-400 cursor-pointer hover:text-gray-600">Изменить</span>
              </div>
            </div>
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Количество товара</label>
              <div class="relative">
                <input v-model="editForm.sort" type="number" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] pr-20 bg-white text-gray-900" />
                <span class="absolute right-4 top-1/2 -translate-y-1/2 text-[13px] font-medium text-gray-400 cursor-pointer hover:text-gray-600">Изменить</span>
              </div>
            </div>

            <!-- Sarlavhalar -->
            <div class="text-[17px] font-bold text-gray-900 mt-5 -mb-1">Mahsulot ma'lumotlari</div>
            <div class="text-[17px] font-bold text-gray-900 mt-5 -mb-1">Информация о продукте</div>

            <!-- Tavsifi -->
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Mahsulot tavsifi</label>
              <div class="relative">
                <input v-model="editForm.description_uz" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] pr-20 bg-white text-gray-900" />
                <span class="absolute right-4 top-1/2 -translate-y-1/2 text-[13px] font-medium text-blue-600 cursor-pointer hover:text-blue-700">Готово</span>
              </div>
            </div>
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Описание товара</label>
              <div class="relative">
                <input v-model="editForm.description_ru" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] pr-20 bg-white text-gray-900" />
                <span class="absolute right-4 top-1/2 -translate-y-1/2 text-[13px] font-medium text-gray-400 cursor-pointer hover:text-gray-600">Изменить</span>
              </div>
            </div>

            <!-- Kodi va Qidiruv -->
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Mahsulot kodi / Артикул продукта</label>
              <div class="relative">
                <input v-model="editForm.uid" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] pr-20 bg-white text-gray-900" />
                <span class="absolute right-4 top-1/2 -translate-y-1/2 text-[13px] font-medium text-gray-400 cursor-pointer hover:text-gray-600">Изменить</span>
              </div>
            </div>
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Tezkor qidiruv / Быстрый поиск</label>
              <div class="relative">
                <input v-model="editForm.model_name_uz" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] pr-20 bg-white text-gray-900" />
                <span class="absolute right-4 top-1/2 -translate-y-1/2 text-[13px] font-medium text-gray-400 cursor-pointer hover:text-gray-600">Изменить</span>
              </div>
            </div>

            <!-- Narx va Chegirma -->
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Narxi / Сумма</label>
              <div class="relative">
                <input v-model="editForm.price" type="number" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] pr-20 bg-white text-gray-900" />
                <span class="absolute right-4 top-1/2 -translate-y-1/2 text-[13px] font-medium text-blue-600 cursor-pointer hover:text-blue-700">Готово</span>
              </div>
            </div>
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Chegirma / Скидка</label>
              <div class="relative">
                <!-- Figma dizaynidagi kabi ko'k borderli input -->
                <input v-model="editForm.type_discount_id" class="w-full px-4 py-3 border-2 border-[#199CFF] rounded-lg text-[15px] focus:outline-none focus:border-[#199CFF] pr-20 bg-white text-gray-900 shadow-[0_0_0_1px_rgba(25,156,255,0.2)]" />
                <span class="absolute right-4 top-1/2 -translate-y-1/2 text-[13px] font-medium text-gray-400 cursor-pointer hover:text-gray-600">Изменить</span>
              </div>
            </div>
          </div>

          <div class="text-[17px] font-bold text-gray-900 mt-8 mb-4">Mahsulot holati / Статус товара</div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Yangi mahsulotlar -->
            <label class="flex items-center justify-between px-5 py-3 border border-gray-300 rounded-lg bg-white cursor-pointer hover:border-gray-400 transition-colors">
              <span class="text-[15px] font-medium text-gray-900">Yangi mahsulotlar</span>
              <input type="checkbox" v-model="editForm.is_new" class="w-5 h-5 rounded bg-gray-100 border-gray-300 text-gray-700 focus:ring-0 cursor-pointer" />
            </label>
            <!-- Mahsus taklif -->
            <label class="flex items-center justify-between px-5 py-3 border border-gray-300 rounded-lg bg-white cursor-pointer hover:border-gray-400 transition-colors">
              <span class="text-[15px] font-medium text-gray-900">Mahsus taklif</span>
              <input type="checkbox" v-model="editForm.is_special" class="w-5 h-5 rounded bg-gray-100 border-gray-300 text-gray-700 focus:ring-0 cursor-pointer" />
            </label>
          </div>

        </div>

        <!-- Modal Footer -->
        <div class="p-5 border-t border-gray-200 flex justify-end gap-3 bg-white rounded-b-xl">
          <button @click="closeProductModal" class="px-6 py-2.5 rounded-md text-[14px] font-medium text-gray-700 hover:bg-gray-100 transition-colors">Бекор қилиш</button>
          <button @click="submitProductForm" class="px-6 py-2.5 rounded-md text-[14px] font-medium text-white bg-[#1A3458] hover:bg-[#2a4165] transition-colors shadow-sm">
            {{ editingProductId ? 'Янгилаш' : 'Сақлаш' }}
          </button>
        </div>
      </div>
    </div>
    <!-- ================================================================ -->

    <div>
      <h3 class="font-bold text-gray-900 mb-4 text-base">#Networks</h3>
      <div v-if="pending">
        Yuklanmoqda...
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 relative">
        <div
            v-for="product in products"
            :key="product.id"
            :class="[
            'bg-white border rounded-lg p-2.5 sm:p-3 transition-all duration-300 flex flex-col justify-between relative',
            deletingProductId === product.id
              ? 'border-transparent shadow-2xl scale-[1.02] z-50 ring-4 ring-[#1A3458]/20'
              : 'border-gray-200 shadow-sm hover:shadow-md'
          ]"
        >
          <!-- Mahsulot rasmi -->
          <div class="w-full h-28 sm:h-36 bg-gray-100 rounded-md overflow-hidden mb-3 flex items-center justify-center">
            <img :src="product.image || '/img/preloader01.png'" alt="Product" class="w-full h-full object-cover" />
          </div>

          <!-- Mahsulot ma'lumotlari -->
          <div>
            <p class="text-[11px] sm:text-xs text-gray-800 font-medium line-clamp-2 mb-1">{{ product.name_uz }}</p>
            <p class="text-xs sm:text-sm font-bold text-gray-900 mb-3">{{ product.price }} so'm</p>
          </div>

          <!-- Tugmalar -->
          <div class="flex flex-col min-[380px]:flex-row gap-1.5 sm:gap-2 pt-2 border-t border-gray-100 relative">
            <button @click="editProduct(product.id)" class="w-full bg-gray-100 text-gray-700 hover:bg-gray-200 py-1.5 px-1 rounded text-[10px] sm:text-xs font-medium transition text-center truncate">
              изменить
            </button>
            <button @click="initiateDelete(product.id)" class="w-full bg-[#1A3458] text-white hover:bg-[#2a4165] py-1.5 px-1 rounded text-[10px] sm:text-xs font-medium transition text-center truncate">
              удалить
            </button>
          </div>

          <!-- UDALIT MODAL (Asl holicha qoldi) -->
          <div
              v-if="deletingProductId === product.id"
              class="absolute top-[105%] left-0 w-full bg-white rounded-xl shadow-xl border border-gray-200 p-4 z-50 cursor-default"
              @click.stop
          >
            <div class="flex justify-between items-start mb-3">
              <h4 class="text-sm sm:text-base font-bold text-gray-900 pr-2">Вы действительно хотите удалить?</h4>
              <button @click="cancelDelete" class="text-[#1A3458] hover:text-red-500 transition-colors p-1 -mr-1 -mt-1 shrink-0">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>

            <label class="flex items-center gap-2 mb-4 cursor-pointer group">
              <input
                  type="checkbox"
                  v-model="isHardDelete"
                  class="w-4 h-4 rounded border-gray-300 text-[#1A3458] focus:ring-[#1A3458] cursor-pointer"
              />
              <span class="text-xs sm:text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">Удалить полностью</span>
            </label>

            <button
                @click="confirmDelete(product.id)"
                class="w-full bg-[#1A3458] text-white py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium hover:bg-[#2a4165] transition shadow-sm"
            >
              Удалить
            </button>
          </div>

        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
definePageMeta({ middleware: 'auth' })
import { ref } from 'vue'

const { baseUrl } = useAuth()
const { showToast } = useToast()
const { priceFrom, priceTo, categories } = useWarehouse()

// ================= DELETE LOGIC (Tegilmadi) =================
const deletingProductId = ref(null)
const isHardDelete = ref(false)

const initiateDelete = (id) => {
  isHardDelete.value = false
  deletingProductId.value = id
}
const cancelDelete = () => { deletingProductId.value = null }
const confirmDelete = async (id) => {
  const actionText = isHardDelete.value ? 'butunlay o\'chirildi' : 'deaktivate qilindi'
  showToast(`Mahsulot (ID: ${id}) ${actionText}`, 3000, 'orange')
  products.value = products.value.filter(p => p.id !== id)
  cancelDelete()
}

// ================= FETCH LOGIC =================
const { data: products, pending, refresh } = await useFetch(`${baseUrl}/api/settings/list/products/1?sort_column=id&sort_type=desc`, {
  server: false,
  lazy: true,
  credentials: 'include',
  headers: { 'Accept': 'application/json' },
  default: () => [],
  transform: (response) => response.data,
})

// ================= MODAL VA FORMA HOLATLARI =================
const isProductModalOpen = ref(false) // Modal ochiq yoki yopiqligi
const editingProductId = ref(null) // Agar null bo'lsa -> Create, ID bo'lsa -> Edit

// Formaning bo'sh (boshlang'ich) holati
const defaultFormState = {
  name_uz: '', name_ru: '',
  sort: 100,
  description_uz: '', description_ru: '',
  uid: '', model_name_uz: '',
  price: '', type_discount_id: '',
  is_new: true, is_special: false,
  image: ''
}

const editForm = ref({ ...defaultFormState })
const fileInput = ref(null)
const imagePreviews = ref([])
const selectedFiles = ref([])

// Fayl tanlanganda
const handleFileSelect = (e) => {
  const files = Array.from(e.target.files)
  files.forEach(file => {
    selectedFiles.value.push(file)
    imagePreviews.value.push(URL.createObjectURL(file))
  })
  e.target.value = ''
}

// Rasmni o'chirish
const removeImage = (index) => {
  imagePreviews.value.splice(index, 1)
  selectedFiles.value.splice(index, 1)
}

// 1. Yangi mahsulot qo'shish modalini ochish
const openAddProductModal = () => {
  editingProductId.value = null // ID ni null qilamiz (Create rejimi)
  editForm.value = { ...defaultFormState } // Formani tozalaymiz
  imagePreviews.value = [] // Rasmlarni tozalaymiz
  selectedFiles.value = []
  isProductModalOpen.value = true // Modalni ochamiz
}

// 2. Tahrirlash modalini ochish
const editProduct = (id) => {
  const p = products.value?.find(prod => prod.id === id)
  if (p) {
    // Formaga bazadan kelgan ma'lumotlarni yozamiz
    editForm.value = {
      name_uz: p.name_uz || '',
      name_ru: p.name_ru || '',
      sort: p.sort || 100,
      description_uz: p.description_uz || '',
      description_ru: p.description_ru || '',
      uid: p.uid || '',
      model_name_uz: p.model_name_uz || '',
      price: p.price || '',
      type_discount_id: p.type_discount_id || '',
      is_new: true,
      is_special: false,
      image: p.image || ''
    }

    // Eski rasmlarni yuklaymiz
    imagePreviews.value = []
    selectedFiles.value = []
    if (p.image) {
      imagePreviews.value.push(p.image)
    }

    editingProductId.value = id // ID ni biriktiramiz (Edit rejimi)
    isProductModalOpen.value = true // Modalni ochamiz
  }
}

// 3. Modalni yopish
const closeProductModal = () => {
  isProductModalOpen.value = false
  editingProductId.value = null
}

// 4. Formani saqlash (Backendga jo'natish)
const submitProductForm = async () => {
  if (editingProductId.value) {
    // EDIT logikasi (PATCH/PUT so'rovi shu yerda bo'ladi)
    showToast("Mahsulot muvaffaqiyatli yangilandi!", 3000, 'green')
  } else {
    // CREATE logikasi (POST so'rovi shu yerda bo'ladi)
    showToast("Yangi mahsulot muvaffaqiyatli qo'shildi!", 3000, 'green')
  }

  closeProductModal()
  await refresh() // Ro'yxatni yangilaymiz
}
</script>