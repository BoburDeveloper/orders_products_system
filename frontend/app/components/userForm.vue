<template>
  <div class="flex-1 max-w-5xl w-full">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-lg font-bold text-gray-800">
        #Networks {{ form.id ? '(ID: ' + form.id + ')' : '(Новый пользователь)' }}
      </h2>
      <span :class="form.status === 1 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'" class="px-3 py-1 rounded-full text-xs font-semibold">
        {{ form.status === 1 ? 'Активен' : 'Неактивен' }}
      </span>
    </div>

    <div class="flex flex-col md:flex-row gap-8 md:gap-10">
      <!-- Rasm yuklash joyi -->
      <div class="mx-auto md:mx-0 w-full aspect-square md:w-[280px] md:h-[280px] shrink-0 relative">
        <div
            @click="triggerFileInput"
            class="w-full h-full bg-[#557298] rounded-xl flex items-center justify-center shadow-inner border border-[#4a6b8c] cursor-pointer hover:bg-[#4a6b8c] transition relative overflow-hidden group"
        >
          <input type="file" ref="fileInput" class="hidden" accept="image/*" @change="handleImageUpload">
          <div v-if="previewUrl" class="w-full h-full relative">
            <img :src="previewUrl" class="w-full h-full object-cover" alt="Avatar Preview">
            <div :class="['absolute inset-0 bg-black/40 transition-opacity duration-200 z-10 pointer-events-none', isFileDeleting ? 'opacity-100' : 'opacity-0 md:group-hover:opacity-100']">
            </div>
            <button
                type="button"
                @click.stop="isFileDeleting = true"
                @touchstart.stop="isFileDeleting = true"
                :class="['absolute top-[2px] right-[2px] bg-red-500 hover:bg-red-600 text-white p-1 rounded-md transition-opacity duration-200 shadow-sm z-20 pointer-events-auto', isFileDeleting ? 'opacity-100' : 'opacity-100 md:opacity-0 md:group-hover:opacity-100']"
                title="Удалить изображение"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          <div v-else class="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white/30 flex items-center justify-center group-hover:scale-105 transition-transform">
            <svg class="w-12 h-12 md:w-16 md:h-16 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
          </div>
        </div>

        <DeleteModal
            v-if="isFileDeleting"
            :showCheckbox="false"
            title="Вы действительно хотите удалить это изображения?"
            @cancel="isFileDeleting = false"
            @confirm="deleteFile"
            class="!top-1/2 !left-1/2 !right-auto !-translate-x-1/2 !-translate-y-1/2 md:!top-10 md:!left-[105%] !right-auto z-[70]"
        />

      </div>

      <div class="flex-1 space-y-5 md:space-y-4 w-full">
        <!-- 1-qator: Ism, Username, Telefon, Parol -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-4">
          <div>
            <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Имя фамилия</label>
            <div class="relative w-full">
              <input type="text" v-model="form.name" :readonly="!isEditing.name" ref="nameInput"
                     :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', (isEditing.name && !props.isCreate) ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : (props.isCreate ? 'border-gray-300 bg-white text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default')]" />
              <button type="button" @click="toggleEdit('name', nameInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
                {{ isEditing.name ? 'Сохранить' : 'Изменить' }}
              </button>
            </div>
          </div>

          <div>
            <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Логин (Username)</label>
            <div class="relative w-full">
              <input type="text" v-model="form.username" :readonly="!isEditing.username" ref="usernameInput"
                     :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', (isEditing.username && !props.isCreate) ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : (props.isCreate ? 'border-gray-300 bg-white text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default')]" />
              <button type="button" @click="toggleEdit('username', usernameInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
                {{ isEditing.username ? 'Сохранить' : 'Изменить' }}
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

          <div>
            <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Пароль</label>
            <div class="relative w-full">
              <input :type="isEditing.password ? 'text' : 'password'" v-model="form.password" autocomplete="new-password" :readonly="!isEditing.password" ref="passwordInput"
                     :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', (isEditing.password && !props.isCreate) ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : (props.isCreate ? 'border-gray-300 bg-white text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default')]" />
              <button type="button" @click="toggleEdit('password', passwordInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
                {{ isEditing.password ? 'Сохранить' : 'Изменить' }}
              </button>
            </div>
          </div>
        </div>

        <!-- 2-qator: View ID, Status, Role -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-4 pt-2">
          <div>
            <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">View ID</label>
            <div class="relative w-full">
              <input type="text" v-model="form.view_id" @input="form.view_id = $event.target.value.replace(/\D/g, '')" :readonly="!isEditing.view_id" ref="viewIdInput"
                     :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', (isEditing.view_id && !props.isCreate) ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : (props.isCreate ? 'border-gray-300 bg-white text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default')]" />
              <button type="button" @click="toggleEdit('view_id', viewIdInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
                {{ isEditing.view_id ? 'Сохранить' : 'Изменить' }}
              </button>
            </div>
          </div>

          <!-- ================= СТАТУС ================= -->
          <div class="relative">
            <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Статус</label>

            <!-- Tugma -->
            <div
                @click="isStatusOpen = !isStatusOpen"
                class="w-full px-4 py-2.5 bg-[#1A3458] text-white rounded-lg text-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-50"
            >
              <span class="font-medium tracking-wide truncate pr-2">
                {{ form.status === 1 ? 'Активен' : 'Неактивен' }}
              </span>
              <svg
                  :class="['w-4 h-4 transition-transform duration-200 shrink-0', isStatusOpen ? 'rotate-180' : '']"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>

            <!-- Ochiladigan ro'yxat -->
            <div
                v-if="isStatusOpen"
                class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60]"
            >
              <div
                  @click="setStatus(1)"
                  class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"
                  :class="form.status === 1 ? 'bg-gray-50 font-medium' : ''"
              >
                Активен
              </div>
              <div
                  @click="setStatus(0)"
                  class="px-5 py-2.5 text-sm text-[#E02424] hover:bg-gray-50 cursor-pointer transition-colors"
                  :class="form.status === 0 ? 'bg-gray-50 font-medium' : ''"
              >
                Неактивен
              </div>
            </div>

            <!-- Ekran bo'ylab yopish uchun orqa fon (ko'rinmas) -->
            <div
                v-if="isStatusOpen"
                @click="isStatusOpen = false"
                class="fixed inset-0 z-40"
            ></div>
          </div>


          <!-- ================= РОЛЬ (ROLE) ================= -->
          <div class="relative">
            <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Роль (Role)</label>

            <!-- Tugma -->
            <div
                @click="isRoleOpen = !isRoleOpen"
                class="w-full px-4 py-2.5 bg-[#1A3458] text-white rounded-lg text-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-50"
            >
              <span class="font-medium tracking-wide truncate pr-2">
                {{ rolesData?.find(r => r.id === form.role_id)?.name || 'Выберите роль' }}
              </span>
              <svg
                  :class="['w-4 h-4 transition-transform duration-200 shrink-0', isRoleOpen ? 'rotate-180' : '']"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>

            <!-- Ochiladigan ro'yxat -->
            <div
                v-if="isRoleOpen"
                class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60] max-h-[250px] overflow-y-auto"
            >
              <div
                  v-for="role in rolesData"
                  :key="role.id"
                  @click="setRole(role.id)"
                  class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"
                  :class="form.role_id === role.id ? 'bg-gray-50 font-medium' : ''"
              >
                {{ role.name }}
              </div>
            </div>

            <!-- Ekran bo'ylab yopish uchun orqa fon (ko'rinmas) -->
            <div
                v-if="isRoleOpen"
                @click="isRoleOpen = false"
                class="fixed inset-0 z-40"
            ></div>
          </div>

        </div>

        <!-- 3-qator: Position, Region (Multiple Select) va Email -->
        <div class="pt-2 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-4 w-full">
          <div class="w-full flex flex-col md:col-span-2">
            <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Должность (Position)</label>
            <div class="grid grid-cols-2 w-full gap-2">
              <label v-for="pos in positionsData" :key="pos.id" :title="pos.name_ru" class="w-full flex items-center justify-between gap-2 border border-gray-300 rounded-md px-4 py-2.5 bg-white cursor-pointer hover:border-gray-400 transition min-w-0">
                <input type="radio" v-model="form.position_id" :value="pos.id" class="hidden peer">
                <span class="text-sm text-gray-800 truncate">{{ pos.name_ru }}</span>
                <div class="w-4 h-4 shrink-0 rounded-sm bg-gray-200 flex items-center justify-center peer-checked:bg-[#557298] transition-colors">
                  <svg v-if="form.position_id === pos.id" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
              </label>
            </div>
          </div>

          <!-- ================= РЕГИОНЫ (MULTIPLE SELECT) ================= -->
          <div :class="['relative w-full', isRegionOpen ? 'z-50' : 'z-20']">
            <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Hududlar / Регионы</label>
            <div
                @click="isRegionOpen = !isRegionOpen"
                class="w-full px-4 py-2.5 bg-[#1A3458] text-white rounded-lg text-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-50"
            >
              <span class="font-medium tracking-wide truncate pr-2">
                {{ selectedRegionsLabel }}
              </span>
              <svg :class="['w-4 h-4 transition-transform duration-200 shrink-0', isRegionOpen ? 'rotate-180' : '']" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>

            <div
                v-if="isRegionOpen"
                class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60] max-h-[250px] overflow-y-auto"
            >
              <!-- 0 => Barcha hududlar -->
              <div
                  @click.stop="toggleRegion(0)"
                  class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors flex items-center justify-between"
                  :class="form.region_ids.includes(0) ? 'bg-gray-50 font-medium' : ''"
              >
                <span>Barcha hududlar</span>
                <div :class="['w-4 h-4 rounded flex items-center justify-center border transition-colors', form.region_ids.includes(0) ? 'bg-[#1A3458] border-[#1A3458]' : 'border-gray-300 bg-white']">
                  <svg v-if="form.region_ids.includes(0)" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
              </div>

              <!-- Qolgan hududlar -->
              <div
                  v-for="reg in regionsData"
                  :key="reg.id"
                  @click.stop="toggleRegion(reg.id)"
                  class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors flex items-center justify-between"
                  :class="form.region_ids.includes(reg.id) ? 'bg-gray-50 font-medium' : ''"
              >
                <span class="truncate pr-2">{{ reg.name_uz || reg.name_ru || reg.name || ('ID: ' + reg.id) }}</span>
                <div :class="['w-4 h-4 shrink-0 rounded flex items-center justify-center border transition-colors', form.region_ids.includes(reg.id) ? 'bg-[#1A3458] border-[#1A3458]' : 'border-gray-300 bg-white']">
                  <svg v-if="form.region_ids.includes(reg.id)" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
              </div>
            </div>

            <div v-if="isRegionOpen" @click="isRegionOpen = false" class="fixed inset-0 z-40"></div>
          </div>

          <div class="w-full flex flex-col">
            <label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Email</label>
            <div class="relative w-full">
              <input type="text" v-model="form.email" :readonly="!isEditing.email" ref="emailInput"
                     :class="['w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm', (isEditing.email && !props.isCreate) ? 'border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900' : (props.isCreate ? 'border-gray-300 bg-white text-gray-900' : 'border-gray-300 bg-white text-gray-700 cursor-default')]" />
              <button type="button" @click="toggleEdit('email', emailInput)" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">
                {{ isEditing.email ? 'Сохранить' : 'Изменить' }}
              </button>
            </div>
          </div>
        </div>

        <!-- 1. Agar Accordion ichida bo'lsa (users.vue), tugma pastda qoladi -->
        <div v-if="!isProfile" class="pt-2">
          <button type="button" @click="submitData" :disabled="isLoading" class="bg-[#1A3458] text-white px-6 py-2.5 rounded-md shadow-sm hover:bg-[#2a4165] transition w-full md:w-auto font-medium flex items-center justify-center gap-2.5 disabled:opacity-70 cursor-pointer">
            <span>{{ props.isCreate ? 'Создать пользователя' : 'Сохранить изменения' }}</span>
            <svg v-if="isLoading" class="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </button>
        </div>

        <!-- 2. Agar Profil sahifasida bo'lsa (index.vue), tugmani tepaga Teleport qilamiz -->
        <ClientOnly>
          <Teleport to="#header-actions" v-if="isProfile">
            <button type="button" @click="submitData" :disabled="isLoading" class="bg-[#1A3458] text-white px-4 py-1.5 rounded-md shadow-sm hover:bg-[#2a4165] transition font-medium flex items-center justify-center gap-2.5 disabled:opacity-70 cursor-pointer">
              <span>Сохранить изменения</span>
              <svg v-if="isLoading" class="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </button>
          </Teleport>
        </ClientOnly>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, nextTick, onMounted } from 'vue'

