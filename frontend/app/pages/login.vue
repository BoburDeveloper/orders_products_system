<template>
  <!-- Asosiy fon va to'liq ekran o'lchami -->
  <div class="min-h-screen bg-[#e5e5e5] flex flex-col ">

    <!-- Forma qismi (ekran o'rtasida markazlashgan) -->
    <main class="flex-1 flex items-center justify-center px-4 sm:px-6">
      <form @submit.prevent="handleLogin" class="w-full max-w-[400px] space-y-3">

        <!-- Login maydoni -->
        <div>
          <input
              type="text"
              v-model="auth.username"
              placeholder="Логин*"
              required
              class="w-full bg-white px-5 py-3.5 text-gray-800 placeholder-gray-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-[#1A3458] focus:border-transparent transition rounded-lg shadow-sm"
          >
        </div>

        <!-- Parol maydoni -->
        <div class="relative w-full">
          <input
              :type="showPassword ? 'text' : 'password'"
              v-model="auth.password"
              placeholder="Пароль*"
              required
              class="w-full px-5 py-3.5 bg-white border-none rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#1A3458] text-gray-700"
          >

          <!-- Ko'zcha tugmasi -->
          <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
          >
            <svg v-if="!showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a9.978 9.978 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.542 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
            </svg>
          </button>
        </div>

        <!-- Xatolik chiqadigan qizil to'rtburchak blok -->
        <div v-if="errorMessage" class="text-center text-red-600 px-4 py-3 rounded-lg text-sm font-medium transition-all">
          <b>{{ errorMessage }}</b>
        </div>

        <p>Данные для теста:
          <br/>
          логин: demo |
          пароль: demo2026
        </p>
        <!-- Kirish tugmasi -->
        <button
            type="submit"
            :disabled="isLoading"
            class="w-full bg-[#327242] text-white px-5 py-3.5 hover:bg-[#2a4165] transition rounded-lg shadow-sm font-medium mt-2 disabled:opacity-70"
        >
          {{ isLoading ? 'Загрузка...' : 'Войти' }}
        </button>

      </form>
    </main>

    <!-- Pastki yozuv -->
    <footer class="w-full text-center py-5 bg-[#d4d4d4] text-gray-800 text-sm font-medium shrink-0">
      © orders.jobresume.uz 2026
    </footer>

  </div>
</template>

<script setup>

definePageMeta({
  layout: false
})

import { reactive, ref } from 'vue'

useHead({
  title: 'Вход в систему'
})
const { baseUrl, logout } = useAuth()


const showPassword = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')

const auth = reactive({
  username: '',
  password: ''
})

const { withLoading } = useLoading()

const handleLogin = async () => {
  errorMessage.value = ''

  // Barcha so'rov shu blok ichiga olinadi.
  // U boshlanganda indikator yuguradi, tugaganda (xoh error, xoh success) o'chadi!
  await withLoading(async () => {
    try {
      await $fetch(`${baseUrl}/sanctum/csrf-token`, {
        method: 'GET',
        credentials: 'include'
      })

      const csrfToken = useCookie('XSRF-TOKEN').value

      await $fetch(`${baseUrl}/api/login`, {
        method: 'POST',
        body: auth,
        credentials: 'include',
        headers: {
          'Accept': 'application/json',
          'X-XSRF-TOKEN': csrfToken,
        },
      })

      navigateTo('/')
    } catch (error) {
      errorMessage.value = error.data?.message || 'Xatolik yuz berdi.'
      throw error // withLoading catch'ni to'g'ri ishlashi uchun xatoni otib yuboramiz
    }
  })
}
</script>