  <template>
    <div class="flex-1 w-full flex flex-col gap-6 relative">

      <ClientOnly>
        <Teleport to="#header-actions">
          <button @click="openCreateForm" class="bg-[#1A3458] text-white px-4 py-1.5 rounded-md text-sm flex items-center gap-2 hover:bg-[#2a4165] transition shadow-sm">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
            Новая сделка (Bitim)
          </button>
        </Teleport>
      </ClientOnly>

      <!-- ================= YANGI MIJOZ YARATISH KICHIK MODALI ================= -->
      <div v-if="isCustomerCreateModalOpen" class="fixed inset-0 z-[200] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/50 backdrop-blur-[1px] transition-opacity" @click="isCustomerCreateModalOpen = false"></div>
        <div class="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl p-6 z-10 border border-gray-100" @click.stop>
          <div class="flex items-center justify-between pb-3 mb-5 border-b border-gray-200">
            <h3 class="text-base font-bold text-[#1A3458]">Создание нового клиента (Mijoz)</h3>
            <button type="button" @click="isCustomerCreateModalOpen = false" class="text-gray-400 hover:text-red-500 transition-colors p-1">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          <CustomerForm
              :activeId="null"
              :initialQuery="customerQuery"
              @saved="onNewCustomerCreated"
          />
        </div>
      </div>

      <!-- ================= YANGI CHEGIRMA YARATISH KICHIK MODALI ================= -->
      <div v-if="isDiscountCreateModalOpen" class="fixed inset-0 z-[200] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/50 backdrop-blur-[1px] transition-opacity" @click="isDiscountCreateModalOpen = false"></div>
        <div class="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl p-6 z-10 border border-gray-100" @click.stop>
          <div class="flex items-center justify-between pb-3 mb-5 border-b border-gray-200">
            <h3 class="text-base font-bold text-[#1A3458]">Создание новой скидки</h3>
            <button type="button" @click="isDiscountCreateModalOpen = false" class="text-gray-400 hover:text-red-500 transition-colors p-1">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          <DiscountForm
              :activeId="null"
              :initialName="discountSearchQuery"
              @saved="onNewDiscountCreated"
          />
        </div>
      </div>

      <!-- ================= YANGI TEG YARATISH KICHIK MODALI ================= -->
      <div v-if="isTagCreateModalOpen" class="fixed inset-0 z-[200] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/50 backdrop-blur-[1px] transition-opacity" @click="isTagCreateModalOpen = false"></div>
        <div class="relative bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 z-10 border border-gray-100" @click.stop>
          <div class="flex items-center justify-between pb-3 mb-5 border-b border-gray-200">
            <h3 class="text-base font-bold text-[#1A3458]">Создание нового тега</h3>
            <button type="button" @click="isTagCreateModalOpen = false" class="text-gray-400 hover:text-red-500 transition-colors p-1">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          <TagForm
              :activeId="null"
              :initialName="tagSearchQuery"
              @saved="onNewTagCreated"
          />
        </div>
      </div>

      <!-- ====================================================================== -->

      <!-- UPDATE LOADER (3 ta nuqta) -->
      <div v-if="isUpdatingDeal" class="fixed inset-0 bg-white/70 backdrop-blur-[1px] z-[100] flex items-center justify-center transition-opacity duration-300">
        <div class="flex gap-3 bg-white px-6 py-4 rounded-full shadow-lg border border-gray-100">
          <div class="w-3.5 h-3.5 rounded-full animate-bounce" style="background-color: #1A3458; animation-delay: 0s;"></div>
          <div class="w-3.5 h-3.5 rounded-full animate-bounce" style="background-color: #1A3458; animation-delay: 0.15s;"></div>
          <div class="w-3.5 h-3.5 rounded-full animate-bounce" style="background-color: #1A3458; animation-delay: 0.3s;"></div>
        </div>
      </div>

      <div class="flex flex-col lg:flex-row gap-6 items-start h-[calc(100vh-140px)] min-h-[600px] relative">

        <!-- ================== YUKLANISH HOLATI ================== -->
        <div v-if="pending || stagesPending" class="flex-1 w-full flex items-center justify-center text-gray-500 py-10">
          Загрузка данных...
        </div>

        <!-- ================== KANBAN DOSKA (GORIZONTAL USTUNLAR - HAMMA DOSKA) ================== -->
        <div
            v-show="!(pending || stagesPending) && !isCreating && !activeId"
            ref="boardContainer"
            class="flex-1 w-full h-full overflow-auto flex items-start gap-4 pb-4 px-1 select-none hide-scrollbar"
        >
          <div
              v-for="stage in stagesWithDeals"
              :key="stage.id"
              class="w-[300px] xl:w-[320px] shrink-0 flex flex-col gap-4 h-full border border-[#879AAD] rounded-2xl shadow-[0_4px_12px_rgba(135,154,173,0.25)] p-3 bg-white"
          >
            <!-- USTUN TEPASI -->
            <div class="bg-[#F3F4F6] border border-gray-200 rounded-lg p-3 flex flex-col gap-3 shadow-sm shrink-0">
              <h3 class="font-bold text-gray-800 text-sm flex items-center gap-1.5">
                <span class="w-1.5 h-1.5 bg-gray-500 rounded-full"></span>
                {{ stage.name_uz || stage.name_ru }}
              </h3>
              <div class="flex gap-2">
                <div class="flex-1 bg-white border border-gray-200 rounded p-2 flex flex-col">
                  <span class="text-[10px] text-gray-500 uppercase">сделка:</span>
                  <span class="font-bold text-gray-900 text-sm">{{ stage.count }}</span>
                </div>
                <div class="flex-[1.5] bg-white border border-gray-200 rounded p-2 flex flex-col min-w-0">
                  <span class="text-[10px] text-gray-500 uppercase truncate">на сумму:</span>
                  <span class="font-bold text-gray-900 text-sm whitespace-nowrap">
                    {{ formatPrice(stage.totalSum).length > 15 ? formatPrice(stage.totalSum).slice(0, 15) + '...' : formatPrice(stage.totalSum) }}
                  </span>
                </div>
              </div>
            </div>

            <!-- SHU USTUNGA TEGISHLI BITIMLAR RO'YXATI (SORTABLE ZONE) -->
            <div :data-stage-id="stage.id" class="deal-list-container flex flex-col gap-3 overflow-y-auto pr-1 pb-4 h-full hide-scrollbar" @wheel.stop>

              <div v-if="stage.deals.length === 0" class="text-center text-xs text-gray-400 py-4 empty-placeholder">
                Сделок пока нет
              </div>

              <!-- BITIM KARTOCHKASI -->
              <div
                  v-for="deal in stage.deals"
                  :key="deal.id"
                  :data-deal-id="deal.id"
                  @click="viewDeal(deal)"
                  class="deal-card cursor-pointer"
                  :class="[
                    'w-full flex flex-col p-3 !pt-2 rounded-xl border text-left transition-all shadow-sm shrink-0',
                    activeId === deal.id ? 'ring-2 ring-[#1A3458]' : '',
                    getDealColorClass(stage.name_ru || stage.name_uz)
                  ]"
              >
                <div class="flex items-start justify-between mb-1.5">
                  <span class="font-bold text-gray-900 text-base truncate pr-2 pointer-events-none">{{ deal.name || 'User' }}</span>
                  <span class="font-bold text-gray-900 text-base pointer-events-none">№{{ deal.view_id }}</span>
                </div>

                <div class="bg-white rounded-lg p-2.5 !pt-2 mb-2.5 border border-gray-100 shadow-sm flex flex-col gap-0.5 pointer-events-none">
                  <span class="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">на сумму:</span>
                  <span class="font-bold text-gray-900 text-base whitespace-nowrap">
                   {{ formatPrice(deal.price).length > 15 ? formatPrice(deal.price).slice(0, 15) + '...' : formatPrice(deal.price) }}
                </span>
                </div>

                <div class="flex flex-wrap items-center gap-2 mb-2.5 pointer-events-none">
                  <span class="bg-[#1A3458] text-white text-[11px] px-2.5 py-1 rounded-md font-medium">{{ deal?.phone || 'N/A' }}</span>
                  <span class="bg-[#1A3458] text-white text-[11px] px-2.5 py-1 rounded-md font-medium">{{ getStatusLabel(deal.status) }}</span>
                </div>

                <!-- FIGMA DESIGN: Teg va Sana/Vaqt (Inline) -->
                <div class="flex items-center justify-between mt-auto pointer-events-none">
                  <span v-if="deal?.tag_name" class="text-[11px] px-2 py-0.5 rounded border border-black/10 text-gray-700 bg-white/40 truncate max-w-[120px]">
                    #{{ deal?.tag_name }}
                  </span>
                  <span v-else class="text-[11px] px-2 py-0.5 rounded border border-dashed border-black/10 text-gray-400">
                    #tag
                  </span>
                  <div class="text-[11px] text-gray-500 font-medium whitespace-nowrap">
                    {{ formatCardDate(deal.created_at || deal.created_time) }}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        <!-- ================== DRAGGABLE CUSTOM SCROLLBAR ================== -->
        <div
            v-if="!(pending || stagesPending) && !isCreating && !activeId"
            v-show="showCustomScroll"
            class="fixed bottom-6 right-6 lg:right-10 bg-white border border-gray-300 rounded-lg shadow-[0_4px_15px_rgba(0,0,0,0.1)] z-50 h-10 w-[250px] overflow-hidden"
        >
          <div ref="scrollTrack" class="w-full h-full relative cursor-pointer" @click="handleTrackClick">
            <div
                ref="scrollThumb"
                class="absolute top-1 bottom-1 bg-[#1A3458] rounded cursor-grab active:cursor-grabbing hover:bg-[#2a4165] transition-colors shadow-sm"
                :style="{ width: thumbWidth + 'px', transform: `translateX(${thumbPosition}px)` }"
                @mousedown.stop.prevent="startScrollDrag"
                @touchstart.stop.prevent="startScrollDrag"
            ></div>
          </div>
        </div>

        <!-- ================== FIGMA UYGUNLASH: FORMA OCHILGANDA CHAPDA FAKAT O'SHA STAGE USTUNI, O'NGDA FORMA ================== -->
        <div v-if="isCreating || activeId" class="flex-1 w-full h-full flex flex-col lg:flex-row gap-6 items-start overflow-hidden">

          <!-- 1. CHAP TOMON: FAQAT O'SHA BITIMNING STAGE (BOSQICH) USTUNI -->
          <div
              v-if="activeStage"
              class="w-[300px] xl:w-[320px] shrink-0 flex flex-col gap-4 h-full border border-[#879AAD] rounded-2xl shadow-[0_4px_12px_rgba(135,154,173,0.25)] p-3 bg-white overflow-x-hidden"
          >
            <!-- USTUN TEPASI -->
            <div class="bg-[#F3F4F6] border border-gray-200 rounded-lg p-3 flex flex-col gap-3 shadow-sm shrink-0">
              <h3 class="font-bold text-gray-800 text-sm flex items-center gap-1.5">
                <span class="w-1.5 h-1.5 bg-gray-500 rounded-full"></span>
                {{ activeStage.name_uz || activeStage.name_ru }}
              </h3>
              <div class="flex gap-2">
                <div class="flex-1 bg-white border border-gray-200 rounded p-2 flex flex-col">
                  <span class="text-[10px] text-gray-500 uppercase">сделка:</span>
                  <span class="font-bold text-gray-900 text-sm">{{ activeStage.count }}</span>
                </div>
                <div class="flex-[1.5] bg-white border border-gray-200 rounded p-2 flex flex-col min-w-0">
                  <span class="text-[10px] text-gray-500 uppercase truncate">на сумму:</span>
                  <span class="font-bold text-gray-900 text-sm whitespace-nowrap">
            {{ formatPrice(activeStage.totalSum).length > 15 ? formatPrice(activeStage.totalSum).slice(0, 15) + '...' : formatPrice(activeStage.totalSum) }}
          </span>
                </div>
              </div>
            </div>

            <!-- SHU STAGE'DAGI BITIMLAR -->
            <div class="flex flex-col gap-3 overflow-y-auto px-1 pt-2 pb-4 h-full hide-scrollbar">
              <div
                  v-for="deal in activeStage.deals"
                  :key="deal.id"
                  @click="viewDeal(deal)"
                  class="deal-card cursor-pointer transition-all mx-0.5"
                  :class="[
              'w-full flex flex-col p-3 !pt-2 rounded-xl border text-left shadow-sm shrink-0',
              activeId === deal.id ? `${getDealColorClass(activeStage.name_ru || activeStage.name_uz, true)} shadow-md !bg-opacity-95` : '',
              getDealColorClass(activeStage.name_ru || activeStage.name_uz)
            ]"
              >
                <div class="flex items-start justify-between mb-1.5">
                  <span class="font-bold text-gray-900 text-base truncate pr-2 pointer-events-none">{{ deal.name || 'User' }}</span>
                  <span class="font-bold text-gray-900 text-base pointer-events-none">№{{ deal.view_id }}</span>
                </div>

                <div class="bg-white rounded-lg p-2.5 mb-2.5 border border-gray-100 shadow-sm flex flex-col gap-0.5 pointer-events-none">
                  <span class="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">на сумму:</span>
                  <span class="font-bold text-gray-900 text-base whitespace-nowrap">
           {{ formatPrice(deal.price).length > 15 ? formatPrice(deal.price).slice(0, 15) + '...' : formatPrice(deal.price) }}
        </span>
                </div>

                <div class="flex flex-wrap items-center gap-2 mb-2.5 pointer-events-none">
                  <span class="bg-[#1A3458] text-white text-[11px] px-2.5 py-1 rounded-md font-medium">{{ deal?.phone || 'N/A' }}</span>
                  <span class="bg-[#1A3458] text-white text-[11px] px-2.5 py-1 rounded-md font-medium">{{ getStatusLabel(deal.status) }}</span>
                </div>

                <!-- FIGMA DESIGN: Teg va Sana/Vaqt (Inline) -->
                <div class="flex items-center justify-between mt-auto pointer-events-none">
                  <span v-if="deal.tag?.name || deal.tag?.name_uz || deal.tag?.name_ru" class="text-[11px] px-2 py-0.5 rounded border border-black/10 text-gray-700 bg-white/40 truncate max-w-[120px]">
                    #{{ deal.tag?.name || deal.tag?.name_uz || deal.tag?.name_ru }}
                  </span>
                  <span v-else class="text-[11px] px-2 py-0.5 rounded border border-dashed border-black/10 text-gray-400">
                    #tag
                  </span>
                  <div class="text-[11px] text-gray-500 font-medium whitespace-nowrap">
                    {{ formatCardDate(deal.created_at || deal.created_time) }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 2. O'NG TOMON: MA'LUMOTLAR VA FORMA -->
          <div class="flex-1 w-full bg-white border border-gray-200 rounded-xl shadow-sm relative h-full flex flex-col overflow-hidden">
            <div class="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white z-10 shrink-0">
              <h2 class="text-xl font-bold text-gray-900">Ma'lumotlar <span v-if="activeId" class="text-gray-400 text-base">#{{ activeId }}</span></h2>
              <button @click="closeForm" class="text-sm font-medium text-gray-500 hover:text-[#1A3458] transition-colors flex items-center gap-1.5 bg-gray-100 px-3 py-1.5 rounded-lg hover:bg-gray-200">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                Orqaga / Отменить
              </button>
            </div>

            <div class="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">

              <!-- XODIMGA BIRIKTIRISH (CUSTOM DROPDOWN) -->
              <div class="relative">
                <label class="block text-xs font-medium text-gray-500 mb-1.5">Xodimga biriktirish (Ixtiyoriy)</label>
                <div @click="isUserOpen = !isUserOpen" :class="['w-full px-4 py-2.5 rounded-lg text-sm flex items-center justify-between transition-colors shadow-sm relative z-10', 'bg-[#1A3458] text-white cursor-pointer']">
                  <span class="font-medium tracking-wide truncate pr-2">
                    {{
                      form.user_id
                          ? (usersResponse?.data?.find(u => u.id === form.user_id)?.name || usersResponse?.data?.find(u => u.id === form.user_id)?.email || 'Xodim')
                          : `O'zim (${userData?.name})`
                    }}
                  </span>
                  <svg :class="['w-4 h-4 transition-transform duration-200 shrink-0', isUserOpen ? 'rotate-180' : '']" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
                </div>

                <div v-if="isUserOpen" class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-50 max-h-60 overflow-y-auto">
                  <div @click="setUser(null)" class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors" :class="form.user_id === null ? 'bg-gray-50 font-medium' : ''">O'zim (Avtomatik)</div>

                  <div
                      v-for="u in (usersResponse?.data || []).filter(u => u.id !== (userData?.id || userData?.data?.id))"
                      :key="u.id" @click="setUser(u.id)" class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors" :class="form.user_id === u.id ? 'bg-gray-50 font-medium' : ''">
                    {{ u.name || u.email || ('ID: ' + u.id) }}
                  </div>
                </div>

                <div v-if="isUserOpen" @click="isUserOpen = false" class="fixed inset-0 z-40"></div>
              </div>

              <!-- 1. MIJOZ QIDIRUV VA MA'LUMOTI -->
              <div class="flex flex-col gap-3 border-b border-gray-100 pb-6">
                <div class="relative w-full" v-if="!selectedCustomer">
                  <label class="block text-xs font-medium text-gray-500 mb-1.5">Qidiruv (Mijoz ism yoki telefon raqami)</label>
                  <div class="relative">
                    <input type="text" v-model="customerQuery" @input="searchCustomers" placeholder="Mijozni qidirish..."
                           class="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-[#1A3458] text-sm" />
                    <svg v-if="isCustomerSearching" class="animate-spin h-4 w-4 text-[#1A3458] absolute right-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  </div>

                  <div v-if="customerQuery && customerSearchResults" class="absolute top-full left-0 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">
                    <div v-if="customerSearchResults.length === 0 && !isCustomerSearching" class="px-4 py-3 text-sm text-gray-500 flex items-center justify-between gap-2">
                      <span class="truncate">Не найдено "{{ customerQuery }}"</span>
                      <button
                          type="button"
                          @click.stop="openCustomerCreateModal"
                          class="bg-[#1A3458] text-white text-xs px-3 py-1.5 rounded-md hover:bg-[#2a4165] transition shrink-0 font-medium shadow-sm"
                      >
                        + Добавить
                      </button>
                    </div>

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
                      <button @click="selectedCustomer = null" class="text-xs text-[#1A3458] hover:underline">Изменить</button>
                    </div>
                  </div>
                  <div>
                    <label class="block text-xs font-medium text-gray-500 mb-1.5">Telefon raqam</label>
                    <div class="w-full px-4 py-3 border border-gray-200 rounded-md bg-gray-50 text-sm text-gray-900">
                      <span class="font-medium">{{ selectedCustomer.phone }}</span>
                    </div>
                  </div>
                  <div>
                    <label class="block text-xs font-medium text-gray-500 mb-1.5">Shahar / Manzil</label>
                    <div class="w-full px-4 py-3 border border-gray-200 rounded-md bg-gray-50 text-sm text-gray-900">
                      <span class="font-medium">{{ selectedCustomer.address || 'Kiritilmagan' }}</span>
                    </div>
                  </div>

                  <div>
                    <label class="block text-xs font-medium text-gray-500 mb-1.5">Vaqt / Время</label>
                    <div class="w-full border border-gray-200 rounded-md bg-gray-50 text-sm text-gray-900 flex items-center overflow-hidden">
                      <div class="px-4 py-3 border-r border-gray-200 font-medium shrink-0">
                        {{ formattedCreatedTime.date }}
                      </div>
                      <div class="px-4 py-3 font-medium flex-1">
                        {{ formattedCreatedTime.time }}
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              <!-- 2. MAHSULOT QIDIRUV VA RO'YXATI -->
              <div class="flex flex-col gap-4 border-b border-gray-100 pb-6">
                <div class="relative w-full">
                  <label class="block text-xs font-medium text-gray-500 mb-1.5">Mahsulot qo'shish (UID, Nomi, Modeli)</label>
                  <div class="relative">
                    <input type="text" v-model="productQuery" @input="searchProducts" placeholder="Mahsulot qidirish..."
                           class="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-[#1A3458] text-sm" />
                    <svg v-if="isProductSearching" class="animate-spin h-4 w-4 text-[#1A3458] absolute right-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  </div>

                  <div v-if="productQuery && productSearchResults" class="absolute top-full left-0 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">
                    <div v-if="productSearchResults.length === 0 && !isProductSearching" class="p-3 text-sm text-gray-500 text-center">Ma'lumot topilmadi</div>
                    <button v-for="prod in productSearchResults" :key="prod.id" @click="addProduct(prod)" class="w-full text-left p-3 hover:bg-gray-50 border-b border-gray-100 last:border-0 transition flex gap-3 items-center">

                      <img v-if="getProductImage(prod)" :src="`${baseUrl}/storage/images/sm/${getProductImage(prod)}`" class="w-10 h-10 object-cover rounded bg-gray-100" />
                      <div v-else class="w-10 h-10 bg-gray-100 rounded flex items-center justify-center text-gray-400 text-xs">img</div>

                      <div class="flex-1 min-w-0">
                        <div class="font-medium text-gray-800 text-sm truncate">{{ prod.name_uz || prod.name_ru }} | Model: {{ prod.model_name_uz || prod.model_name_ru }}</div>
                        <div class="text-gray-400 text-[11px]">ID {{ prod.uid || prod.id }}</div>
                      </div>
                      <span class="text-[#1A3458] font-bold text-sm shrink-0">{{ formatPrice(prod.price) }}</span>
                    </button>
                  </div>
                </div>

                <!-- Tanlangan Mahsulotlar Ro'yxati -->
                <div v-if="selectedProducts.length > 0" class="flex flex-col gap-3">
                  <div v-for="(prod, idx) in selectedProducts" :key="idx" class="w-full border border-gray-200 rounded-lg p-3 flex gap-4 items-center bg-gray-50 relative group">
                    <button @click="removeProduct(idx, prod)" class="absolute -top-2 -right-2 bg-red-100 text-red-600 w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow hover:bg-red-200">✕</button>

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
                      <span v-if="prod.old_price" class="text-gray-400 text-xs line-through">{{ formatPrice(prod.old_price) }}</span>
                      <span class="font-bold text-gray-900 text-sm whitespace-nowrap">{{ formatPrice(prod.price) }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 3. HOLAT VA BOSQICH (STATUS, STAGE & TAGS INLINE) -->
              <div class="flex flex-col gap-5 border-b border-gray-100 pb-6">

                <!-- Buyurtma holati -->
                <div>
                  <label class="block text-xs font-medium text-gray-500 mb-1.5">Buyurtma holati</label>
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <button @click="(form.status = 1)" :class="['w-full flex items-center justify-between px-4 py-2.5 border rounded-lg text-sm transition', form.status === 1 ? 'border-[#1A3458] text-[#1A3458] font-medium shadow-sm bg-blue-50/30' : 'border-gray-200 text-gray-600 hover:bg-gray-50']">
                      Jarayonda
                      <div :class="['w-4 h-4 rounded flex items-center justify-center', form.status === 1 ? 'bg-[#1A3458]' : 'bg-gray-200']">
                        <svg v-if="form.status === 1" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
                      </div>
                    </button>
                    <button @click="(form.status = 20)" :class="['w-full flex items-center justify-between px-4 py-2.5 border rounded-lg text-sm transition', form.status === 20 ? 'border-[#1A3458] text-[#1A3458] font-medium shadow-sm bg-blue-50/30' : 'border-gray-200 text-gray-600 hover:bg-gray-50']">
                      Yetkazib berildi
                      <div :class="['w-4 h-4 rounded flex items-center justify-center', form.status === 20 ? 'bg-[#1A3458]' : 'bg-gray-200']">
                        <svg v-if="form.status === 20" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
                      </div>
                    </button>
                    <button @click="(form.status = 5)" :class="['w-full flex items-center justify-between px-4 py-2.5 border rounded-lg text-sm transition', form.status === 5 ? 'border-[#1A3458] text-[#1A3458] font-medium shadow-sm bg-blue-50/30' : 'border-gray-200 text-gray-600 hover:bg-gray-50']">
                      Bekor qilindi
                      <div :class="['w-4 h-4 rounded flex items-center justify-center', form.status === 5 ? 'bg-[#1A3458]' : 'bg-gray-200']">
                        <svg v-if="form.status === 5" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
                      </div>
                    </button>
                  </div>
                </div>

                <!-- Mahsulot holati (Stage) va Teg (Tag) YONMA-YON (INLINE) -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <!-- Mahsulot holati (Stage) -->
                  <div class="relative w-full">
                    <label class="block text-xs font-medium text-gray-500 mb-1.5">Mahsulot holati (Bosqich)</label>
                    <div @click="isStageOpen = !isStageOpen" :class="['w-full px-4 py-2.5 rounded-lg text-sm flex items-center justify-between transition-colors shadow-sm relative z-10', 'bg-[#1A3458] text-white cursor-pointer']">
                      <span class="font-medium tracking-wide truncate pr-2">
                        {{
                          form.stage_id
                              ? (stagesResponse?.data?.find(s => s.id === form.stage_id)?.name_uz || stagesResponse?.data?.find(s => s.id === form.stage_id)?.name_ru || 'Tanlang')
                              : "Bosqichni tanlang"
                        }}
                      </span>
                      <svg :class="['w-4 h-4 transition-transform duration-200 shrink-0', isStageOpen ? 'rotate-180' : '']" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
                    </div>

                    <div v-if="isStageOpen" class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-50 max-h-60 overflow-y-auto">
                      <div v-for="stage in stagesResponse?.data || []" :key="stage.id" @click="setStage(stage.id)" class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors" :class="form.stage_id === stage.id ? 'bg-gray-50 font-medium' : ''">
                        {{ stage.name_uz || stage.name_ru }}
                      </div>
                    </div>
                    <div v-if="isStageOpen" @click="isStageOpen = false" class="fixed inset-0 z-40"></div>
                  </div>

                  <!-- Teg (Tags Select2 style) -->
                  <div :class="['relative w-full', openDropdown === 'tag' ? 'z-50' : 'z-10']">
                    <label class="block text-xs font-medium text-gray-500 mb-1.5">Teg / Тег</label>
                    <div class="relative">
                      <div @click="toggleTagDropdown" class="w-full px-4 py-2.5 bg-[#1A3458] text-white rounded-lg text-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-50">
                        <span class="font-medium tracking-wide truncate pr-2">
                          {{
                            form.tag_id
                                ? (tagsResponse?.data?.find(t => t.id === form.tag_id)?.name || tagsResponse?.data?.find(t => t.id === form.tag_id)?.name_uz || tagsResponse?.data?.find(t => t.id === form.tag_id)?.name_ru || ('#' + form.tag_id))
                                : 'Tanlang...'
                          }}
                        </span>
                        <svg :class="['w-4 h-4 transition-transform duration-200 shrink-0', openDropdown === 'tag' ? 'rotate-180' : '']" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
                      </div>

                      <div v-if="openDropdown === 'tag'" class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60]">
                        <!-- Qidiruv inputi (Select2 style) -->
                        <div class="px-3 pb-2 pt-1 border-b border-gray-100">
                          <input
                              ref="tagSearchInput"
                              v-model="tagSearchQuery"
                              type="text"
                              placeholder="Поиск тега..."
                              class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-[#1A3458] text-gray-900 bg-gray-50/50"
                              @click.stop
                          />
                        </div>

                        <!-- Ro'yxat -->
                        <div class="max-h-[200px] overflow-y-auto">
                          <template v-if="filteredTags.length > 0">
                            <div @click="setTag(null)" class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors" :class="form.tag_id === null ? 'bg-gray-50 font-medium' : ''">Tanlang...</div>
                            <div
                                v-for="item in filteredTags"
                                :key="item.id"
                                @click="setTag(item.id)"
                                class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors flex items-center justify-between"
                                :class="form.tag_id === item.id ? 'bg-gray-50 font-medium' : ''"
                            >
                              <span>{{ item.name || item.name_uz || item.name_ru || item.id }}</span>
                            </div>
                          </template>

                          <!-- Topilmasa: Not found + Sozdat knopkasi -->
                          <div v-else class="px-4 py-3 text-sm text-gray-500 flex items-center justify-between gap-2">
                            <span class="truncate">Не найдено "{{ tagSearchQuery }}"</span>
                            <button
                                type="button"
                                @click.stop="openTagCreateModal"
                                class="bg-[#1A3458] text-white text-xs px-3 py-1.5 rounded-md hover:bg-[#2a4165] transition shrink-0 font-medium shadow-sm"
                            >
                              + Создать
                            </button>
                          </div>
                        </div>
                      </div>

                      <div v-if="openDropdown === 'tag'" @click="openDropdown = null" class="fixed inset-0 z-40"></div>
                    </div>
                  </div>

                </div>

              </div>

              <!-- 4. TOTAL VA CHEGIRMA -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <!-- Jami Narx -->
                <div>
                  <label class="block text-xs font-medium text-gray-500 mb-1.5">Narxi, so'm</label>
                  <div class="w-full px-4 py-2.5 border-2 border-[#1A3458] rounded-md text-sm text-[#1A3458] font-bold flex justify-between items-center bg-white shadow-[0_0_0_2px_rgba(26,52,88,0.1)]">
                    <span>{{ formatPrice(calculatedTotal) }}</span>
                    <span class="text-xs text-[#1A3458] font-medium">Готово</span>
                  </div>
                </div>

                <!-- Chegirma -->
                <div :class="['relative', openDropdown === 'discount' ? 'z-50' : 'z-10']">
                  <label class="block text-[13px] font-medium text-gray-900 mb-2">Chegirma turi / Тип скидки</label>
                  <div class="relative">
                    <div @click="toggleDiscountDropdown" class="w-full px-4 py-3 bg-[#1A3458] text-white rounded-lg text-[15px] flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-50">
                      <span class="font-medium tracking-wide truncate pr-2">
                        {{ discountsResponse?.data?.find(t => t.id === form.discount_id)?.name_uz || discountsResponse?.data?.find(t => t.id === form.discount_id)?.name_ru || discountsResponse?.data?.find(t => t.id === form.discount_id)?.id || 'Tanlang...' }}
                      </span>
                      <svg :class="['w-4 h-4 transition-transform duration-200 shrink-0', openDropdown === 'discount' ? 'rotate-180' : '']" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
                    </div>

                    <div v-if="openDropdown === 'discount'" class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60]">
                      <!-- Qidiruv inputi (Select2 style) -->
                      <div class="px-3 pb-2 pt-1 border-b border-gray-100">
                        <input
                            ref="discountSearchInput"
                            v-model="discountSearchQuery"
                            type="text"
                            placeholder="Поиск скидки..."
                            class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-[#1A3458] text-gray-900 bg-gray-50/50"
                            @click.stop
                        />
                      </div>

                      <!-- Ro'yxat -->
                      <div class="max-h-[200px] overflow-y-auto">
                        <template v-if="filteredDiscounts.length > 0">
                          <div @click="setDiscount(null)" class="px-5 py-2.5 text-[15px] text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors" :class="form.discount_id === null ? 'bg-gray-50 font-medium' : ''">Tanlang...</div>
                          <div
                              v-for="item in filteredDiscounts"
                              :key="item.id"
                              @click="setDiscount(item.id)"
                              class="px-5 py-2.5 text-[15px] text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors flex items-center justify-between"
                              :class="form.discount_id === item.id ? 'bg-gray-50 font-medium' : ''"
                          >
                            <span>{{ item.name_uz || item.name_ru || item.id }}</span>
                            <span v-if="Number(item.value) > 0" class="text-xs text-gray-400">
                              ({{ item.value }}{{ item.value_type === 'percent' ? '%' : ' UZS' }})
                            </span>
                          </div>
                        </template>

                        <!-- Topilmasa: Not found + Sozdat knopkasi -->
                        <div v-else class="px-4 py-3 text-sm text-gray-500 flex items-center justify-between gap-2">
                          <span class="truncate">Не найдено "{{ discountSearchQuery }}"</span>
                          <button
                              type="button"
                              @click.stop="openDiscountCreateModal"
                              class="bg-[#1A3458] text-white text-xs px-3 py-1.5 rounded-md hover:bg-[#2a4165] transition shrink-0 font-medium shadow-sm"
                          >
                            + Создать
                          </button>
                        </div>
                      </div>
                    </div>

                    <div v-if="openDropdown === 'discount'" @click="openDropdown = null" class="fixed inset-0 z-40"></div>
                  </div>
                </div>

              </div>

              <!-- 5. IZOH (COMMENT) -->
              <div class="grid grid-cols-1 gap-4 pt-2">
                <div>
                  <label class="block text-xs font-medium text-gray-500 mb-1.5">Izoh / Комментарий</label>
                  <textarea
                      v-model="form.comment"
                      rows="3"
                      placeholder="Bitim bo'yicha qo'shimcha izoh yozing..."
                      class="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-[#1A3458] text-sm text-gray-900 resize-y"
                  ></textarea>
                </div>
              </div>

              <!-- ACTION BUTTONS -->
              <div class="pt-6 flex flex-col md:flex-row gap-3">
                <button type="button" @click="submitData" :disabled="isLoading || !selectedCustomer || selectedProducts.length === 0" class="bg-[#1A3458] text-white px-6 py-2.5 rounded-md shadow-sm hover:bg-[#2a4165] transition font-medium flex items-center justify-center gap-2.5 disabled:opacity-50 cursor-pointer flex-1 md:flex-none">
                  <span>Сохранить сделку</span>
                  <svg v-if="isLoading" class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                </button>

                <template v-if="!isCreating && activeId">
                  <button type="button" @click="isDeleting = true" :disabled="isLoading" class="bg-red-100 text-red-600 px-6 py-2.5 rounded-md shadow-sm hover:bg-red-200 transition font-medium flex items-center justify-center disabled:opacity-70 flex-1 md:flex-none">
                    Удалить сделку
                  </button>

                  <!-- YANGI KODI: -->
                  <!-- DeleteModal: -->
                  <div v-if="isDeleting" class="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-[1px]">
                    <div class="relative bg-white rounded-xl shadow-2xl w-full max-w-sm p-6 z-10 border border-gray-100" @click.stop>
                      <div class="flex items-center justify-between pb-3 mb-4 border-b border-gray-200">
                        <h3 class="text-base font-bold text-[#1A3458]">Вы действительно хотите удалить?</h3>
                        <button type="button" @click="isDeleting = false" class="text-gray-400 hover:text-red-500 transition-colors p-1">
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                      </div>

                      <div class="mb-5">
                        <label class="flex items-center gap-2 cursor-pointer group">
                          <input type="checkbox" v-model="isHardDelete" class="w-4 h-4 rounded border-gray-300 text-[#1A3458] focus:ring-[#1A3458] cursor-pointer" />
                          <span class="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">Удалить полностью</span>
                        </label>
                      </div>

                      <div class="flex gap-3">
                        <button type="button" @click="isDeleting = false" class="flex-1 bg-gray-100 text-gray-700 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-200 transition">
                          Отмена
                        </button>
                        <button type="button" @click="confirmDelete(isHardDelete)" class="flex-1 bg-[#1A3458] text-white py-2.5 rounded-lg text-sm font-medium hover:bg-[#2a4165] transition shadow-sm">
                          Удалить
                        </button>
                      </div>
                    </div>
                  </div>

                </template>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  </template>

  <script setup>
  definePageMeta({ middleware: 'auth' })
  import { ref, reactive, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'
  import Sortable from 'sortablejs'
  import DeleteModal from '~/components/DeleteModal.vue'
  import CustomerForm from '~/components/CustomerForm.vue'
  import DiscountForm from '~/components/DiscountForm.vue'
  import TagForm from '~/components/TagForm.vue'

  const isDeleting = ref(false)
  const isHardDelete = ref(false)
  const isCustomerCreateModalOpen = ref(false)

  const { baseUrl } = useAuth()
  const { showToast } = useToast()
  const csrfToken = useCookie('XSRF-TOKEN').value

  const page = 'deals'

  const isUpdatingDeal = ref(false)

  // Dropdownlarni boshqarish uchun
  const openDropdown = ref(null)

  //get user
  const userData = await fetchCurrentUser()
  const sessionUserId = userData?.data?.id || userData?.id

  // ================= DISCOUNT SEARCH & CREATE MODAL STATES =================
  const discountSearchQuery = ref('')
  const discountSearchInput = ref(null)
  const isDiscountCreateModalOpen = ref(false)

  // ================= TAG SEARCH & CREATE MODAL STATES =================
  const tagSearchQuery = ref('')
  const tagSearchInput = ref(null)
  const isTagCreateModalOpen = ref(false)

  const { data: stagesResponse, pending: stagesPending } = await useFetch(`${baseUrl}/api/settings/list/stages/1?sort_column=sort&sort_type=asc`, {
    server: false, lazy: true, credentials: 'include', headers: { 'Accept': 'application/json' }
  })
  // tjoin[2]=tags qo'shildi
  const { data: dealsResponse, pending, refresh } = await useFetch(`${baseUrl}/api/settings/list/deals/1?sort_column=id&sort_type=desc&tjoin[0]=customers&tjoin[1]=users&tjoin[2]=tags`, {
    server: false, lazy: true, credentials: 'include', headers: { 'Accept': 'application/json' }
  })
  const { data: discountsResponse, refresh: refreshDiscounts } = await useFetch(`${baseUrl}/api/settings/list/discounts/1`, {
    server: false, credentials: 'include', headers: { 'Accept': 'application/json' }
  })
  const { data: tagsResponse, refresh: refreshTags } = await useFetch(`${baseUrl}/api/settings/list/tags/1`, {
    server: false, credentials: 'include', headers: { 'Accept': 'application/json' }
  })

  let usersUrlParam = '?condition[id]='+sessionUserId
  if(userData?.position_id == 1 && userData?.role_id == 1) {
    usersUrlParam = '';
  }
  const { data: usersResponse } = await useFetch(`${baseUrl}/api/settings/list/users/1${usersUrlParam}`, {
    server: false, credentials: 'include', headers: { 'Accept': 'application/json' }
  })

  // Chegirmalarni qidiruv bo'yicha filtrlash
  const filteredDiscounts = computed(() => {
    const list = discountsResponse.value?.data || []
    if (!discountSearchQuery.value.trim()) return list
    const q = discountSearchQuery.value.toLowerCase()
    return list.filter(item =>
        (item.name_uz && item.name_uz.toLowerCase().includes(q)) ||
        (item.name_ru && item.name_ru.toLowerCase().includes(q))
    )
  })

  // Teglarni qidiruv bo'yicha filtrlash
  const filteredTags = computed(() => {
    const list = tagsResponse.value?.data || []
    if (!tagSearchQuery.value.trim()) return list
    const q = tagSearchQuery.value.toLowerCase()
    return list.filter(item =>
        (item.name && item.name.toLowerCase().includes(q)) ||
        (item.name_uz && item.name_uz.toLowerCase().includes(q)) ||
        (item.name_ru && item.name_ru.toLowerCase().includes(q))
    )
  })

  const toggleDiscountDropdown = async () => {
    if (openDropdown.value === 'discount') {
      openDropdown.value = null
    } else {
      openDropdown.value = 'discount'
      discountSearchQuery.value = ''
      await nextTick()
      discountSearchInput.value?.focus()
    }
  }

  const openDiscountCreateModal = () => {
    openDropdown.value = null
    isDiscountCreateModalOpen.value = true
  }

  const onNewDiscountCreated = async (newDiscountData) => {
    isDiscountCreateModalOpen.value = false
    await refreshDiscounts()

    if (newDiscountData && newDiscountData.id) {
      form.discount_id = newDiscountData.id
    } else if (discountsResponse.value?.data && discountsResponse.value.data.length > 0) {
      form.discount_id = discountsResponse.value.data[0].id
    }
    discountSearchQuery.value = ''
  }

  const toggleTagDropdown = async () => {
    if (openDropdown.value === 'tag') {
      openDropdown.value = null
    } else {
      openDropdown.value = 'tag'
      tagSearchQuery.value = ''
      await nextTick()
      tagSearchInput.value?.focus()
    }
  }

  const openTagCreateModal = () => {
    openDropdown.value = null
    isTagCreateModalOpen.value = true
  }

  const onNewTagCreated = async (newTagData) => {
    isTagCreateModalOpen.value = false
    await refreshTags()

    if (newTagData && newTagData.id) {
      form.tag_id = newTagData.id
    } else if (tagsResponse.value?.data && tagsResponse.value.data.length > 0) {
      form.tag_id = tagsResponse.value.data[0].id
    }
    tagSearchQuery.value = ''
  }

  const isCreating = ref(false)
  const activeId = ref(null)
  const isLoading = ref(false)
  const isStageOpen = ref(false)

  // ========= STAGE_ID BO'YICHA GROUP QILISH VA HISOBLASH =========
  const stagesWithDeals = computed(() => {
    const stages = stagesResponse.value?.data || []
    const deals = dealsResponse.value?.data || []

    return stages.map(stage => {
      const stageDeals = deals.filter(d => d.stage_id === stage.id)
      const totalSum = stageDeals.reduce((sum, d) => sum + (Number(d.price) || 0), 0)

      return {
        ...stage,
        deals: stageDeals,
        count: stageDeals.length,
        totalSum: totalSum
      }
    })
  })

  // Ochiq bo'lgan dealning stage ustunini topib beruvchi computed
  const activeStage = computed(() => {
    if (!activeId.value) return null
    const allDeals = dealsResponse.value?.data || []
    const currentDeal = allDeals.find(d => d.id === activeId.value)
    if (!currentDeal) return null
    return stagesWithDeals.value.find(s => s.id === currentDeal.stage_id) || null
  })

  // ========= DRAGGABLE SCROLL MANTIG'I =========
  const boardContainer = ref(null)
  const scrollTrack = ref(null)
  const scrollThumb = ref(null)

  const showCustomScroll = ref(false)
  const thumbWidth = ref(50)
  const thumbPosition = ref(0)
  let isScrollDragging = false
  let startX = 0
  let scrollLeftStart = 0

  const updateThumbPosition = () => {
    if (!boardContainer.value || !scrollTrack.value) return

    const board = boardContainer.value
    const track = scrollTrack.value
    const maxScroll = board.scrollWidth - board.clientWidth

    if (maxScroll <= 0) {
      showCustomScroll.value = false
      return
    }

    showCustomScroll.value = true

    const ratio = board.clientWidth / board.scrollWidth
    thumbWidth.value = Math.max(30, track.clientWidth * ratio)

    const scrollRatio = board.scrollLeft / maxScroll
    const maxThumbPosition = track.clientWidth - thumbWidth.value
    thumbPosition.value = scrollRatio * maxThumbPosition
  }

  onMounted(() => {
    nextTick(() => {
      if (boardContainer.value) {
        boardContainer.value.addEventListener('scroll', updateThumbPosition)
        updateThumbPosition()
      }
    })
    window.addEventListener('resize', updateThumbPosition)
  })

  onUnmounted(() => {
    if (boardContainer.value) {
      boardContainer.value.removeEventListener('scroll', updateThumbPosition)
    }
    window.removeEventListener('resize', updateThumbPosition)
  })

  const startScrollDrag = (e) => {
    isScrollDragging = true
    startX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX
    scrollLeftStart = boardContainer.value.scrollLeft

    document.addEventListener('mousemove', onScrollDrag)
    document.addEventListener('mouseup', stopScrollDrag)
    document.addEventListener('touchmove', onScrollDrag, { passive: false })
    document.addEventListener('touchend', stopScrollDrag)
  }

  const onScrollDrag = (e) => {
    if (!isScrollDragging || !boardContainer.value || !scrollTrack.value) return
    e.preventDefault()

    const currentX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX
    const deltaX = currentX - startX

    const track = scrollTrack.value
    const board = boardContainer.value

    const maxThumbPosition = track.clientWidth - thumbWidth.value
    const maxScroll = board.scrollWidth - board.clientWidth

    const scrollRatio = deltaX / maxThumbPosition
    board.scrollLeft = scrollLeftStart + (scrollRatio * maxScroll)
    updateThumbPosition()
  }

  const stopScrollDrag = () => {
    isScrollDragging = false
    document.removeEventListener('mousemove', onScrollDrag)
    document.removeEventListener('mouseup', stopScrollDrag)
    document.removeEventListener('touchmove', onScrollDrag)
    document.removeEventListener('touchend', stopScrollDrag)
  }

  const handleTrackClick = (e) => {
    if (e.target === scrollThumb.value) return

    const track = scrollTrack.value
    const board = boardContainer.value
    const clickX = e.offsetX
    const maxThumbPosition = track.clientWidth - thumbWidth.value
    const maxScroll = board.scrollWidth - board.clientWidth

    let targetThumbPos = clickX - (thumbWidth.value / 2)
    if (targetThumbPos < 0) targetThumbPos = 0
    if (targetThumbPos > maxThumbPosition) targetThumbPos = maxThumbPosition

    const scrollRatio = targetThumbPos / maxThumbPosition
    board.scrollTo({
      left: scrollRatio * maxScroll,
      behavior: 'smooth'
    })
  }


  // ========= KANBAN DRAG & DROP MANTIG'I (SORTABLEJS + AUTO-SCROLL) =========
  let sortableInstances = []

  const initSortable = () => {
    sortableInstances.forEach(inst => inst.destroy())
    sortableInstances = []

    const containers = document.querySelectorAll('.deal-list-container')

    containers.forEach(container => {
      const inst = Sortable.create(container, {
        group: 'kanban-deals',
        animation: 150,
        ghostClass: 'opacity-40',
        dragClass: 'rotate-2',
        delay: 100,
        delayOnTouchOnly: true,

        scroll: true,
        scrollSensitivity: 100,
        scrollSpeed: 20,
        bubbleScroll: true,

        onEnd: async (evt) => {
          const itemEl = evt.item
          const toEl = evt.to
          const fromEl = evt.from

          if (fromEl === toEl) return

          const dealId = itemEl.getAttribute('data-deal-id')
          const newStageId = toEl.getAttribute('data-stage-id')

          if (dealId && newStageId) {
            await updateDealStage(dealId, newStageId)
          }
        }
      })
      sortableInstances.push(inst)
    })
  }

  const updateDealStage = async (dealId, newStageId) => {
    isUpdatingDeal.value = true

    try {
      const viewRes = await $fetch(`${baseUrl}/api/settings/view/deals/${dealId}?relation[0]=orders`, {
        credentials: 'include',
        headers: { 'Accept': 'application/json' }
      })

      const d = viewRes.data || {}

      let productIds = []
      if (d.products) {
        productIds = d.products.map(p => p.id)
      } else if (d.orders) {
        productIds = d.orders.map(o => o.product_id || (o.product && o.product.id)).filter(Boolean)
      }

      const payload = {
        customer_id: d.customer_id,
        product_ids: productIds,
        discount_id: d.discount_id !== undefined ? d.discount_id : null,
        tag_id: d.tag_id !== undefined ? d.tag_id : null,
        price: d.price,
        status: d.status,
        user_id: d.user_id,
        stage_id: Number(newStageId),
        comment: d.comment,
      }

      const response = await $fetch(`${baseUrl}/api/settings/update/deals/${dealId}?mtable=orders`, {
        method: 'PATCH',
        body: payload,
        credentials: 'include',
        headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
      })

      showToast(response?.message || "Bitim bosqichi muvaffaqiyatli o'zgartirildi!", 4000, 'green')
      await refresh()
    } catch (error) {
      const status = error.response?.status || error.statusCode
      if (status === 422 && error.data?.errors) {
        const firstKey = Object.keys(error.data.errors)[0]
        showToast(`Xatolik: ${error.data.errors[firstKey][0]}`, 4000, 'orange')
      } else {
        showToast("Xatolik yuz berdi. Sahifani yangilang.", 4000, 'orange')
      }
      await refresh()
    } finally {
      isUpdatingDeal.value = false
    }
  }

  watch(stagesWithDeals, () => {
    nextTick(() => {
      setTimeout(updateThumbPosition, 300)
      initSortable()
    })
  }, { deep: true })

  onMounted(() => {
    if (boardContainer.value) {
      boardContainer.value.addEventListener('scroll', updateThumbPosition)
    }
    nextTick(() => {
      initSortable()
    })
  })

  onUnmounted(() => {
    if (boardContainer.value) {
      boardContainer.value.removeEventListener('scroll', updateThumbPosition)
    }
    window.removeEventListener('resize', updateThumbPosition)
    sortableInstances.forEach(inst => inst.destroy())
  })

  const getStatusLabel = (s) => {
    const map = { 1: 'Jarayonda', 20: 'Yetkazib berildi', 5: 'Bekor qilindi', 0: 'Nofaol' }
    return map[s] || s || 'Noma\'lum'
  }

  const getDealColorClass = (name, hover=false) => {
    const n = (name || '').toLowerCase()
    if(hover) {
      if (n.includes('реклама')) return 'border-2 border-blue-300'
      if (n.includes('шоурум')) return 'border-2 border-green-300'
      if (n.includes('не дозвон')) return 'border-2 border-orange-300'
      if (n.includes('решение')) return 'border-2 border-red-300'
      return 'border-2 border-[#cbcbcd]'
    } else {
      if (n.includes('реклама')) return 'bg-blue-50 border-blue-200 hover:bg-blue-100'
      if (n.includes('шоурум')) return 'bg-green-50 border-green-200 hover:bg-green-100'
      if (n.includes('не дозвон')) return 'bg-orange-50 border-orange-200 hover:bg-orange-100'
      if (n.includes('решение')) return 'bg-red-50 border-red-200 hover:bg-red-100'
      return 'bg-[#F3F4F6] border-[#cbcbcd] hover:bg-[#E1E1E3]'
    }
  }

  const formatPrice = (p) => {
    return String(p ?? 0)
  }

  // Kartochka uchun sana va vaqtni qisqa formatda chiqarish
  const formatCardDate = (raw) => {
    const d = raw ? new Date(typeof raw === 'number' && raw < 10000000000 ? raw * 1000 : raw) : new Date()

    if (isNaN(d.getTime())) {
      const parts = String(raw).split(' ')
      const datePart = (parts[0] || '').split('-').reverse().join('.')
      const timePart = (parts[1] || '').slice(0, 5)
      return datePart ? `${datePart}${timePart ? ' ' + timePart : ''}` : '—'
    }

    const day = String(d.getDate()).padStart(2, '0')
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const year = d.getFullYear() // <-- Yil qo'shildi
    const hours = String(d.getHours()).padStart(2, '0')
    const minutes = String(d.getMinutes()).padStart(2, '0')

    return `${day}.${month}.${year} ${hours}:${minutes}` // <-- Yil o'rtaga qo'shildi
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
    tag_id: null,
    status: 1,
    stage_id: null,
    user_id: null,
    comment: '',
  })

  const selectedCustomer = ref(null)
  const selectedProducts = ref([])
  const deletedProductOrderIds = ref([])

  const setDiscount = (id) => {
    form.discount_id = id
    openDropdown.value = null
  }

  const setTag = (id) => {
    form.tag_id = id
    openDropdown.value = null
  }

  const setStage = (id) => {
    form.stage_id = id
    isStageOpen.value = false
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
        const res = await $fetch(`${baseUrl}/api/settings/list/customers/1?condition[status]=1&search[name]=${encodeURIComponent(customerQuery.value)}&search[phone]=${encodeURIComponent(customerQuery.value)}`, { credentials: 'include' })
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

  const openCustomerCreateModal = () => {
    isCustomerCreateModalOpen.value = true
  }

  const onNewCustomerCreated = async (newCustData, formPayload) => {
    isCustomerCreateModalOpen.value = false

    if (newCustData && newCustData.id) {
      selectedCustomer.value = newCustData
    } else {
      try {
        const res = await $fetch(`${baseUrl}/api/settings/list/customers/1?sort_column=id&sort_type=desc`, {
          credentials: 'include',
          headers: { 'Accept': 'application/json' }
        })
        if (res?.data && res.data.length > 0) {
          selectedCustomer.value = res.data[0]
        }
      } catch (e) {
        console.error("Yangi mijozni yuklashda xatolik:", e)
      }
    }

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
        const res = await $fetch(`${baseUrl}/api/settings/list/products/1?tjoin[0]=files&search[name_uz]=${encodeURIComponent(productQuery.value)}&search[name_ru]=${encodeURIComponent(productQuery.value)}&search[model_name_uz]=${encodeURIComponent(productQuery.value)}&search[model_name_ru]=${encodeURIComponent(productQuery.value)}`, { credentials: 'include' })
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

  const removeProduct = (idx, prod) => {
    if (prod.order_id) {
      deletedProductOrderIds.value.push(prod.order_id)
    }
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
    form.tag_id = null
    form.status = 1
    form.stage_id = null
    form.user_id = null
    form.comment = ''
    selectedCustomer.value = null
    selectedProducts.value = []
    deletedProductOrderIds.value = []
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
    nextTick(() => { setTimeout(updateThumbPosition, 100) })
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
      form.tag_id = d.tag_id !== undefined ? d.tag_id : null
      form.status = d.status !== undefined ? Number(d.status) : 1
      form.stage_id = d.stage_id !== undefined ? Number(d.stage_id) : null
      form.user_id = d.user_id !== undefined ? d.user_id : null
      form.comment = d.comment || ''

      if (d.products) {
        selectedProducts.value = d.products
      } else if (d.orders) {
        selectedProducts.value = d.orders.map(o => {
          const prod = o.product || {}
          return {
            ...prod,
            order_id: o.id,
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

    const payload = {
      customer_id: selectedCustomer.value.id,
      product_ids: selectedProducts.value.map(p => p.id),
      discount_id: form.discount_id,
      tag_id: form.tag_id,
      price: calculatedTotal.value,
      status: form.status,
      sort: 0,
      stage_id: form.stage_id,
      user_id: form.user_id ? form.user_id : sessionUserId,
      comment: form.comment,
    }

    try {
      let response;

      if (activeId.value && deletedProductOrderIds.value.length > 0) {
        for (const orderId of deletedProductOrderIds.value) {
          await $fetch(`${baseUrl}/api/settings/delete/orders/${orderId}`, {
            method: 'DELETE',
            credentials: 'include',
            headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
          }).catch(err => console.error("Orderni o'chirishda xatolik:", err));
        }
      }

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
      nextTick(() => { setTimeout(updateThumbPosition, 500) })
    } catch (error) {
      showToast(error.data?.message || "Saqlashda xatolik yuz berdi", 4000, 'orange')
    } finally {
      isLoading.value = false
    }
  }

  const confirmDelete = async (isHard) => {
    if (!activeId.value) return;

    const isHardDelete = isHard === true;
    isLoading.value = true;
    try {
      const url = isHardDelete
          ? `${baseUrl}/api/settings/delete/${page}/${activeId.value}`
          : `${baseUrl}/api/settings/deactivate/${page}/${activeId.value}`;

      const method = isHardDelete ? 'DELETE' : 'PATCH';
      const response = await $fetch(url, {
        method: method,
        credentials: 'include',
        headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
      });

      const actionText = isHardDelete ? 'butunlay o\'chirildi' : 'deaktiv qilindi';
      showToast(response?.message || `Bitim ${actionText}!`, 4000, 'green');

      isDeleting.value = false;
      closeForm();
      await refresh();
    } catch (error) {
      showToast(error.data?.message || "Xatolik yuz berdi", 4000, 'orange');
    } finally {
      isLoading.value = false
    }
  }

  const isUserOpen = ref(false)

  const setUser = (id) => {
    form.user_id = id
    isUserOpen.value = false
  }

  const formattedCreatedTime = computed(() => {
    const raw = form.created_time || selectedCustomer.value?.created_time || selectedCustomer.value?.created_at
    const d = raw ? new Date(typeof raw === 'number' && raw < 10000000000 ? raw * 1000 : raw) : new Date()

    if (isNaN(d.getTime())) {
      const parts = String(raw).split(' ')
      return { date: parts[0] || '—', time: (parts[1] || '—').slice(0, 5) }
    }

    const day = String(d.getDate()).padStart(2, '0')
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const year = d.getFullYear()
    const hours = String(d.getHours()).padStart(2, '0')
    const minutes = String(d.getMinutes()).padStart(2, '0')

    return {
      date: `${day}.${month}.${year}`,
      time: `${hours}:${minutes}`
    }
  })
  </script>

  <style scoped>
  /* Scrollbarni chiroyli qilish */
  .custom-scrollbar::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background-color: #cbd5e1;
    border-radius: 10px;
  }
  .hide-scrollbar::-webkit-scrollbar{
    display: none;
  }
  .hide-scrollbar{
    -ms-overflow-style: none;
    scrollbar-width: none;
  }

  /* Kanban ustunidagi bo'sh joyni kattaroq qilish (drag qilish oson bo'lishi uchun) */
  .empty-placeholder {
    min-height: 100px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px dashed #e2e8f0;
    border-radius: 0.75rem;
    margin-top: 0.5rem;
  }
  </style>