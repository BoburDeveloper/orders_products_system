<template>
  <div class="flex-1 w-full max-w-7xl flex flex-col gap-8">

    <ClientOnly>
      <Teleport to="#header-actions">
        <button @click="openCreateForm" class="bg-[#1A3458] text-white px-4 py-1.5 rounded-md text-sm flex items-center gap-2 hover:bg-[#2a4165] transition shadow-sm">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
          Новая сделка (Bitim)
        </button>
      </Teleport>
    </ClientOnly>

    <div class="flex flex-col lg:flex-row gap-6 items-start">

      <!-- ================== CHAP SIDEBAR (BITIMLAR RO'YXATI) ================== -->
      <div class="w-full lg:w-[350px] shrink-0 bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col gap-4">
        <div class="flex items-center justify-between border-b border-gray-300 pb-3">
          <span class="text-sm font-bold text-gray-900">Сделки (Bitimlar)</span>
        </div>

        <div v-if="pending" class="text-gray-500 text-sm text-center py-4">Загрузка сделок...</div>
        <div v-else-if="!dealsResponse?.data?.length" class="text-gray-400 text-sm text-center py-4">Сделок пока нет</div>

        <div v-else class="flex flex-col gap-3 max-h-[800px] overflow-y-auto pr-1">
          <button
              v-for="deal in dealsResponse?.data || []"
              :key="deal.id"
              @click="viewDeal(deal)"
              :class="[
                'w-full flex flex-col p-4 rounded-xl border text-left transition-all shadow-sm',
                activeId === deal.id ? 'ring-2 ring-[#1A3458]' : '',
                deal.status === 1 ? 'bg-orange-100 border-orange-200 hover:bg-orange-200' :
                deal.status === 2 ? 'bg-amber-100 border-amber-200 hover:bg-amber-200' :
                deal.status === 5 ? 'bg-red-100 border-red-200 hover:bg-red-200' :
                deal.status === 20 ? 'bg-blue-100 border-blue-200 hover:bg-blue-200' :
                'bg-[#EAF3F9] border-[#D0E2EF] hover:bg-[#e0edf6]'
              ]"
          >
            <div class="flex items-start justify-between mb-2">
              <span class="font-bold text-gray-900 text-base truncate pr-2">{{ deal.user_name || 'User' }}</span>
              <span class="font-bold text-gray-900 text-base">№{{ deal.id }}</span>
            </div>

            <div class="bg-white rounded-lg p-2.5 mb-3 border border-gray-100 shadow-sm flex flex-col gap-0.5">
              <span class="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">на сумму:</span>
              <span class="font-bold text-gray-900 text-base">{{ formatPrice(deal.price) }} so'm</span>
            </div>

            <div class="flex flex-wrap items-center gap-2 mt-auto">
              <span class="bg-[#1A3458] text-white text-[11px] px-2.5 py-1 rounded-md font-medium">{{ deal?.phone || 'N/A' }}</span>
              <span class="bg-[#1A3458] text-white text-[11px] px-2.5 py-1 rounded-md font-medium">{{ getStatusLabel(deal.status) }}</span>
            </div>
          </button>
        </div>
      </div>

      <!-- ================== O'NG TOMON (MA'LUMOTLAR VA FORMA) ================== -->
      <div class="flex-1 w-full bg-white border border-gray-200 rounded-xl p-6 shadow-sm relative">

        <div v-if="isCreating || activeId" class="flex flex-col w-full">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl font-bold text-gray-900">Ma'lumotlar <span v-if="activeId" class="text-gray-400 text-base">#{{ activeId }}</span></h2>
            <button @click="closeForm" class="text-sm text-gray-400 hover:text-red-500 transition-colors">Отменить</button>
          </div>

          <div class="space-y-6">

            <!-- XODIMGA BIRIKTIRISH (CUSTOM DROPDOWN) -->
            <div class="relative">
              <label class="block text-xs font-medium text-gray-500 mb-1.5">Xodimga biriktirish (Ixtiyoriy)</label>
              <div @click="(isCreating || activeId) && (isUserOpen = !isUserOpen)" :class="['w-full px-4 py-2.5 rounded-lg text-sm flex items-center justify-between transition-colors shadow-sm relative z-10', 'bg-[#1A3458] text-white cursor-pointer']">
                <span class="font-medium tracking-wide truncate pr-2">
                  {{
                    form.user_id
                        ? (usersResponse?.data?.find(u => u.id === form.user_id)?.name || usersResponse?.data?.find(u => u.id === form.user_id)?.email || 'Xodim')
                        : "O'zim (Avtomatik)"
                  }}
                </span>
                <svg :class="['w-4 h-4 transition-transform duration-200 shrink-0', isUserOpen ? 'rotate-180' : '']" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
              </div>

              <div v-if="isUserOpen" class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-50 max-h-60 overflow-y-auto">
                <div @click="setUser(null)" class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors" :class="form.user_id === null ? 'bg-gray-50 font-medium' : ''">O'zim (Avtomatik)</div>

                <div v-for="u in usersResponse?.data || []" :key="u.id" @click="setUser(u.id)" class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors" :class="form.user_id === u.id ? 'bg-gray-50 font-medium' : ''">
                  {{ u.name || u.email || ('ID: ' + u.id) }}
                </div>
              </div>

              <div v-if="isUserOpen" @click="isUserOpen = false" class="fixed inset-0 z-40"></div>
            </div>

            <!-- 1. MIJOZ QIDIRUV VA MA'LUMOTI -->
            <div class="flex flex-col gap-3 border-b border-gray-100 pb-6">
              <div class="relative w-full" v-if="isCreating && !selectedCustomer">
                <label class="block text-xs font-medium text-gray-500 mb-1.5">Qidiruv (Mijoz ism yoki telefon raqami)</label>
                <div class="relative">
                  <input type="text" v-model="customerQuery" @input="searchCustomers" placeholder="Mijozni qidirish..."
                         class="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-[#1A3458] text-sm" />
                  <svg v-if="isCustomerSearching" class="animate-spin h-4 w-4 text-[#1A3458] absolute right-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                </div>

                <!-- Customer Search Dropdown -->
                <div v-if="customerQuery && customerSearchResults" class="absolute top-full left-0 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">
                  <div v-if="customerSearchResults.length === 0 && !isCustomerSearching" class="p-3 text-sm text-gray-500 text-center">Ma'lumot topilmadi</div>
                  <button v-for="cust in customerSearchResults" :key="cust.id" @click="selectCustomer(cust)" class="w-full text-left p-3 hover:bg-gray-50 border-b border-gray-100 last:border-0 transition text-sm flex justify-between items-center">
                    <span class="font-medium text-gray-800">{{ cust.name }}</span>
                    <span class="text-gray-500 text-xs">{{ cust.phone }}</span>
                  </button>
                </div>
              </div>

              <!-- Tanlangan Mijoz Ma'lumotlari -->
              <div v-if="selectedCustomer" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-medium text-gray-500 mb-1.5">Ism Familiya</label>
                  <div class="w-full px-4 py-3 border border-gray-200 rounded-md bg-gray-50 text-sm flex justify-between items-center text-gray-900">
                    <span class="font-medium">{{ selectedCustomer.name }}</span>
                    <button v-if="isCreating" @click="selectedCustomer = null" class="text-xs text-[#1A3458] hover:underline">Изменить</button>
                    <span v-else class="text-xs text-green-600">Готово</span>
                  </div>
                </div>
                <div>
                  <label class="block text-xs font-medium text-gray-500 mb-1.5">Telefon raqam</label>
                  <div class="w-full px-4 py-3 border border-gray-200 rounded-md bg-gray-50 text-sm text-gray-900">
                    <span class="font-medium">{{ selectedCustomer.phone }}</span>
                  </div>
                </div>
                <div class="md:col-span-2">
                  <label class="block text-xs font-medium text-gray-500 mb-1.5">Shahar / Manzil</label>
                  <div class="w-full px-4 py-3 border border-gray-200 rounded-md bg-gray-50 text-sm text-gray-900">
                    <span class="font-medium">{{ selectedCustomer.address || 'Kiritilmagan' }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- 2. MAHSULOT QIDIRUV VA RO'YXATI -->
            <div class="flex flex-col gap-4 border-b border-gray-100 pb-6">
              <div class="relative w-full" v-if="isCreating">
                <label class="block text-xs font-medium text-gray-500 mb-1.5">Mahsulot qo'shish (UID, Nomi, Modeli)</label>
                <div class="relative">
                  <input type="text" v-model="productQuery" @input="searchProducts" placeholder="Mahsulot qidirish..."
                         class="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-[#1A3458] text-sm" />
                  <svg v-if="isProductSearching" class="animate-spin h-4 w-4 text-[#1A3458] absolute right-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                </div>

                <!-- Product Search Dropdown -->
                <div v-if="productQuery && productSearchResults" class="absolute top-full left-0 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">
                  <div v-if="productSearchResults.length === 0 && !isProductSearching" class="p-3 text-sm text-gray-500 text-center">Ma'lumot topilmadi</div>
                  <button v-for="prod in productSearchResults" :key="prod.id" @click="addProduct(prod)" class="w-full text-left p-3 hover:bg-gray-50 border-b border-gray-100 last:border-0 transition flex gap-3 items-center">

                    <img v-if="getProductImage(prod)" :src="`${baseUrl}/storage/images/sm/${getProductImage(prod)}`" class="w-10 h-10 object-cover rounded bg-gray-100" />
                    <div v-else class="w-10 h-10 bg-gray-100 rounded flex items-center justify-center text-gray-400 text-xs">img</div>

                    <div class="flex-1 min-w-0">
                      <div class="font-medium text-gray-800 text-sm truncate">{{ prod.name_uz || prod.name_ru }} | Model: {{ prod.model_name_uz || prod.model_name_ru }}</div>
                      <div class="text-gray-400 text-[11px]">ID {{ prod.uid || prod.id }}</div>
                    </div>
                    <span class="text-[#1A3458] font-bold text-sm shrink-0">{{ formatPrice(prod.price) }} so'm</span>
                  </button>
                </div>
              </div>

              <!-- Tanlangan Mahsulotlar Ro'yxati -->
              <div v-if="selectedProducts.length > 0" class="flex flex-col gap-3">
                <div v-for="(prod, idx) in selectedProducts" :key="idx" class="w-full border border-gray-200 rounded-lg p-3 flex gap-4 items-center bg-gray-50 relative group">
                  <button v-if="isCreating" @click="removeProduct(idx)" class="absolute -top-2 -right-2 bg-red-100 text-red-600 w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow hover:bg-red-200">✕</button>

                  <img v-if="getProductImage(prod)" :src="`${baseUrl}/storage/images/sm/${getProductImage(prod)}`" class="w-16 h-16 object-cover rounded bg-white shadow-sm shrink-0" />
                  <div v-else class="w-16 h-16 bg-white shadow-sm rounded flex items-center justify-center text-gray-400 text-xs shrink-0">img</div>

                  <div class="flex-1 min-w-0 flex flex-col justify-center">
                    <div class="flex items-center gap-2">
                      <span class="font-bold text-gray-900 text-sm truncate">{{ prod.name_uz || prod.name_ru }} | Model: {{ prod.model_name_uz || prod.model_name_ru }}</span>
                      <span v-if="prod.discount_percent" class="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold shrink-0">-{{prod.discount_percent}}%</span>
                    </div>
                    <span class="text-gray-400 text-[11px] mt-0.5">ID {{ prod.uid || prod.id }}</span>
                  </div>

                  <div class="text-right flex flex-col justify-center shrink-0">
                    <span class="text-gray-400 text-[10px] uppercase tracking-wide">MAXSULOT NARXI</span>
                    <span v-if="prod.old_price" class="text-gray-400 text-xs line-through">{{ formatPrice(prod.old_price) }} so'm</span>
                    <span class="font-bold text-gray-900 text-sm">{{ formatPrice(prod.price) }} so'm</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- 3. HOLAT (STATUS TOGGLE) -->
            <div class="flex flex-col gap-2 border-b border-gray-100 pb-6">
              <label class="block text-xs font-medium text-gray-500 mb-1">Buyurtma holati</label>
              <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
                <button @click="(isCreating || activeId) && (form.status = 1)" :class="['w-full flex items-center justify-between px-4 py-2.5 border rounded-lg text-sm transition', form.status === 1 ? 'border-[#1A3458] text-[#1A3458] font-medium shadow-sm bg-blue-50/30' : 'border-gray-200 text-gray-600 hover:bg-gray-50']">
                  Jarayonda
                  <div :class="['w-4 h-4 rounded flex items-center justify-center', form.status === 1 ? 'bg-[#1A3458]' : 'bg-gray-200']">
                    <svg v-if="form.status === 1" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                </button>
                <button @click="(isCreating || activeId) && (form.status = 20)" :class="['w-full flex items-center justify-between px-4 py-2.5 border rounded-lg text-sm transition', form.status === 20 ? 'border-[#1A3458] text-[#1A3458] font-medium shadow-sm bg-blue-50/30' : 'border-gray-200 text-gray-600 hover:bg-gray-50']">
                  Yetkazib berildi
                  <div :class="['w-4 h-4 rounded flex items-center justify-center', form.status === 20 ? 'bg-[#1A3458]' : 'bg-gray-200']">
                    <svg v-if="form.status === 20" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                </button>
                <button @click="(isCreating || activeId) && (form.status = 5)" :class="['w-full flex items-center justify-between px-4 py-2.5 border rounded-lg text-sm transition', form.status === 5 ? 'border-[#1A3458] text-[#1A3458] font-medium shadow-sm bg-blue-50/30' : 'border-gray-200 text-gray-600 hover:bg-gray-50']">
                  Bekor qilindi
                  <div :class="['w-4 h-4 rounded flex items-center justify-center', form.status === 5 ? 'bg-[#1A3458]' : 'bg-gray-200']">
                    <svg v-if="form.status === 5" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                </button>
                <button @click="(isCreating || activeId) && (form.status = 2)" :class="['w-full flex items-center justify-between px-4 py-2.5 border rounded-lg text-sm transition', form.status === 2 ? 'border-[#1A3458] text-[#1A3458] font-medium shadow-sm bg-blue-50/30' : 'border-gray-200 text-gray-600 hover:bg-gray-50']">
                  Не дозвон
                  <div :class="['w-4 h-4 rounded flex items-center justify-center', form.status === 2 ? 'bg-[#1A3458]' : 'bg-gray-200']">
                    <svg v-if="form.status === 2" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                </button>
              </div>
            </div>

            <!-- 4. TOTAL VA CHEGIRMA -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Jami Narx -->
              <div>
                <label class="block text-xs font-medium text-gray-500 mb-1.5">Narxi, so'm</label>
                <div class="w-full px-4 py-2.5 border-2 border-[#1A3458] rounded-md text-sm text-[#1A3458] font-bold flex justify-between items-center bg-white shadow-[0_0_0_2px_rgba(26,52,88,0.1)]">
                  <span>{{ formatPrice(calculatedTotal) }} so'm</span>
                  <span class="text-xs text-[#1A3458] font-medium">Готово</span>
                </div>
              </div>

              <!-- Chegirma -->
              <div class="relative">
                <label class="block text-xs font-medium text-gray-500 mb-1.5">Chegirma</label>
                <div @click="(isCreating || activeId) && (isDiscountOpen = !isDiscountOpen)" :class="['w-full px-4 py-2.5 rounded-lg text-sm flex items-center justify-between transition-colors shadow-sm relative z-10', 'bg-[#1A3458] text-white cursor-pointer']">
                  <span class="font-medium tracking-wide truncate pr-2">
                    {{
                      form.discount_id
                          ? (discountsResponse?.data?.find(d => d.id === form.discount_id)?.name_uz || 'Chegirma')
                          : 'Chegirmasiz'
                    }}
                  </span>
                  <svg :class="['w-4 h-4 transition-transform duration-200 shrink-0', isDiscountOpen ? 'rotate-180' : '']" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
                </div>

                <div v-if="isDiscountOpen" class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-50 max-h-60 overflow-y-auto">
                  <div @click="setDiscount(null)" class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors" :class="form.discount_id === null ? 'bg-gray-50 font-medium' : ''">Chegirmasiz</div>

                  <div v-for="d in discountsResponse?.data || []" :key="d.id" @click="setDiscount(d.id)" class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors" :class="form.discount_id === d.id ? 'bg-gray-50 font-medium' : ''">
                    {{ d.name_uz || d.name_ru }} ({{ d.value }}{{ d.value_type === 'percent' ? '%' : ' UZS' }})
                  </div>
                </div>

                <div v-if="isDiscountOpen" @click="isDiscountOpen = false" class="fixed inset-0 z-40"></div>
              </div>
            </div>

            <!-- ACTION BUTTONS -->
            <div class="pt-6 flex flex-col md:flex-row gap-3">
              <button v-if="isCreating || activeId" type="button" @click="submitData" :disabled="isLoading || !selectedCustomer || selectedProducts.length === 0" class="bg-[#1A3458] text-white px-6 py-2.5 rounded-md shadow-sm hover:bg-[#2a4165] transition font-medium flex items-center justify-center gap-2.5 disabled:opacity-50 cursor-pointer flex-1 md:flex-none">
                <span>Сохранить сделку</span>
                <svg v-if="isLoading" class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              </button>

              <template v-if="!isCreating && activeId">
                <button type="button" @click="handleAction('delete')" :disabled="isLoading" class="bg-red-100 text-red-600 px-6 py-2.5 rounded-md shadow-sm hover:bg-red-200 transition font-medium flex items-center justify-center disabled:opacity-70 flex-1 md:flex-none">
                  Удалить сделку
                </button>
              </template>
            </div>

          </div>
        </div>

        <!-- Bosh sahifa kutilmasi (Mijoz tanlanmagan) -->
        <div v-if="!isCreating && !activeId" class="flex flex-col items-center justify-center py-20 text-gray-400">
          <svg class="w-16 h-16 mb-4 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
          <p class="text-sm">Bitim tafsilotlarini ko'rish uchun chapdagi ro'yxatdan tanlang<br>yoki yangi bitim yarating.</p>
        </div>

      </div>
    </div>

  </div>
</template>

<script setup>
definePageMeta({ middleware: 'auth' })
import { ref, reactive, computed } from 'vue'

const { baseUrl } = useAuth()
const { showToast } = useToast()
const csrfToken = useCookie('XSRF-TOKEN').value


const { data: dealsResponse, pending, refresh } = await useFetch(`${baseUrl}/api/settings/list/deals/1?sort_column=id&sort_type=desc&tjoin[0]=customers&tjoin[1]=users`, {
  server: false, lazy: true, credentials: 'include', headers: { 'Accept': 'application/json' }
})
const { data: discountsResponse } = await useFetch(`${baseUrl}/api/settings/list/discounts/1`, {
  server: false, credentials: 'include', headers: { 'Accept': 'application/json' }
})
const { data: usersResponse } = await useFetch(`${baseUrl}/api/settings/list/users/1`, {
  server: false, credentials: 'include', headers: { 'Accept': 'application/json' }
})

const isCreating = ref(false)
const activeId = ref(null)
const isLoading = ref(false)
const isDiscountOpen = ref(false)

const getStatusLabel = (s) => {
  const map = { 1: 'Jarayonda', 20: 'Yetkazib berildi', 5: 'Bekor qilindi', 2: 'Не дозвон' }
  return map[s] || s || 'Noma\'lum'
}

const formatPrice = (p) => {
  return p
}

const getProductImage = (prod) => {
  if (prod?.main_image?.link) return prod.main_image.link;
  if (typeof prod?.main_image === 'string' && prod.main_image) return prod.main_image;

  if (typeof prod.image === 'string' && prod.image) return prod.image;
  if (typeof prod.link === 'string' && prod.link) return prod.link;

  const files = prod.files || prod.file;
  if (Array.isArray(files) && files.length > 0) {
    return files[0].link || files[0].image || null;
  }
  return null;
}

const form = reactive({
  discount_id: null,
  status: 1,
  user_id: null,
})

const selectedCustomer = ref(null)
const selectedProducts = ref([])

const setDiscount = (id) => {
  form.discount_id = id
  isDiscountOpen.value = false
}

const customerQuery = ref('')
const customerSearchResults = ref(null)
const isCustomerSearching = ref(false)
let customerSearchTimeout = null

const productQuery = ref('')
const productSearchResults = ref(null)
const isProductSearching = ref(false)
let productSearchTimeout = null

const searchCustomers = () => {
  clearTimeout(customerSearchTimeout)
  if (customerQuery.value.length < 2) {
    customerSearchResults.value = null
    return
  }
  isCustomerSearching.value = true
  customerSearchTimeout = setTimeout(async () => {
    try {
      const res = await $fetch(`${baseUrl}/api/settings/list/customers/1?search=${encodeURIComponent(customerQuery.value)}`, { credentials: 'include' })
      customerSearchResults.value = res.data || []
    } catch(e) {
      customerSearchResults.value = []
    } finally {
      isCustomerSearching.value = false
    }
  }, 500)
}

const selectCustomer = (cust) => {
  selectedCustomer.value = cust
  customerQuery.value = ''
  customerSearchResults.value = null
}

const searchProducts = () => {
  clearTimeout(productSearchTimeout)
  if (productQuery.value.length < 2) {
    productSearchResults.value = null
    return
  }
  isProductSearching.value = true
  productSearchTimeout = setTimeout(async () => {
    try {
      const res = await $fetch(`${baseUrl}/api/settings/list/products/1?tjoin[0]=files&search=${encodeURIComponent(productQuery.value)}`, { credentials: 'include' })
      productSearchResults.value = res.data || []
    } catch(e) {
      productSearchResults.value = []
    } finally {
      isProductSearching.value = false
    }
  }, 500)
}

const addProduct = (prod) => {
  selectedProducts.value.push({...prod})
  productQuery.value = ''
  productSearchResults.value = null
}

const removeProduct = (idx) => {
  selectedProducts.value.splice(idx, 1)
}

const calculatedTotal = computed(() => {
  let subtotal = selectedProducts.value.reduce((sum, p) => sum + (Number(p.price) || 0), 0)

  if (form.discount_id) {
    const d = discountsResponse.value?.data?.find(x => x.id === form.discount_id)
    if (d) {
      if (d.value_type === 'percent') {
        subtotal = subtotal - (subtotal * (Number(d.value) / 100))
      } else {
        subtotal = subtotal - Number(d.value)
      }
    }
  }
  return subtotal > 0 ? subtotal : 0
})

const resetForm = () => {
  form.discount_id = null
  form.status = 1
  form.user_id = null
  selectedCustomer.value = null
  selectedProducts.value = []
  customerQuery.value = ''
  customerSearchResults.value = null
  productQuery.value = ''
  productSearchResults.value = null
}

const openCreateForm = () => {
  activeId.value = null
  isCreating.value = true
  resetForm()
}

const closeForm = () => {
  isCreating.value = false
  activeId.value = null
}

const viewDeal = async (deal) => {
  isCreating.value = false
  activeId.value = deal.id
  resetForm()

  try {
    const res = await $fetch(`${baseUrl}/api/settings/view/deals/${deal.id}?relation[0]=customer&relation[1]=orders.product.mainImage`, { credentials: 'include' })
    const d = res.data || deal

    if (d.customer) selectedCustomer.value = d.customer

    form.discount_id = d.discount_id !== undefined ? d.discount_id : null
    form.status = d.status !== undefined ? Number(d.status) : 1
    form.user_id = d.user_id !== undefined ? d.user_id : null

    if (d.products) {
      selectedProducts.value = d.products
    } else if (d.orders) {
      selectedProducts.value = d.orders.map(o => {
        const prod = o.product || {}
        return {
          ...prod,
          main_image: o.main_image || prod.main_image || null
        }
      }).filter(Boolean)
    }

  } catch(e) {
    showToast("Ma'lumotni o'qishda xatolik yuz berdi", 4000, 'orange')
  }
}

const submitData = async () => {
  if (!selectedCustomer.value || selectedProducts.value.length === 0) return
  isLoading.value = true

  const { data: userData } = await useFetch(`${baseUrl}/api/me`, {
    credentials: 'include',
    headers: { 'Accept': 'application/json' }
  })
  const sessionUserId = userData.value?.data?.id || userData.value?.id

  const payload = {
    customer_id: selectedCustomer.value.id,
    product_ids: selectedProducts.value.map(p => p.id),
    discount_id: form.discount_id,
    price: calculatedTotal.value,
    status: form.status,
    user_id: form.user_id ? form.user_id : sessionUserId
  }

  try {
    let response;
    if (activeId.value) {
      response = await $fetch(`${baseUrl}/api/settings/update/deals/${activeId.value}?mtable=orders`, {
        method: 'PATCH',
        body: payload,
        credentials: 'include',
        headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
      })
    } else {
      response = await $fetch(`${baseUrl}/api/settings/create/deals?mtable=orders`, {
        method: 'POST',
        body: payload,
        credentials: 'include',
        headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
      })
    }

    showToast(response?.message || "Muvaffaqiyatli saqlandi!", 4000, 'green')
    closeForm()
    await refresh()
  } catch (error) {
    showToast(error.data?.message || "Saqlashda xatolik yuz berdi", 4000, 'orange')
  } finally {
    isLoading.value = false
  }
}

const handleAction = async (actionType) => {
  if (!confirm("Haqiqatan ham o'chirmoqchimisiz?")) return
  isLoading.value = true
  try {
    await $fetch(`${baseUrl}/api/settings/delete/deals/${activeId.value}`, {
      method: 'DELETE',
      credentials: 'include',
      headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
    })
    showToast("Muvaffaqiyatli o'chirildi", 4000, 'green')
    closeForm()
    await refresh()
  } catch (error) {
    showToast(error.data?.message || "Xatolik yuz berdi", 4000, 'orange')
  } finally {
    isLoading.value = false
  }
}

const isUserOpen = ref(false)

const setUser = (id) => {
  form.user_id = id
  isUserOpen.value = false
}
</script>