const props = defineProps({
  userId: { type: Number, default: null },
  isProfile: { type: Boolean, default: false },
  isCreate: { type: Boolean, default: false }
})

const emit = defineEmits(['created'])

const { baseUrl } = useAuth()
const { showToast } = useToast()
const { withLoading } = useLoading()

const fileInput = ref(null)
const previewUrl = ref(null)
const isLoading = ref(false)
const fileId = ref(null)

const isEditing = reactive({
  name: props.isCreate,
  username: props.isCreate,
  phone: props.isCreate,
  password: props.isCreate,
  sort: props.isCreate,
  view_id: props.isCreate,
  email: props.isCreate
})

const nameInput = ref(null)
const usernameInput = ref(null)
const phoneInput = ref(null)
const passwordInput = ref(null)
const sortInput = ref(null)
const viewIdInput = ref(null)
const emailInput = ref(null)

const rolesData = ref([])
const positionsData = ref([])
const regionsData = ref([])

const form = reactive({
  id: null,
  name: '',
  username: '',
  phone: '+998',
  password: '',
  status: 1,
  role_id: null,
  position_id: null,
  platform_id: null,
  region_ids: [0],
  sort: 10,
  email: '',
  view_id: null,
  avatar: null
})

// Tanlangan hududlar nomini tugmada ko'rsatish
const selectedRegionsLabel = computed(() => {
  if (!form.region_ids || form.region_ids.length === 0 || form.region_ids.includes(0)) {
    return 'Barcha hududlar'
  }
  const names = form.region_ids.map(id => {
    const r = regionsData.value?.find(reg => Number(reg.id) === Number(id))
    return r ? (r.name_uz || r.name_ru || r.name) : null
  }).filter(Boolean)

  return names.length > 0 ? names.join(', ') : 'Barcha hududlar'
})

