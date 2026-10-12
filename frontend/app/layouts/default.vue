<template>
  <div class="bg-gray-50 h-screen w-screen flex overflow-hidden text-sm">

    <!-- Mobilda menyu orqasini qoraytirib turuvchi parda -->
    <div v-if="isSidebarOpen" @click="isSidebarOpen = false" class="fixed inset-0 bg-black/50 z-40 md:hidden"></div>

    <!-- Sidebar -->
    <aside
        :class="isSidebarOpen ? 'translate-x-0' : '-translate-x-full'"
        class="fixed md:relative z-50 h-full w-[280px] bg-[#1A3458] text-white flex flex-col shrink-0 overflow-y-auto transition-transform duration-300 md:translate-x-0"
    >
      <div class="p-6 border-b border-[#2a4165] flex items-center gap-4 shrink-0 relative">
        <div class="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center shrink-0">
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
        </div>
        <div class="pr-6 overflow-hidden">
          <div class="bg-white text-[#1A3458] text-xs font-semibold px-2 py-0.5 rounded-sm inline-block mb-1">Исполнитель*</div>
          <div class="font-medium truncate">Mukhammadbobur</div>
        </div>
        <button @click="isSidebarOpen = false" class="md:hidden absolute top-4 right-4 p-1.5 text-gray-400 hover:text-white rounded-md hover:bg-white/10 transition">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>

      <nav class="flex-1 p-4 space-y-2">
        <NuxtLink to="/" class="flex items-center gap-3 px-4 py-3 rounded-md border border-[#2a4165] hover:bg-white/5 transition">
          <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
          Рабочий стол
        </NuxtLink>
        <NuxtLink to="/deals" class="flex items-center gap-3 px-4 py-3 rounded-md border border-[#2a4165] hover:bg-white/5 transition">
          <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          Сделка
        </NuxtLink>
        <NuxtLink to="/warehouse" class="flex items-center gap-3 px-4 py-3 rounded-md border border-[#2a4165] hover:bg-white/5 transition">
          <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
          Склад
        </NuxtLink>
        <NuxtLink to="/website" class="flex items-center gap-3 px-4 py-3 rounded-md border border-[#2a4165] hover:bg-white/5 transition">
          <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
          Web-site
        </NuxtLink>

        <NuxtLink to="/elements" class="flex items-center gap-3 px-4 py-3 rounded-md border border-[#2a4165] hover:bg-white/5 transition">
          <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
          Элементы CRM
        </NuxtLink>
        <NuxtLink to="/settings" class="flex items-center gap-3 px-4 py-3 rounded-md border border-[#2a4165] hover:bg-white/5 transition">
          <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
          Настройка
        </NuxtLink>
      </nav>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 flex flex-col overflow-y-auto bg-white">
      <header class="h-16 border-b border-gray-200 flex items-center justify-between px-4 md:px-6 bg-white shrink-0 relative gap-2">
        <div class="flex items-center gap-2 md:gap-4 flex-1">
          <button @click="isSidebarOpen = true" class="md:hidden p-2 text-gray-500 rounded-md hover:bg-gray-100 shrink-0">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          </button>

          <div class="relative flex-1 max-w-[300px]">
            <input type="text" placeholder="Найти..." class="border border-gray-300 rounded-md pl-4 pr-8 md:pr-10 py-1.5 w-full focus:outline-none focus:border-blue-500 text-sm transition-all">
            <svg class="w-4 h-4 text-gray-500 absolute right-2.5 md:right-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>

          <div class="relative shrink-0">
            <button @click="isOpen = !isOpen" class="bg-[#1A3458] text-white px-3 md:px-4 py-1.5 rounded-md flex items-center gap-2 relative z-20 whitespace-nowrap">
              <span class="hidden sm:inline">Company name</span>
              <span class="sm:hidden">Comp...</span>
              <svg :class="{'rotate-180': isOpen}" class="w-4 h-4 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
            </button>

            <!-- Ekranning bo'sh joyiga bosganda menyu yopilishi uchun -->
            <div v-if="isOpen" @click="isOpen = false" class="fixed inset-0 z-10"></div>

            <!-- TO'G'RILANGAN MENYU QISMI (v-if ishlatilgan) -->
            <div v-if="isOpen" class="absolute right-0 sm:left-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-20">
              <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">O'zgartirish</a>
              <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Kompaniyalar ro'yxati</a>
              <div class="border-t border-gray-100 my-1"></div>
              <a href="javascript:void(0);" @click.prevent="logout" class="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100">Chiqish</a>
            </div>

          </div>
        </div>

        <div class="flex items-center gap-3 shrink-0">
          <div id="header-actions"></div>

          <button class="border border-gray-300 text-gray-700 px-3 md:px-4 py-1.5 rounded-md hover:bg-gray-50 transition hidden sm:block shrink-0">
            Поддержка
          </button>
        </div>
      </header>

      <div class="p-4 md:p-6 pb-24 md:pb-6 flex flex-col lg:flex-row flex-1 gap-6 md:gap-8">

        <!-- Left Menu Panel -->
       <component v-if="currentSidebar" :is="currentSidebar" />

        <!-- DYNAMIC CONTENT: Sahifalar (pages/...) aynan shu yerda render bo'ladi -->
        <slot />

      </div>
    </main>

    <AppToast />
  </div>
</template>

<script setup>
import { ref } from 'vue'

const route = useRoute()

// Faqatgina Layout uchun kerak bo'lgan holatlar (state)
const isOpen = ref(false)
const isSidebarOpen = ref(false)

// Auth logikasi (chiqish tugmasi uchun)
const { logout } = useAuth()

// URL'ga qarab qaysi "chap menyu"ni chiqarishni hal qiluvchi mantiq
const currentSidebar = computed(() => {
  const path = route.path

  // 1. Shu shart siz aytgan kod. U components/sidebar/Profile.vue ni topadi
  if (['/', '/integrations', '/users'].includes(path)) {
    return resolveComponent('SidebarProfile')
  }

  // 2. Warehouse uchun hech qanday menyu chiqarmaymiz
  if (path.startsWith('/warehouse')) {
      return resolveComponent('SidebarWarehouse')
  }

  const crmSettingsRoutes = [
    '/categories', '/discounts', '/positions', '/roles',
    '/firms', '/currencies', '/types-products', '/types-delivery',
    '/types-payment', '/product-key-specifications', '/key-types',
    '/unit-measurements', '/elements', '/blocks'
  ]
  if(crmSettingsRoutes.includes(path)) {
    return resolveComponent('SidebarSettingsCrm')
  }

  // Boshqa barcha holatlarda menyu yashirin bo'ladi
  return null
})

</script>