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

    <div
        v-if="deletingProductId !== null"
        @click="cancelDelete"
        class="fixed inset-0 bg-[#222222]/80 z-40 transition-opacity"
    ></div>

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
            <img :src="product.image" alt="Product" class="w-full h-full object-cover" />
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

          <!-- UDALIT MODAL (Tagidan chiqadi) -->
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

const deletingProductId = ref(null)
const isHardDelete = ref(false)

const initiateDelete = (id) => {
  isHardDelete.value = false
  deletingProductId.value = id
}

const cancelDelete = () => {
  deletingProductId.value = null
}

const confirmDelete = async (id) => {
  const actionText = isHardDelete.value ? 'butunlay o\'chirildi' : 'deaktivate qilindi'
  showToast(`Mahsulot (ID: ${id}) ${actionText}`, 3000, 'orange')

  products.value = products.value.filter(p => p.id !== id)
  cancelDelete()
}

const { data: products, pending, refresh } = await useFetch(`${baseUrl}/api/settings/list/products/1?sort_column=id&sort_type=desc`, {
  server: false,
  lazy: true,
  credentials: 'include',
  headers: { 'Accept': 'application/json' },
  defaults: () => [],
  transform: (response) => response.data,
})
console.log(products)

const openAddProductModal = () => {
  showToast('Mahsulot qo\'shish oynasi ochiladi')
}

const editProduct = (id) => {
  showToast(`Mahsulot ID: ${id} tahrirlanmoqda`)
}
</script>