// Multiple select bosilganda ishlovchi mantiq
const toggleRegion = (id) => {
  const numId = Number(id)
  if (numId === 0) {
    form.region_ids = [0]
    return
  }

  // Agar aniq viloyat tanlansa, "0" (Barcha hududlar) ni olib tashlaymiz
  const zeroIdx = form.region_ids.indexOf(0)
  if (zeroIdx !== -1) {
    form.region_ids.splice(zeroIdx, 1)
  }

  const idx = form.region_ids.indexOf(numId)
  if (idx > -1) {
    form.region_ids.splice(idx, 1)
    if (form.region_ids.length === 0) {
      form.region_ids = [0]
    }
  } else {
    form.region_ids.push(numId)
  }
}

const toggleEdit = async (field, inputRef) => {
  isEditing[field] = !isEditing[field]
  if (isEditing[field] && inputRef) {
    await nextTick()
    inputRef.focus()
  }
}

const triggerFileInput = () => fileInput.value.click()

const handleImageUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    form.avatar = file
    previewUrl.value = URL.createObjectURL(file)
  }
}

const isFileDeleting = ref(false)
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

    previewUrl.value = null;
    form.avatar = null;
    fileId.value = null;

    if(fileInput.value) {
      fileInput.value.value = '';
    }

    showToast('Изображение успешно удалено');
  } catch (error) {
    showToast('Ошибка при удалении изображения', 3000, 'orange');
  } finally {
    isLoading.value = false;
    isFileDeleting.value = false
  }
};

