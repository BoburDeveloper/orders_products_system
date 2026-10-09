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
      <div class="absolute inset-0 bg-[#222222]/80 transition-opacity cursor-pointer" @click="closeProductModal"></div>

      <div class="relative bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden" @click.stop>

        <!-- Modal body -->
        <div class="p-6 sm:p-8 overflow-y-auto custom-scrollbar flex-1">

          <!-- Rasmlar qismi -->
          <div class="bg-[#F3F4F6] rounded-xl p-4 flex gap-4 mb-8 overflow-x-auto items-center">

            <!-- Tanlangan yoki bazadagi rasmlarni chizish -->
            <div
                v-for="(imgObj, index) in imagePreviews"
                :key="index"
                class="w-[100px] h-[100px] bg-white rounded-lg border border-gray-300 overflow-hidden flex-shrink-0 relative group"
            >
              <!-- imgObj obyekt bo'lsa (bazadan kelgan file_name) yoki string bo'lsa (yangi tanlangan rasm) -->
              <img :src="typeof imgObj === 'string' ? imgObj : `${baseUrl}/${pathSm}/${imgObj.link}`" class="w-full h-full object-cover" />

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
            <input type="file" ref="fileInput" accept="image/*" multiple class="hidden" @change="handleFileSelect">
          </div>

          <!-- ASOSIY FORM GRID -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">

            <!-- 1-qator: Nomi -->
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Mahsulot nomi / Название (UZ)</label>
              <div class="relative">
                <input v-model="editForm.name_uz" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900" />
              </div>
            </div>
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Mahsulot nomi / Название (RU)</label>
              <div class="relative">
                <input v-model="editForm.name_ru" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900" />
              </div>
            </div>

            <!-- 2-qator: Kategoriya va Firma Selectlari -->
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Kategoriya / Категория</label>
              <div class="relative">
                <select v-model="editForm.category_id" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900 appearance-none cursor-pointer">
                  <option :value="1" v-if="!categories?.length">Tanlang... (Default: 1)</option>
                  <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name_uz || cat.name_ru }}</option>
                </select>
                <svg class="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Firma / Фирма</label>
              <div class="relative">
                <select v-model="editForm.firm_id" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900 appearance-none cursor-pointer">
                  <option :value="1" v-if="!firms?.length">Tanlang... (Default: 1)</option>
                  <option v-for="firm in firms" :key="firm.id" :value="firm.id">{{ firm.name_uz || firm.name || firm.id }}</option>
                </select>
                <svg class="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>

            <!-- 3-qator: Mahsulot va Valyuta Selectlari -->
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Mahsulot turi / Тип продукта</label>
              <div class="relative">
                <select v-model="editForm.type_product_id" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900 appearance-none cursor-pointer">
                  <option :value="1" v-if="!typeProducts?.length">Tanlang... (Default: 1)</option>
                  <option v-for="item in typeProducts" :key="item.id" :value="item.id">{{ item.name_uz || item.id }}</option>
                </select>
                <svg class="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Valyuta / Валюта</label>
              <div class="relative">
                <select v-model="editForm.type_currency_id" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900 appearance-none cursor-pointer">
                  <option :value="1" v-if="!typeCurrencies?.length">Tanlang... (Default: 1)</option>
                  <option v-for="item in typeCurrencies" :key="item.id" :value="item.id">{{ item.name_uz || item.id }}</option>
                </select>
                <svg class="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>

            <!-- 4-qator: Dostavka va To'lov Selectlari -->
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Yetkazib berish / Доставка</label>
              <div class="relative">
                <select v-model="editForm.type_delivery_id" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900 appearance-none cursor-pointer">
                  <option :value="1" v-if="!typeDeliveries?.length">Tanlang... (Default: 1)</option>
                  <option v-for="item in typeDeliveries" :key="item.id" :value="item.id">{{ item.name_uz || item.id }}</option>
                </select>
                <svg class="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">To'lov turi / Тип оплаты</label>
              <div class="relative">
                <select v-model="editForm.type_payment_id" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900 appearance-none cursor-pointer">
                  <option :value="1" v-if="!typePayments?.length">Tanlang... (Default: 1)</option>
                  <option v-for="item in typePayments" :key="item.id" :value="item.id">{{ item.name_uz || item.id }}</option>
                </select>
                <svg class="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>

            <!-- 5-qator: Narx va Chegirma Select -->
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Narxi / Сумма</label>
              <div class="relative">
                <input v-model="editForm.price" type="number" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900" />
              </div>
            </div>
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Chegirma turi / Тип скидки</label>
              <div class="relative">
                <select v-model="editForm.type_discount_id" class="w-full px-4 py-3 border-2 border-[#199CFF] rounded-lg text-[15px] focus:outline-none focus:border-[#199CFF] bg-white text-gray-900 shadow-[0_0_0_1px_rgba(25,156,255,0.2)] appearance-none cursor-pointer">
                  <option :value="1" v-if="!typeDiscounts?.length">Tanlang... (Default: 1)</option>
                  <option v-for="item in typeDiscounts" :key="item.id" :value="item.id">{{ item.name_uz || item.id }}</option>
                </select>
                <svg class="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-[#199CFF] pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>

            <!-- 6-qator: Sort va UID -->
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Сортировка (Sort)</label>
              <div class="relative">
                <input v-model="editForm.sort" type="number" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900" />
              </div>
            </div>
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Mahsulot kodi / Артикул (UID)</label>
              <div class="relative">
                <input v-model="editForm.uid" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900" />
              </div>
            </div>

            <!-- 7-qator: Model nomi UZ va RU -->
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Model nomi / Модель (UZ)</label>
              <div class="relative">
                <input v-model="editForm.model_name_uz" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900" />
              </div>
            </div>
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Model nomi / Модель (RU)</label>
              <div class="relative">
                <input v-model="editForm.model_name_ru" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900" />
              </div>
            </div>

            <!-- 8-qator: Tavsif UZ va RU -->
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Tavsifi / Описание (UZ)</label>
              <div class="relative">
                <textarea v-model="editForm.description_uz" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900" ></textarea>
              </div>
            </div>
            <div>
              <label class="block text-[13px] font-medium text-gray-900 mb-2">Tavsifi / Описание (RU)</label>
              <div class="relative">
                <textarea v-model="editForm.description_ru" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900" ></textarea>
              </div>
            </div>

          </div>

          <div class="text-[17px] font-bold text-gray-900 mt-8 mb-4">Mahsulot holati / Статус товара</div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label class="flex items-center justify-between px-5 py-3 border border-gray-300 rounded-lg bg-white cursor-pointer hover:border-gray-400 transition-colors">
              <span class="text-[15px] font-medium text-gray-900">Yangi mahsulotlar</span>
              <input type="checkbox" v-model="editForm.is_new" class="w-5 h-5 rounded bg-gray-100 border-gray-300 text-gray-700 focus:ring-0 cursor-pointer" />
            </label>
            <label class="flex items-center justify-between px-5 py-3 border border-gray-300 rounded-lg bg-white cursor-pointer hover:border-gray-400 transition-colors">
              <span class="text-[15px] font-medium text-gray-900">Mahsus taklif</span>
              <input type="checkbox" v-model="editForm.is_special" class="w-5 h-5 rounded bg-gray-100 border-gray-300 text-gray-700 focus:ring-0 cursor-pointer" />
            </label>
          </div>

        </div>

        <!-- Modal Footer -->
        <div class="p-5 border-t border-gray-200 flex justify-end gap-3 bg-white rounded-b-xl">
          <button type="button" @click="closeProductModal" class="px-6 py-2.5 rounded-md text-[14px] font-medium text-gray-700 hover:bg-gray-100 transition-colors">Бекор қилиш</button>

          <button
              type="button"
              @click="submitProductForm"
              :disabled="isLoading"
              class="px-6 py-2.5 rounded-md text-[14px] font-medium text-white bg-[#1A3458] hover:bg-[#2a4165] transition-colors shadow-sm disabled:opacity-70 flex items-center gap-2"
          >
            <svg v-if="isLoading" class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            {{ editingProductId ? 'Янгилаш' : 'Сақлаш' }}
          </button>
        </div>
      </div>
    </div>
    <!-- ================================================================ -->

    <div>
      <h3 class="font-bold text-gray-900 mb-4 text-base">#Networks</h3>
      <div v-if="pending">Yuklanmoqda...</div>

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
          <div class="w-full h-28 sm:h-36 bg-gray-100 rounded-md overflow-hidden mb-3 flex items-center justify-center">
            <img :src="product.link ? `${baseUrl}/${pathSm}/${product.link}` : '/img/preloader01.png'" alt="Product" class="w-full h-full object-cover" />
          </div>

          <div>
            <p class="text-[11px] sm:text-xs text-gray-800 font-medium line-clamp-2 mb-1">{{ product.name_uz }}</p>
            <p class="text-xs sm:text-sm font-bold text-gray-900 mb-3">{{ product.price }} so'm</p>
          </div>

          <div class="flex flex-col min-[380px]:flex-row gap-1.5 sm:gap-2 pt-2 border-t border-gray-100 relative">
            <button @click="editProduct(product.id)" class="w-full bg-gray-100 text-gray-700 hover:bg-gray-200 py-1.5 px-1 rounded text-[10px] sm:text-xs font-medium transition text-center truncate">
              изменить
            </button>
            <button @click="initiateDelete(product.id)" class="w-full bg-[#1A3458] text-white hover:bg-[#2a4165] py-1.5 px-1 rounded text-[10px] sm:text-xs font-medium transition text-center truncate">
              удалить
            </button>
          </div>

          <!-- UDALIT MODAL -->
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
              <input type="checkbox" v-model="isHardDelete" class="w-4 h-4 rounded border-gray-300 text-[#1A3458] focus:ring-[#1A3458] cursor-pointer" />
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

