<template>
  <div class="w-full lg:w-[300px] bg-gray-50 rounded-lg p-4 border border-gray-200 shrink-0">
    <h3 class="font-bold text-gray-900 mb-4 px-2">Настройки CRM</h3>

    <div class="flex flex-col gap-2 overflow-y-auto max-h-[calc(100vh-200px)] no-scrollbar">
      <NuxtLink to="/users" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Пользователи
      </NuxtLink>
      <NuxtLink to="/categories" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Категории
      </NuxtLink>
      <NuxtLink to="/discounts" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Скидки
      </NuxtLink>
      <NuxtLink to="/positions" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Должности
      </NuxtLink>
      <NuxtLink to="/roles" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Роли
      </NuxtLink>
      <NuxtLink to="/firms" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Фирмы
      </NuxtLink>
      <NuxtLink to="/currencies" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Валюты
      </NuxtLink>
      <NuxtLink to="/types-products" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Типы продуктов
      </NuxtLink>
      <NuxtLink to="/types-delivery" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Типы доставки
      </NuxtLink>
      <NuxtLink to="/types-payment" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Типы оплаты
      </NuxtLink>
      <NuxtLink to="/product-key-specifications" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Ключевые характеристики
      </NuxtLink>
      <NuxtLink to="/blocks" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Блоки
      </NuxtLink>
      <NuxtLink to="/key-types" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Типы ключей
      </NuxtLink>
      <NuxtLink to="/unit-measurements" class="whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Единицы измерения
      </NuxtLink>
      <NuxtLink to="/integrations" class="whitespace-nowrap flex-1 text-center lg:text-left block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Рекламные интеграции
      </NuxtLink>
    </div>
  </div>
</template>