<template>
  <div class="w-full lg:w-[300px] bg-gray-50 rounded-lg p-4 border border-gray-200 shrink-0">
    <h3 class="font-bold text-gray-900 mb-4 px-2">Настройки CRM</h3>

    <div class="flex flex-col gap-2 overflow-y-auto max-h-[calc(100vh-200px)] no-scrollbar">
      <NuxtLink to="/profile" v-if="hasAccess('/profile')" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Профиль
      </NuxtLink>
      <NuxtLink to="/types-products" v-if="hasAccess('/types-products')" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Товарный блок
      </NuxtLink>
      <NuxtLink
          v-for="item in blocksResponse?.data || []"
          :to="`/blocks/${item.id}`" v-if="hasAccess('/blocks')" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        {{ getTypeLabel(item.type) }}
      </NuxtLink>

      <!-- Chiqish qismi -->
      <a href="javascript:void(0);" @click.prevent="logout" class="flex items-center gap-3 px-4 py-3 rounded-md bg-white border border-gray-200  hover:border-gray-300 hover:bg-white/5 transition-colors">
        <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
        Выход
      </a>
    </div>
  </div>
</template>

<script setup>

const { baseUrl }  = useAuth()
const { logout } = useAuth()

const { hasAccess } = useAccess()

import { ref, onMounted } from 'vue'
// Nuxt ularni avtomatik taniydi, import yozish shart emas
const route = useRoute()
const router = useRouter()

const activeId = ref(null)

// 1. Sahifa birinchi marta (yoki F5 bilan) ochilganda URL da ID bo'lsa, o'qiymiz
onMounted(() => {
  if (route.params.id) {
    activeId.value = Number(route.params.id)
  }
})

// 2. Blok ustiga bosilganda ishlaydigan funksiya
const toggleAccordion = (item) => {
  if (activeId.value === item.id) {
    // Agar ochiq blok yana bosilsa, yopamiz va URL dan ID ni olib tashlaymiz
    activeId.value = null
    router.push('/blocks')
  } else {
    // Yangi blokni ochamiz va URL ni /blocks/123 ko'rinishiga o'tkazamiz
    activeId.value = item.id
    router.push(`/blocks/${item.id}`)
  }
}

const { data: blocksResponse, pending, refresh } = await useFetch(`${baseUrl}/api/settings/list/blocks/1?sort_column=id&sort_type=desc`, {
  server: false,
  lazy: true,
  credentials: 'include',
  headers: { 'Accept': 'application/json' }
})


const typeOptions = [
  { value: 'banner_1', label: 'Баннер 1' },
  { value: 'banner_2', label: 'Баннер 2' },
  { value: 'application_form', label: 'Форма заявки' }
]

const getTypeLabel = (val) => {
  const f = typeOptions.find(t => t.value === val)
  return f ? f.label : 'Выберите тип'
}
</script>