let pathSm = 'storage/images/sm';

const { baseUrl } = useAuth()
const { showToast } = useToast()
const { priceFrom, priceTo } = useWarehouse() // categories olib tashlandi

const isLoading = ref(false)
const csrfToken = useCookie('XSRF-TOKEN').value

// ================= FETCH LOGIC =================
const fetchConfig = {
  server: false,
  lazy: true,
  credentials: 'include',
  headers: { 'Accept': 'application/json' },
  default: () => [],
  transform: (response) => response?.data || []
}

// Barcha _id'lar uchun universal ro'yxatlar
const { data: products, pending, refresh } = await useFetch(`${baseUrl}/api/settings/list/products/1?sort_column=id&sort_type=desc&tjoin[0]=files`, fetchConfig)
const { data: categories } = await useFetch(`${baseUrl}/api/settings/list/categories/1?sort_column=id&sort_type=desc`, fetchConfig)
const { data: firms } = await useFetch(`${baseUrl}/api/settings/list/firms/1?sort_column=id&sort_type=desc`, fetchConfig)
const { data: typeCurrencies } = await useFetch(`${baseUrl}/api/settings/list/currencies/1?sort_column=id&sort_type=desc`, fetchConfig)
const { data: typeProducts } = await useFetch(`${baseUrl}/api/settings/list/types_products/1?sort_column=id&sort_type=desc`, fetchConfig)
const { data: typeDiscounts } = await useFetch(`${baseUrl}/api/settings/list/discounts/1?sort_column=id&sort_type=desc`, fetchConfig)
const { data: typeDeliveries } = await useFetch(`${baseUrl}/api/settings/list/types_delivery/1?sort_column=id&sort_type=desc`, fetchConfig)
const { data: typePayments } = await useFetch(`${baseUrl}/api/settings/list/types_payment/1?sort_column=id&sort_type=desc`, fetchConfig)

