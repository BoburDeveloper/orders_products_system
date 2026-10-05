<template>
  <div class="flex-1 w-full max-w-5xl flex flex-col gap-8">

    <!-- "Добавить пользователя" tugmasini Header'ga Teleport qilamiz -->
    <ClientOnly>
      <Teleport to="#header-actions">
        <button @click="openCreateForm" class="bg-[#1A3458] text-white px-4 py-1.5 rounded-md text-sm flex items-center gap-2 hover:bg-[#2a4165] transition shadow-sm">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
          Добавить пользователя
        </button>
      </Teleport>
    </ClientOnly>

    <!-- Секция Пользователи -->
    <div>
      <h2 class="text-lg font-bold text-gray-900 mb-3">#Пользователи</h2>

      <div v-if="pending" class="text-gray-500 text-sm">Загрузка списка пользователей...</div>

      <div v-else class="border border-gray-200 rounded-lg bg-white overflow-hidden shadow-sm">

        <!-- ============================================== -->
        <!-- YANGI FOYDALANUVCHI QO'SHISH FORMASI (isCreating) -->
        <!-- ============================================== -->
        <div v-if="isCreating" class="border-b border-gray-200 transition-colors">
          <div class="w-full flex items-center justify-between px-5 py-4 bg-[#F8FAFC] focus:outline-none">
            <span class="text-sm font-bold text-[#1A3458]">Создание нового пользователя</span>
            <button @click="isCreating = false" class="text-sm text-gray-400 hover:text-red-500 transition-colors">
              Отменить
            </button>
          </div>
          <div class="px-5 py-6 bg-white border-t border-gray-200">
            <!-- isCreate ni beramiz va created ushlanganda formani yopamiz -->
            <UserForm :isCreate="true" @created="handleUserCreated" />
          </div>
        </div>

        <!-- ============================================== -->
        <!-- MAVJUD FOYDALANUVCHILAR RO'YXATI -->
        <!-- ============================================== -->
        <div v-for="user in usersResponse?.data || []" :key="user.id" class="border-b border-gray-200 last:border-b-0 transition-colors">
          <button
              @click="toggleAccordion(user.id)"
              class="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors focus:outline-none text-left"
          >
            <span class="text-sm text-gray-800">{{ user.name || user.username }}</span>
            <svg :class="{'rotate-180': activeUserId === user.id}" class="w-4 h-4 text-gray-400 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          <div v-if="activeUserId === user.id" class="px-5 py-6 bg-gray-50 border-t border-gray-200">
            <UserForm :userId="user.id" />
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

// "refresh" orqali ma'lumotni istalgan payt qayta yuklab olishimiz mumkin
const { data: usersResponse, pending, refresh } = await useFetch(`${baseUrl}/api/settings/list/users/1`, {
  server: false,
  lazy: true,
  credentials: 'include',
  headers: { 'Accept': 'application/json' }
})

const activeUserId = ref(null)
const isCreating = ref(false)

// Yangi yaratish formasi ochilganda boshqa ochiqlarini yopadi
const openCreateForm = () => {
  activeUserId.value = null
  isCreating.value = true
}

const toggleAccordion = (id) => {
  isCreating.value = false // Mavjud user ochilsa yaratish formasini yopamiz
  if (activeUserId.value === id) {
    activeUserId.value = null
  } else {
    activeUserId.value = id
  }
}

// User muvaffaqiyatli yaratilganda ishlaydigan mantiq
const handleUserCreated = async () => {
  isCreating.value = false // Formani yopish
  await refresh() // Userlar ro'yxatini backenddan qaytadan yuklash
}
</script>