const loadData = async () => {
  await withLoading(async () => {
    try {
      const [rolesRes, positionsRes, regionsRes] = await Promise.all([
        $fetch(`${baseUrl}/api/settings/list/roles/1`, { credentials: 'include' }),
        $fetch(`${baseUrl}/api/settings/list/positions/1`, { credentials: 'include' }),
        $fetch(`${baseUrl}/api/settings/list/regions/1?sort_column=id&sort_type=asc`, { credentials: 'include' })
      ])

      rolesData.value = rolesRes.data
      positionsData.value = positionsRes.data
      regionsData.value = regionsRes.data || []

      if (props.isCreate) return

      let userData = null

      if (props.isProfile || !props.userId) {
        userData = await fetchCurrentUser()
      } else {
        const userRes = await $fetch(`${baseUrl}/api/settings/view/users/${props.userId}`, {
          credentials: 'include',
          headers: { 'Accept': 'application/json' }
        })
        userData = userRes?.data || userRes
      }

      if (!userData) return

      form.id = userData.id
      form.name = userData.name
      form.username = userData.username
      form.phone = userData.phone
      form.status = userData.status
      form.role_id = userData.role_id
      form.position_id = userData.position_id
      form.platform_id = userData.platform_id
      form.sort = userData.sort
      form.email = userData.email || ''
      form.view_id = userData.view_id

      // Bazadan string ("1,2,3") yoki array bo'lib kelgan region_ids ni o'qish
      if (userData.region_ids !== undefined && userData.region_ids !== null && userData.region_ids !== '') {
        if (Array.isArray(userData.region_ids)) {
          form.region_ids = userData.region_ids.map(Number)
        } else {
          form.region_ids = String(userData.region_ids).split(',').map(s => Number(s.trim())).filter(n => !isNaN(n))
        }
        if (form.region_ids.length === 0) form.region_ids = [0]
      } else {
        form.region_ids = [0]
      }

      if (userData.file && userData.file.link) {
        let path = `${baseUrl}/storage/images/sm/`;
        let imgPath = userData.file.link;
        previewUrl.value = imgPath.startsWith('http') ? imgPath : `${path}${imgPath.startsWith('/') ? imgPath.slice(1) : imgPath}`
        fileId.value = userData.file.id;
      } else {
        previewUrl.value = null
        fileId.value = null
      }

    } catch (error) {
      console.error("Ma'lumotlarni yuklashda xatolik:", error)
    }
  })
}