// ================= DELETE LOGIC =================
const deletingProductId = ref(null)
const isHardDelete = ref(false)

const initiateDelete = (id) => {
  isHardDelete.value = false
  deletingProductId.value = id
}
const cancelDelete = () => { deletingProductId.value = null }
const confirmDelete = async (id) => {
  try {
    const url = isHardDelete.value
        ? `${baseUrl}/api/settings/delete/products/${id}`
        : `${baseUrl}/api/settings/deactivate/products/${id}`

    // Backenddan kelgan javobni 'response' ga saqlaymiz
    const response = await $fetch(url, {
      method: isHardDelete.value ? 'DELETE' : 'PATCH',
      credentials: 'include',
      headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
    })

    // Javob ichidagi message ni chiqaramiz, agar yo'q bo'lsa zaxira yozuv chiqadi
    const fallbackText = `Mahsulot ${isHardDelete.value ? 'butunlay o\'chirildi' : 'deaktiv qilindi'}`
    showToast(response?.message || fallbackText, 3000, 'green')

    cancelDelete()
    await refresh()
  } catch (error) {
    showToast("O'chirishda xatolik yuz berdi", 3000, 'orange')
  }
}

// ================= MODAL VA FORMA HOLATLARI =================
const isProductModalOpen = ref(false)
const editingProductId = ref(null)

