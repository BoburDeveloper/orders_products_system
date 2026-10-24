<template>
  <div class="w-full lg:w-[300px] bg-gray-50 rounded-lg p-4 border border-gray-200 shrink-0">
    <h3 class="font-bold text-gray-900 mb-4 px-2">Настройки CRM</h3>

    <div class="flex flex-col gap-2 overflow-y-auto max-h-[calc(100vh-200px)] no-scrollbar">
      <NuxtLink to="/profile" v-if="hasAccess('/profile')" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Профиль
      </NuxtLink>
      <NuxtLink to="/users" v-if="hasAccess('/users')" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Пользователи
      </NuxtLink>
      <NuxtLink to="/categories" v-if="hasAccess('/categories')" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Категории
      </NuxtLink>
      <NuxtLink to="/discounts" v-if="hasAccess('/discounts')" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Скидки
      </NuxtLink>
      <NuxtLink to="/positions" v-if="hasAccess('/positions')" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Должности
      </NuxtLink>
      <NuxtLink to="/roles" v-if="hasAccess('/roles')" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Роли
      </NuxtLink>
      <NuxtLink to="/firms" v-if="hasAccess('/firms')" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Фирмы
      </NuxtLink>
      <NuxtLink to="/currencies" v-if="hasAccess('/currencies')" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Валюты
      </NuxtLink>
      <NuxtLink to="/types-products" v-if="hasAccess('/types-products')" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Типы продуктов
      </NuxtLink>
      <NuxtLink to="/types-delivery" v-if="hasAccess('/types-delivery')" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Типы доставки
      </NuxtLink>
      <NuxtLink to="/types-payment" v-if="hasAccess('/types-payment')" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Типы оплаты
      </NuxtLink>
      <NuxtLink to="/product-key-specifications" v-if="hasAccess('/product-key-specifications')" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Ключевые характеристики
      </NuxtLink>
      <NuxtLink to="/blocks" v-if="hasAccess('/blocks')" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Блоки
      </NuxtLink>
      <NuxtLink to="/key-types" v-if="hasAccess('/key-types')" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Типы ключей
      </NuxtLink>
      <NuxtLink to="/unit-measurements" v-if="hasAccess('/unit-measurements')" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Единицы измерения
      </NuxtLink>
      <NuxtLink to="/integrations" v-if="hasAccess('/integrations')" class="whitespace-nowrap flex-1 text-center lg:text-left block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Рекламные интеграции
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
const { logout } = useAuth()

const { hasAccess } = useAccess()

</script>