onMounted(() => loadData())

const submitData = async () => {
  isLoading.value = true

  const formData = new FormData()

  if (!props.isCreate) {
    formData.append('_method', 'PATCH')
  }

  Object.keys(form).forEach(key => {
    if (key !== 'avatar' && form[key] !== null && form[key] !== '') {
      if (Array.isArray(form[key])) {
        // Array elementlarini region_ids[] sifatida yuboramiz (Laravel buni array qilib qabul qiladi)
        form[key].forEach(val => {
          formData.append(`${key}[]`, val)
        })
      } else {
        formData.append(key, form[key])
      }
    }
  })

  if (form.avatar) formData.append('avatar', form.avatar)

  try {
    const csrfToken = useCookie('XSRF-TOKEN').value

    const targetUrl = props.isCreate
        ? `${baseUrl}/api/settings/create/users`
        : `${baseUrl}/api/settings/update/users/${form.id}`

    const response = await $fetch(targetUrl, {
      method: 'POST',
      body: formData,
      credentials: 'include',
      headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
    })

    showToast(response.message || "Muvaffaqiyatli saqlandi!")

    if (props.isCreate) {
      emit('created')
    } else {
      Object.keys(isEditing).forEach(key => isEditing[key] = false)
    }

  } catch (error) {
    console.error("Saqlashda xatolik:", error)

    const status = error.response?.status || error.statusCode

    if (status === 422 && error.data?.errors) {
      const firstKey = Object.keys(error.data.errors)[0]
      const errorMessage = error.data.errors[firstKey][0]
      showToast(`Tekshiruvda xatolik: ${errorMessage}`, 4000, 'orange')

    } else if (status >= 500) {
      showToast("Server error: Backendda xatolik yuz berdi", 4000, 'orange')

    } else {
      const customMessage = error.data?.message || "Xatolik yuz berdi!"
      showToast(customMessage, 4000, 'orange')
    }
  } finally {
    isLoading.value = false
  }
}

// Ochilish/yopilish holatlarini kuzatish
const isStatusOpen = ref(false)
const isRoleOpen = ref(false)
const isRegionOpen = ref(false)

// Status tanlanganda
const setStatus = (val) => {
  form.status = val
  isStatusOpen.value = false
}

// Role tanlanganda
const setRole = (id) => {
  form.role_id = id
  isRoleOpen.value = false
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