const defaultFormState = {
  name_uz: '', name_ru: '',
  sort: 100,
  description_uz: '', description_ru: '',
  uid: '', model_name_uz: '', model_name_ru: '',
  price: '',
  is_new: 1, is_special: 0, status: 1,
  type_discount_id: 1,
  type_currency_id: 1,
  firm_id: 1,
  category_id: 1,
  type_product_id: 1,
  type_delivery_id: 1,
  type_payment_id: 1,
  link: ''
}

const editForm = ref({ ...defaultFormState })
const fileInput = ref(null)
const imagePreviews = ref([])
const selectedFiles = ref([])

const handleFileSelect = (e) => {
  const files = Array.from(e.target.files)
  files.forEach(file => {
    selectedFiles.value.push(file)
    imagePreviews.value.push(URL.createObjectURL(file))
  })
  e.target.value = ''
}

const removeImage = async (index) => {
  const imgObj = imagePreviews.value[index]

  // 1. Agar bazadan kelgan rasm bo'lsa (obyekt va id bor bo'lsa)
  if (typeof imgObj === 'object' && imgObj.id) {
    if (confirm("Haqiqatan ham bu rasmni o'chirmoqchimisiz?")) {
      try {
        const response = await $fetch(`${baseUrl}/api/settings/delete-file/${imgObj.id}`, {
          method: 'DELETE',
          credentials: 'include',
          headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
        })

        // Backenddan kelgan success xabarni ko'rsatamiz
        showToast(response?.message || "Rasm muvaffaqiyatli o'chirildi!", 3000, 'green')

        // Muvaffaqiyatli o'chgach, uni ekrandagi ro'yxatdan ham olib tashlaymiz
        imagePreviews.value.splice(index, 1)
      } catch (error) {
        showToast("Rasmni o'chirishda xatolik yuz berdi", 3000, 'orange')
      }
    }
  }
  // 2. Agar hali bazaga saqlanmagan, endi tanlangan rasm bo'lsa (string)
  else {
    // String bo'lgan rasmlar orasidan uning haqiqiy indeksini topib, FormData uchun saqlangan fayllardan o'chiramiz
    const localIndex = imagePreviews.value.filter(img => typeof img === 'string').indexOf(imgObj)
    if (localIndex !== -1) {
      selectedFiles.value.splice(localIndex, 1)
    }
    // Ekrandan o'chiramiz
    imagePreviews.value.splice(index, 1)
  }
}

const openAddProductModal = () => {
  editingProductId.value = null
  editForm.value = { ...defaultFormState }
  imagePreviews.value = []
  selectedFiles.value = []
  isProductModalOpen.value = true
}

// ... oldingi kodlar ...

const editProduct = async (id) => {
  const p = products.value?.find(prod => prod.id === id)
  if (p) {
    editForm.value = {
      name_uz: p.name_uz || '',
      name_ru: p.name_ru || '',
      sort: p.sort || 100,
      description_uz: p.description_uz || '',
      description_ru: p.description_ru || '',
      uid: p.uid || '',
      model_name_uz: p.model_name_uz || '',
      model_name_ru: p.model_name_ru || '',
      price: p.price || '',
      type_discount_id: p.type_discount_id || 1,
      is_new: p.is_new !== undefined ? p.is_new : 1,
      is_special: p.is_special !== undefined ? p.is_special : 0,
      status: p.status !== undefined ? p.status : 1,
      type_currency_id: p.type_currency_id || 1,
      firm_id: p.firm_id || 1,
      category_id: p.category_id || 1,
      type_product_id: p.type_product_id || 1,
      type_delivery_id: p.type_delivery_id || 1,
      type_payment_id: p.type_payment_id || 1
    }

    imagePreviews.value = []
    selectedFiles.value = []
    editingProductId.value = id

    // MODALNI OCHAMIZ
    isProductModalOpen.value = true
    isLoading.value = true

    // RASMLARNI BAZADAN TORTIB KELAMIZ
    try {
      // Siz so'ragan query parametrlar orqali
      const res = await $fetch(`${baseUrl}/api/settings/list/files/1?condition[table_id]=${id}&condition[table_name]=products&condition[type]=images`, {
        credentials: 'include',
        headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
      })

      const filesData = res?.data || []

      // Agar rasmlar kelsa, ularni preview arrayiga joylaymiz
      if (filesData.length > 0) {
        filesData.forEach(fileObj => {
          // Backenddan kelgan obyektni saqlaymiz (ichida id, file_name va hk bo'ladi)
          imagePreviews.value.push(fileObj)
        })
      }
    } catch (error) {
      console.error("Rasmlarni tortib olishda xato:", error)
    } finally {
      isLoading.value = false
    }
  }
}

// ... qolgan kodlar (submitProductForm, closeProductModal va hokazo)

const closeProductModal = () => {
  isProductModalOpen.value = false
  editingProductId.value = null
}

const submitProductForm = async () => {
  isLoading.value = true
  try {
    const url = editingProductId.value
        ? `${baseUrl}/api/settings/update/products/${editingProductId.value}`
        : `${baseUrl}/api/settings/create/products`

    const payload = new FormData()

    Object.keys(editForm.value).forEach(key => {
      let val = editForm.value[key]
      if (typeof val === 'boolean') val = val ? 1 : 0

      if (val !== null && val !== undefined) {
        payload.append(key, val)
      } else if (key.includes('_id')) {
        payload.append(key, 1)
      }
    })

    if (selectedFiles.value && selectedFiles.value.length > 0) {
      selectedFiles.value.forEach((file, index) => payload.append(`images[${index}]`, file))
    }

    if (editingProductId.value) payload.append('_method', 'PATCH')

    // Backenddan kelgan javobni 'response' ga saqlaymiz
    const response = await $fetch(url, {
      method: 'POST',
      body: payload,
      credentials: 'include',
      headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
    })

    // Javob ichidagi message ni chiqaramiz, agar yo'q bo'lsa zaxira yozuv chiqadi
    const fallbackText = editingProductId.value ? "Yangilandi!" : "Qo'shildi!"
    showToast(response?.message || fallbackText, 3000, 'green')

    closeProductModal()
    await refresh()
  } catch (error) {
    const status = error.response?.status || error.statusCode
    if (status === 422 && error.data?.errors) {
      showToast(`Xatolik: ${error.data.errors[Object.keys(error.data.errors)[0]][0]}`, 4000, 'orange')
    } else {
      showToast("Saqlashda xatolik yuz berdi", 4000, 'orange')
    }
  } finally {
    isLoading.value = false
  }
}
</script>